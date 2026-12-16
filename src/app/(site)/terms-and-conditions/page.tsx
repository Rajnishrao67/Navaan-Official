import type { Metadata } from "next";
import { LegalPageShell } from "@/components/layout/LegalPageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the WestMount Solutions website and advisory inquiries.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal & Governance"
      title="Terms & Conditions"
      effectiveDate="2026 (TODO: Legal counsel review)"
      summary="These Terms & Conditions govern access to the WestMount Solutions website. Client engagements are additionally governed by executed Statements of Work (SOWs) and Master Services Agreements (MSAs)."
      sections={[
        {
          heading: "Scope of Website Content",
          body: [
            "Materials published on this website are provided for general informational purposes regarding WestMount Solutions' growth, brand, creative, web, and marketing capabilities and do not constitute a binding commercial offer.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            "All trademarks, the WestMount Solutions wordmark and geometric emblem, editorial copy, and bespoke visual code assets displayed on this site remain the intellectual property of WestMount Solutions unless expressly licensed in writing.",
          ],
        },
        {
          heading: "Governing Law",
          body: [
            "Services are operated by WestMount Solutions (3578, Kamla Nagar, New Delhi, 110007). Governing law and jurisdiction are specified in each executed Master Services Agreement.",
          ],
        },
      ]}
    />
  );
}
