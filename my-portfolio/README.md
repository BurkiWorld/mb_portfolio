# Portfolio von Marco Burkhardt

React-, TypeScript- und Vite-Projekt.

## Voraussetzungen

- [Node.js](https://nodejs.org/) (inklusive npm)
- Empfohlen: Node.js 20 oder neuer

## Projekt lokal starten

1. In den Projektordner wechseln:

```bash
cd my-portfolio
```

2. Abhängigkeiten installieren:

```bash
npm install
```

3. Entwicklungsserver starten:

```bash
npm run dev
```

Im Terminal wird die lokale URL ausgegeben, normalerweise:

```text
http://localhost:5173
```

Die Seite wird im Browser unter dieser Adresse geöffnet.

## Auf GitHub Pages veröffentlichen

Der GitHub-Actions-Workflow baut die App bei jedem Push auf `main` und veröffentlicht
den Inhalt von `dist`. Nach erfolgreichem Lauf ist die Seite unter
<https://burkiworld.github.io/mb_portfolio/> erreichbar. Den Status findest du im
Repository unter **Actions**.

## Weitere Befehle

```bash
npm run build    # Produktionsversion erstellen
npm run preview  # Produktionsversion lokal testen
npm run lint     # Code mit ESLint prüfen
```
