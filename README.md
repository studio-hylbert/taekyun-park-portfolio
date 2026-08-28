# Taekyun Park, composer portfolio

Static portfolio site for the composer Taekyun Park, built with Next.js 16 (App Router),
React 19, and Tailwind CSS v4. Every route is prerendered at build time.

## Running

```bash
npm run dev      # http://localhost:3000
npm run build    # static prerender of all routes
npm run start    # serve the production build
npm run lint
```

## Structure

```
app/
  page.tsx              hero + homepage sections
  (pages)/              every inner page, sharing one header/footer layout
    biography/
    works/              by genre + by date
    performances/       premieres + arranging credits
    media/              video gallery
    cv/                 education, awards, study, engagements
    contact/
  sitemap.ts robots.ts icon.svg
components/             Hero, SiteHeader, SiteFooter, PageHeader, Prose, WorkList,
                        VideoGallery
content/                all copy and data. No content lives in components
public/images/          art-directed crops of the studio portrait
```

## Content model

`content/` is the single source of truth. The site derives every view from it,
so a work is entered once and appears in each ordering automatically.

| File | Holds |
| --- | --- |
| `site.ts` | name, email addresses, affiliation, navigation tree, hero pull quote |
| `works.ts` | the catalogue; `worksByGenre()` and `worksByYear()` derive both listing pages |
| `performances.ts` | performance history and arranging credits |
| `cv.ts` | CV sections |
| `bio.ts` | the biography, plus the condensed version used as the homepage introduction |
| `videos.ts` | the YouTube gallery: ids, titles, durations, and which thumbnail variant exists |

Adding a work means appending one object to `works` in `content/works.ts`. The
genre listing, the chronological listing, the homepage's "Selected Works" count,
and the `performed` marker all follow from it.

`performed: true` marks works that have received a public performance; the
listings render it as ✳ with a legend.

## Deployment

The site is a static export served by GitHub Pages. Pushing to `main` runs
`.github/workflows/deploy.yml`, which lints, builds, and publishes `out/`.
There is nothing to run by hand.

Two values come from the environment rather than being written into the source:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Subdirectory the site is served from. A project repository serves from `/<repo>`, so this must match, or every asset 404s. |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for `sitemap.xml` and the Open Graph tags. |

The workflow fills both from `actions/configure-pages`, so neither is duplicated
in the repository and moving to a custom domain needs no code change: set the
domain in the repository's Pages settings and the next build picks it up.

To reproduce a deployed build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/taekyun-park-portfolio \
NEXT_PUBLIC_SITE_URL=https://studio-hylbert.github.io/taekyun-park-portfolio \
  npm run build
npx serve out            # or any static file server
```

`npm run dev` needs neither variable; it serves from `/`.

Two details that a static export depends on:

- `public/.nojekyll` stops GitHub Pages running the output through Jekyll, which
  ignores directories beginning with an underscore and would drop all of `_next`.
- `trailingSlash: true` emits `works/index.html` rather than `works.html`, so
  routing does not rely on the extension fallback.

## Media gallery

`/media` lists the recordings from the YouTube channel. Tiles are click-to-play:
nothing from YouTube loads until one is activated, and playback then runs through
`youtube-nocookie.com`, so a visitor who never presses play is never handed a
YouTube cookie.

Stills come from `i.ytimg.com` rather than being copied into the repository, so
they cannot go stale. `next.config.ts` allows that host. Each entry records which
thumbnail variant actually exists: `maxresdefault` is a true 1280x720 frame,
while older uploads may only have `sddefault`, whose letterbox bars `object-cover`
crops back to the 16:9 content area.

Adding a video means appending one object to `videos` in `content/videos.ts`. The
gallery, the homepage "Watch" section, and both counts follow from it.

## Images

A static export has no image optimizer, so images are authored at the sizes they
are served at, and the hero is a hand-written `<picture>` rather than
`next/image`. That is deliberate: two `next/image` elements toggled with
`hidden md:block` would both be preloaded, because a priority image emits a
preload link whether or not it is displayed, so every phone would download the
desktop crop as well. The `<picture>` fetches exactly one file per viewport.

The source portrait is a 2:3 studio frame, so the crops are art-directed rather
than produced by letting one file cover every viewport:

| File | Use |
| --- | --- |
| `hero-wide.jpg` (2880×1620) | desktop hero. Head-to-waist, subject right of centre. The studio backdrop is extended sideways by stretching the outermost pixel columns, which reads as a continuation because the gradient runs vertically. |
| `hero-portrait.jpg` (1600×2400) | hero below `md`, full vertical frame |
| `portrait.jpg` (1200×1800) | biography sidebar |
| `og.jpg` (1200×630) | Open Graph card |

They are derived from the source portraits by:

```bash
./scripts/build-images.sh <hero.jpg> [biography.jpg]
```

The second argument is optional and only feeds `portrait.jpg`. Passing a second
pose lets the biography page differ from the hero. Use a frame from the same
session: two poses from one shoot read as variety, two poses from different
shoots read as two different people.

The script expects a roughly 2:3 studio frame with the subject centred against a
plain backdrop, and writes every output with `-strip`, so camera model, serial
numbers, timestamps, and any GPS tags never reach the repository. It prints an
EXIF count per file afterwards so that can be checked rather than assumed.

The source photograph itself is not in this repository; only the derived crops
are. Requires ImageMagick.

Note: `next start` serves optimized images from `.next/cache/images` and will
keep serving a stale variant after a file in `public/images/` is replaced under
the same name. Clear it with `rm -rf .next/cache/images` after swapping images.

## Rights

The code in this repository is the author's own. The photographs and the
biographical and catalogue text are not: they are Taekyun Park's, published here
because they belong on his site, and are not offered for reuse.

## Contact policy

The site is deliberately email-only. No telephone number and no postal address
appear anywhere in `content/`, and there is nothing to strip from a build. If
either is ever needed, add it consciously rather than restoring it.

## Design system

Two typefaces, set as Tailwind theme tokens in `app/globals.css`:

- **EB Garamond** for headings, body copy, and the site title. Loaded via `next/font`.
- **Jost** for navigation, labels, and eyebrows, always uppercase at `0.2em` tracking.

The palette is monochrome with warm-neutral tints sampled from the portrait's
backdrop, so page and photograph share a temperature. Tokens: `ink`, `ink-soft`,
`ink-muted`, `rule`, `paper`, `paper-alt`.

The header is two-tier, a thin utility bar above the branding and primary nav,
and the nav overlays the hero image on the homepage via `<SiteHeader overlay />`.
