/**
 * WestMount Solutions — Locked Brand Kit (Deep Navy, Royal Blue & Cyan Frosted Glass)
 */

export const brandColors = {
  ink: "#050A1C",
  navy: "#0A1333",
  paper: "#F6F8FD",
  deep: "#0A1333",
  bodyLight: "#4A5778",
  cyan: "#3CCBF0",
  blue: "#2B7DF0",
  royal: "#1A3FD1",
  royalMid: "#2D6CEA",
  white: "#F5F8FF",
  mist: "#9DAAC8",
  line: "rgba(140, 180, 255, 0.16)",
} as const;

export const brandGradients = {
  brand: "linear-gradient(135deg, #2D6CEA 0%, #1A3FD1 100%)",
  announce:
    "linear-gradient(90deg, transparent, rgba(43, 125, 240, 0.12), transparent)",
  royalSection: "linear-gradient(160deg, #0A1333 0%, #101F52 100%)",
} as const;

export const brandTypography = {
  display: "Sora",
  body: "Manrope",
} as const;

export const brandMotion = {
  ease: [0.22, 1, 0.36, 1] as const,
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  durationFast: 0.45,
  durationBase: 0.7,
  durationSlow: 1.0,
} as const;
