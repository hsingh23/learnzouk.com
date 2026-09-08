# AGENTS.md

Guidance for coding agents working in this repository.

## What this is

`learnzouk.com` is the marketing site for dance instructors Nina & Matheus
(Brazilian Zouk / Lambada). A React 19 + Vite SPA: four pages, heavy imagery,
a YouTube-powered performances page, a data-driven tour schedule, and PWA
offline support. Deployed on Netlify at https://learnzouk.com.

## Commands

```bash
pnpm install        # deps (pnpm is the package manager — pnpm-lock.yaml is authoritative)
pnpm dev            # dev server (Vite, HMR)
pnpm build          # tsc --noEmit && vite build — production build to dist/
pnpm preview        # serve the built app locally
pnpm lint           # ESLint, includes eslint-plugin-react-compiler (errors)
```

There are **no tests** in this repo. `pnpm build` (typecheck) + `pnpm lint`
are the verification gates.

## Architecture map

- `src/main.tsx` — mounts the app in StrictMode; registers the service worker
  via `registerSW({ immediate: true })` with **auto-reload on new deploys**.
- `src/App.tsx` — `BrowserRouter` with an inner `AppContent` (so
  `useGoogleAnalytics` can read `useLocation`). Routes: `/`, `/about`,
  `/performances`, `/contact`. The "School" nav item is an external link to
  https://school.learnzouk.com/, not a route.
- `src/pages/*` — one file per page. Each page also **owns its content data**
  as typed const arrays (tour events in `TourSchedule.tsx`, videos in
  `PerformancesPage.tsx`, carousel media in `HomePage.tsx`). No CMS/backend.
- `src/components/` —
  - `Navigation` (fixed, blur, mobile hamburger) and `Footer` (links/socials).
  - `TourSchedule` — hardcoded 2025 itinerary; Upcoming/Past computed from the
    current date; instructor filter (nina/matheus/both) with colored badges;
    per-event Google Calendar link builder.
  - `MediaCarousel` — reusable draggable carousel over `{type: video|image|text}`
    items; mute-syncs all `<video>` elements; optional scale animation.
  - `Youtube` — **vendored copy** of react-youtube (see decisions/001). Do not
    re-add the npm package; edit this file in place.
  - `ui/*` — shadcn/ui primitives (Radix-based).
- `src/hooks/` —
  - `useGoogleAnalytics` — fires `gtag('config', …, { page_path })` on route
    change (GA measurement ID `G-QPJM45H9RD`, also in `index.html`).
  - `usePrefetch` — route→Imgur-URL map warmed via `new Image()` on nav hover.
  - `usePWA` — SW registration status/offline-ready flag (currently unused by
    UI; `main.tsx` does its own registration).
- `vite.config.ts` — React plugin **with React Compiler Babel plugin**, plus
  VitePWA: manifest, icon set, Workbox precache of the app shell, CacheFirst
  runtime caches for `i.imgur.com`, `youtube.com`, `fonts.googleapis.com`,
  `fonts.gstatic.com` (365-day expiry).
- `index.html` — SEO/OG/Twitter meta, GA snippet, canonical URL.
- `public/` — favicon, OG image, PWA icons, promo media, `sitemap.xml`,
  `robots.txt`.
- `netlify.toml` — the SPA fallback redirect `/* → /index.html` (status 200).
  Without it, deep links 404 on Netlify.

## Conventions

- **Commit messages:** conventional commits (`feat:`, `fix:`, `build:`,
  `perf:`, `chore(scope):` …), imperative subject ≤72 chars, body explaining
  what/why. (The original history violated this and was rewritten on
  2026-09-08 — see CHANGELOG note. Keep new commits clean.)
- TypeScript throughout; path alias `@/` → `src/` (configured in
  `tsconfig.app.json` + `vite.config.ts`).
- Tailwind utility classes in JSX; design tokens (colors/radius) come from
  `src/index.css` CSS variables mapped in `tailwind.config.js`.
- Animation: import from `motion/react` (the `motion` package, not
  framer-motion). Use declarative `initial`/`animate`/`whileInView` props.
- No env vars. Config values (GA ID, form endpoint) are inline constants.
- Content edits = edit the data arrays inside the page/component files.

## Gotchas

- **React Compiler is on** (`babel-plugin-react-compiler` + the ESLint rule as
  error). Avoid patterns that break the Rules of React (mutation during
  render, non-idempotent render); the lint step will fail otherwise.
- **React 19:** class components in the vendored `Youtube.tsx` had PropTypes
  removed (React 19 drops PropTypes support). Keep it that way.
- **PWA caching is aggressive** (365 days, CacheFirst for images/fonts). After
  changing media URLs, users may see cached content until the SW updates;
  bumping asset URLs is the reliable invalidation. The app auto-reloads when
  `onNeedRefresh` fires.
- **Images are remote Imgur URLs** hardcoded in components and duplicated in
  `usePrefetch`'s route map — when you change an image on a page, update the
  matching entry in `src/hooks/usePrefetch.ts` too.
- `Footer` links to `/courses`, which is **not a registered route** (renders
  nothing in the outlet). The registered School link is external.
- **Lockfile:** use pnpm only. `package-lock.json` was deleted when the project
  moved to pnpm; don't reintroduce one.
- `.idx/` is Google IDX workspace config (dev environment used by the owner);
  leave it alone.
- `.rules.md` is a large pasted reference document for the Motion/React 19
  upgrade — historical, not an active ruleset.

## Verifying changes

1. `pnpm build` — must pass typecheck + build (this is the CI gate).
2. `pnpm lint` — must pass, including react-compiler rules.
3. `pnpm preview` — click through all four routes; check the Netlify redirect
   assumption (any route must serve `index.html`), the tour tabs/filter, the
   carousel drag + mute toggle, and the contact form error path (restore on
   failure).
4. For PWA-affecting changes: verify the SW registers (Application tab),
   offline loads work, and `onNeedRefresh` reload fires after a rebuild.

## Pointers

- `CHANGELOG.md` — every commit, newest first, with bullets.
- `architectural-diary/main.md` — chronological build narrative.
- `architectural-diary/decisions/*.md` — the seven key ADRs.
- `prompt.md` — a one-shot prompt that recreates this site from scratch.
