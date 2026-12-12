# NAVAAN — Brand Kit ("Midnight & Champagne")

> **Positioning:** Founder-focused growth, brand, and marketing firm — **Registered in the USA**, serving founders worldwide.
> **Tone:** International, institutional, restrained, and ultra-premium — closer to a private bank or global management consultancy than a traditional agency.

---

## 1. Colour Palette (Locked)

| Token | Value | Role |
|---|---|---|
| `ink` | `#070B16` | Default page background |
| `midnight` | `#0C1226` | Elevated sections, cards, blurred sticky header |
| `navy` | `#14204A` | Accent panels, subtle depth gradients |
| `royal` | `#2F5BFF` | Sparse rim lighting, subtle interactive glow, 3D specular accent |
| `gold` | `#C9A24B` | Primary accent, hairline dividers, active states, single primary CTA |
| `gold-light` | `#E8D4A0` | Gold gradient highlight, hover accents |
| `ivory` | `#F4EFE6` | Primary headlines, wordmark, high-contrast labels |
| `mist` | `#9BA6BF` | Body copy, descriptions, secondary labels on dark surfaces |
| `line` | `rgba(201, 162, 75, 0.18)` | Hairline borders (`1px`) replacing drop shadows |

### Gold Gradient
```css
linear-gradient(135deg, #8F6F2A 0%, #C9A24B 40%, #E8D4A0 60%, #C9A24B 100%)
```

---

## 2. Typography

| Role | Family | Weights | CSS Variable |
|---|---|---|---|
| Display / Headlines | **Cormorant Garamond** | `500`, `600` | `--font-display` |
| Body / UI | **Manrope** | `400`, `500`, `600` | `--font-sans` |
| Labels / Numerals / Badges | **IBM Plex Mono** | `500` | `--font-mono` |

- `IBM Plex Mono` is always **uppercase** with wide letter-spacing (`tracking-widest` / `0.18em–0.28em`) and used sparingly for institutional badges, indices, and metrics.

---

## 3. Rules & Guardrails

1. **No gold body text:** Gold (`#C9A24B` / `#E8D4A0`) is reserved for lines, accents, numerals, icons, and primary CTAs — never paragraph copy.
2. **One gold CTA per viewport:** Only one high-emphasis gold-filled CTA is visible per viewport; secondary actions use ghost/hairline styles.
3. **Sharp geometry:** Use sharp (`0px`) or `2px` corners (`rounded-[2px]`). **Never** use pill buttons (`rounded-full`).
4. **Hairlines over shadows:** Use `1px` `line` (`rgba(201, 162, 75, 0.18)`) borders for elevation instead of heavy drop shadows.
5. **Grid & Whitespace:** 12-column grid, `1280px` max container width, generous vertical rhythm, dark theme by default.
6. **Motion:** Calm, weighted easing `cubic-bezier(0.22, 1, 0.36, 1)` over `600–900ms`. Respect `prefers-reduced-motion`.

---

## 4. Logo System (`src/components/Logo.tsx`)

- **LogoMark:** Square-framed geometric `"N"` with a rising diagonal and a rotated champagne-gold diamond at the upper right, rendered in the locked gold gradient.
- **Wordmark:** `"NAVAAN"` in `Cormorant Garamond`, `0.32em` letter-spacing, `#F4EFE6` (`ivory`).
- **Favicon & OG:** Generated directly from the `LogoMark` geometry and Midnight & Champagne tokens via `src/app/icon.svg`, `src/app/apple-icon.tsx`, and `src/app/opengraph-image.tsx`.
