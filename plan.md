# Mamozai website implementation plan

## Product and implementation approach

Build a public-facing, mobile-first Next.js App Router site with TypeScript and Tailwind CSS, exported as static HTML for a simple frontend-only first release. Use reusable layout, navigation, cards, content sections and metadata helpers. Keep route content in a structured, typed registry so reviewed text and later CMS-backed data can replace the sample editorial copy without rebuilding page templates. No private data, account system, persistent submission storage or insecure public administration is introduced in this phase.

The site will include the 14 requested public routes: Home, About Mamozai, Kham Mamozai, Interactive Mamozai Map, History and Heritage, Culture and Traditions, Mamozai Worldwide, Education and Youth, Community Development, Research and Documentation, News and Updates, Photo and Video Gallery, Join Mamozai Worldwide, and Contact. Each route will have distinct initial HTML content, an H1, descriptive title and description, canonical address, Open Graph and Twitter metadata. A generated sitemap, robots document, organization/website structured data, internal links and route manifest will support indexing and sharing.

Implement the map as a data-driven client island using Leaflet. Do not supply a guessed map center, boundary, settlements, roads or population. Start without geographic overlays and explain the data status. Allow visitors to load a GeoJSON, KML or KMZ boundary/location file in their browser; render imported geometry only for that visitor's session. Present the Kham boundary as community-proposed wherever imported, never as an official administrative boundary. Keep the ingestion boundary modular so verified geographic data can later be curated server-side.

Content will distinguish verified source material, community-submitted material, research in progress and proposed ideas. Since no histories, archive media, updates, map files, verified email address, translations or institutional records were supplied, avoid fictional factual claims and mark editorial prompts or future collections explicitly. The digital development aspiration is future-facing, not an existing achievement. Obtain consent before future publication of identifiable photographs, interviews or personal information.

The archive, news, map and participation pages will use typed data models and visible empty states designed for future moderation and management. Phase one will not claim submissions have been delivered or stored. The Join and Contact interfaces will explain their current frontend-only status rather than simulate a successful backend submission. Future registration, secure administration, approval queues, durable uploads and database persistence require a separately configured backend.

## Project structure

- `app/`: App Router layouts, homepage, explicit static content routes, sitemap and robots documents.
- `app/map/`: Map route and browser-only geographic import/render controls.
- `components/`: shared navigation, footer, content-page renderer, forms and browser-only map components.
- `content/`: typed route copy, status labels and metadata.
- `lib/`: route metadata and GeoJSON/KML/KMZ parsing helpers.
- `public/`: route manifest and local visual assets; `app.config.ts` holds literal platform logo metadata.
- `plan.md`, `TODO.md`, `README.md`: project documentation and delivery status.

## Design direction

Three uncommon visual directions considered for this brief (each estimated probability is below 0.10): a high-contrast Swiss editorial archive (0.08), a restrained alpine field-notes journal (0.06), and a dark museum exhibition interface (0.04). Select the alpine field-notes journal, aligned with the founder's specified deep forest green, warm white and muted gold palette.

- **Design movement:** Contemporary editorial field journal, with the restraint of a cultural institution and the clarity of a modern digital archive.
- **Core principles:** Identity before decoration; visible sourcing and uncertainty; generous reading space; usable on small screens and with assistive technology.
- **Color philosophy:** Deep forest green `#00120B` anchors trust and continuity. Warm white `#F7F6F0` supports long-form reading. Muted gold `#D4AF37` marks selected actions and archive details without dominating. Charcoal supports contrast and hierarchy.
- **Layout paradigm:** An editorial, left-aligned reading column with asymmetric section breaks, wide landscape feature panels and stacked mobile navigation; avoid repetitive centered card grids.
- **Signature elements:** Fine topographic linework used as abstract ornament only; small source/status labels beside relevant content; a narrow gold rule as a section marker.
- **Interaction philosophy:** Clear navigation and reversible controls. Map uploads remain local to the browser session. No fake counters, success confirmations or implied public submissions.
- **Animation:** Subtle opacity/position transitions for navigation and content, respecting `prefers-reduced-motion`; no perpetual parallax or motion-dependent information.
- **Typography system:** A refined serif display face paired with a neutral sans-serif for body and interface text; strong mobile legibility, restrained uppercase labels and comfortable line lengths.
- **Brand essence:** A public digital record connecting Mamozai heritage and diaspora through sourced documentation. Personality: grounded, welcoming, careful.
- **Brand voice:** Direct, warm and precise. Example lines: “One identity. A worldwide community.” “Explore what is documented. Help us preserve what comes next.”
- **Wordmark and logo:** A bespoke text wordmark with a simple line-based mountain/record mark; the abstract mark is decorative, not a geographic boundary or official seal.
- **Signature brand color:** Deep forest `#00120B`.

## Serving and future extensions

Use static export with a Node build environment and no application server, database or credentials. Avoid importing personal information into public output. Geographic assets uploaded in the browser are parsed and shown locally; no upload endpoint is implied. Define clear typed boundaries for later CMS, authentication, moderation, localized route content and database integration. English is the authored first language; Urdu and Pashto are future reviewed locale routes, with no automatic translation of names or culturally significant terms.

## Delivery scope and constraints

Implement the actual pages and shared navigation, responsive front end, route-specific discoverability metadata, route manifest, map-ready architecture, content accuracy labels, setup/deployment instructions and build verification. The supplied GitHub repository is currently README-only. Its connector authentication is unavailable in this session, and the managed project's repository is currently Manus-managed. Do not claim a GitHub commit or switch the project to the existing GitHub repository unless the approved GitHub transfer workflow becomes available.
