# Results Summary Component — React

A responsive results summary card built as a [Frontend Mentor](https://www.frontendmentor.io) challenge, ported to React from an earlier vanilla HTML/CSS/JS version. The card shows a test score, a percentile comparison, and a color-coded breakdown of four category scores (Reaction, Memory, Verbal, Visual).

![Preview](./preview.jpg)

## Features

- Responsive: single column on mobile (≤599px), two columns on desktop (≥600px)
- All interactive elements have hover and focus states (`:focus-visible` only)
- Summary data imported directly from `data.json` via Vite's bundler — no fetch, no async
- Per-row category color passed as a CSS custom property, consumed via `oklch(from …)` relative color syntax

## Tech Stack

- **Vite 8** — dev server and bundler
- **React 19** — UI runtime
- **TypeScript 6** — types
- **CSS Modules** — scoped class names per component
- **pnpm** — package manager

## CSS Decisions (preserved from the vanilla version)

- **OKLCH color space with relative color syntax** — all four category tints look proportionally identical because OKLCH's L is calibrated to human perception
- **Three `@layer` cascade** (`reset → base → components`) — component styles always win over base styles, regardless of selector specificity. Each `.module.css` file opts into the `components` layer via `@layer components { … }`, so the layer order is declared once and respected everywhere
- **`:focus-visible`** — focus rings only for keyboard navigation, not mouse clicks
- **CSS Grid** — mobile-first to two-column responsive transition via `@media (min-width: 600px)`

## React Decisions (new for the port)

- **Component decomposition** — `App` (layout) → `Result` + `Summary` → `SummaryRow` × 4
- **One-way data flow** — `data.json` is imported once in `App`, passed as a prop to `Summary`, mapped to `SummaryRow` props
- **CSS custom property via the `style` prop** — `style={{ '--cat-color': COLORS[category] } as React.CSSProperties}` on each `SummaryRow`. The CSS then reads it with `oklch(from var(--cat-color) l c h / 0.1)`. Same trick as the vanilla version, but the binding happens at JSX time, not in a DOM mutation
- **TypeScript types** — `SummaryItem` interface in `SummaryRow.tsx` is the contract for one row's data; Vite's JSON import is type-asserted to that interface at the import site

## How to Run

1. Install dependencies: `pnpm install`
2. Start the dev server: `pnpm dev`
3. Open http://localhost:5173/

Production build: `pnpm build` (runs typecheck + bundle, outputs to `dist/`).
Lint: `pnpm lint`.

## Project Structure

```
.
├── index.html
├── package.json
├── tsconfig.json, tsconfig.app.json, tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── public/                              # Vite's static dir — served at site root
│   └── assets/
│       ├── fonts/                       # Hanken Grotesk variable font
│       └── images/                      # Favicon + category icons
├── src/
│   ├── main.tsx                         # React entry
│   ├── App.tsx + App.module.css         # Layout: <main><article> + card grid
│   ├── index.css                        # @layer cascade, @font-face, :root OKLCH tokens
│   ├── components/
│   │   ├── Result.tsx + Result.module.css           # Gradient section
│   │   ├── Summary.tsx + Summary.module.css         # List + Continue button
│   │   └── SummaryRow.tsx + SummaryRow.module.css   # One row
│   └── data/
│       ├── data.json                    # Summary categories (bundled, not fetched)
│       └── colors.ts                    # COLORS map (one source of truth for OKLCH)
├── design/                              # Reference designs (mobile, desktop, active states)
├── preview.jpg
└── style-guide.md                       # OKLCH palette reference
```

## What was intentionally left out

- **Tests** — the card is static markup reading from a JSON file. A test that asserts "renders 4 rows" would be testing React itself, not this code. Worth adding test setup on the next project that has logic
- **Routing / state management** — single static page, no need
- **The score / result content ("76 / Great / 65%")** — hardcoded in `Result.tsx`, same as the vanilla version. Could be promoted to `data.json` later if needed

## Links

- Challenge: [Frontend Mentor](https://www.frontendmentor.io)
- Font: [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk)
