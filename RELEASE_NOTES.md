# Release notes

## v1.0.0-rc.1 — QA (2026-12-10)

First complete build of the Martini Design Studio website, from the approved design canvas.

**Pages:** Home · Portfolio (all + Residential, Commercial & Service Spaces, Individual Rooms) ·
6 project pages · About · Design Process · Services · Contact · 404.

**Features:** stacked logo, animated two-line hamburger and full-screen menu with photo preview,
editorial portfolio grid driven by `lib/projects.ts`, project pages with specs, captions, materials
and prev/next, five-stage process accordion, two service packages with comparison table and
pre-filled contact links, contact form with validation, file attachments, loading/success/error states.

**Release setup:** QA/production build profiles (`npm run release:qa`, `npm run release:production`),
QA builds are not indexable (meta robots, robots.txt, X-Robots-Tag) and show a version badge,
`/version.json`, hosting config for Vercel, Netlify/Cloudflare Pages and Apache (`.htaccess`),
security and cache headers, favicon set + web manifest, Open Graph image, sitemap, schema.org data.

**Checked:** all routes at 1440/1024/390 px, no console errors, no horizontal overflow.
Lighthouse (mobile, local server): Performance 90–91, Accessibility 100, Best Practices 100
(SEO is intentionally lower on QA because indexing is blocked).

**Before production:** replace all [placeholders] (the production release refuses to build until
they are gone), add the designer portrait and real project details, set `NEXT_PUBLIC_SITE_URL`
and connect `NEXT_PUBLIC_CONTACT_ENDPOINT`.
