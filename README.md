# Garuda Mission Control — Preview Dashboard

A static local preview website for the Garuda Mission Control futuristic monitor dashboard. Built as a visual prototype **only** — this does not connect to or replace any production monitoring systems.

## Design

- **Theme**: Dark graphite / deep navy background with red-gold arc-reactor accents
- **Layout**: Fixed left sidebar (desktop), collapsible drawer (mobile)
- **Central Visual**: Animated arc-reactor with rotating rings and pulsing glow
- **Cards**: Hermes Health, Gateway, Website, Report Cron, Token Balance, Worker Radar, Memory Graph
- **Live Agent Activity**: Timeline with RUN / IDLE / PASS / WARN state indicators

All values are static sample/placeholder data — no live production connections.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Main page structure |
| `styles.css` | All styling (dark theme, animations, responsive) |
| `script.js` | Clock, sidebar toggle, activity feed, graph animation |

## How to Open

### Option 1 — Direct (no server)
Open `index.html` directly in any modern browser:
```
file:///D:/Hermes/Projects/garuda-mission-control-preview/index.html
```

### Option 2 — Local static server (recommended for full fidelity)

Using **Python 3** (if available):
```bash
cd D:/Hermes/Projects/garuda-mission-control-preview
python -m http.server 8080
```
Then open `http://localhost:8080` in a browser.

Using **Node.js** (if available):
```bash
npx serve D:/Hermes/Projects/garuda-mission-control-preview
```

Using **any static server** of your choice targeting the project directory.

## Notes

- This is a **static preview only**. No background services, no data polling, no production files were touched.
- No Marvel logos, copyrighted characters, or trademarked elements are used.
- Brand references use "Garuda Logistik" public name.
- The dashboard is not intended to be a live production monitor replacement.
