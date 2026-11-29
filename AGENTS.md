# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

A small personal website built with **Next.js 16 (Pages Router)**, **React 19**, **TypeScript**, and **Tailwind CSS 3**. Static site — all pages are prerendered.

## Commands

```bash
npm run dev          # dev server (Turbopack)
npm run build        # production build (also runs typecheck)
npm run start        # serve production build
npm run lint         # ESLint 9 flat config (eslint.config.mjs)
npm run typecheck    # tsc --noEmit
npm run format       # prettier --write .
npm run format:check # prettier --check .
```

There is no test suite. Verify changes with `npm run lint && npm run typecheck && npm run build`.

## Structure

- `pages/` — one file per route. `_app.tsx` imports global CSS via the `@/components/*` path alias (which maps to the repo root, so `@/components/styles/globals.css` → `./styles/globals.css`).
- `components/` — presentational components using CSS Modules.
- `lib/` — `NoSSRGraph.tsx` wraps `react-graph-vis` for client-side rendering (used by `/affiliations` via `next/dynamic`); `mobile-detect.tsx` is a user-agent hook.
- `styles/globals.css` — Tailwind entry point.
- `public/` — static assets (favicon, svg).

## Conventions

- Prettier: no semicolons, single quotes, trailing commas. Tailwind classes are auto-sorted by `prettier-plugin-tailwindcss`.
- Keep pages static: no `getServerSideProps`; avoid impure calls (`Date.now()`, `new Date()`, `Math.random()`) in component render — hoist to module scope or use constants (enforced by `react-hooks/purity`).
- `react-graph-vis` is a legacy class-component library; only touch `lib/NoSSRGraph.tsx` if the affiliations graph must change.
- Do not migrate to the App Router without explicit instruction.