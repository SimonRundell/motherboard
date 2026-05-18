# Hardware Labeller

[![Licence: CC BY-NC-SA 4.0](https://img.shields.io/badge/Licence-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

---

![screenshot](screenshot.png)

---

## Overview

**Hardware Labeller** is a browser-based educational drag-and-drop activity for
students studying T-Level Digital (Level 3). It covers the hardware components
specified in **Learning Outcome 7.1.2** of the T-Level Digital curriculum and
is designed for classroom or independent self-study use.

Students progress through three sequential phases:

1. **Learn** — A slide carousel covering twelve hardware topics, each with a
   summary, bullet-point facts, an optional accordion of sub-categories, and a
   memorable analogy (the "hook").
2. **Label** — Three drag-and-drop SVG diagrams (Inside the PC, External
   Peripherals, Storage Devices) on which students place labels onto hotspot
   markers. Distractor labels are included in each bank to increase challenge.
3. **Results** — A scored summary showing total correct / total hotspots with
   a percentage, a performance band message, and a collapsible per-scene
   breakdown with green/red/amber rows for correct, wrong, and unanswered
   hotspots.

There is no login, no back-end, and no data collection. Everything runs
entirely in the browser.

---

## Features

- Twelve teaching slides covering all T-Level Digital LO 7.1.2 hardware topics.
- Expandable accordion subsidiary points for multi-faceted topics (CPU
  performance factors, RAM vs ROM, storage types, cooling systems, NICs).
- Three drag-and-drop SVG scenes with a combined 20 hotspots and distractor
  labels to prevent guessing.
- Dark mode by default, switchable to light mode via a header toggle. Preference
  is persisted in `localStorage`.
- Zero dependencies beyond React 18 — no login, no server, no tracking.
- Keyboard navigation in the Learn phase (arrow keys advance/retreat slides).
- Scored results with four performance band messages and colour-coded feedback
  rows.

---

## Getting Started

### Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later (bundled with Node 18+)

### Installation

```bash
git clone https://github.com/your-org/hardware-labeller.git
cd hardware-labeller
npm install
```

### Development

```bash
npm run dev
```

Vite will start a dev server (default: `http://localhost:5173`). The browser
auto-reloads on file changes.

### Production Build

```bash
npm run build
```

Output is written to `dist/`. The folder contains:

```
dist/
  index.html          # The SPA shell
  assets/
    index-[hash].js   # Bundled React app
    index-[hash].css  # Bundled styles
```

#### Apache SPA deployment note

Because this is a Single Page Application (no sub-routes that need server
rendering), you need an `.htaccess` file in the deployment directory to
redirect all requests back to `index.html`:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

Without this, a hard refresh on any path other than `/` will return a 404.

---

## Project Structure

```
hardware-labeller/
├── public/                     # Static assets served as-is
├── src/
│   ├── main.jsx                # React entry point — mounts <App> into #root
│   ├── App.jsx                 # Root component: phase state, placements, theme
│   ├── App.css                 # Global stylesheet — CSS variables + BEM classes
│   │
│   ├── data/
│   │   ├── learnSlides.js      # Array of 12 LearnSlide objects for the carousel
│   │   └── scenes.js           # Array of 3 Scene objects for the label phase
│   │
│   ├── components/
│   │   ├── LearnPhase/
│   │   │   ├── LearnPhase.jsx  # Carousel controller + keyboard navigation
│   │   │   └── SlideCard.jsx   # Single slide card with accordion sub-points
│   │   │
│   │   ├── LabelPhase/
│   │   │   ├── LabelPhase.jsx     # Scene tabs, label bank derivation, submit button
│   │   │   ├── SceneView.jsx      # SVG wrapper + hotspot overlay
│   │   │   ├── HotspotMarker.jsx  # Drop target circle (empty or filled)
│   │   │   ├── LabelBank.jsx      # Horizontal strip of unplaced label chips
│   │   │   └── DraggableLabel.jsx # Individual draggable label chip
│   │   │
│   │   ├── ResultsPhase/
│   │   │   └── ResultsPhase.jsx   # Scoring, band message, per-scene breakdown
│   │   │
│   │   └── scenes/
│   │       ├── MotherboardSVG.jsx  # SVG: ATX motherboard schematic
│   │       ├── PeripheralsSVG.jsx  # SVG: desktop peripherals desk setup
│   │       └── StorageSVG.jsx      # SVG: four storage device types
│   │
├── index.html                  # Vite HTML template — contains <div id="root">
├── vite.config.js              # Vite configuration (base path, React plugin)
├── package.json
├── README.md
└── LICENSE
```

---

## Data Files

### `src/data/learnSlides.js`

Exports `learnSlides`, an array of `LearnSlide` objects. Each object has:

| Field              | Type                     | Description                                         |
|--------------------|--------------------------|-----------------------------------------------------|
| `id`               | `string`                 | Unique kebab-case identifier                        |
| `title`            | `string`                 | Slide heading                                       |
| `icon`             | `string`                 | Emoji icon shown in the card header                 |
| `category`         | `string`                 | Topic badge (e.g. `'Processing'`)                   |
| `summary`          | `string`                 | One- or two-sentence overview                       |
| `facts`            | `string[]`               | Flat bullet-point list (may be empty)               |
| `hook`             | `string`                 | Memorable analogy at the foot of the card           |
| `subsidiaryPoints` | `SubsidiaryPoint[]|null` | Accordion rows for multi-category topics, or `null` |

`SubsidiaryPoint` shape:

```js
{ label: string, icon: string, detail: string }
```

Example snippet:

```js
{
  id: 'processors',
  title: 'The CPU & Its Features',
  icon: '⚡',
  category: 'Processing',
  summary: 'The CPU carries out program instructions using the Fetch–Decode–Execute cycle.',
  facts: [],
  hook: 'Think of cores as chefs, clock speed as how fast each chef works...',
  subsidiaryPoints: [
    { label: 'Cores',        icon: '🔢', detail: 'Each core is an independent processing unit...' },
    { label: 'Clock Speed',  icon: '⏱',  detail: 'Measured in GHz...' },
    { label: 'Cache Memory', icon: '📦', detail: 'Ultra-fast SRAM built directly into the CPU die...' },
  ],
}
```

### `src/data/scenes.js`

Exports `scenes`, an array of three `Scene` objects. Each object has:

| Field           | Type        | Description                                                     |
|-----------------|-------------|-----------------------------------------------------------------|
| `id`            | `string`    | Unique kebab-case scene identifier                              |
| `title`         | `string`    | Tab label and Results section heading                           |
| `description`   | `string`    | Instruction text shown above the diagram                        |
| `svgComponent`  | `string`    | Name of the SVG React component (key in SceneView's `svgMap`)   |
| `viewBoxWidth`  | `number`    | SVG viewBox width — used to convert `cx` to a `%` CSS left value |
| `viewBoxHeight` | `number`    | SVG viewBox height — used to convert `cy` to a `%` CSS top value |
| `hotspots`      | `Hotspot[]` | Drop-target definitions                                         |
| `labels`        | `Label[]`   | Full label pool including distractor labels                     |

`Hotspot` shape:

```js
{ id: string, correctLabelId: string, cx: number, cy: number, hint: string }
```

`Label` shape:

```js
{ id: string, text: string }
```

Example snippet (abridged):

```js
{
  id: 'motherboard',
  title: 'Scene 1: Inside the PC',
  svgComponent: 'MotherboardSVG',
  viewBoxWidth: 900,
  viewBoxHeight: 580,
  hotspots: [
    { id: 'hs-cpu', correctLabelId: 'lbl-cpu', cx: 210, cy: 230, hint: 'The main processor' },
    // ...8 more hotspots
  ],
  labels: [
    { id: 'lbl-cpu', text: 'CPU (Processor)' },
    { id: 'lbl-d1',  text: 'Sound Card' },  // distractor
    // ...
  ],
}
```

---

## Drag and Drop Architecture

The app uses **native HTML5 drag-and-drop** — no third-party library.

### How it works

1. **DraggableLabel** sets `e.dataTransfer.setData('labelId', label.id)` on
   `dragstart`. The element gets a `dragging` CSS class for visual feedback.

2. **HotspotMarker** handles `dragover` (calls `preventDefault` to allow the
   drop), `dragleave` (clears hover highlight), and `drop` (reads `labelId`
   from the data transfer and calls `onDrop(labelId)`).

3. **LabelBank** is also a drop target so that labels dragged back from hotspots
   land visually in the bank. However, the state update happens *on dragstart*
   in HotspotMarker (via `onRemove()`), not on drop — so the label reappears
   in the bank as soon as the drag begins, and the bank's drop handler is a
   no-op that only prevents the browser's cancel animation.

### Placement state shape

All placements are stored in a single nested object in `App`:

```js
// { [sceneId]: { [hotspotId]: labelId } }
{
  motherboard: {
    'hs-cpu': 'lbl-cpu',
    'hs-ram': 'lbl-ram',
  },
  peripherals: {},
  storage: {},
}
```

### Deriving available labels

`LabelPhase` derives the bank labels reactively:

```js
const placedLabelIds = new Set(Object.values(scenePlacements));
const availableLabels = currentScene.labels.filter(l => !placedLabelIds.has(l.id));
```

This means the bank is always consistent with the current placements state —
no separate "bank state" exists.

---

## Theming

### CSS custom properties

All colours are defined as CSS custom properties on `:root` (dark mode) and
overridden on `.app.light` (light mode). No hardcoded colours exist in
component styles — every colour references a variable such as `var(--accent)`
or `var(--bg-card)`.

### Dark / light mode toggle

The `theme` state in `App` is either `'dark'` or `'light'`. The root `<div>`
gets the class `app` (dark) or `app light` (light). The CSS cascade means the
`.app.light` variable overrides automatically apply.

The preference is persisted to `localStorage` under the key `'hl-theme'` and
read back on first render via a lazy state initialiser:

```js
const [theme, setTheme] = useState(() => localStorage.getItem('hl-theme') || 'dark');
```

### SVG filter in light mode

The SVG diagram components use a dark PCB colour scheme. Rather than
maintaining separate light-mode SVGs, `App.css` applies a CSS filter to the
SVG wrapper in light mode:

```css
.app.light .scene-view__svg-wrap {
  filter: invert(1) hue-rotate(180deg) brightness(0.92) saturate(1.2);
}
```

This inverts the dark colours to light equivalents and then corrects the hue
shift introduced by the inversion step.

---

## Deployment

The app targets **Hostinger** shared hosting at
[toolsforteaching.co.uk](https://toolsforteaching.co.uk), deployed under
a subdirectory.

### Vite base path

If deploying to a subdirectory (e.g. `/hardware-labeller/`), set the `base`
option in `vite.config.js`:

```js
export default defineConfig({
  base: '/hardware-labeller/',
  plugins: [react()],
})
```

For root-path deployment (`/`), keep `base: '/'` (the current setting).

### Apache `.htaccess`

Place this file in the deployment directory alongside `index.html`:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

---

## Curriculum Alignment

T-Level Digital — Core — **Learning Outcome 7.1.2**: Understand types and
uses of hardware components.

| Topic covered in the app                        | Curriculum area              |
|-------------------------------------------------|------------------------------|
| Input devices (keyboard, mouse, barcode scanner)| Input / Output peripherals   |
| Output devices (VDU, speakers)                  | Input / Output peripherals   |
| CPU — cores, clock speed, cache                 | Processing components        |
| RAM and ROM                                     | Main memory                  |
| Secondary storage (HDD, SSD, NVMe, DVD-ROM)     | Storage devices              |
| Motherboard — chipset, sockets, slots           | Core components              |
| CMOS battery                                    | Core components              |
| GPU — discrete vs integrated                    | Processing components        |
| Network interface devices (NIC, USB adapter)    | Connectivity                 |
| Cooling systems (air cooling, AIO liquid)       | Thermal management           |
| Sensors — temperature, accelerometer, IoT       | Input / Output (IoT context) |
| Power Supply Unit (PSU)                         | Power components             |

---

## Licence

This project is released under the **Creative Commons
Attribution-NonCommercial-ShareAlike 4.0 International** licence.

You are free to share and adapt the material for non-commercial educational
purposes, provided you give appropriate credit and distribute any adaptations
under the same licence.

Full licence text: [LICENSE](LICENSE) | [creativecommons.org/licenses/by-nc-sa/4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

---

## Author

**Simon Rundell** — T-Level Digital teacher and educational web developer.
