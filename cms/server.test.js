import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, copyFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "./server.js";
import { hashPassword } from "./lib/auth.js";
import { githubStorage, localStorage } from "./lib/storage.js";
import { validateContent } from "./lib/validate.js";

const SITE = new URL("../my-portfolio/src/content/site.json", import.meta.url);
const original = JSON.parse(await readFile(SITE, "utf8"));
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(32)]);
const PASSWORD = "test-passwort-lang";

async function start() {
  const root = await mkdtemp(join(tmpdir(), "cms-"));
  await mkdir(join(root, "my-portfolio/src/content"), { recursive: true });
  await copyFile(SITE, join(root, "my-portfolio/src/content/site.json"));
  const origin = "http://localhost:8787";
  const app = createApp({
    user: "marco",
    passwordHash: await hashPassword(PASSWORD),
    origin,
    storage: localStorage(root),
  });
  await new Promise((r) => app.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${app.address().port}`;
  const call = (path, { headers, ...options } = {}) =>
    fetch(base + path, { ...options, headers: { origin, ...headers } });
  const login = (password = PASSWORD) =>
    call("/api/login", { method: "POST", body: JSON.stringify({ user: "marco", password }) });
  return { app, call, login, root };
}

test("ohne Login kein Zugriff", async (t) => {
  const { app, call } = await start();
  t.after(() => app.close());
  for (const [method, path] of [["GET", "/api/content"], ["PUT", "/api/content"], ["POST", "/api/upload?project=x"], ["GET", "/preview/images/a.jpg"]]) {
    assert.equal((await call(path, { method })).status, 401, `${method} ${path}`);
  }
  for (const path of ["/.env", "/server.js", "/../.env", "/lib/auth.js"]) {
    assert.notEqual((await call(path)).status, 200, path);
  }
});

test("Fehlversuche werden gesperrt, fremde Herkunft abgelehnt", async (t) => {
  const { app, call, login } = await start();
  t.after(() => app.close());
  assert.equal((await call("/api/login", { method: "POST", headers: { origin: "https://evil.example" } })).status, 403);
  for (let i = 0; i < 5; i++) assert.equal((await login("falsch")).status, 401);
  assert.equal((await login()).status, 429);
});

test("anmelden, hochladen, speichern, Konflikt, abmelden", async (t) => {
  const { app, call, login, root } = await start();
  t.after(() => app.close());
  const res = await login();
  const setCookie = res.headers.get("set-cookie");
  assert.match(setCookie, /HttpOnly; SameSite=Strict/);
  const headers = { cookie: setCookie.split(";")[0] };

  const { content, revision } = await (await call("/api/content", { headers })).json();
  const bad = await call("/api/upload?project=neu", { method: "POST", headers, body: "<svg onload=alert(1)></svg>" });
  assert.equal(bad.status, 415);
  assert.equal((await call("/api/upload?project=../x", { method: "POST", headers, body: JPG })).status, 400);
  const { url } = await (await call("/api/upload?project=neu", { method: "POST", headers, body: JPG })).json();
  content.categories[2].projects.push({ id: "neu", title: "Neu", imageUrl: url });

  const put = (body) => call("/api/content", { method: "PUT", headers, body: JSON.stringify(body) });
  assert.equal((await put({ content, revision })).status, 200);
  assert.match(await readFile(join(root, "my-portfolio/src/content/site.json"), "utf8"), /"id": "neu"/);
  assert.equal((await put({ content, revision })).status, 409);

  await call("/api/logout", { method: "POST", headers });
  assert.equal((await call("/api/content", { headers })).status, 401);
});

test("Validierung", () => {
  const clean = validateContent(original);
  assert.equal(clean.categories.length, 4);
  const broken = (change) => {
    const copy = structuredClone(original);
    change(copy.categories);
    assert.throws(() => validateContent(copy));
  };
  broken((c) => (c[0].key = "admin"));
  broken((c) => (c[2].projects[0].link = "javascript:alert(1)"));
  broken((c) => (c[2].projects[0].imageUrl = "/images/../../.env"));
  broken((c) => (c[2].projects[0].videos[0].url = "data:text/html,x"));
  broken((c) => (c[2].projects[1].id = c[2].projects[0].id));
});

test("GitHub-Modus: ein Commit mit Inhalt und neuem Bild, ohne force", async () => {
  const calls = [];
  const fetchImpl = async (url, options) => {
    const path = url.split("/repos/a/b/")[1];
    const method = options.method ?? "GET";
    calls.push({ method, path, body: options.body && JSON.parse(options.body) });
    const reply = path.startsWith("git/ref/") ? { object: { sha: "head" } }
      : path.startsWith("contents/") ? { sha: "rev", content: Buffer.from(JSON.stringify(original)).toString("base64") }
      : path === "git/commits/head" ? { tree: { sha: "tree0" } }
      : { sha: "neu" };
    return new Response(JSON.stringify(reply));
  };
  const storage = githubStorage({ token: "t", repo: "a/b", branch: "main", fetchImpl });
  await storage.upload("images/neu/1.jpg", JPG);
  const content = validateContent(original);
  content.categories[2].projects.push({ id: "neu", title: "Neu", imageUrl: "/images/neu/1.jpg" });
  await storage.save(content, "rev");

  const tree = calls.find((c) => c.path === "git/trees").body;
  assert.deepEqual(tree.tree.map((f) => f.path), ["my-portfolio/src/content/site.json", "my-portfolio/public/images/neu/1.jpg"]);
  assert.equal(calls.find((c) => c.method === "PATCH").body.force, false);
  await assert.rejects(storage.save(content, "veraltet"), /inzwischen/);
});
