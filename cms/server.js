import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { extname, join, normalize, sep } from "node:path";
import { createLimiter, createSessions, sameString, verifyPassword } from "./lib/auth.js";
import { githubStorage, localStorage } from "./lib/storage.js";
import { UserError, validateContent } from "./lib/validate.js";

const here = fileURLToPath(new URL(".", import.meta.url));
const IMAGE_LIMIT = 10 * 1024 * 1024;
const VIDEO_LIMIT = 40 * 1024 * 1024;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
};
const PAGES = { "/": "index.html", "/admin.js": "admin.js", "/admin.css": "admin.css" };

/** Dateityp anhand des Inhalts, nicht anhand dessen, was der Browser behauptet. */
export function sniff(data) {
  if (data.length < 12) return null;
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "jpg";
  if (data.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "png";
  if (data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP") return "webp";
  if (data.toString("latin1", 4, 8) === "ftyp") return "mp4";
  return null;
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    if (Number(req.headers["content-length"] ?? 0) > limit) {
      return reject(new UserError("Datei bzw. Anfrage ist zu gross", 413));
    }
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new UserError("Datei bzw. Anfrage ist zu gross", 413));
        req.destroy();
      } else chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function readJson(req, limit) {
  try {
    return JSON.parse((await readBody(req, limit)).toString("utf8"));
  } catch (e) {
    throw e instanceof UserError ? e : new UserError("Ungültige Anfrage");
  }
}

export function createApp({ user, passwordHash, origin, trustProxy, storage }) {
  if (!user || !passwordHash?.startsWith("scrypt:")) {
    throw new Error("ADMIN_USER und ADMIN_PASSWORD_HASH fehlen (npm run setup-password)");
  }
  const url = new URL(origin);
  const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);
  const secure = url.protocol === "https:";
  if (!secure && !isLocal) throw new Error("PUBLIC_ORIGIN muss ausserhalb von localhost https:// sein");

  const cookieName = secure ? "__Host-cms" : "cms";
  const cookie = (value, maxAge) =>
    `${cookieName}=${value}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;

  const sessions = createSessions();
  const limiter = createLimiter();
  let hashing = 0;

  const sessionId = (req) =>
    (req.headers.cookie ?? "")
      .split(";")
      .map((c) => c.trim().split("="))
      .find(([name]) => name === cookieName)?.[1];

  const clientIp = (req) =>
    (trustProxy && req.headers["x-forwarded-for"]?.split(",").pop().trim()) || req.socket.remoteAddress;

  const json = (res, status, body, headers = {}) => {
    res.writeHead(status, { "Content-Type": "application/json", ...headers });
    res.end(JSON.stringify(body));
  };

  async function handle(req, res) {
    const { pathname, searchParams } = new URL(req.url, "http://cms");

    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; " +
        "img-src 'self' blob: https:; media-src 'self' blob: https:; " +
        "base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cache-Control", "no-store");
    if (secure) res.setHeader("Strict-Transport-Security", "max-age=31536000");

    if (req.method === "GET" && Object.hasOwn(PAGES, pathname)) {
      const name = PAGES[pathname];
      res.writeHead(200, { "Content-Type": MIME[extname(name)] });
      return res.end(await readFile(join(here, "admin", name)));
    }

    // Jede verändernde Anfrage muss von der CMS-Seite selbst kommen (CSRF-Schutz)
    if (req.method !== "GET" && req.headers.origin !== url.origin) {
      throw new UserError(`Anfrage abgelehnt. CMS bitte über ${url.origin} öffnen.`, 403);
    }

    if (req.method === "POST" && pathname === "/api/login") {
      const ip = clientIp(req);
      if (limiter.blocked(ip)) throw new UserError("Zu viele Fehlversuche. Bitte 15 Minuten warten.", 429);
      if (hashing >= 4) throw new UserError("Bitte kurz warten.", 429);
      limiter.attempt(ip);
      hashing++;
      try {
        const body = await readJson(req, 2048);
        const passwordOk = await verifyPassword(String(body?.password ?? ""), passwordHash);
        if (!sameString(body?.user ?? "", user) || !passwordOk) {
          throw new UserError("Benutzername oder Passwort falsch", 401);
        }
      } finally {
        hashing--;
      }
      limiter.reset(ip);
      return json(res, 200, { ok: true }, { "Set-Cookie": cookie(sessions.create(), sessions.maxAgeSeconds) });
    }

    // Ab hier nur noch angemeldet
    const id = sessionId(req);
    if (!sessions.valid(id)) throw new UserError("Nicht angemeldet", 401);

    if (req.method === "POST" && pathname === "/api/logout") {
      sessions.destroy(id);
      return json(res, 200, { ok: true }, { "Set-Cookie": cookie("", 0) });
    }

    if (req.method === "GET" && pathname === "/api/content") {
      const data = await storage.load();
      return json(res, 200, { ...data, previewBase: storage.previewBase ?? "/preview/" });
    }

    if (req.method === "PUT" && pathname === "/api/content") {
      const body = await readJson(req, 2 * 1024 * 1024);
      const content = validateContent(body?.content);
      const { revision } = await storage.save(content, body?.revision);
      return json(res, 200, { content, revision });
    }

    if (req.method === "POST" && pathname === "/api/upload") {
      const project = searchParams.get("project") ?? "";
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project) || project.length > 60) {
        throw new UserError("Zuerst eine gültige Projekt-ID angeben");
      }
      const data = await readBody(req, VIDEO_LIMIT);
      const ext = sniff(data);
      if (!ext) throw new UserError("Nur JPG, PNG, WebP oder MP4 erlaubt", 415);
      if (ext !== "mp4" && data.length > IMAGE_LIMIT) throw new UserError("Bild ist grösser als 10 MB", 413);
      const path = `images/${project}/${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
      await storage.upload(path, data);
      return json(res, 200, { url: `/${path}` });
    }

    // Bildvorschau im lokalen Modus
    if (req.method === "GET" && pathname.startsWith("/preview/images/") && storage.previewDir) {
      let relative;
      try {
        relative = normalize(decodeURIComponent(pathname.slice("/preview/".length)));
      } catch {
        throw new UserError("Ungültiger Pfad");
      }
      const type = MIME[extname(relative).toLowerCase()];
      if (!relative.startsWith(`images${sep}`) || !type || !/^(image|video)\//.test(type)) {
        throw new UserError("Nicht gefunden", 404);
      }
      const file = join(storage.previewDir, relative);
      if (!(await stat(file).then((s) => s.isFile(), () => false))) throw new UserError("Nicht gefunden", 404);
      res.writeHead(200, { "Content-Type": type });
      return createReadStream(file).pipe(res);
    }

    throw new UserError("Nicht gefunden", 404);
  }

  return createServer((req, res) => {
    handle(req, res).catch((error) => {
      if (!(error instanceof UserError)) console.error(error);
      if (res.headersSent) return res.destroy();
      const known = error instanceof UserError;
      json(res, known ? error.status : 500, { error: known ? error.message : "Serverfehler" });
    });
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const env = process.env;
  const port = Number(env.PORT || 8787);
  try {
    const storage =
      env.STORAGE === "github"
        ? githubStorage({ token: env.GITHUB_TOKEN, repo: env.GITHUB_REPO, branch: env.GITHUB_BRANCH || "main" })
        : localStorage(join(here, ".."));
    const origin = env.PUBLIC_ORIGIN || `http://localhost:${port}`;
    createApp({
      user: env.ADMIN_USER,
      passwordHash: env.ADMIN_PASSWORD_HASH,
      origin,
      trustProxy: env.TRUST_PROXY === "1",
      storage,
    }).listen(port, env.HOST || "127.0.0.1", () =>
      console.log(`CMS läuft: ${origin}  (Speichern: ${env.STORAGE === "github" ? "GitHub" : "lokal"})`),
    );
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
