import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, access, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { UserError, localAssets } from "./validate.js";

const CONTENT = "my-portfolio/src/content/site.json";
const PUBLIC = "my-portfolio/public";

const serialize = (content) => JSON.stringify(content, null, 2) + "\n";
const conflict = () =>
  new UserError("Der Inhalt wurde inzwischen an anderer Stelle geändert. Bitte Seite neu laden.", 409);

/** Nur NEU hinzugekommene Dateien müssen existieren. */
async function checkNewAssets(before, after, exists) {
  const old = localAssets(before);
  for (const path of localAssets(after)) {
    if (!old.has(path) && !(await exists(path))) {
      throw new UserError(`Datei fehlt: /${path} – bitte erneut hochladen.`);
    }
  }
}

export function localStorage(root) {
  const contentFile = join(root, CONTENT);
  const revisionOf = (raw) => createHash("sha256").update(raw).digest("hex");
  let queue = Promise.resolve();

  async function load() {
    const raw = await readFile(contentFile, "utf8");
    return { content: JSON.parse(raw), revision: revisionOf(raw) };
  }

  async function doSave(content, revision) {
    const current = await load();
    if (current.revision !== revision) throw conflict();
    await checkNewAssets(current.content, content, (path) =>
      access(join(root, PUBLIC, path)).then(() => true, () => false),
    );
    const raw = serialize(content);
    await writeFile(`${contentFile}.tmp`, raw);
    await rename(`${contentFile}.tmp`, contentFile);
    return { revision: revisionOf(raw) };
  }

  return {
    load,
    save(content, revision) {
      const result = queue.then(() => doSave(content, revision));
      queue = result.catch(() => {});
      return result;
    },
    async upload(path, data) {
      const file = join(root, PUBLIC, path);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, data);
    },
    previewDir: join(root, PUBLIC),
  };
}

export function githubStorage({ token, repo, branch, fetchImpl = fetch }) {
  if (!token || !/^[\w.-]+\/[\w.-]+$/.test(repo ?? "") || !branch) {
    throw new Error("GITHUB_TOKEN, GITHUB_REPO und GITHUB_BRANCH müssen gesetzt sein");
  }
  // Hochgeladen, aber noch nicht gespeichert: Pfad -> Blob-SHA
  const staged = new Map();

  async function api(path, options = {}) {
    const res = await fetchImpl(`https://api.github.com/repos/${repo}/${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "portfolio-cms",
      },
    });
    if (res.status === 404 && options.allowMissing) return null;
    if (!res.ok) {
      console.error(`GitHub ${options.method ?? "GET"} ${path}: ${res.status} ${await res.text()}`);
      if (res.status === 422 && path.startsWith("git/refs/")) throw conflict();
      throw new UserError(`GitHub-Fehler ${res.status}. Token und Berechtigungen prüfen.`, 502);
    }
    return res.json();
  }

  const post = (path, body, method = "POST") => api(path, { method, body: JSON.stringify(body) });
  const file = (path, ref) =>
    api(`contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${ref}`, { allowMissing: true });

  async function load(ref = encodeURIComponent(branch)) {
    const data = await file(CONTENT, ref);
    if (!data) throw new UserError("site.json fehlt im Repository (schon gepusht?)", 502);
    return {
      content: JSON.parse(Buffer.from(data.content, "base64").toString("utf8")),
      revision: data.sha,
    };
  }

  return {
    load: () => load(),
    async upload(path, data) {
      const blob = await post("git/blobs", { content: data.toString("base64"), encoding: "base64" });
      staged.set(path, blob.sha);
    },
    async save(content, revision) {
      const head = (await api(`git/ref/heads/${branch}`)).object.sha;
      const current = await load(head);
      if (current.revision !== revision) throw conflict();

      // Ein Ordner-Listing statt Datei-Download (Videos sind gross)
      await checkNewAssets(current.content, content, async (path) => {
        if (staged.has(path)) return true;
        const dir = `${PUBLIC}/${path}`.split("/");
        const name = dir.pop();
        const entries = await file(dir.join("/"), head);
        return Array.isArray(entries) && entries.some((e) => e.name === name);
      });

      const used = localAssets(content);
      const files = [...staged].filter(([path]) => used.has(path));
      const baseTree = (await api(`git/commits/${head}`)).tree.sha;
      const tree = await post("git/trees", {
        base_tree: baseTree,
        tree: [
          { path: CONTENT, mode: "100644", type: "blob", content: serialize(content) },
          ...files.map(([path, sha]) => ({ path: `${PUBLIC}/${path}`, mode: "100644", type: "blob", sha })),
        ],
      });
      const commit = await post("git/commits", {
        message: "CMS: Inhalte aktualisiert",
        tree: tree.sha,
        parents: [head],
      });
      await post(`git/refs/heads/${branch}`, { sha: commit.sha, force: false }, "PATCH");
      files.forEach(([path]) => staged.delete(path));
      return { revision: (await load(commit.sha)).revision };
    },
    previewBase: `https://raw.githubusercontent.com/${repo}/${branch}/${PUBLIC}/`,
  };
}
