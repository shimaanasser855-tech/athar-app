# ATHAR (أثر) — project brief for Claude Code

Student education-and-production platform: learn a skill, make a product, showcase it, sell it.

## Read first
1. `docs/SPEC.md` — the owner's full product prompt (paste it here before starting).
2. `reference/athar-prototype.html` — working single-file prototype: copy its data (12 skills, 4 workshops, 6 products, lab pricing formula, FAQ, bilingual strings) and behaviors into typed modules.

## Already scaffolded
Vite + React 18 + TypeScript + Tailwind 3 + React Router + Framer Motion + Three.js; RTL/LTR i18n (`src/lib/i18n.tsx`); layout with nav; routes for every page (placeholders in `src/pages/Soon.tsx`).

## Decisions to keep
- Palette: white + sky blue (`tailwind.config.js`); default Arabic RTL, English toggle.
- Frontend-only demo: no real payments/orders; label demo data clearly. Persist state in localStorage via small typed stores.
- Lab price = materials + hours×15 EGP + packaging, times (1 + margin%).
- Teacher approval of a product lists it in the marketplace and the "Student Projects" gallery hall.
- YouTube lessons use search links only unless real video IDs are supplied and verified.

## Photos (not yet added)
Only real, licensed photos. Put files in `public/images/`, register each in `src/lib/images.ts` with alt text (ar/en), credit and license, render through `LazyImage`. Show a neutral placeholder if an id is missing; never use fake photos as "student work".

## 3D world
Port the prototype's 7-zone Three.js scene into a `World3D` component (home page): hover/click navigates to zones, respects `prefers-reduced-motion`, falls back to buttons without WebGL, disposes renderer on unmount.

## Order of work
Pages (skills, academy, workshops + detail, lab, gallery, shop + cart, 3 dashboards, about/FAQ/contact/privacy/terms) → World3D → photos → accessibility and responsive pass. Run `npm run build` after each step.
