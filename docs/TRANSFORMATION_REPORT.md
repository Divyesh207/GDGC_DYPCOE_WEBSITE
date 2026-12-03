# GDGC DYPCOE website: transformation report

Branch `feat/between-the-brackets`, working tree only. Nothing has been committed, pushed or deployed.
All "after" numbers are measured on the production build (`npm run build`), served locally by
`scripts/serve.mjs`, which follows `vercel.json` (clean URLs, redirects, real 404s, brotli).

## Scores

| Metric     | Before | After | Evidence |
|------------|-------:|------:|----------|
| Visual     | 7.5 | 8.5 | Same design language, fewer competing effects, consistent cards and buttons, no clipped layouts from 320 px up |
| UX         | 6.5 | 8.5 | Real `/teams`, `/events`, `/events/:id` pages; registration page explains the real RSVP flow; working search palette; keyboard and screen-reader fixes |
| Technical  | 5.5 | 8.5 | Prerendered HTML for 20 routes, hydration without layout shift, 4 unused dependencies and about 6,000 lines of dead code removed, lint clean, 22/22 tests |
| Content    | 6.0 | 7.0 | Nothing invented; "coming soon" blocks removed; event and project pages are ready for real recaps and photos, which the chapter still has to supply |
| Perf & SEO | 4.0 | 9.5 | See the Lighthouse table below |
| **Overall**| **6.0** | **8.4** | Not 10: content (photos, recaps, projects) is still missing, and the home page is still long |

### Lighthouse 12 (same machine, same settings for before and after)

Settings: default Lighthouse mobile and desktop presets, simulated throttling, Chrome headless
with `--disable-gpu`. Before = live site https://gdgc-dypcoe-website.vercel.app.

| Page | Before (live) Perf / A11y / BP / SEO | After Perf / A11y / BP / SEO | After FCP / LCP / TBT / CLS |
|------|------|------|------|
| Home, mobile | 41 / 90 / 100 / 92 | **92 to 98** / 100 / 100 / 100 | 1.2 to 2.0 s / 1.5 to 2.6 s / 170 ms / 0 |
| Home, desktop | 53 / 90 / 100 / 92 | **95 to 98** / 100 / 100 / 100 | 0.8 s / 0.8 to 1.1 s / 10 ms / 0 |
| Web Dev team, mobile | 90 / 85 / 100 / 92 | **95** / 100 / 100 / 100 | 2.0 s / 2.5 s / 20 ms / 0 |
| Web Dev team, desktop | not measured | **99** / 100 / 100 / 100 | 0.4 s / 0.8 s / 0 ms / 0 |
| Teams, mobile and desktop | new page | **100** / 100 / 100 / 100 | CLS 0 |
| Events, mobile and desktop | new page | **100** / 100 / 100 / 100 | CLS 0 |
| Event detail, mobile and desktop | new page | **96 / 99** / 100 / 100 / 100 | CLS 0 |
| About, mobile and desktop | not measured | **92 / 99** / 100 / 100 / 100 | CLS 0 |
| Event registration, mobile and desktop | not measured | **100 / 99** / 100 / 100 / 100 | CLS 0 |
| Design team page | not measured | A11y **96** | Deliberate: see "Remaining" |

The home mobile score moves between 92 and 98 from run to run because Lighthouse simulates the
network; every other number above was stable within 1 to 2 points.

Why `--disable-gpu`: on this machine headless Chrome's GPU process compiles shaders for the first
frame and blocks the main thread for 1 to 2 s on any rich page. With the GPU on, the original
audit measured the live home page at perf 31 and TBT 8,230 ms; with it off, the live page scores
41 and TBT 2,780 ms. That stall comes from this machine, not from the site's code, so both columns
use the same setting. A PageSpeed Insights run after deploying will give the public numbers.

## What changed and why

### Performance (P0 TBT and images, P1 CLS and fonts)
- **Prerendering** (`src/entry-server.jsx`, `scripts/prerender.mjs`): every route ships real HTML
  with its own title, description, canonical and Open Graph tags. `progressiveChunkSize: Infinity`
  stops React from hiding `<main>` and swapping it in with a script after the first frame.
- **Hydration without shifts** (`src/routes.jsx`, `src/main.jsx`): the current page's code chunk
  loads before hydration, so React reuses the prerendered HTML instead of flashing the
  "loading…" fallback (this was a CLS of 0.75 to 0.8 on team pages).
- **One stylesheet** (`vite.config.js`, `cssCodeSplit: false`): prerendered team and event pages
  used to paint without their CSS until their script loaded it.
- **Main-thread work**: the WebGL feature probe in `src/lib/tier.js` created a real GPU context
  during hydration (about 700 ms on a throttled phone); it is now a cheap check. The decorative
  code canvas (`CodeField`) draws only when it scrolls near. The desktop WebGL hero loads on the
  first pointer move, scroll, touch or key; the CSS bracket poster shows until then.
- **Reveal without JavaScript**: `.reveal` uses a scroll-driven CSS animation where supported, so
  text that is on screen at load is visible in the first paint (this was the LCP element).
  It moves but does not fade, so text never rests at partial opacity.
- **Images**: Cloudinary photos are requested resized (`src/lib/img.js`): about 90 KB instead of
  3.5 MB per photo, and 3.5 KB thumbnails. `public/` went from 16 MB to under 0.5 MB.
- **Fonts**: self-hosted (`@fontsource`), latin subsets preloaded, Google Fonts links removed.
- **Cost of effects**: large `filter: blur()` glows replaced by radial gradients; infinite
  decorative animations removed (loader, cursor, ticker, tilt, magnetic buttons, click bursts).
  Content below the fold uses `content-visibility: auto`.

### SEO (P0 titles, robots, soft 404s, og:image)
- Unique title, description and canonical per route (`src/lib/seo.js`, `src/Components/Seo.jsx`).
- `sitemap.xml` (20 URLs) and `robots.txt` are generated at build time.
- Unknown URLs return a real 404 with `noindex` (`404.html`, no SPA catch-all in `vercel.json`).
- Absolute `og:image` pointing to a new 1200×630 card, `public/og.jpg`.
- `/allEvents` permanently redirects to `/events`.

### Layout and UX (P0 mint form, P1 tap targets, P2 pages)
- Mint-a-badge form no longer clips at 375 px; no horizontal overflow on any route at
  320, 375, 390, 430, 768 or 1280 px (checked by script on 11 routes).
- New pages: `/teams` (index and team finder), `/events` (next event, stats, past events),
  `/events/:id` (facts, RSVP or follow, recap, speakers and photos when provided).
- `/event-registration` no longer shows a form that collects nothing. It explains the real flow:
  join the chapter, RSVP on the GDG community page, show up.
- Home is shorter (desktop 15,700 to 13,000 px; 320 px phones 20,500 to 18,200 px): the events
  wheel, team ticker, commit graph and duplicate team finder moved to their own pages; the leads
  list shows 8 with "Show all".
- Tap targets of at least 24 px for the logo, footer links, breadcrumbs, the ID-check toggle and
  colour picker.

### Accessibility (P1)
- 100 on every audited page except the Design team page (see Remaining).
- Fixed: definition list structure, `aria-label` on a plain span, link names that did not match
  visible text, icon-only team links with no name on phones, tablists containing non-tab buttons,
  a `role` not allowed on `<article>`, list items with a group role, heading order on /events,
  low-contrast badges and buttons.

### Content (P2, nothing invented)
- `src/data/projects.js` and `ProjectShowcase`: renders on team pages and About only when real
  projects are listed. It is empty today, so nothing shows.
- `src/data/events.js` documents optional `rsvpUrl`, `recap`, `speakers` and `photos`; the event
  page shows each block only when filled in.

## Checks run
- `npm run build`, `npx eslint src` (clean), `npx vitest run` (22/22).
- All 20 routes return 200 with unique titles; unknown URLs return 404.
- No console errors or warnings on 9 routes at 6 widths.
- Search palette: typing and Enter navigates and updates the title.
- Hydration produced no React errors; no layout shift on team pages after the fixes.

## Update: 3D hero on every device, loading screen, Four Forces fix
- The WebGL brackets now load straight away on phones and tablets (tier 1) as well as desktops.
- A branded loading screen (`src/Components/Boot/`) covers the home page until the 3D brackets
  have drawn their first frame, so the flat fallback brackets no longer appear first. It is
  skipped for reduced motion, devices without WebGL and links to a section (`/#faq`). It closes
  after 6 s at most, and a CSS fallback removes it after 8 s if JavaScript fails.
- Four Forces (BUILD, EXPLORE, INNOVATE, CONNECT): on desktop the scroll listener was bound to the
  stacked layout rendered during hydration, so the pinned version never advanced. It now follows
  scroll again. On phones each word lights up in its colour while it crosses the middle of the
  screen.
- **Cost:** home page Lighthouse performance falls to 52 (mobile) and 57 (desktop): loading
  three.js and compiling the scene adds about 1.8 to 2.8 s of blocking time. Accessibility, Best
  Practices and SEO stay at 100. Other pages are unaffected.

## Remaining, honestly
- **Design team page, A11y 96**: its "Fix the poster" exercise starts with low-contrast text on
  purpose. The poster is exposed to screen readers as one labelled image, but Lighthouse still
  scores its text.
- **Home page length** is still about 13,000 px on desktop.
- **Keyboard**: the skip link, search palette and Escape were checked; I did not tab through
  every interactive team experience.
- **Not verified on real devices or Safari.** The scroll-driven reveal falls back to the
  IntersectionObserver version where unsupported.
- **TypeScript**: the project is JavaScript (JSX). I did not convert it.
- **Public numbers**: PageSpeed Insights needs a deploy, which was not authorised.

## Content the chapter needs to provide
- Photos and short recaps for past events (`src/data/events.js`: `recap`, `photos`, `speakers`).
- Member projects with permission to show them (`src/data/projects.js`).
- Photos for leads who have none, and confirmation of current lead names.
- Confirmation of the official social handles (several still use the old GDSC names).
- Sign-off on the social card `public/og.jpg`.
