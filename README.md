# Martini Design Studio — website

Next.js 16 + TypeScript, exported as a static site (`out/`) that can be hosted anywhere.
Built from the approved design canvas "Martini Design Studio — Website".

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # serve out/ locally
```

Requires Node 20+.

## Where things live

| What | File |
| --- | --- |
| Colours, type, spacing (design tokens) | `app/globals.css` (`:root`) |
| Studio name, phone, email, Instagram, designer name | `lib/site.ts` |
| Portfolio projects | `lib/projects.ts` |
| Portfolio categories | `lib/categories.ts` |
| Design process stages | `lib/process.ts` |
| Service packages + comparison table | `lib/services.ts` |
| Homepage selection | `app/page.tsx` (`featured`) |
| Photos (originals) | `assets/photos/` |

Text in **[square brackets]** is a placeholder from the approved design that still needs real information
(phone, email, Instagram, designer name, project locations/areas/years, portrait photo).
Contact details stay plain text until `href` is filled in, so there are no dead links.

## Languages

Polish is the default language at the root of the site; English lives under `/en/`.
The PL / EN switch in the header and menu opens the same page in the other language.

| Polish | English |
| --- | --- |
| `/` | `/en/` |
| `/portfolio/`, `/portfolio/mieszkalne/`, `/portfolio/komercyjne/`, `/portfolio/pojedyncze-wnetrza/` | `/en/portfolio/`, `/en/portfolio/residential/` … |
| `/portfolio/<project>/` | `/en/portfolio/<project>/` |
| `/o-mnie/`, `/proces/`, `/uslugi/`, `/kontakt/` | `/en/about/`, `/en/process/`, `/en/services/`, `/en/contact/` |

- Every text is written as `{ pl: '…', en: '…' }`: content in `lib/projects.ts`, `lib/process.ts`,
  `lib/services.ts`, `lib/categories.ts`, `lib/site.ts`; interface texts in `lib/dict.ts`; page-specific
  texts at the top of `views/*.tsx`; form texts in `components/ContactForm.tsx`.
- Addresses are defined in `lib/i18n.ts`. Routes: `app/(pl)/…` and `app/(en)/en/…` (thin files that
  render the shared views in `views/`). Each page has canonical and hreflang links; the sitemap lists both.
- The Polish copy is written in a gender-neutral first person; adjust wording if you prefer.

## Adding a project

1. Put the photos (JPG/PNG, ≥ 2000 px wide) in `assets/photos/`, e.g. `loft-living.jpg`.
2. Add an entry to `lib/projects.ts` referencing them as `{ src: 'loft-living', alt: '…' }`.
3. `npm run build` — responsive WebP sizes are generated automatically (`scripts/build-images.mjs`).

The portfolio grid, category pages, counts, prev/next links and sitemap update themselves.
Set `showPlaceholderProjects: false` in `lib/site.ts` to hide the three empty `[Project name]` slots from the design.

## Contact form

The form POSTs `multipart/form-data` (fields + `attachments` files) to `NEXT_PUBLIC_CONTACT_ENDPOINT`
(see `.env.example`). Any 2xx response shows the "Thank you" state. It works with your own API or a form
service such as Formspree, Basin or Getform.

Until an endpoint is set, submitting shows an honest "not sent — not connected yet" message with the
direct contact details. It never pretends a message was sent.

Fields: name*, email*, phone, location, propertyType, size, package, message*, attachments
(PDF/JPG/PNG/WEBP/HEIC, ≤10 MB each, ≤25 MB total, ≤10 files).

## Fonts

Quicksand (body) and Barlow Condensed (logo/display) are self-hosted via `@fontsource`.
Barlow Condensed is the web stand-in for DIN Condensed / Bahnschrift Condensed used in the design;
to use a licensed DIN Condensed web font, add it and put its name first in `--font-brand`.

## Releases

```bash
cp .env.example .env.qa            # fill in the QA address (and a test form endpoint, optional)
npm run release:qa                 # → dist/martini-qa-<version>.zip
npm run release:production         # blocked until every [placeholder] is replaced
```

QA builds show a small "QA · v…" badge, are hidden from search engines (meta robots, robots.txt,
X-Robots-Tag header) and include `/version.json`. See `QA_CHECKLIST.md` and `RELEASE_NOTES.md`.

## Deploy

Any static host works — upload the contents of the release zip (or `out/`).

- **Vercel / Netlify / Cloudflare Pages:** `vercel.json`, `netlify.toml` and `_headers` are included
  (build `npm run build`, output `out`). Set `NEXT_PUBLIC_RELEASE_ENV=qa` on the QA project.
- **GitHub Pages (QA):** `npm run release:pages` builds the QA site into `release/` for
  https://kubiakomichal.github.io/martini-design-studio/, then `npm run publish:pages` pushes that folder
  to the root of a `release` branch (only the built site lives there; `main` keeps the source).
  One-time setup: repo **Settings → Pages → Deploy from a branch → `release` / `(root)`**.
  Repeat both commands after every change. The contact form endpoint comes from `.env.qa`
  (`NEXT_PUBLIC_CONTACT_ENDPOINT`). Pages on a private repo needs a paid GitHub plan.
- **Shared Apache hosting (home.pl, nazwa.pl, cyber_Folks…):** unzip into `public_html`; the
  included `.htaccess` handles HTTPS, trailing slashes, 404 page, caching and security headers.
Set `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, Open Graph) and `NEXT_PUBLIC_CONTACT_ENDPOINT`.
