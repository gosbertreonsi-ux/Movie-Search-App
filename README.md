# Movie Search

Browser fetches OMDb search results and details by IMDb ID. No local database.

## Architecture and data flow

```mermaid
flowchart LR
N0["Search input"] --> N1["OMDb search API"] --> N2["movie cards"] --> N3["OMDb detail API"] --> N4["modal"]
```

## Actual root structure

```text
Movie-Search-App/
├── index.html
├── script.js
├── style.css
├── leoMovie.png
├── movie.png
├── .vscode/
└── README.md
```

HTML, CSS and vanilla JavaScript; no package installation required. Nested configuration directory contents, if present, were not inspected.

## Run locally

From the repository folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000/index.html. No verified public deployment URL.

## Engineering and security findings

Hardcoded provider key in browser source: rotate it and move requests behind a protected proxy. Encode query parameters, handle network errors, avoid innerHTML for external data and add accessible modal controls.

## Verification and deployment

Test primary interactions, error handling, keyboard navigation and responsive layout before static hosting. Capture genuine screenshots after running. No runtime tests or screenshots were produced in this source review; application code remains unchanged.
