# Portfolio CMS

Kleines Backend mit Login, um Projekte, Menü und Skills der Webseite zu bearbeiten.
Ohne externe Pakete – nur Node.js ab Version 22.9.

**Wie es funktioniert:** Die Webseite bleibt statisch auf GitHub Pages. Das CMS läuft
separat (auf deinem Computer oder bei einem Hoster) und schreibt Änderungen in
`my-portfolio/src/content/site.json`. Bilder landen in `my-portfolio/public/images/`.
Im GitHub-Modus wird daraus ein Commit, und die bestehende GitHub Action baut die Seite neu.

## Einrichten (auf deinem Computer)

```bash
cd cms
npm run setup-password   # erstellt cms/.env mit Passwort-Hash
npm start                # http://localhost:8787
```

Benutzername ist `ADMIN_USER` aus der `.env` (Standard: `marco`).

Zu Beginn steht `STORAGE=local`: Änderungen landen nur in deinem Ordner. Mit
`npm run dev` in `my-portfolio` siehst du sie sofort; veröffentlicht wird erst,
wenn du selbst committest und pushst.

## Direkt veröffentlichen (GitHub-Modus)

1. GitHub → Settings → Developer settings → **Fine-grained tokens** → Generate new token
   - Repository access: **Only select repositories** → `mb_portfolio`
   - Permissions: **Contents → Read and write** (sonst nichts)
   - Ablaufdatum setzen
2. In `cms/.env`: `STORAGE=github` und `GITHUB_TOKEN=...`
3. `npm start` neu starten

Danach vor lokalem Weiterarbeiten immer `git pull`.

## Online stellen (optional, um von überall einzuloggen)

Bei einem Node-Hoster (z.B. Render, Railway, eigener Server):

- Root-Verzeichnis `cms`, Startbefehl `npm start`
- Die Werte aus `.env` als Umgebungsvariablen beim Hoster eintragen (Datei nicht hochladen)
- `STORAGE=github`, `HOST=0.0.0.0`, `TRUST_PROXY=1` (nur hinter einem Proxy),
  `PUBLIC_ORIGIN=https://deine-cms-adresse`
- Nur **eine** Instanz betreiben (Sitzungen liegen im Arbeitsspeicher)

## Sicherheit

- `.env` ist in `.gitignore`; im Repo liegt nur `.env.example` ohne Werte
- Passwort nur als scrypt-Hash, Token bleibt auf dem Server
- Cookie `HttpOnly` + `SameSite=Strict`, über HTTPS zusätzlich `Secure`
- Sperre nach 5 Fehlversuchen für 15 Minuten
- Herkunftsprüfung (CSRF), strenge Content-Security-Policy
- Uploads nur JPG, PNG, WebP, MP4 (am Dateiinhalt geprüft), Dateiname vom Server
- Fotos werden im Browser auf max. 2400 px verkleinert, GPS-Daten dabei entfernt

Falls das Token oder Passwort je bekannt wird: Token auf GitHub löschen, neues
Passwort setzen und das CMS neu starten.

## Gut zu wissen

- Alles im Repo ist öffentlich, auch hochgeladene Bilder und «unsichtbare» Kategorien.
- Entfernte Bilder bleiben als Datei im Repo (und in der Git-Geschichte).
- Die Texte auf «Über mich» (ausser Skills) und «Kontakt» sind noch im Code.

## Tests

```bash
npm test
```
