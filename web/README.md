# Arabic Cultural Club of Sharjah — Next.js site

A standalone Next.js (App Router, TypeScript) build of the club's redesigned website. It reproduces the
Figma Make app in the repository root pixel for pixel, without the Payload CMS / Figma platform runtime,
so it runs and deploys anywhere Next.js does (Vercel, Node server, Docker).

## Stack

- **Next.js 16** App Router, React 19, React Server Components by default; client components only where
  interaction is needed (header menu, filters, gallery, forms, modals).
- **TypeScript** in strict mode with `noUncheckedIndexedAccess`.
- **Tailwind CSS v4** with the design tokens in `src/app/globals.css`.
- **next/font** self-hosts IBM Plex Sans Arabic (body) and Noto Naskh Arabic (display): no render-blocking
  Google Fonts request.
- **next/image** for every photo (AVIF/WebP, responsive `sizes`, lazy loading, branded fallback on error).
- **ESLint** (`eslint-config-next` core-web-vitals + TypeScript, import ordering) and **Prettier** (with the
  Tailwind class sorter).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                 | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Development server                          |
| `npm run build`        | Production build (pre-renders ~760 pages)   |
| `npm start`            | Serve the production build                  |
| `npm run lint`         | ESLint                                      |
| `npm run typecheck`    | `tsc --noEmit`                              |
| `npm run format`       | Prettier write                              |
| `npm run check`        | Typecheck + lint + format check (CI)        |

Copy `.env.example` to `.env.local` to configure the public site URL, search-engine indexing and Google
Analytics. Indexing is off by default, matching the original preview deployment.

## Structure

```
src/
  app/                    Routes: home, catch-all inner pages, not-found, sitemap, robots, manifest,
                          and /api/newsletter (proxy to the official newsletter endpoint)
  components/
    layout/               Header, Footer, ScrollToBottom, Analytics
    home/                 One component per home page section
    views/                One component per inner page type (catalog, article, book, program, contact…)
    content/              FilteredCards, RichContent (captured HTML renderer), AboutSection
    forms/  media/        NewsletterForm, ContactForm, VideoButton, Gallery
    ui/                   Design-system primitives: Icon, Photo, TextLink, PageBanner, EditorialCard, Modal…
    seo/                  JSON-LD
  lib/                    Site config, content selectors, route resolver, SEO schema, fonts, helpers
  data/                   Build-time content snapshot (JSON)
  types/                  Content types
```

## Content

Content is a build-time snapshot of the club's official site (`src/data/*.json`), the same data the root
app uses. To refresh it, run `scripts/snapshot-club.py` from the repository root, copy the generated JSON
from `src/club/data/` into `web/src/data/`, and rebuild. Forms that the original site owns (membership,
bookings, events) hand off to the official site; the contact form prepares an email draft; the newsletter
form proxies to the official endpoint and reports success only when it confirms.

## SEO and accessibility

Per-page titles, descriptions, canonical URLs and Open Graph tags; `sitemap.xml`, `robots.txt` and a web
manifest; Organization, NewsArticle and Event JSON-LD. Markup is RTL Arabic with a skip link, landmark
regions, labelled navigation and breadcrumbs, keyboard-operable menu and native `<dialog>` modals,
visible focus styles and reduced-motion support.
