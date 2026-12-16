<div align="center">

# Nebula UI

**An opinionated React + TypeScript design system with its own navy visual identity.**

67 accessible, reusable components built on Tailwind CSS v4, Radix UI and the shadcn/ui patterns — with live theming, a multi-palette accent switcher, a real TanStack data table and a drag-and-drop Kanban.

[**▶ Live demo**](https://claude.ai/artifact/1L7Npf1bU7Wj64UFC9Af5r)

![React](https://img.shields.io/badge/React-19-087ea4)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Vite](https://img.shields.io/badge/Vite-7-646cff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)
![Radix UI](https://img.shields.io/badge/Radix_UI-primitives-6d28d9)

</div>

---

## Highlights

- **Navy visual identity** — a deliberate deep-marine palette, not a default theme. Light and dark are built from the same CSS custom properties and mapped into Tailwind v4 via `@theme inline`; one class set, both themes, persisted to `localStorage`.
- **Multi-palette accent switcher** — swap the system accent live between **navy, emerald, violet and rose** via `[data-accent]` overrides. Every component re-themes instantly because they all consume the same tokens. Combined with light/dark that's 8 looks from one codebase.
- **67 reusable components** — from primitives (Button, Input, Select, Switch) to overlays (Dialog, Sheet, Drawer, Popover, Command palette), navigation (Navbar, Menubar, Navigation menu, Breadcrumb, Pagination), data (Data table, Kanban, Tree view, Timeline) and feedback (Toast, Alert, Progress, Skeleton).
- **A real data table** — `@tanstack/react-table` with sorting, global search, faceted status filter, row selection + bulk actions, per-row action menu and pagination, fed by `@tanstack/react-query` (loading skeletons, error + retry) against a simulated async source.
- **Drag-and-drop Kanban** — `@dnd-kit` board with cross-column moves, in-column reordering and a drag overlay.
- **Command palette (⌘K / Ctrl K)** — `cmdk`-powered, with a global shortcut for navigation and quick actions.
- **Accessible by construction** — Radix primitives (focus trapping, keyboard nav, ARIA) throughout; visible focus rings; reduced-motion respected.
- **Self-documenting tokens** — a "Fundações" section renders the live color, radius and spacing scales straight from the CSS variables.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Radix UI · shadcn patterns · class-variance-authority · TanStack Table · TanStack Query · @dnd-kit · react-hook-form + zod · Recharts · cmdk · sonner · vaul · embla-carousel · react-day-picker · lucide-react

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Project structure

```
src/
  index.css                 design tokens (navy, light/dark + accent palettes) + Tailwind v4 mapping
  lib/utils.ts              cn() class merger (clsx + tailwind-merge)
  hooks/
    useTheme.ts             light/dark state + persistence
    useAccent.ts            accent palette state + persistence
  components/ui/            67 components (button, dialog, data patterns, kanban, tree-view, …)
  features/
    members/                data (mock async), columns, DataTable (Table + Query)
    charts/                 Recharts area / bar / donut cards
    command-palette/        cmdk palette with global shortcut
    invite-form/            react-hook-form + zod validated form
  App.tsx                   showcase: hero, 16 sections, tokens, docs
```

## Architecture notes

- **Theming** — tokens live as CSS custom properties in `:root` / `.dark`, with accent variants under `[data-accent="…"]`. Tailwind reads them through `@theme inline`, so utilities like `bg-primary` and `text-muted-foreground` resolve per-theme with no runtime style objects.
- **Variants** — component APIs use `class-variance-authority`; `cn()` resolves Tailwind conflicts so overrides from props always win.
- **Composition** — primitives are built directly on Radix, kept unstyled-by-default and themed only through tokens, so they drop into any of the palettes above unchanged.

## License

MIT
