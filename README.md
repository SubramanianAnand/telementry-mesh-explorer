# Telemetry Mesh — Architecture Explorer

An interactive React Flow explorer for the Observability Data Mesh Platform architecture:
Applications → OpenTelemetry SDKs → Collectors → Ingestion → Streaming Backbone →
Realtime Processing → Storage → Federated Query → Governance → Visualization/APIs/AI —
plus dedicated **SMB**, **Enterprise**, and **Data Mesh** views.

## Run it

```bash
npm install
npm run dev
```

Open the printed localhost URL. `npm run build` produces a static `dist/` you can host
anywhere (Vercel, Netlify, GitHub Pages, an S3 bucket, etc.) — handy if you want a live
demo link in the Medium post, not just screenshots.

## What's implemented

- **Four profiles** (top pill switcher): Platform Overview, SMB, Enterprise, Data Mesh.
  Switching re-renders the graph and re-fits the viewport.
- **Click-to-inspect side panel**: every node opens a right-hand panel with purpose,
  responsibilities, and the concrete tech (`ClickHouse`, `Kafka`, `Flink`, etc.),
  sourced straight from the architecture spec (`src/data/details.ts`).
- **Category legend + color coding**: ingest (cyan), streaming (violet), storage
  (green), governance (amber), security (rose), platform (slate) — matches the
  color scheme from the original design notes.
- **Search**: typing dims every node whose label doesn't match.
- **Animated edges**: a moving-dash "pulse" on every edge, standing in for telemetry
  flowing through the pipeline — the one deliberate motion effect, used consistently
  rather than scattered around the UI.
- **MiniMap + zoom controls** for larger graphs (Enterprise/Data Mesh).

## What's intentionally left as extension points

The original brainstorm (multi-level drill-down, e.g. clicking "Storage" to reveal
Hot/Warm/Cold as its own sub-graph, and a bottom sprint timeline that swaps the graph
by roadmap phase) is a natural v2. The data model already supports it — add a
`children` graph per node in `src/data/profiles.ts` and push it onto a small
navigation stack in `App.tsx` (`[overview, storage, storage>hot]`) with a breadcrumb
in the toolbar. Framer Motion for the panel/graph transitions is the next dependency
to reach for once you're happy with the static layouts.

## Project structure

```
src/
  App.tsx                 – wires canvas, toolbar, legend, side panel together
  index.css                – theme, React Flow overrides, pulse animation
  components/
    CustomNode.tsx          – category-colored node renderer
    Toolbar.tsx              – title, profile switcher, search
    Legend.tsx                – category color key
    SidePanel.tsx              – node detail drawer
  data/
    types.ts                    – Category / NodeDetail / ProfileMeta types
    details.ts                    – all node copy (purpose, responsibilities, tech)
    profiles.ts                     – node/edge graphs per profile (positions included)
```

## Design notes (for the "why" section of your Medium post)

- **Palette**: near-black `#0B0E14` canvas with a faint teal grid, so a live telemetry
  UI reads as an instrument panel rather than a marketing page. Category colors do
  real work (they're the legend), not decoration.
- **Type**: Space Grotesk for the display title (a platform name deserves a little
  personality), Inter for body copy, JetBrains Mono for anything that's actually data —
  category labels, tech tags — to visually separate "prose" from "system facts."
- **Signature motion**: the dashed pulse on edges is the one animation in the whole UI.
  It directly represents what the platform does (move telemetry through a pipeline),
  so it earns its place instead of being generic UI flourish.

## Suggested Medium outline

1. Why traditional observability architectures get complicated — motivation.
2. Design principles: OpenTelemetry-native, modular, progressively scalable,
   Kubernetes-first, vendor-neutral.
3. Walking the pipeline: ingestion → streaming → processing → storage → governance →
   visualization.
4. SMB → Enterprise → Data Mesh: one core platform, added complexity only when needed.
5. Building the explorer: why React Flow beat a static diagram, and the handful of
   interaction choices (profiles, click-to-inspect, search, the pulse) that did most
   of the explanatory work.
6. What's next: drill-down levels, the sprint timeline, Flink/Iceberg/Trino/AI phases.
