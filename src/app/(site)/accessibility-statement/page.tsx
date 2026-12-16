import type { Metadata } from "next";
import { LegalPageShell } from "@/components/layout/LegalPageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Accessibility Statement",
  description:
    "Digital accessibility commitment and WCAG AA standards for WestMount Solutions.",
  path: "/accessibility-statement",
});

export default function AccessibilityStatementPage() {
  return (
    <LegalPageShell
      eyebrow="Accessibility"
      title="Accessibility Statement"
      effectiveDate="2026"
      summary="WestMount Solutions is committed to ensuring digital accessibility across our web experiences, targeting WCAG 2.1 Level AA conformance."
      sections={[
        {
          heading: "Standards & Implementation",
          body: [
            "Our interface uses semantic landmarks, high-contrast deep navy, ivory, and cyan typography, visible keyboard focus outlines, skip-to-content navigation, and full support for prefers-reduced-motion.",
            "Interactive 3D elements are progressively enhanced and automatically fall back to static accessible visuals when reduced motion or low-power environments are detected.",
          ],
        },
        {
          heading: "Feedback & Assistance",
          body: [
            "If you encounter any accessibility barrier or require information in an alternative format, please email info@westmountsolutions.co or call +91 93153 98995.",
          ],
        },
      ]}
    />
  );
}
