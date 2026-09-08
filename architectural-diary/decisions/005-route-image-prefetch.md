# ADR 005 — Prefetch route images on navigation-link hover

- Date: 2024-12-06
- Commits: bdd47c5
- Status: Accepted

## Context

The About page loads ~10 remote Imgur photos. Navigating to it cold meant a
visible pop-in. Nav links are hovered before they are clicked — free
lead time.

## Decision

Add a `usePrefetch` hook containing a route→URL map (`/about` populated;
`/performances` and `/contact` left as empty placeholders). On
`onMouseEnter` of the About/Performances/Contact links (desktop and mobile
menus), warm the browser cache by creating `new Image()` objects per URL.
A complementary Workbox CacheFirst rule (ADR 002) makes the fetched images
persist for offline reuse.

## Consequences

- Destination pages render with images already in cache.
- The map duplicates URLs hardcoded in page components — image changes must
  update both places (documented as a gotcha in AGENTS.md).
- Hovering costs bandwidth even if the user never clicks; acceptable for a
  handful of images.
