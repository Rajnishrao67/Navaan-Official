/**
 * NAVAAN — Locked Brand Kit (Cyan-to-Royal Blue)
 * Palette derived directly from the official Navaan logo.
 */

export const brandColors = {
  ink: "#050A1C",
  navy: "#0A1333",
  cyan: "#3CCBF0",
  blue: "#2B7DF0",
  royal: "#1A3FD1",
  white: "#F5F8FF",
  mist: "#9DAAC8",
  line: "rgba(140, 180, 255, 0.16)",
} as const;

export const brandGradients = {
  brand: "linear-gradient(135deg, #3CCBF0 0%, #2B7DF0 50%, #1A3FD1 100%)",
  announce:
    "linear-gradient(90deg, transparent, rgba(43, 125, 240, 0.12), transparent)",
  heroGlow: [
    "radial-gradient(55% 55% at 82% 45%, rgba(43, 125, 240, 0.32), transparent 70%)",
    "radial-gradient(40% 40% at 8% 0%, rgba(60, 203, 240, 0.16), transparent 70%)",
    "radial-gradient(50% 40% at 50% 110%, rgba(26, 63, 209, 0.35), transparent 70%)",
  ].join(", "),
} as const;

export const brandTypography = {
  display: "Sora",
  body: "Manrope",
} as const;

export const brandMotion = {
  ease: [0.22, 1, 0.36, 1] as const,
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  durationFast: 0.45,
  durationBase: 0.65,
  durationSlow: 0.85,
} as const;

export const brandLayout = {
  maxWidth: "1200px",
  borderRadius: "10px",
} as const;
