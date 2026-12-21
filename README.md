# @kolbii/ember-design

**Ember Design System v2.0** — a mobile-first, architectural, zero-dependency React & CSS design system generalized from `ember-brand-book` to power **10+ web applications**.

- **12 themes:** 2 polarities (`dark` warm graphite / `light` warm alabaster) × 6 calibrated single-accent palettes (`ember`, `frost`, `volt`, `cobalt`, `jade`, `crimson`).
- **Pre-built & committed `dist/`:** Consuming apps install straight from this private GitHub repository with **zero build step** on install (works with React 18 & 19, Vite, Next.js App Router, Remix, npm, pnpm, yarn, bun).
- **Zero runtime dependencies:** Pure React SVG charts + layered CSS custom properties.

Open [`index.html`](./index.html) in a browser to explore the live interactive showcase.

---

## Install from Private GitHub Repo

Pin to a release tag (`#v2.0.0`) so each of your 10+ apps upgrades deliberately:

```bash
# npm (uses your local SSH key or gh/git credential helper)
npm install github:kolbii/ember-design#v2.0.0

# or explicit SSH URL
npm install git+ssh://git@github.com/kolbii/ember-design.git#v2.0.0

# pnpm
pnpm add github:kolbii/ember-design#v2.0.0

# yarn
yarn add github:kolbii/ember-design#v2.0.0

# bun
bun add github:kolbii/ember-design#v2.0.0
```

> **Note for CI / Docker / Vercel:** Because this repo is currently **private**, ensure your build environment has either a GitHub Deploy Key (SSH) or a fine-grained read-only Personal Access Token (`contents: read`) configured for `kolbii/ember-design`.

To upgrade an app later:

```bash
npm install github:kolbii/ember-design#v2.1.0
```

---

## React Quick Start

### 1. Load `Geist` font and import the bundled stylesheet once

```tsx
// main.tsx or app/layout.tsx
import '@kolbii/ember-design/styles.css';
```

In `index.html` (or Next.js `next/font/google`):

```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
```

### 2. Wrap your app with `<EmberProvider>`

```tsx
import { EmberProvider, Button, useEmberTheme, useToast } from '@kolbii/ember-design';

export function App() {
  return (
    <EmberProvider defaultTheme="dark" defaultAccent="ember">
      <Dashboard />
    </EmberProvider>
  );
}

function Dashboard() {
  const { theme, toggleTheme, setAccent } = useEmberTheme();
  const { toast } = useToast();

  return (
    <>
      <Button variant="primary" onClick={() => toast({ variant: 'success', title: 'Saved' })}>
        Save
      </Button>
      <Button onClick={toggleTheme}>Switch to {theme === 'dark' ? 'light' : 'dark'}</Button>
      <Button variant="soft" onClick={() => setAccent('frost')}>Use Frost</Button>
    </>
  );
}
```

### 3. Charts (also available via `@kolbii/ember-design/charts`)

```tsx
import {
  LineChart,
  AreaChart,
  BarChartVertical,
  BarChartHorizontal,
  RadarChart,
  DonutChart,
  TickGauge,
} from '@kolbii/ember-design/charts';

<AreaChart
  title="Active Sessions"
  subtitle="Last 48h"
  series={[1120, 1410, 1690, 1840, 2140, 2390]}
  labels={['−48h', '−36h', '−24h', '−12h', 'Now']}
  decimals={0}
/>

<DonutChart
  title="Budget Allocation"
  unit=" €"
  parts={[
    { name: 'Compute', value: 7795 },
    { name: 'Database', value: 2358 },
    { name: 'AI Inference', value: 1842 },
  ]}
/>
```

---

## Package Exports

| Entry | Description |
|---|---|
| `@kolbii/ember-design` | All React components, `EmberProvider`, `useEmberTheme`, `useToast`, and charts |
| `@kolbii/ember-design/charts` | Chart components only (`LineChart`, `AreaChart`, `BarChartVertical`, `BarChartHorizontal`, `RadarChart`, `DonutChart`, `TickGauge`, `TickBar`) |
| `@kolbii/ember-design/styles.css` | Single bundled stylesheet with all `@layer` rules (no relative `@import`s) |
| `@kolbii/ember-design/tokens.css` | Standalone CSS custom properties only |
| `@kolbii/ember-design/tokens.json` | W3C Design Tokens JSON |

---

## Included Components

- **Theme & Feedback:** `EmberProvider`, `ToastProvider`, `useEmberTheme`, `useToast`, `Alert`
- **Buttons:** `Button`, `ButtonGroup`, `RoundButton`
- **Forms:** `Field`, `Input` (with `passwordToggle`), `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `RangeSlider`, `NumberStepper`
- **Data Display:** `Chip` (status, selectable, count, dismissible), `Card`, `EntityCard`, `StatTile`, `EmptyState`, `Avatar`
- **Brand Book Controls:** `SegmentedControl`, `ModeTile`, `ArcDial`
- **Disclosure:** `Accordion`, `Collapse`
- **Navigation & Shells:** `AppShell`, `Header`, `DetailHeader`, `TopNav`, `Sidebar`, `NavGroup`, `NavItem`, `Drawer`, `BottomNav`
- **Progress & Loading:** `TickBar`, `ProgressBar`, `StepTracker`, `Spinner`, `Skeleton`
- **Charts:** `LineChart`, `AreaChart`, `BarChartVertical`, `BarChartHorizontal`, `RadarChart`, `DonutChart`, `TickGauge`

---

## Color Palettes (12 Themes)

| Accent | Dark Hex | Light Hex | Suggested Domain |
|---|---|---|---|
| `ember` | `#FF7A3D` | `#D94E14` | Flagship apps, energy, productivity, smart home |
| `frost` | `#8DB8FF` | `#1D63DC` | Cloud infra, telemetry, finance, cooling |
| `volt` | `#B8F25A` | `#467F08` | Real-time ops, developer tools, performance |
| `cobalt` | `#7690FF` | `#3450E0` | AI workspaces, knowledge bases, SaaS suites |
| `jade` | `#3ED8A2` | `#0B8059` | Sustainability, health, wealth portfolios |
| `crimson` | `#FF6B8A` | `#C81E49` | Creative studios, media, commerce, incidents |

---

## Developing & Releasing

```bash
npm install
npm run verify   # runs tsc --noEmit, builds dist/styles.css, dist/tokens.css, ESM/CJS/DTS bundles
```

Because `dist/` is committed to git for frictionless private GitHub installs, always run `npm run verify` before committing and tagging a new version:

```bash
npm version patch   # or minor / major
npm run verify
git push origin main --tags
```

### Brand Book Parity (`ember-brand-book` → `@kolbii/ember-design`)

`Cover`, `RoomCard` → `EntityCard`, `TickBar`, `Dial` → `ArcDial`, `RoundButton`, `SegmentedControl`, `ModeTile`, `StatTile`, `HistoryChart` → `LineChart` / `AreaChart`, `DonutChart`, `Gauge` → `TickGauge`, `RadarChart`.

Static HTML/CSS/JS assets (`index.html`, `css/`, `js/`, `examples/app-shell.html`) remain available right in the repo for prototyping or non-React apps.
