# prompt.md — One-shot recreation prompt for learnzouk.com

Everything needed to rebuild this site from scratch in one pass. Feed this
prompt to a coding agent (or follow it by hand) to reproduce learnzouk.com.

---

## Goal

Build **learnzouk.com**, the marketing site for Nina & Matheus — international
dance instructors, performers, and choreographers specializing in Brazilian
Zouk and Lambada. A fast, dark, cinematic, installable single-page app that
shows who they are, where they're teaching next, what they perform, and how to
reach them. Deploy target: Netlify at https://learnzouk.com.

## Stack (exact)

- **React 19** + **TypeScript ~5.6**, **Vite 6**, package manager **pnpm**
- `@vitejs/plugin-react` with **`babel-plugin-react-compiler`** in its Babel
  config (React Compiler auto-memoization), and
  **`eslint-plugin-react-compiler`** (rule as error) in `eslint.config.js`
- **react-router-dom ^7** (`BrowserRouter`)
- **Tailwind CSS 3** + `tailwindcss-animate`; **shadcn/ui** + Radix
  (`@radix-ui/react-label`, `-slot`, `-tabs`), `class-variance-authority`,
  `clsx`, `tailwind-merge`, `lucide-react` icons
- **`motion@12`** — import animations from **`motion/react`** (NOT
  framer-motion). Declarative `initial`/`animate`/`whileInView` props;
  `motion.create(Card)` when wrapping components.
- **`vite-plugin-pwa`** (`registerType: 'autoUpdate'`) + `workbox-window`
- YouTube embedding: **vendored react-youtube component** at
  `src/components/Youtube.tsx` over the `youtube-player` npm package (with
  `fast-deep-equal`); no `react-youtube` dependency, no PropTypes (React 19)
- `react-prop-types`-free; path alias `@/` → `src/` in tsconfig + Vite
- Scripts: `dev` = `vite`; `build` = `tsc --noEmit && vite build`;
  `lint` = `eslint .`; `preview` = `vite preview`

## Phased build order

1. **Scaffold**: Vite React-TS template, Tailwind, shadcn primitives (button,
   card, image, input, label, tabs, textarea), React Router, `@/` alias,
   `.gitignore` with `*.env`, `netlify.toml`.
2. **Layout**: `Navigation` + `Footer` + four routes (`/`, `/about`,
   `/performances`, `/contact`). "School" is an external link to
   https://school.learnzouk.com/, not a route.
3. **Pages** with content-as-code data arrays (below).
4. **Contact form** wiring (API below).
5. **SEO/analytics**: meta/OG/Twitter, canonical, sitemap.xml, robots.txt, GA.
6. **PWA**: VitePWA manifest + Workbox caching + SW registration with
   auto-reload.
7. **Perf**: hover image prefetch hook; React Compiler already on from step 1.
8. **Responsive pass** on the tour filter controls.

## Visual design (be exact — this is a visual site)

- **Overall aesthetic**: cinematic black. Every page background is
  `bg-black`, text `text-white` with `text-gray-400` secondary. Fixed navbar
  `bg-black/90 backdrop-blur-sm` (z-50); pages pad top (`pt-20`) to clear it.
- **Type scale**: hero h1 `text-5xl md:text-7xl font-serif font-display
  font-bold`; hero h2 `text-3xl md:text-5xl text-slate-300`; section headings
  `text-4xl md:text-5xl font-display font-bold`; body `text-xl text-gray-400
  max-w-2xl mx-auto`.
- **Navigation**: left brand link "Learn Zouk with Nina & Matheus"
  (`text-xl font-semibold`); center links Home/About/Performances/School/
  Contact (`hover:text-gray-300`); right Instagram + YouTube ghost icon
  buttons; mobile hamburger (Menu/X icons) opening a full-width
  `bg-black/95` column menu. About/Performances/Contact links prefetch route
  images on `onMouseEnter`.
- **Footer**: 3-column grid — brand blurb ("International dance instructors,
  performers, and choreographers specializing in Brazilian Zouk and
  Lambada"), quick links, and social icons with tooltip titles
  (@ninaandmatheus, @ninadarbello, @thsfranco, YouTube); bottom border-t
  copyright line.
- **Home hero**: full-viewport (`min-h-screen`) centered section over a
  full-bleed background photo (`object-cover opacity-50`, nudged `mt-16`
  below the navbar via a CSS `image-mask`). Staggered entrance: container
  fades/slides in (`y:20→0`, 0.8s), h1 delayed 0.2s, h2 0.2s, paragraph 0.4s,
  CTA button 0.6s. CTA: large button linking to school.learnzouk.com labeled
  "Zouk School" (plain `<a>`, not Router Link).
- **Tour schedule section** (`py-24`): centered heading "2025 Tour Schedule"
  + subtitle "Join us at dance events around the world", animated on scroll
  into view (`whileInView`, `viewport={{ once: true }}`). Events rendered in
  Radix **Tabs: Upcoming / Past**, computed from each event's `endDate` vs
  today. Per event row: name + date, "Festival" and "Location" badges,
  Google Calendar add-link (dates built into the calendar URL), external
  website icon-link, Instagram icon-link, and — for location events — a
  "Book Private" TidyCal button (`https://tidycal.com/` link). Instructor
  filter row of four buttons (All Events / Nina & Matheus / Just Nina /
  Just Matheus) with colored instructor badges per row; compact mobile
  sizing `px-2 py-1 text-xs gap-1` scaling to `px-4 py-2 text-sm gap-2` at
  `sm:`.
- **"Follow Us" carousel section** (`py-16`, overflow-hidden): a reusable
  **MediaCarousel** — draggable (drag/swipe), prev/next arrows (only when
  navigable), dot indicators, gradient caption overlay with clickable event
  title (group-hover color), slow infinite "breathing" scale animation
  `1→1.01→1` on image slides (toggle via `enableAnimation` prop), video
  slides with a mute toggle synced across all `<video>` elements. Slides:
  Elevation Zouk Festival (local `/elevation-promo.mp4`), Back to the Zouker
  (`/back-to-zouker.jpg`), Boston Zouk on the Docks (`/boston-zotd-2024.jpg`),
  and a text slide ("Global Dance Journey").
- **About page**: Radix **Tabs** for "Nina & Matheus / Nina / Matheus" bios
  (TabsList `bg-white/10`, active trigger `bg-white/80`), each bio with
  portrait + prose; below, animated "What We Do" cards (Classes / DJ /
  Performances) with hover effects and a "Book Us Now" CTA; then a "Global
  Impact" grid of event photos. `motion.create(Card)` wrappers with
  entrance animations.
- **Performances page**: centered heading "Our Performances" + subtitle; 2-col
  (`md:grid-cols-2 gap-8`) grid of dark cards (`bg-gray-900 p-4 rounded-lg`,
  staggered entrance `delay: index * 0.1`), each an `aspect-video` YouTube
  embed (via the vendored player, autoplay off) + title + gray description.
- **Contact page**: two-column feel — the active contact form: controlled
  name/email/message inputs (shadcn input/textarea/label, `required`),
  submit button, success message on 2xx; on error the card gets a red
  border, an error message, and the user's typed values are restored. (A
  TidyCal booking embed exists commented-out as a future option.)
- **Design tokens**: shadcn CSS variables in `src/index.css` mapped through
  `tailwind.config.js` (border/input/ring/background/foreground/primary/
  secondary/destructive/muted/accent/popover/card + radius scale);
  container centered, `padding: 2rem`, `2xl: 1400px`.

## Data model (content-as-code — typed const arrays in the components)

```ts
// src/components/TourSchedule.tsx
interface Event {
  startDate: string; endDate: string;   // ISO dates
  name: string; location: string;
  isLocation: boolean;                  // enables TidyCal private booking CTA
  link?: string;                        // event website
  instagramLink?: string;
  instructor?: 'nina' | 'matheus' | 'both';
}
// ~25 events across 2025: joint tours plus Nina solo (Paris, Warsaw,
// Saint-Laurent-d'Aigouze) and Matheus solo (Taiwan, Tokyo).

// src/pages/PerformancesPage.tsx
{ title: string; description: string; videoId: string }[]
// Zouk Town 2022 Demo (RkggR4Wsbqk), BDF 2022 Demo (Dg7sG2s6sd4),
// "I Have Nothing - BDF 2022" (h5p7bwqecn0), "No Lie - Zouktime 2022"
// (VGztJuwu-gw).

// src/components/MediaCarousel.tsx
interface MediaItem {
  title: string; location: string; url: string;
  type: 'video' | 'image' | 'text';
  media: string | null; description?: string;
}
// Homepage "Follow Us" items; also used generically via props
// { media: MediaItem[]; enableAnimation?: boolean }.

// src/hooks/usePrefetch.ts
// route → string[] of remote image URLs, warmed with new Image() on hover.
```

## External APIs / services (by name)

- **Celerity Forms** — contact form backend. `POST
  https://celerity-forms.web.app/api/formEntries/contact-91d937` with JSON
  `{ name, email, message }` (Content-Type: application/json). 2xx = success.
- **Google Analytics (gtag.js)** — measurement ID `G-QPJM45H9RD`, snippet in
  `index.html`; `useGoogleAnalytics` hook re-fires
  `gtag('config', 'G-QPJM45H9RD', { page_path })` on every Router location
  change (hook lives in `AppContent`, inside the Router).
- **YouTube IFrame API** via `youtube-player` (wrapped by the vendored
  component) — videos embedded by ID.
- **TidyCal** — private-booking links on location events (and a commented-out
  embed option on the contact page).
- **Google Calendar** — "add to event" links generated from each event's
  dates/location.
- **Imgur** — remote photo CDN (`i.imgur.com/...`) for About/Home imagery,
  mirrored in the prefetch map and Workbox runtime cache.
- **Netlify** — hosting; `netlify.toml` SPA redirect `/* → /index.html`
  (status 200).

## PWA configuration (exact)

- Manifest: name "Learn Zouk - Dance Classes with Nina and Matheus",
  short_name "Learn Zouk", theme/background `#000000`, `display: standalone`,
  portrait, categories `['education','entertainment','dance','fitness']`,
  icons 64/192/512 (512 maskable), start_url `/`.
- Workbox: precache glob `**/*.{js,css,html,ico,png,svg,jpg,jpeg,gif,webp}`;
  includeAssets adds image + mp4 types; CacheFirst runtime caches (365 days,
  cacheable statuses incl. 304) for `i.imgur.com`, `www.youtube.com`,
  `fonts.googleapis.com` (statuses 0/200), `fonts.gstatic.com` (0/200).
- `main.tsx`: `registerSW({ immediate: true, onNeedRefresh: () =>
  window.location.reload(), onOfflineReady: console.log })`.

## SEO

- `index.html`: title "Learn Zouk - Brazilian Dance Classes with Nina and
  Matheus"; description "Join Nina and Matheus for professional Brazilian
  Zouk dance classes…"; keyword list (zouk dance, brazilian zouk, dance
  classes, nina and matheus, lambada, online dance school…); OG + Twitter
  cards (`og-image.jpeg`, summary_large_image); robots `index, follow`;
  canonical `https://learnzouk.com/`; sitemap link.
- `public/sitemap.xml`: `/` (priority 1.0, weekly), `/about`,
  `/performances`, `/contact` (0.8, monthly).
- `public/robots.txt`: allow all + sitemap reference.

## Acceptance criteria

1. `pnpm build` (tsc --noEmit + vite build) and `pnpm lint` (incl.
   react-compiler rule) pass clean.
2. All four routes render; deep links work on Netlify (SPA redirect).
3. Home: staggered hero animation, working "Zouk School" external CTA, tour
   schedule with correct Upcoming/Past split (relative to today), instructor
   filter buttons functional and fitting a 360px viewport, carousel drags
   with arrows/dots, video slide mutes/unmutes and pauses off-slide.
4. About: tab switching works, images load (distinct per slot), cards
   animate in on scroll.
5. Performances: four YouTube embeds load and play; no console errors.
6. Contact: validation blocks empty submits; success message on 2xx; on
   network failure the typed values are restored and an error state shows.
7. PWA: installable (manifest + icons), service worker registers on load,
   offline navigation works after first visit, reload fires after a new
   build (`onNeedRefresh`).
8. Hovering About/Performances/Contact nav links prefetches their images
   (network tab).
9. Analytics: page_view events fire on client-side route changes, not just
   initial load.
10. Dark cinematic aesthetic throughout: black backgrounds, white/gray text,
    blur navbar, generous vertical rhythm (`py-24` sections).
