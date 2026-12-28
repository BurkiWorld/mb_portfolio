// Fragt ein Passwort ab (ohne Anzeige) und schreibt nur den Hash in cms/.env
import { readFile, writeFile, chmod } from "node:fs/promises";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import { hashPassword } from "./lib/auth.js";

let muted = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!muted) process.stdout.write(chunk);
    done();
  },
});
const rl = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
const lines = rl[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  muted = true;
  const { value = "" } = await lines.next();
  muted = false;
  process.stdout.write("\n");
  return value;
}

const password = await ask("Neues Passwort (mind. 12 Zeichen): ");
const repeat = await ask("Passwort wiederholen: ");
rl.close();

if (password.length < 12 || password !== repeat) {
  console.error("Zu kurz oder nicht identisch. Nichts geändert.");
  process.exit(1);
}

const envFile = fileURLToPath(new URL(".env", import.meta.url));
const read = (file) => readFile(file, "utf8").catch(() => null);
let env = (await read(envFile)) ?? (await read(`${envFile}.example`)) ?? "";
const line = `ADMIN_PASSWORD_HASH=${await hashPassword(password)}`;
env = /^ADMIN_PASSWORD_HASH=.*$/m.test(env)
  ? env.replace(/^ADMIN_PASSWORD_HASH=.*$/m, line)
  : `${env}\n${line}\n`;
await writeFile(envFile, env, { mode: 0o600 });
await chmod(envFile, 0o600);
console.log("Gespeichert in cms/.env. Beim Hoster diese Zeile als Umgebungsvariable eintragen.");
