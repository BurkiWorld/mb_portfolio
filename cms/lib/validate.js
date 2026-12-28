// Prüft die Inhalte und baut sie nur aus bekannten Feldern neu auf.

export class UserError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED = ["about", "contact", "admin", "images", "assets"];

const fail = (message) => {
  throw new UserError(message);
};

function text(value, where, max = 300) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") fail(`${where}: Text erwartet`);
  if (value.length > max) fail(`${where}: höchstens ${max} Zeichen`);
  return value.trim();
}

function required(value, where, max) {
  return text(value, where, max) || fail(`${where} fehlt`);
}

function list(value, where, max = 100) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > max) fail(`${where}: ungültige Liste`);
  return value;
}

function slug(value, where) {
  const s = required(value, where, 60);
  if (!SLUG.test(s)) fail(`${where}: nur a-z, 0-9 und Bindestriche (z.B. "mein-projekt")`);
  return s;
}

function webUrl(value, where) {
  const url = text(value, where, 1000);
  if (url && !/^https?:\/\/[^\s]+$/i.test(url)) fail(`${where}: muss mit https:// beginnen`);
  return url;
}

/** Bilder/Videos: https-Adresse oder Datei unter /images/ */
function asset(value, where) {
  const url = text(value, where, 1000);
  if (!url || /^https:\/\/[^\s]+$/i.test(url)) return url;
  if (!/^(\.\.)?\/images\/[^\\?#]+$/.test(url) || url.slice(3).includes("..")) {
    fail(`${where}: ungültiger Dateipfad`);
  }
  return url;
}

function project(p, where) {
  const comingSoon = p.comingSoon === true;
  const out = {
    id: slug(p.id, `${where}: ID`),
    title: required(p.title, `${where}: Titel`, 120),
    description: text(p.description, `${where}: Kurzbeschreibung`, 500),
    imageUrl: asset(p.imageUrl, `${where}: Titelbild`),
    date: text(p.date, `${where}: Datum`, 60),
    category: text(p.category, `${where}: Art`, 80),
  };
  if (!out.imageUrl) fail(`${where}: Titelbild fehlt`);
  if (comingSoon) out.comingSoon = true;

  for (const key of ["role", "client", "duration"]) {
    const v = text(p[key], `${where}: ${key}`, 150);
    if (v) out[key] = v;
  }
  const link = webUrl(p.link, `${where}: Live-Link`);
  if (link) out.link = link;

  const tools = list(p.tools, `${where}: Tools`, 30).map((t) => text(t, "Tool", 60)).filter(Boolean);
  if (tools.length) out.tools = [...new Set(tools)];

  const links = list(p.links, `${where}: Links`, 20)
    .map((l) => ({ label: text(l?.label, "Link-Name", 100), url: webUrl(l?.url, "Link") }))
    .filter((l) => l.url);
  if (links.length) out.links = links;

  const people = list(p.collaborators, `${where}: Beitragende`, 30)
    .map((c) =>
      typeof c === "string"
        ? text(c, "Name", 100)
        : { name: text(c?.name, "Name", 100), url: webUrl(c?.url, "Profil-Link") },
    )
    .map((c) => (typeof c === "object" && !c.url ? c.name : c))
    .filter((c) => (typeof c === "string" ? c : c.name));
  if (people.length) out.collaborators = people;

  const full = {};
  for (const key of ["overview", "challenge", "solution", "results"]) {
    full[key] = text(p.fullDescription?.[key], `${where}: ${key}`, 5000);
  }
  out.fullDescription = full;

  const images = list(p.additionalImages, `${where}: Galerie`, 100)
    .map((u) => asset(u, `${where}: Galeriebild`))
    .filter(Boolean);
  if (images.length) out.additionalImages = images;

  const videos = list(p.videos, `${where}: Videos`, 20)
    .map((v) => ({
      url: asset(v?.url, `${where}: Video`),
      title: text(v?.title, "Videotitel", 150),
      type: v?.type === "short" ? "short" : "normal",
    }))
    .filter((v) => v.url);
  if (videos.length) out.videos = videos;

  return out;
}

export function validateContent(input) {
  const keys = new Set();
  const categories = list(input?.categories, "Kategorien", 8).map((c) => {
    const key = slug(c?.key, "Kategorie-Adresse");
    if (RESERVED.includes(key)) fail(`"${key}" ist als Adresse reserviert`);
    if (keys.has(key)) fail(`Kategorie "${key}" gibt es doppelt`);
    keys.add(key);

    if (!/^#[0-9a-f]{6}$/i.test(c.color)) fail(`${key}: ungültige Farbe`);
    const ids = new Set();
    return {
      key,
      label: required(c.label, `${key}: Menüname`, 30),
      title: required(c.title, `${key}: Seitentitel`, 80),
      description: text(c.description, `${key}: Beschreibung`, 500),
      color: c.color.toLowerCase(),
      beanie: ["orange", "blue", "red", "green"].includes(c.beanie) ? c.beanie : "red",
      layout: c.layout === "gallery" ? "gallery" : "standard",
      visible: c.visible !== false,
      projects: list(c.projects, `${key}: Projekte`, 200).map((p) => {
        const clean = project(p ?? {}, `${c.label} / ${p?.title || "neues Projekt"}`);
        if (ids.has(clean.id)) fail(`${key}: Projekt-ID "${clean.id}" gibt es doppelt`);
        ids.add(clean.id);
        return clean;
      }),
    };
  });
  if (!categories.length) fail("Mindestens eine Kategorie ist nötig");

  const skills = list(input?.skills, "Skills", 60).map((s) => text(s, "Skill", 60)).filter(Boolean);
  return { categories, skills: [...new Set(skills)] };
}

/** Alle lokalen Dateien, auf die der Inhalt verweist (als "images/..."). */
export function localAssets(content) {
  const urls = content.categories.flatMap((c) =>
    c.projects.flatMap((p) => [
      p.imageUrl,
      ...(p.additionalImages ?? []),
      ...(p.videos ?? []).map((v) => v.url),
    ]),
  );
  return new Set(
    urls.filter((u) => u && !u.startsWith("https:")).map((u) => u.replace(/^(\.\.)?\//, "")),
  );
}
