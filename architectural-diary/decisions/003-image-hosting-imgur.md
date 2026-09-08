# ADR 003 — Host photography on Imgur; keep event media local

- Date: 2024-12-05 → 2024-12-06
- Commits: ac1059f, 5c44b0f, 8c4e458 (imgur URLs), 83ca219 (local media in public/)
- Status: Accepted (incidental, but load-bearing)

## Context

The site is image-heavy but has no backend or asset pipeline beyond Vite.
Photos needed a zero-cost home; promo video/images for events needed to be
part of the deployable bundle.

## Decision

- Bio/page photography is hosted on **Imgur** and referenced by hardcoded
  `i.imgur.com` URLs inside page components (and mirrored in the
  `usePrefetch` route map).
- Event media that must always be available (Elevation promo mp4, Back to the
  Zouker and Boston ZOTD images, og-image, PWA icons) lives in `public/` and
  is covered by the Workbox precache/includeAssets globs.

## Consequences

- Zero storage cost and no upload pipeline for photos.
- Imgur availability/removal is an external risk; several URL-swap commits
  (8c4e458) show photos have already needed replacing.
- Image edits require touching component source and the prefetch map.
