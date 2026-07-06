# My Garage Diagnostics

Personal single-page web app for car diagnostics and reference — built for a **1992 Corvette C4 (LT1 / 6-speed)** and **1997 Ford F-250 HD 4x4 (460 / 5-speed)**.

## Features

- Dark technical theme, responsive layout (desktop + mobile)
- Dashboard with quick links to both vehicles
- **Interactive SVG engine bay diagram** for the Corvette C4 LT1 (12 clickable hotspots)
- Part detail panels: common issues, DIY steps, specs, forum links
- Global fuzzy search (symptoms + parts) with hotspot highlighting
- Maintenance log (localStorage, photo upload placeholder)

## Quick Start

```bash
cd "C:\Users\Josh Klump\Documents\my-garage-diagnostics"
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Project Structure

```
src/
├── data/                  # JSON vehicle data (parts, diagrams, symptoms)
│   ├── corvette/
│   └── f250/
├── components/
│   ├── layout/            # AppShell, Sidebar, Header
│   ├── explorer/          # InteractiveDiagram, PartDetailPanel, SVG diagrams
│   ├── vehicle/           # VehiclePage, DiagramTabs
│   ├── search/            # SearchBar, SearchResults
│   ├── maintenance/       # Log form and entries
│   └── dashboard/
├── hooks/                 # useMaintenanceLog, useSearch, useMediaQuery
├── context/               # SearchProvider (global search state)
├── pages/                 # Route-level page wrappers
└── types/                 # TypeScript interfaces
```

## Adding a New Part (Corvette Engine Bay Example)

### 1. Add part data

Edit `src/data/corvette/parts.json`:

```json
{
  "id": "lt1-new-part",
  "vehicleId": "corvette-c4",
  "name": "Part Name",
  "description": "...",
  "commonIssues": ["..."],
  "diagnosticSteps": ["..."],
  "maintenanceTips": ["..."],
  "specs": [{ "label": "Torque", "value": "XX lb-ft" }],
  "resources": [{ "title": "Forum Thread", "url": "https://..." }],
  "tags": ["search", "keywords"]
}
```

### 2. Add hotspot coordinates

Edit `src/data/corvette/diagrams.json` under the `engine-bay` diagram:

```json
{
  "partId": "lt1-new-part",
  "shape": "rect",
  "coords": [38, 52, 12, 14],
  "labelPosition": { "x": 44, "y": 50 }
}
```

Coords are **percentages** (0–100) of the 800×600 SVG viewBox: `[x%, y%, width%, height%]` for rects, `[x%, y%, radius%]` for circles.

### 3. (Optional) Add symptom mapping

Edit `src/data/corvette/symptoms.json`:

```json
{
  "query": "symptom description",
  "partIds": ["lt1-new-part"],
  "vehicleId": "corvette-c4"
}
```

### 4. Draw the part on the SVG (optional visual)

Edit `src/components/explorer/diagrams/CorvetteEngineBay.tsx` to add a labeled shape at the matching location.

## Adding a New Diagram View

1. Create `src/components/explorer/diagrams/YourDiagram.tsx` (SVG component)
2. Register it in `InteractiveDiagram.tsx` → `diagramComponents` map
3. Add entry in `diagrams.json` with `"available": true` and hotspots
4. Set `"component": "YourDiagram"` (must match the map key)

## Tech Stack

- React 19 + Vite 6 + TypeScript
- Tailwind CSS v4
- React Router v7
- Fuse.js (search)
- Lucide React (icons)

## Future Expansion

- **Photo overlays**: Replace SVG background with `<image>` + same percentage hotspots
- **Three.js**: Add `components/explorer/three/` and swap `InteractiveDiagram` internals
- **Backend**: Move maintenance log to an API; JSON → CMS or database
- **Photo upload**: Wire `LogEntryForm` file input to local or cloud storage