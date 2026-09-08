# Changelog

All notable changes to the learnzouk.com site are documented here, newest first.

> **History rewrite note (2026-09-08):** the original 32 non-merge commit messages
> (e.g. `wip`, `cool`, `fixup`, `more wip`) were replaced with descriptive
> conventional-commit messages via a messages-only `git filter-branch` rewrite.
> File contents, trees, authors, and dates are byte-for-byte unchanged; only
> commit messages (and therefore commit IDs) differ from the pre-rewrite history.
> The merge commit for PR #1 kept its original GitHub-generated message.

## 2025-03-19

- **eb3356f** fix: make tour schedule filter buttons fit small screens
  - Compact `px-2 py-1 text-xs` sizing and tighter gap for the instructor filter buttons on mobile, scaling up at the `sm` breakpoint.
  - No logic changes; fixes overflow/wrapping of the four filter buttons on narrow viewports.

## 2025-02-08

- **519e96c** fix: correct hero image offset and drop stale npm lockfile
  - Replaced the `y:120` motion wrapper on the hero background with a simple `mt-16` class so the image sits below the fixed navbar.
  - Removed `package-lock.json`, completing the switch to pnpm (`pnpm-lock.yaml`).

## 2025-02-06

- **28ba35a** feat: add instructor filtering and updated dates to tour schedule
  - Tagged every schedule event with an instructor (`nina`/`matheus`/`both`) and added solo workshop dates for Nina (Paris, Warsaw, Saint-Laurent-d'Aigouze) and Matheus (Taiwan, Tokyo).
  - Added an instructor filter with colored badges; dropped the unused `mediaUrl` render path.
  - Removed PropTypes from the vendored Youtube component for React 19, declared its runtime deps (`youtube-player`, `fast-deep-equal`, `prop-types`), and added `pnpm-lock.yaml`.

## 2024-12-19

- **68f8fb8** feat: add 2025 tour schedule section to home page
  - New `TourSchedule` component with the full 2025 itinerary, split into Upcoming/Past tabs by end date.
  - Per-event actions: add to Google Calendar, event website, Instagram, and TidyCal private booking for location events.
  - Split the hero heading into "Learn Zouk" / "with Nina & Matheus"; added Google IDX workspace config (`.idx/`).

## 2024-12-07

- **a58cb55** build: enable React Compiler via Babel plugin and ESLint rules
  - Added `babel-plugin-react-compiler` (beta) to the Vite React plugin's Babel config for build-time auto-memoization.
  - Wired `eslint-plugin-react-compiler` with its rule set as error.
  - Re-enabled the contact form column; kept the TidyCal embed block commented out.

- **8bd2d7c** build: upgrade to React 19 and migrate animations to Motion
  - Bumped `react`/`react-dom` and types from 18.x to ^19.0.0.
  - Replaced `framer-motion` and `react-motion` with `motion@12` alpha; imports now use `motion/react`.
  - Rewrote render-prop spring animations as declarative `motion.div` transitions; `motion.create(Card)` for the About page; added `.rules.md` upgrade reference.

## 2024-12-06

- **6c741ae** feat: update header brand text to "Learn Zouk with Nina & Matheus"
  - Renamed the header brand link from "NINA & MATHEUS" to match the site branding.

- **fa79057** refactor: extract EventCarousel into reusable MediaCarousel component
  - Moved the ~290-line carousel from `HomePage.tsx` into `src/components/MediaCarousel.tsx`, parameterized by a `media` array and `enableAnimation` flag.
  - Synced mute state across all videos and conditionally rendered prev/next arrows.

- **491f16e** feat: add subtle zoom animation and clickable captions to EventCarousel
  - Slow infinite 1→1.01→1 scale loop on image slides.
  - Made the gradient caption overlay interactive with group-hover styling on the event title link.

- **83ca219** feat: add "Follow Us" event carousel to home page
  - Draggable event carousel showcasing Elevation Zouk Festival (promo video), Back to the Zouker, and Boston ZOTD 2024.
  - Swipe/arrow/dot navigation, wide-image auto-panning, and a video mute toggle; media assets shipped in `public/`.

- **9962cab** Merge pull request #1 from hsingh23/pwa-support (message preserved verbatim)
  - Brought the PWA-support branch into main: offline caching, prefetching, vendored YouTube player, image refreshes.

- **4ed38f5** chore(about): remove unused CardHeader/CardTitle imports
  - Trimmed the shadcn card import in `AboutPage.tsx` to only what is used.

- **1660a6f** style(about): raise tab bar opacity for better visibility
  - TabsList background `white/5 → white/10`, active trigger `white/10 → white/80`.

- **ae26488** fix(pwa): register service worker at startup and auto-reload on updates
  - `registerSW({ immediate: true })` in `main.tsx`; `window.location.reload()` in `onNeedRefresh` so users move to new builds automatically.
  - Added the `vite-plugin-pwa/react` types reference to `vite-env.d.ts`.

- **229bf17** chore(content): reorder performance videos to lead with 2022 demos
  - Moved Zouk Town 2022 and BDF 2022 demos to the front of the performances list.

- **bdd47c5** perf(nav): prefetch route images on navigation link hover
  - New `usePrefetch` hook with per-route Imgur URL lists, warmed via `new Image()` loads on `onMouseEnter` of nav links (desktop and mobile menus).

- **3af304a** feat: vendor react-youtube component and polish footer icons
  - Added a local copy of the react-youtube player (`src/components/Youtube.tsx`) used by PerformancesPage in place of the npm package.
  - Per-link title tooltips on footer social icons; added a CacheFirst runtime-cache rule for youtube.com.

- **8c4e458** chore(content): replace Imgur photo URLs on About and Home pages
  - Swapped twelve AboutPage image sources and the HomePage instructor photo for new Imgur uploads.

- **0cfd51e** fix(pwa): add missing manifest icons and extend Imgur cache lifetime
  - Added `pwa-icon-{64,192,512}.png` referenced by the manifest; updated description/categories.
  - Extended the imgur cache expiration from 30 to 365 days; treat HTTP 304 as cacheable.

- **f22eeb8** feat: make site installable and offline-capable with vite-plugin-pwa
  - VitePWA (autoUpdate) with a web app manifest, icon set, and Workbox precaching plus CacheFirst runtime caching for Imgur images and Google Fonts.
  - New `usePWA` hook registering the service worker and reporting offline readiness.

- **3ea633b** feat(analytics): add Google Analytics with SPA pageview tracking
  - gtag.js snippet (`G-QPJM45H9RD`) in `index.html` plus a `useGoogleAnalytics` hook reporting `page_path` on every route change.
  - Extracted `AppContent` inside the Router so the hook can use `useLocation`.

- **dd44a45** feat(seo): add robots.txt allowing all crawlers and referencing sitemap
  - Wildcard allow rule and a Sitemap directive pointing at `https://learnzouk.com/sitemap.xml`.

## 2024-12-05

- **7592b10** feat: add SEO meta tags, OG image, sitemap, and fix hero CTA
  - Title/description/keywords meta, Open Graph and Twitter cards, canonical URL, `og-image.jpeg`, and `sitemap.xml` for the four routes.
  - Replaced the invalid react-router `Link href` on the hero CTA with a plain anchor to the external school site.

- **377db22** fix: wire contact form to Celerity Forms API with error handling
  - Controlled inputs with required validation; POSTs JSON to the celerity-forms formEntries endpoint.
  - Optimistic clearing with restore-on-failure and success/error feedback styling.

- **5c44b0f** fix: assign distinct real imgur photos to each About page slot
  - Unique imgur URLs for the duo/Nina/Matheus bios, the four service cards, and the three Global Impact photos.

- **ced220b** fix: point nav social icons and hero CTA at real destinations
  - Replaced placeholder instagram.com/youtube.com links with the duo's actual profile URLs.
  - Retargeted the hero button from the nonexistent `/subscribe` route to `school.learnzouk.com`, relabeled "Zouk School".

- **ffa37d5** feat: rebrand site chrome to Learn Zouk
  - Page title set to "Learn Zouk", custom favicon, Vite defaults removed.
  - Hero heading updated to "Learn Zouk with Nina & Matheus".

- **d0e5b24** build: add Netlify SPA fallback redirect config
  - `netlify.toml` catch-all 200 redirect `/* → /index.html` so client-side routes work on refresh and direct navigation.

- **ac1059f** fix: replace placeholder imgur URLs with real image and fix build script
  - AboutPage images pointed at a real imgur photo instead of nonexistent placeholders; workshops label corrected.
  - Build changed to `tsc --noEmit` before `vite build`.

- **1276eef** chore: ignore *.env files in .gitignore
  - Kept local environment files out of version control.

- **78f925b** feat: rework footer links/social icons and stub TidyCal embeds
  - Footer restructured to three columns; added Nina's and Matheus's personal Instagram links.
  - TidyCal embed script and commented-out booking embeds added to ContactPage.

- **156e6cc** feat: add About page with tabbed bios and redesign homepage services
  - AboutPage with Radix tabs for duo/Nina/Matheus bios, animated service cards, and a global events grid; `/about` route wired.
  - HomePage "What We Do" redesigned into a three-card grid (Classes, DJ, Performances) with hover effects.
  - Included shadcn/ui input, label, tabs, and textarea primitives.

- **ab34d01** feat: scaffold Nina & Matheus dance site with Vite, React, and Tailwind
  - Initial React 18 + TypeScript + Vite project with Tailwind CSS, shadcn/ui primitives, and React Router.
  - Navigation and Footer layout components plus Home, Performances, and Contact pages.
