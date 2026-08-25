# 🌿 NordHerb

A bilingual plant guide for Finnish and Nordic nature.

This is a personal learning project where I combine nature, structured data and web development. The current version is a static web app built with HTML, CSS and JavaScript. It is online, works on mobile screens and keeps the core files available offline after the first visit.

🌐 [Open the live NordHerb app](https://shelovestechy.github.io/nord-herb/)

## What works now

- 140 plant entries in Finnish and English
- search by plant name and text content
- Finnish/English language switch
- plant detail view
- safety labels and a filter for toxic plants
- JSON-based plant data
- service worker for the core offline files
- fallback illustrations when a plant photo is missing
- a separate offline editor for maintaining the data

The photo collection is still very incomplete. Apparently plants refuse to follow a software release schedule.

## Important safety note

NordHerb is an educational learning project. It is not a medical guide and it must not be used as the only source for identifying, collecting or consuming a plant.

Some entries include traditional uses and early research notes that still need a proper source review. Always verify a plant with an authoritative source or a qualified expert. Do not eat or use a plant based only on information in this app.

## Why I am building this

I wanted to build something around a subject that genuinely interests me outside IT. The project has become a useful way to practise:

- working with a larger JSON data set
- keeping Finnish and English content together
- search and filtering logic
- responsive user interface design
- offline web application basics
- thinking about warnings and uncertain information

The last point became much bigger than I expected. A green leaf is not automatically a friendly leaf.

## Technical overview

The published version does not use React Native or a backend. It is intentionally simple:

```text
index.html             application page
styles.css             responsive layout and visual design
app.js                 data loading, search, language and detail views
data/herbs.json        bilingual plant data
service-worker.js      offline cache for core files
manifest.webmanifest   installable web app metadata
tools/                 Herb Editor Lite and older editor experiments
```

Plant data stays in JSON for now. SQLite or another storage option may make sense later, but 140 plants do not need an enterprise database meeting just yet.

## Herb Editor Lite

The repository includes a small offline editor I use for the plant data. It can add and edit bilingual entries, recipes, safety notes and other fields before the JSON is moved into the app.

The editor is a working helper tool, but it also contains older experiments. The public web app in the repository root is the part I currently maintain first.

## Current status

The web app is working and published. The project is still in development.

Current work is mainly about:

- collecting and checking image material
- reviewing safety wording
- improving source documentation
- making safety categories more consistent
- testing offline behaviour on different devices

Possible later ideas include personal notes, favourites, recipes and better regional filtering. Image recognition is only an idea at this point, not a feature.

## Run locally

The app loads its data with `fetch`, so opening `index.html` directly may not work in every browser. Start a small local web server in the repository folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Project notes

[PROJECT_JOURNAL.md](./PROJECT_JOURNAL.md) contains my less polished design notes and learning reflections. I keep it because real projects rarely develop in a perfectly straight line.

## Licence

The repository is shared publicly as a portfolio and learning project. The code, text, data and images are all rights reserved unless a file says otherwise. See [LICENSE](./LICENSE).
