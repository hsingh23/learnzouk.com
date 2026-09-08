# ADR 002 — Installable PWA with aggressive Workbox caching

- Date: 2024-12-06
- Commits: f22eeb8 (VitePWA), 0cfd51e (icons/cache fix), ae26488 (eager SW + auto-reload)
- Status: Accepted

## Context

The audience (dance students) often revisit the site from phones at events
with poor connectivity. The site is static apart from remote media, making it
an ideal PWA.

## Decision

Use `vite-plugin-pwa` with `registerType: 'autoUpdate'`:

- Manifest: "Learn Zouk" branding, black theme/background, standalone display,
  portrait orientation, education/entertainment/dance/fitness categories,
  64/192/512 icons (512 maskable).
- Workbox precache of the app shell (`js,css,html,ico,png,svg,jpg,jpeg,gif,webp`).
- CacheFirst runtime caches (365 days): `i.imgur.com`, `www.youtube.com`,
  `fonts.googleapis.com`, `fonts.gstatic.com`, with cacheable statuses
  including 304 for imgur/youtube.
- `registerSW({ immediate: true })` in `main.tsx`, with `onNeedRefresh` →
  `window.location.reload()` so users move to new builds automatically.

## Consequences

- The site works offline after first visit and is installable.
- Content changes to remote images can lag up to a year behind for returning
  users unless the URL changes — media URL bumps are the invalidation
  mechanism.
- Auto-reload on update can interrupt a user mid-scroll; accepted trade-off
  for a marketing site.
