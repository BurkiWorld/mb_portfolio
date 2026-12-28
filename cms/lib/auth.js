import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const PARAMS = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const SESSION_MS = 8 * 60 * 60 * 1000;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64, PARAMS);
  return `scrypt:${salt.toString("base64url")}:${hash.toString("base64url")}`;
}

export async function verifyPassword(password, stored) {
  const [type, salt, hash] = String(stored).split(":");
  if (type !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const actual = await scryptAsync(password, Buffer.from(salt, "base64url"), 64, PARAMS);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

const digest = (value) => createHash("sha256").update(String(value)).digest();
export const sameString = (a, b) => timingSafeEqual(digest(a), digest(b));

export function createSessions() {
  const sessions = new Map();
  return {
    create() {
      const id = randomBytes(32).toString("base64url");
      sessions.set(id, Date.now() + SESSION_MS);
      return id;
    },
    valid(id) {
      const expires = sessions.get(id);
      if (!expires) return false;
      if (expires < Date.now()) {
        sessions.delete(id);
        return false;
      }
      return true;
    },
    destroy: (id) => sessions.delete(id),
    maxAgeSeconds: SESSION_MS / 1000,
  };
}

/** Sperrt eine IP nach zu vielen Fehlversuchen. */
export function createLimiter() {
  const fails = new Map();
  const entry = (ip) => {
    const e = fails.get(ip);
    if (e && e.until > Date.now()) return e;
    fails.delete(ip);
    return null;
  };
  return {
    blocked: (ip) => (entry(ip)?.count ?? 0) >= MAX_FAILS,
    /** Zählt den Versuch VOR der Passwortprüfung, damit parallele Anfragen nichts umgehen. */
    attempt(ip) {
      if (fails.size > 10_000) fails.clear();
      const e = entry(ip) ?? { count: 0, until: Date.now() + WINDOW_MS };
      e.count += 1;
      fails.set(ip, e);
    },
    reset: (ip) => fails.delete(ip),
  };
}
