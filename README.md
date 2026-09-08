# learnzouk.com

Marketing and information site for **Nina & Matheus** — international dance
instructors, performers, and choreographers specializing in Brazilian Zouk and
Lambada. The site presents the duo, their 2025 tour schedule, performance
videos, and a contact form, and it links out to their online school at
[school.learnzouk.com](https://school.learnzouk.com/).

**Live site:** <https://learnzouk.com> (deployed on Netlify)

## Why this site exists

Nina & Matheus teach and perform worldwide. This site is their public calling
card: it lets students and event organizers see where the duo will be next
(tour schedule with calendar links and private-booking links), watch demo
videos, learn about each instructor, and get in touch — all in a fast,
installable, offline-capable single-page app.

## Features

- **Home** — full-bleed hero, 2025 tour schedule with Upcoming/Past tabs and
  instructor filtering (Nina / Matheus / both), and a draggable "Follow Us"
  media carousel mixing video, images, and text slides.
- **About** — tabbed bios (Nina & Matheus / Nina / Matheus), animated "What We
  Do" service cards, and a global-impact events grid.
- **Performances** — YouTube demo videos (Zouk Town 2022, BDF 2022, and more)
  via a vendored player component.
- **Contact** — working contact form backed by a hosted forms API, with
  validation, optimistic clearing, and error recovery.
- **PWA** — installable on phones/desktops; Workbox precaches the app shell and
  runtime-caches Imgur images, YouTube resources, and Google Fonts for offline
  use; auto-reloads when a new build is deployed.
- **Performance** — route image prefetching on nav-link hover, React Compiler
  auto-memoization, and code-split Vite build.
- **SEO & analytics** — meta/OG/Twitter tags, `sitemap.xml`, `robots.txt`,
  canonical URL, and Google Analytics pageview tracking for client-side
  navigation.

## Stack

| Layer      | Choice |
|------------|--------|
| Framework  | React 19 + TypeScript (~5.6) |
| Build      | Vite 6, `@vitejs/plugin-react` with `babel-plugin-react-compiler` |
| Routing    | react-router-dom 7 (`BrowserRouter`) |
| Styling    | Tailwind CSS 3 + `tailwindcss-animate`, shadcn/ui + Radix primitives |
| Animation  | Motion (`motion@12`, imported from `motion/react`) |
| Media      | Vendored react-youtube player (`youtube-player`), react-youtube-compatible local component |
| PWA        | `vite-plugin-pwa` (Workbox, autoUpdate) + `workbox-window` |
| Analytics  | Google Analytics gtag.js |
| Hosting    | Netlify (SPA fallback redirect in `netlify.toml`) |
| Package mgr| pnpm |

## Quickstart

```bash
pnpm install   # install dependencies
pnpm dev       # start dev server with HMR
pnpm build     # typecheck (tsc --noEmit) + production build to dist/
pnpm preview   # preview the production build locally
pnpm lint      # run ESLint (includes react-compiler rules)
```

There are no environment variables required to build or run the site — all
configuration (analytics ID, form endpoint, image URLs) is hardcoded in the
source (see `index.html`, `src/hooks/useGoogleAnalytics.ts`, and
`src/pages/ContactPage.tsx`). `.env` files are gitignored.

## Project structure

```
├── index.html               # meta/OG tags, GA snippet, root mount
├── netlify.toml             # SPA fallback redirect (/* -> /index.html)
├── vite.config.ts           # React + Babel (React Compiler) + VitePWA config
├── tailwind.config.js       # design tokens, container, plugins
├── public/                  # static assets, sitemap.xml, robots.txt, PWA icons
└── src/
    ├── App.tsx              # routes: /, /about, /performances, /contact
    ├── main.tsx             # SW registration (autoUpdate) + root render
    ├── pages/               # HomePage, AboutPage, PerformancesPage, ContactPage
    ├── components/
    │   ├── Navigation.tsx   # fixed nav with hover image prefetch
    │   ├── Footer.tsx       # links + social icons
    │   ├── TourSchedule.tsx # 2025 itinerary, tabs + instructor filter
    │   ├── MediaCarousel.tsx# reusable image/video/text carousel
    │   ├── Youtube.tsx      # vendored react-youtube player
    │   └── ui/              # shadcn/ui primitives (button, card, tabs, ...)
    ├── hooks/               # usePrefetch, usePWA, useGoogleAnalytics
    └── lib/utils.ts         # cn() helper
```

## Deployment

The site deploys to **Netlify** from `main`. `netlify.toml` contains the
catch-all redirect required for client-side routing. After a deploy, the
service worker auto-updates: clients detect the new build and reload
(`onNeedRefresh` → `window.location.reload()`).

## Notes

- Content data (tour schedule, performance videos, carousel media) lives
  directly in the components as typed arrays — no CMS or backend of its own.
- Photography is hosted on Imgur and referenced by URL; event media lives in
  `public/`.
- `CHANGELOG.md` documents every commit; `AGENTS.md` documents the architecture
  and conventions; `architectural-diary/` records the design decisions.
