# Mamozai — One identity, a worldwide community

A mobile-first static website for the Mamozai heritage and community platform. It uses Next.js App Router, TypeScript, Tailwind CSS, React Leaflet and Leaflet. Route copy is maintained as typed content; each of the 14 public routes is generated as static HTML with route-specific metadata.

## Local development

Requirements: Node.js 20.9 or newer and pnpm 11.25.0. The `packageManager` field pins pnpm for Corepack.

```sh
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
pnpm dev
```

The development server runs on port 3000. Run the checks and create the production export with:

```sh
pnpm typecheck
pnpm lint
pnpm build
```

The static website is generated in `out/`.

## Public routes

The homepage and these 13 sections make up the public site: `/about/`, `/region/`, `/map/`, `/history/`, `/culture/`, `/worldwide/`, `/education/`, `/development/`, `/research/`, `/news/`, `/gallery/`, `/join/` and `/contact/`. Navigation is shared through `components/site-shell.tsx`. Individual content pages use explicit route modules in `app/` and the reusable view in `components/content-page.tsx`. Page copy and descriptive SEO fields are maintained in `content/pages.ts`; shared metadata handling is in `lib/content-metadata.ts`. Keep `public/manus-routes.json` and `app/sitemap.ts` synchronized if routes change.

## Geographic records

The map accepts GeoJSON, KML and KMZ files in the visitor's browser. It provides search, feature information, selection and geometry-layer toggles for places, lines and areas contained in imported files. Imported features are displayed only in that browser session. The application does not upload or persist those files. No map center, boundary, settlement, road or geographic statistic is bundled. Imported records are not independently verified. A user-drawn Mamozai boundary is a proposed community reference, not an officially recognized administrative boundary. Leaflet retrieves OpenStreetMap tiles after geographic data is loaded; retain the displayed attribution.

## Content standards and current limitations

Public copy avoids invented history, population, administrative status, settlements, membership counts and development results. Content distinguishes verified, community-submitted, under-research and proposed records. Identifiable photos, interview recordings and private information require consent before publication. The founder's technology, education and innovation vision is framed as an aspiration.

The Join and Contact forms prepare a text file locally. They do not register a volunteer, transmit a message or save personal data on a server. No verified email address or receiving service was provided. There is no CMS, database, login, submission review queue or admin interface in this frontend-only release. Urdu and Pashto need human review; historical names and culturally significant terms are not automatically translated.

## SEO and deployment

`app/sitemap.ts` and `app/robots.ts` generate the sitemap and crawl policy. Page metadata includes unique titles, descriptions, keywords, canonical URLs, Open Graph and Twitter fields. The site adds Organization and WebSite structured data. `app/not-found.tsx` supplies a noindex error page; the static host must return a real 404 for paths with no exported file.

The intended canonical origin is `https://mamozai.com`. Configure the domain and TLS with the selected host before launch, then verify live route status codes, canonical/social image URLs, sitemap, robots and redirects. A static build and Vercel-ready `vercel.json` are included. Run `pnpm build` and deploy `out/` with clean-path routing for trailing-slash routes. The managed project also has a static build contract targeting `out/`. No application secrets or server-side environment variables are required for this frontend.

If a receiving form, account system, database or private admin is added later, implement it with server-side credentials, storage, authorization, moderation and consent handling. Never place API secrets in client code.
