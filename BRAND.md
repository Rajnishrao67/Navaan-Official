# NAVAAN — Brand Kit (Cyan-to-Royal Blue)

> **Positioning:** Founder-focused growth, brand, and marketing firm — **Registered in the USA**, serving founders worldwide.
> **Palette Source:** Derived directly from the official Navaan logo's cyan-to-royal-blue gradient.

---

## 1. Colour Palette (Locked)

| Token | Value | Role |
|---|---|---|
| `ink` | `#050A1C` | Deep navy page base |
| `navy` | `#0A1333` | Elevated sections, trust strip, glass cards |
| `cyan` | `#3CCBF0` | Gradient start, icons, focus rings, badge accents |
| `blue` | `#2B7DF0` | Gradient midpoint, ambient hero glow |
| `royal` | `#1A3FD1` | Gradient end, deep radial ground |
| `white` | `#F5F8FF` | Headings, wordmark, high-contrast labels |
| `mist` | `#9DAAC8` | Body copy, descriptions, secondary nav links |
| `line` | `rgba(140, 180, 255, 0.16)` | Hairline borders and grid lines |

### Brand Gradient
```css
linear-gradient(135deg, #3CCBF0 0%, #2B7DF0 50%, #1A3FD1 100%)
```

---

## 2. Typography

| Role | Family | Weights | CSS Variable |
|---|---|---|---|
| Display / Headlines | **Sora** | `500`, `600`, `700` | `--font-sora` |
| Body / UI | **Manrope** | `400`, `500`, `600` | `--font-manrope` |

---

## 3. Logo & UI Language

- **Logo Asset:** Official Navaan mark (`public/images/navaan-logo.jpg`) paired with the **NAVAAN** wordmark in `Sora` (`font-semibold`, `tracking-[0.26em]`, `#F5F8FF`).
- **Buttons & Cards:** Clean `10px` radius (`rounded-[10px]`), glassmorphic surfaces (`rgba(255,255,255,0.03)` with `backdrop-blur`), and gradient primary CTAs.
- **USA Registration Badge:** Pill badge (`rounded-full`) with cyan border (`rgba(60, 203, 240, 0.35)`) and cyan glass tint (`rgba(60, 203, 240, 0.08)`).
- **Motion:** Calm `cubic-bezier(0.22, 1, 0.36, 1)` transitions and a 120s hero service orbit that pauses automatically under `prefers-reduced-motion: reduce`.
