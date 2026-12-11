# Nebula UI — Design System

An opinionated React component system with its own visual identity, built on
**Tailwind CSS v4**, **Radix UI** and the **shadcn/ui** patterns — plus a real
data table powered by **TanStack Table** and **TanStack Query**.

Built as a front-end portfolio piece: the focus is component architecture,
accessibility, theming, and a production-grade data table.

## What's inside

- **Tokenized theming** — light/dark built from CSS custom properties, mapped into
  Tailwind v4 via `@theme inline`; one class set, both themes, persisted.
- **Composable components** — Button, Badge, Input, Switch, Tabs, Dialog, Card,
  Table, Skeleton. Variants via `class-variance-authority`; `cn()` merges classes
  with conflict resolution.
- **Accessible by construction** — Radix primitives (focus trapping, keyboard
  nav, ARIA) for Dialog, Tabs and Switch; visible focus rings throughout;
  reduced-motion respected.
- **A real data table** — `@tanstack/react-table` with sorting, global search,
  faceted status filter and pagination, fed by `@tanstack/react-query` (loading
  skeletons, error + retry, success) against a simulated async source.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Radix UI · shadcn patterns ·
TanStack Table · TanStack Query · lucide-react

## Running

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  index.css                 design tokens + Tailwind v4 theme mapping
  lib/utils.ts              cn() class merger
  components/ui/            Button, Badge, Input, Switch, Tabs, Dialog, Card, Table, Skeleton
  features/members/         data (mock async), columns, DataTable (Table + Query)
  hooks/useTheme.ts         theme state + persistence
  App.tsx                   showcase: hero, component gallery, data table
```
