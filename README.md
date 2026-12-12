# NAVAAN — Marketing Website

Institutional, U.S.-registered growth, brand, and 360° marketing firm website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber / Three.js**, **Framer Motion**, **GSAP**, and **Lenis**.

See [BRAND.md](./BRAND.md) for the locked **Midnight & Champagne** colour tokens, typography, and design rules.

---

## Setup & Development

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build
npm run start
```

Open `http://localhost:3000` in your browser.

### Optional Environment Variables

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL for metadata, OpenGraph, `sitemap.xml`, and `robots.txt` (defaults to `https://navaan.co`).

---

## Architecture Overview

- `src/styles/brand.ts` & `src/app/globals.css` — Locked Midnight & Champagne palette, font variables, and motion curves (`cubic-bezier(0.22, 1, 0.36, 1)`).
- `src/components/Logo.tsx` — SVG `LogoMark` & `Logo` wordmark, also mirrored into `src/app/icon.svg`, `src/app/apple-icon.tsx`, and `src/app/opengraph-image.tsx`.
- `src/components/three/` — Dynamic `ssr: false` 3D hero monolith (`HeroCanvas.tsx`) and ambient particle field (`ParticleFieldCanvas.tsx`) with automatic static fallbacks on mobile or `prefers-reduced-motion`.
- `src/data/` — Data-driven configuration for site globals (`site.ts`), the 7 growth services (`services.ts`), leadership (`team.ts`), FAQs (`faq.ts`), and testimonials (`testimonials.ts`).
- `src/app/services/[slug]/page.tsx` — Shared detail template statically generated for all 7 practice areas.
- `src/app/api/contact/route.ts` — Zod-validated contact submission route stub.

---

## Pre-Launch TODO Checklist

1. **U.S. Registration Details (`src/data/site.ts`)**
   - Replace `[ENTITY NAME]`, `[STATE]`, and `[ADDRESS]` with verified corporate filing details.
   - Update `LegalPageShell` / `Terms & Conditions` governing-law state once finalized.
2. **Leadership Portraits (`src/data/team.ts`)**
   - Add portraits for **Kunal Garg** and **Kartik Sagar** under `public/images/team/` and set `photoUrl` on each entry in `src/data/team.ts`.
3. **Trust Strip Review (`src/data/site.ts`)**
   - Confirm whether **`36 Qualified Experts`** should remain as-is or be updated by the owner.
4. **Client Testimonials (`src/data/testimonials.ts`)**
   - Replace the 3 placeholder quotes, names, roles, and companies marked `TODO` with approved client testimonials.
5. **FAQ Answers (`src/data/faq.ts`)**
   - Review and finalize the `TODO`-marked answers on the Home FAQ (5 items) and Contact FAQ (5 items).
6. **Contact API Integration (`src/app/api/contact/route.ts`)**
   - Wire the validated POST handler to your transactional email provider (e.g., Resend, Postmark) or CRM webhook.
7. **Legal Policies (`src/app/privacy-policy/`, `terms-and-conditions/`, `refund-policy/`)**
   - Have legal counsel finalize policy dates, governing state, and refund/notice clauses.
