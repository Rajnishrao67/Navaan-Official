/**
 * NAVAAN — Locked Brand Kit ("Midnight & Champagne")
 * Do not deviate from these tokens, fonts, or geometry rules.
 */

export const brandColors = {
  ink: "#070B16",
  midnight: "#0C1226",
  navy: "#14204A",
  royal: "#2F5BFF",
  gold: "#C9A24B",
  goldLight: "#E8D4A0",
  goldDeep: "#8F6F2A",
  ivory: "#F4EFE6",
  mist: "#9BA6BF",
  line: "rgba(201, 162, 75, 0.18)",
} as const;

export const brandGradients = {
  gold: "linear-gradient(135deg, #8F6F2A 0%, #C9A24B 40%, #E8D4A0 60%, #C9A24B 100%)",
  midnightRadial:
    "radial-gradient(circle at 50% 0%, rgba(20, 32, 74, 0.72) 0%, rgba(12, 18, 38, 0.92) 55%, #070B16 100%)",
  royalRim:
    "radial-gradient(circle at 75% 25%, rgba(47, 91, 255, 0.14) 0%, rgba(47, 91, 255, 0) 55%)",
} as const;

export const brandTypography = {
  display: "Cormorant Garamond",
  body: "Manrope",
  mono: "IBM Plex Mono",
} as const;

export const brandMotion = {
  ease: [0.22, 1, 0.36, 1] as const,
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  durationFast: 0.6,
  durationBase: 0.75,
  durationSlow: 0.9,
} as const;

export const brandLayout = {
  maxWidth: "1280px",
  columns: 12,
  borderRadius: "2px",
} as const;

export const brandCssVariables = {
  "--color-ink": brandColors.ink,
  "--color-midnight": brandColors.midnight,
  "--color-navy": brandColors.navy,
  "--color-royal": brandColors.royal,
  "--color-gold": brandColors.gold,
  "--color-gold-light": brandColors.goldLight,
  "--color-gold-deep": brandColors.goldDeep,
  "--color-ivory": brandColors.ivory,
  "--color-mist": brandColors.mist,
  "--color-line": brandColors.line,
  "--gradient-gold": brandGradients.gold,
} as const;
