# WestMount Solutions — Marketing Website

U.S.-registered founder-focused growth, brand, and 360° marketing firm website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Sanity CMS Blog**, **Framer Motion**, **GSAP**, and **Lenis**.

See [BRAND.md](./BRAND.md) for the locked **Deep Navy, Royal Blue & Cyan (`#050A1C` / `#0A1333` / `#2D6CEA` / `#1A3FD1` / `#3CCBF0`)** brand kit, typography (`Sora` + `Manrope`), and frosted-glass UI rules.

---

## Setup & Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template and configure Sanity + Admin credentials
cp .env.example .env.local

# 3. Start local development server
npm run dev

# 4. Build for production
npm run build
npm run start
```

Open `http://localhost:3000` in your browser.

---

## Sanity Blog Setup

All Sanity schemas, GROQ queries, CDN image helpers, and starter editorial articles are pre-built:

- `sanity.config.ts` & `sanity.cli.ts` — Sanity Studio v3 configuration (`WestMount Solutions Editorial Studio`)
- `src/sanity/schemaTypes/` — Document schemas (`post`, `author`, `category`, `blockContent`)
- `src/sanity/lib/queries.ts` & `src/sanity/lib/client.ts` — Typed GROQ client with automatic starter articles (`src/data/blogFallback.ts`) until `NEXT_PUBLIC_SANITY_PROJECT_ID` is configured
- `src/app/blog/page.tsx` & `src/app/blog/[slug]/page.tsx` — Editorial Journal index (with category filters + featured essay) and article detail view
- `src/app/api/revalidate/route.ts` — Webhook endpoint for instant cache revalidation on Sanity publish (`x-sanity-secret` header)

When your Sanity account is ready:
1. Create a Sanity project (`npx sanity@latest init` or at `sanity.io/manage`) and copy your **Project ID** and **Dataset** (`production`) into `.env.local`.
2. Deploy or run Sanity Studio using `sanity.config.ts` and publish your `author`, `category`, and `post` documents.
3. Optional: point a Sanity webhook to `/api/revalidate` with `SANITY_REVALIDATE_SECRET`.

---

## Admin Portal (`/admin`)

- Accessible from the lock icon in the top navigation bar (hover tooltip: **`Login to admin`**) or `/admin`.
- Protected via `ADMIN_LOGIN_ID`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in `.env.local` using HMAC-signed HTTP-only cookies (`/api/admin/login`).

---

## Pre-Launch TODO Checklist

1. **Entity & Address Details (`src/data/site.ts`)**
   - Configured to `WestMount Solutions` (`3578, Kamla Nagar, New Delhi, 110007`, phone `+91 93153 98995`). Review `Terms & Conditions` governing-law state once finalized.
2. **Sanity CMS & Admin Env Vars (`.env.local`)**
   - Add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `SANITY_API_READ_TOKEN`, `ADMIN_LOGIN_ID`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`.
3. **Client Testimonials (`src/data/testimonials.ts`)**
   - Replace placeholder quotes marked `TODO` with approved client testimonials.
4. **Contact Form & Resend Email Delivery (`src/data/faq.ts`, `src/app/api/contact/route.ts`)**
   - Set `RESEND_API_KEY` (and optional `RESEND_FROM_EMAIL` / `CONTACT_TO_EMAIL=westmountsolutionkk@gmail.com`) in `.env.local` and Vercel Environment Variables, and confirm the 3 `TODO`-marked Contact FAQ answers.
5. **Legal Policies (`src/app/privacy-policy/`, `terms-and-conditions/`, `refund-policy/`)**
   - Have legal counsel finalize policy dates, governing state, and refund/notice clauses.
