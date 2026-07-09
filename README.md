# NovaStack — Merged Site (Next.js)

A merged Next.js 14 (App Router + TypeScript + Tailwind + Framer Motion) site
combining the structure, sections, and motion language of wearezylo.com and
phaedrasolutions.com into one brand, strictly in Blue / White / Black.

## What was matched from the source sites
- Zylo: near-black hero/CTA sections with grain texture + glowing blue blobs,
  bold tight display headlines, pill buttons, animated stat counters, infinite
  logo marquee, scroll-reveal fade-ins, sticky blurred nav.
- Phaedra: white content sections with black headlines + blue accents,
  card-grid services/industries, award-style badges pattern, testimonial cards,
  black footer for contrast, hover-lift cards.

## Getting started

npm install
npm run dev

Open http://localhost:3000

## Build for production

npm run build
npm run start

## Pages
- / — Home (animated hero, marquee, animated stats, services, process, industries, testimonials, CTA)
- /services — Service category grid
- /industries — Industries served
- /case-studies — Work/case studies
- /about — Company story & animated stats
- /contact — Contact form

## Animation system
- components/Reveal.tsx — scroll-triggered fade/slide-up wrapper (Framer Motion)
- components/AnimatedCounter.tsx — spring-based count-up on scroll into view
- components/Marquee.tsx — infinite CSS-animation logo ticker
- .grain-overlay (globals.css) — animated SVG noise texture for dark sections
- animate-blob (tailwind.config.ts) — slow-morphing glow blobs in hero/CTA sections

## Fonts
Self-hosted via @fontsource/inter (body) and @fontsource/manrope (display
headings) — no external font CDN calls, so it builds in offline/restricted
network environments too.

## Theme tokens
tailwind.config.ts -> theme.extend.colors.brand:
- brand.blue #1450FF — primary accent
- brand.black #0A0A0C — dark hero/CTA/footer sections
- brand.white / brand.mist — light content sections

## Notes
Copy was written fresh (not copied verbatim from the source sites) to convey
the same information/services/structure while respecting copyright.

## Mega-menu navigation (new)
The navbar now matches wearezylo.com's dropdown behavior:
- `lib/navigation.ts` — single source of truth for all menu items (Services, Industries, Company, Resources), each with a real `href`
- `components/MegaMenu.tsx` — dark dropdown panel: optional left sidebar, item grid with icons/descriptions, right-side hover preview
- `components/Navbar.tsx` — opens on hover (desktop) with a short close-delay to prevent flicker; accordion on mobile
- Every item is a real clickable link — no dead ends:
  - `/services/[slug]` — dynamic page per service (auto-generated for all items in the Services menu)
  - `/industries/[slug]` — dynamic page per industry
  - `/how-we-work`, `/ai-first`, `/careers` — Company menu pages
  - `/blog`, `/resources/whitepapers`, `/newsroom` — Resources menu pages

To add a new service or industry, just add an entry to the relevant array in
`lib/navigation.ts` (with a `href` like `/services/my-new-service`) — the
detail page is generated automatically at build time via `generateStaticParams`.
