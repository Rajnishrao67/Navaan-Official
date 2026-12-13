# WestMount Solutions — Brand Kit (Deep Navy, Royal Blue & Cyan Frosted Glass)

> **Positioning:** Founder-focused growth, brand, and marketing firm — **Registered in the USA**, serving founders worldwide.
> **Palette Source:** Derived from the animated WestMount Solutions monogram (`src/components/Logo.tsx` & `public/images/westmount-logo.svg`).

---

## 1. Colour Palette (Locked)

| Token | Value | Role |
|---|---|---|
| `ink` | `#050A1C` | Deep navy page & footer base |
| `navy` | `#0A1333` | Elevated dark sections, frosted navbar |
| `paper` | `#F6F8FD` | Alternating light editorial sections |
| `deep` | `#0A1333` | Headings & primary copy on light sections |
| `body2` | `#4A5778` | Secondary copy on light sections |
| `cyan` | `#3CCBF0` | Orbit tiles, stat icons, checkmarks, shield badge |
| `blue` | `#2B7DF0` | Ambient radial lighting, step numerals |
| `royal` | `#1A3FD1` | Primary CTA gradient end, light-section icon accents |
| `white` | `#F5F8FF` | Headings & primary text on dark sections |
| `mist` | `#9DAAC8` | Body copy & nav links on dark sections |
| `line` | `rgba(140, 180, 255, 0.16)` | Hairlines and fine grid lines |

### Primary CTA Gradient
```css
linear-gradient(135deg, #2D6CEA 0%, #1A3FD1 100%)
```

---

## 2. Typography

| Role | Family | Weights | CSS Variable |
|---|---|---|---|
| Display / Headlines | **Sora** | `500`, `600`, `700` | `--font-sora` |
| Body / UI | **Manrope** | `400`, `500`, `600` | `--font-manrope` |

---

## 3. Navigation, Surfaces & Motion

- **Floating Frosted-Glass Navbar:** Rounded `16px` container sitting below the announcement bar with `backdrop-filter: blur(22px) saturate(160%)`, subtle inner highlight, active glass chip (`rgba(255,255,255,0.1)`), and darker solidifying tint (`rgba(10,19,51,0.86)`) upon scroll so it remains readable over `#F6F8FD` light sections.
- **Hero Stage:** Deep navy gradient with fine `72px` architectural grid, drifting aurora spheres, and the 7 service glass tiles orbiting the animated WestMount Solutions core.
- **Stacked Sections:** Alternating light (`#F6F8FD`) and dark/royal (`#0A1333` / `#101F52`) sections with `40px` top rounded corners overlapping seamlessly.
- **Accessibility:** Reduced motion disables orbit, bobbing orbs, and scroll-reveal blur transitions automatically.
