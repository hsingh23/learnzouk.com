# Architectural Diary — learnzouk.com

A chronological narrative of how this site was built, reconstructed from the
git history (33 commits, 2024-12-05 → 2025-03-19). Decision details live in
`decisions/`; this file is the storyline.

## Phase 1 — Scaffold and pages (2024-12-05, commits ab34d01…7592b10)

The repo began (`ab34d01`) as a React 18 + TypeScript + Vite template named
`nina-matheus-dance`, with Tailwind, shadcn/ui primitives, React Router, and
three pages (Home, Performances, Contact). Within the same day the site grew
its real shape:

- The **About page** arrived with Radix-tabbed bios and an animated services
  grid, and the homepage "What We Do" became a three-card layout (`156e6cc`).
- The footer was restructured to three columns with personal Instagram links
  (`78f925b`), and `*.env` was gitignored (`1276eef`).
- Placeholder content was systematically replaced with real assets: real imgur
  photos (`ac1059f`, then per-slot distinct photos in `5c44b0f`), real social
  URLs, and a hero CTA pointed at the external Zouk school (`ced220b`).
- The brand became "Learn Zouk" — title, favicon, hero copy (`ffa37d5`).
- The **contact form** was wired to the Celerity Forms hosted API with
  optimistic clearing and restore-on-failure (`377db22`) (ADR 006).
- **Netlify deployment** was prepared with the SPA fallback redirect
  (`d0e5b24`), and an SEO pass added meta/OG tags, og-image, sitemap
  (`7592b10`).

## Phase 2 — SEO, analytics, and the PWA branch (2024-12-06, dd44a45…9962cab)

A `pwa-support` branch (merged as PR #1, `9962cab`) transformed the site from
a plain SPA into an installable, offline-capable PWA:

- `robots.txt` (`dd44a45`) and **Google Analytics** with SPA-aware pageview
  tracking via a `useGoogleAnalytics` hook and an `AppContent` wrapper inside
  the Router (`3ea633b`).
- **vite-plugin-pwa** with manifest, icons, and Workbox precache/runtime
  caches (`f22eeb8`), fixed up with real icon files and a 365-day Imgur cache
  (`0cfd51e`).
- The **react-youtube player was vendored** into `src/components/Youtube.tsx`
  (`3af304a`) (ADR 001), and a CacheFirst rule for youtube.com was added.
- A **prefetch-on-hover** hook warmed route images before navigation
  (`bdd47c5`) (ADR 005).
- Eager SW registration with auto-reload on update (`ae26488`), plus content
  polish (video ordering `229bf17`, tab opacity `1660a6f`, import cleanup
  `4ed38f5`, fresh imgur URLs `8c4e458`).

## Phase 3 — Home page sections and componentization (2024-12-06, 83ca219…6c741ae)

The home page gained its two signature sections:

- A **"Follow Us" media carousel** with video/image/text slides, drag
  navigation, auto-panning for wide images, and a mute toggle (`83ca219`),
  immediately polished with a breathing zoom animation and clickable captions
  (`491f16e`).
- The carousel was then **extracted into the reusable `MediaCarousel`**
  component, decoupling presentation from home-page data (`fa79057`) (ADR 007).
- Header brand text finalized (`6c741ae`).

## Phase 4 — React 19 + Motion + React Compiler (2024-12-07, 8bd2d7c, a58cb55)

Two dependency-stack commits modernized the runtime (ADR 004):

- `8bd2d7c` bumped to React 19, replaced framer-motion/react-motion with the
  `motion@12` alpha (`motion/react` imports), and rewrote render-prop springs
  as declarative transitions. A `.rules.md` reference was committed alongside.
- `a58cb55` enabled the React Compiler Babel plugin and its ESLint rule as
  error, adopting build-time auto-memoization.

## Phase 5 — Tour schedule and maintenance (2024-12-19 → 2025-03-19, 68f8fb8…eb3356f)

- `68f8fb8` added the **2025 Tour Schedule**: a hardcoded itinerary rendered
  as Upcoming/Past tabs with Google Calendar links, event/Instagram links, and
  TidyCal private booking (built in Google IDX — hence `.idx/`).
- `28ba35a` taught the schedule about **instructors** (nina/matheus/both) with
  filtering and badges, added solo dates, dropped PropTypes from the vendored
  player for React 19, and moved the repo to pnpm.
- `519e96c` fixed the hero image offset (motion wrapper → `mt-16`) and deleted
  the npm lockfile.
- `eb3356f` made the instructor filter buttons responsive on small screens.

## 2026-09-08 — Documentation pass

Commit messages for the 32 non-merge commits were rewritten (messages-only
`git filter-branch`; trees/authors/dates unchanged; PR #1 merge message kept
verbatim), and this documentation set (CHANGELOG, README, AGENTS.md,
architectural diary, `prompt.md`) was added.
