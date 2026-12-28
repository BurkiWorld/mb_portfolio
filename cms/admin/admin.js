// Bewusst ohne innerHTML: Inhalte landen immer als Text im DOM.
const app = document.getElementById("app");
let content, revision, previewBase;
let dirty = false;
let view = { tab: "projects", category: 0, project: null };
const localPreviews = new Map(); // hochgeladen, aber noch nicht gespeichert

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else if (key in el) el[key] = value;
    else el.setAttribute(key, value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

let toastTimer;
function toast(message, isError = false) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.className = isError ? "show error" : "show";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = ""), isError ? 8000 : 4000);
}

async function api(path, options = {}) {
  const res = await fetch(path, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && path !== "/api/login") showLogin();
    throw new Error(data.error || `Fehler ${res.status}`);
  }
  return data;
}

function changed() {
  dirty = true;
  const button = document.getElementById("save");
  if (button) button.disabled = false;
}
addEventListener("beforeunload", (e) => dirty && e.preventDefault());

// ---------- Formularbausteine ----------

function field(label, obj, key, { type = "input", ...props } = {}) {
  const input = h(type, {
    ...props,
    value: obj[key] ?? "",
    oninput: () => {
      obj[key] = input.value;
      changed();
    },
  });
  return h("label", {}, label, input);
}

function select(label, obj, key, options, rerender = false) {
  const input = h(
    "select",
    {
      onchange: () => {
        obj[key] = input.value;
        changed();
        if (rerender) render();
      },
    },
    options.map(([value, text]) => h("option", { value }, text)),
  );
  input.value = obj[key];
  return h("label", {}, label, input);
}

/** Textfeld, dessen Zeilen in eine Liste umgewandelt werden. */
function lines(label, obj, key, format, parse, separator = "\n") {
  const input = h(separator === "\n" ? "textarea" : "input", {
    value: (obj[key] ?? []).map(format).join(separator),
    oninput: () => {
      obj[key] = input.value.split(separator.trim() || "\n").map((v) => v.trim()).filter(Boolean).map(parse);
      changed();
    },
  });
  return h("label", {}, label, input);
}

const pair = (first, second) => (line) => {
  const i = line.lastIndexOf("|");
  return i < 0 ? { [first]: line, [second]: "" } : { [first]: line.slice(0, i).trim(), [second]: line.slice(i + 1).trim() };
};

function move(array, index, step) {
  const target = index + step;
  if (target < 0 || target >= array.length) return;
  [array[index], array[target]] = [array[target], array[index]];
  changed();
  render();
}

const orderButtons = (array, i) => [
  h("button", { type: "button", title: "nach oben", onclick: () => move(array, i, -1), disabled: i === 0 }, "↑"),
  h("button", { type: "button", title: "nach unten", onclick: () => move(array, i, 1), disabled: i === array.length - 1 }, "↓"),
];

const removeButton = (question, action) =>
  h("button", {
    type: "button",
    className: "danger",
    onclick: () => {
      if (!confirm(question)) return;
      action();
      changed();
      render();
    },
  }, "Entfernen");

// ---------- Dateien ----------

const preview = (url) =>
  localPreviews.get(url) ?? (url.startsWith("https:") ? url : previewBase + encodeURI(url.replace(/^(\.\.)?\//, "")));

/** Verkleinert Fotos im Browser. Entfernt dabei auch Metadaten wie den GPS-Standort. */
async function shrink(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = h("canvas", { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const type = file.type === "image/jpeg" ? "image/jpeg" : "image/png";
  return new Promise((resolve) => canvas.toBlob(resolve, type, 0.85));
}

function uploader(label, project, accept, onUrl, multiple = false) {
  const input = h("input", {
    type: "file",
    accept,
    multiple,
    onchange: async () => {
      try {
        for (const file of input.files) {
          toast(`Lade ${file.name} hoch …`);
          const body = await shrink(file);
          const { url } = await api(`/api/upload?project=${encodeURIComponent(project.id)}`, {
            method: "POST",
            body,
          });
          localPreviews.set(url, URL.createObjectURL(body));
          onUrl(url);
          changed();
        }
        toast("Hochgeladen. Noch speichern, damit es online geht.");
      } catch (error) {
        toast(error.message, true);
      }
      render();
    },
  });
  return h("label", { className: "file" }, label, input);
}

const IMAGES = "image/jpeg,image/png,image/webp";

// ---------- Ansichten ----------

function projectList() {
  const category = content.categories[view.category];
  return [
    h("div", { className: "row" },
      content.categories.map((c, i) =>
        h("button", { className: i === view.category ? "active" : "", onclick: () => { view.category = i; render(); } }, c.label))),
    h("p", { className: "hint" }, "Reihenfolge hier = Reihenfolge auf der Webseite."),
    category.projects.map((p, i) =>
      h("div", { className: "card row" },
        p.imageUrl ? h("img", { className: "thumb", src: preview(p.imageUrl), alt: "" }) : null,
        h("div", { className: "grow" }, h("h2", {}, p.title || "(ohne Titel)"), h("div", { className: "hint" }, p.comingSoon ? "Platzhalter «coming soon»" : p.date)),
        orderButtons(category.projects, i),
        h("button", { onclick: () => { view.project = i; render(); scrollTo(0, 0); } }, "Bearbeiten"),
        removeButton(`«${p.title}» wirklich entfernen?`, () => category.projects.splice(i, 1)))),
    h("button", {
      className: "primary",
      onclick: () => {
        category.projects.unshift({ id: `projekt-${Date.now().toString(36)}`, title: "Neues Projekt", description: "", imageUrl: "", date: "", category: "", fullDescription: {} });
        view.project = 0;
        changed();
        render();
      },
    }, "+ Neues Projekt"),
  ];
}

function projectForm() {
  const category = content.categories[view.category];
  const p = category.projects[view.project];
  p.fullDescription ??= {};
  p.additionalImages ??= [];
  p.videos ??= [];
  const back = () => { view.project = null; render(); };

  return [
    h("button", { onclick: back }, "← Zurück zur Liste"),
    h("div", { className: "card" },
      field("Titel", p, "title"),
      field("ID (Teil der Webadresse: a-z, 0-9, Bindestrich)", p, "id"),
      field("Kurzbeschreibung", p, "description", { type: "textarea" }),
      h("div", { className: "row" },
        h("div", { className: "grow" }, field("Datum", p, "date", { placeholder: "Dezember 2026" })),
        h("div", { className: "grow" }, field("Art", p, "category", { placeholder: "Portrait Fotografie" }))),
      h("label", {}, h("input", { type: "checkbox", checked: p.comingSoon === true, onchange: (e) => { p.comingSoon = e.target.checked; changed(); } }), "Nur Platzhalter «coming soon» (nicht anklickbar)")),
    h("div", { className: "card" },
      h("h2", {}, "Titelbild"),
      p.imageUrl ? h("img", { className: "thumb", src: preview(p.imageUrl), alt: "" }) : h("p", { className: "hint" }, "Noch kein Bild"),
      h("div", {}, uploader(p.imageUrl ? "Ersetzen …" : "Bild wählen …", p, IMAGES, (url) => (p.imageUrl = url)))),
    h("div", { className: "card" },
      h("h2", {}, "Galerie"),
      p.additionalImages.map((url, i) =>
        h("div", { className: "row" },
          h("img", { className: "thumb", src: preview(url), alt: "" }),
          h("span", { className: "grow" }),
          orderButtons(p.additionalImages, i),
          removeButton("Bild aus der Galerie entfernen?", () => p.additionalImages.splice(i, 1)))),
      uploader("+ Bilder hinzufügen …", p, IMAGES, (url) => p.additionalImages.push(url), true)),
    category.layout === "standard" && h("div", { className: "card" },
      h("h2", {}, "Videos"),
      h("p", { className: "hint" }, "MP4 bis 40 MB hochladen oder eine https-Einbettungsadresse eintragen."),
      p.videos.map((v, i) =>
        h("div", { className: "row" },
          h("div", { className: "grow" }, field("Titel", v, "title"), field("Adresse", v, "url")),
          select("Format", v, "type", [["normal", "quer"], ["short", "hoch"]]),
          orderButtons(p.videos, i),
          removeButton("Video entfernen?", () => p.videos.splice(i, 1)))),
      h("div", { className: "row" },
        uploader("+ MP4 hochladen …", p, "video/mp4", (url) => p.videos.push({ url, title: "", type: "normal" })),
        h("button", { onclick: () => { p.videos.push({ url: "", title: "", type: "normal" }); render(); } }, "+ Link"))),
    h("div", { className: "card" },
      h("h2", {}, "Texte"),
      field(category.layout === "gallery" ? "Die Story" : "Projekt Übersicht", p.fullDescription, "overview", { type: "textarea", rows: 6 }),
      category.layout === "standard" && [
        field("Die Herausforderung", p.fullDescription, "challenge", { type: "textarea" }),
        field("Die Lösung", p.fullDescription, "solution", { type: "textarea" }),
        field("Die Ergebnisse", p.fullDescription, "results", { type: "textarea" }),
      ]),
    h("div", { className: "card" },
      h("h2", {}, "Details"),
      lines("Tools (mit Komma trennen)", p, "tools", (t) => t, (t) => t, ", "),
      field("Meine Rolle", p, "role"),
      field("Kunde", p, "client"),
      field("Dauer", p, "duration"),
      field("Live-Link (https://…)", p, "link"),
      lines("Weitere Links, je Zeile: Name | https://…", p, "links", (l) => `${l.label} | ${l.url}`, pair("label", "url")),
      lines("Beitragende, je Zeile: Name | https://… (Link optional)", p, "collaborators",
        (c) => (typeof c === "string" ? c : `${c.name} | ${c.url}`), pair("name", "url"))),
    h("button", { onclick: back }, "← Zurück zur Liste"),
  ];
}

function menuEditor() {
  const list = content.categories;
  return [
    h("p", { className: "hint" }, "Die Reihenfolge hier ist die Reihenfolge in der Menüleiste. «Über mich» und «Kontakt» bleiben fix am Ende."),
    list.map((c, i) =>
      h("div", { className: "card" },
        h("div", { className: "row" },
          h("h2", { className: "grow" }, `${c.label}  ·  /${c.key}`),
          orderButtons(list, i),
          removeButton(`Kategorie «${c.label}» samt ${c.projects.length} Projekt(en) löschen? Zum Ausblenden reicht es, «sichtbar» abzuwählen.`, () => {
            list.splice(i, 1);
            view.category = 0;
          })),
        h("label", {}, h("input", { type: "checkbox", checked: c.visible !== false, onchange: (e) => { c.visible = e.target.checked; changed(); } }), "sichtbar"),
        field("Name im Menü", c, "label"),
        field("Überschrift der Seite", c, "title"),
        field("Beschreibung", c, "description", { type: "textarea" }),
        h("div", { className: "row" },
          field("Farbe", c, "color", { type: "input", inputMode: "text", placeholder: "#3b82f6" }),
          h("input", { type: "color", value: c.color, oninput: (e) => { c.color = e.target.value; changed(); }, onchange: render }),
          select("Beanie beim Darüberfahren", c, "beanie", [["orange", "Orange"], ["blue", "Blau"], ["red", "Rot"], ["green", "Grün"]]),
          select("Projekt-Layout", c, "layout", [["standard", "Projekt mit Text"], ["gallery", "Fotogalerie"]])))),
    h("button", {
      className: "primary",
      onclick: () => {
        const label = prompt("Name im Menü:")?.trim();
        if (!label) return;
        const key = label.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        if (!key || list.some((c) => c.key === key)) return toast("Diese Adresse gibt es schon oder ist leer.", true);
        list.push({ key, label, title: label, description: "", color: "#891814", beanie: "red", layout: "standard", visible: true, projects: [] });
        changed();
        render();
      },
    }, "+ Neuer Menüpunkt"),
  ];
}

function skillsEditor() {
  return h("div", { className: "card" },
    lines("Skills auf der «Über mich»-Seite, einer pro Zeile", content, "skills", (s) => s, (s) => s));
}

async function save(button) {
  button.disabled = true;
  try {
    toast("Speichere …");
    const data = await api("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, revision }),
    });
    ({ content, revision } = data);
    dirty = false;
    toast("Gespeichert. Mit GitHub ist die Änderung in ein paar Minuten online.");
    render();
  } catch (error) {
    button.disabled = false;
    toast(error.message, true);
  }
}

function render() {
  if (!content) return;
  view.category = Math.min(view.category, content.categories.length - 1);
  const tab = (id, text) =>
    h("button", { className: view.tab === id ? "active" : "", onclick: () => { view.tab = id; view.project = null; render(); } }, text);
  const body = view.tab === "menu" ? menuEditor() : view.tab === "skills" ? skillsEditor() : view.project === null ? projectList() : projectForm();
  const y = scrollY;
  app.replaceChildren(
    h("header", {},
      h("strong", {}, "Portfolio CMS"),
      tab("projects", "Projekte"), tab("menu", "Menü"), tab("skills", "Skills"),
      h("span", { className: "spacer" }),
      h("button", { id: "save", className: "primary", disabled: !dirty, onclick: (e) => save(e.currentTarget) }, "Speichern & veröffentlichen"),
      h("button", {
        onclick: async () => {
          if (dirty && !confirm("Nicht gespeicherte Änderungen verwerfen?")) return;
          await api("/api/logout", { method: "POST" }).catch(() => {});
          dirty = false;
          content = undefined;
          showLogin();
        },
      }, "Abmelden")),
    h("main", {}, body),
  );
  scrollTo(0, y);
}

async function load() {
  // Nach abgelaufener Sitzung bleiben ungespeicherte Änderungen erhalten
  if (!(dirty && content)) ({ content, revision, previewBase } = await api("/api/content"));
  render();
}

function showLogin() {
  const user = h("input", { autocomplete: "username", required: true });
  const password = h("input", { type: "password", autocomplete: "current-password", required: true });
  app.replaceChildren(
    h("form", {
      className: "card login",
      onsubmit: async (e) => {
        e.preventDefault();
        try {
          await api("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user: user.value, password: password.value }),
          });
          await load();
        } catch (error) {
          toast(error.message, true);
        }
      },
    },
    h("h1", {}, "Anmelden"),
    h("label", {}, "Benutzername", user),
    h("label", {}, "Passwort", password),
    h("button", { className: "primary" }, "Login")),
  );
}

load().catch((error) => {
  showLogin();
  if (error.message !== "Nicht angemeldet") toast(error.message, true);
});
