import type { Metadata } from "next";
import { LegalPageShell } from "@/components/layout/LegalPageShell";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Digital accessibility commitment and WCAG AA standards for Navaan.",
};

export default function AccessibilityStatementPage() {
  return (
    <LegalPageShell
      eyebrow="Accessibility"
      title="Accessibility Statement"
      effectiveDate="2026"
      summary="Navaan is committed to ensuring digital accessibility across our web experiences, targeting WCAG 2.1 Level AA conformance."
      sections={[
        {
          heading: "Standards & Implementation",
          body: [
            "Our interface uses semantic landmarks, high-contrast Midnight & Champagne typography, visible keyboard focus outlines, skip-to-content navigation, and full support for prefers-reduced-motion.",
            "Interactive 3D elements are progressively enhanced and automatically fall back to static accessible visuals when reduced motion or low-power environments are detected.",
          ],
        },
        {
          heading: "Feedback & Assistance",
          body: [
            "If you encounter any accessibility barrier or require information in an alternative format, please email hello@navaan.co or call +91 99719 73223.",
          ],
        },
      ]}
    />
  );
}
