import type { Metadata } from "next";
import { LegalPageShell } from "@/components/layout/LegalPageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for WestMount Solutions, a U.S.-registered growth, brand, and marketing firm.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal & Compliance"
      title="Privacy Policy"
      effectiveDate="2026 (TODO: Confirm exact date & legal review)"
      summary="WestMount Solutions respects the privacy of founders, clients, and visitors interacting with our digital properties. TODO: Have legal counsel finalize jurisdiction-specific clauses prior to launch."
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "When you submit an inquiry through our contact forms or schedule a discovery session, we collect the contact details and project context you voluntarily provide (such as name, work email, subject, and message).",
            "We may also collect standard technical telemetry (browser type, device viewport, and aggregate page performance metrics) to maintain site reliability and security.",
          ],
        },
        {
          heading: "How We Use Information",
          body: [
            "Submitted information is used solely to respond to discovery inquiries, prepare growth and marketing proposals, deliver contracted client services, and communicate operational updates.",
            "We do not sell personal information to third-party data brokers.",
          ],
        },
        {
          heading: "Data Retention & Security",
          body: [
            "We maintain administrative and technical safeguards designed to protect submitted inquiries from unauthorized access. TODO: Insert finalized retention schedule and GDPR/CCPA contact procedures.",
          ],
        },
        {
          heading: "Contact Us",
          body: [
            "Questions regarding this policy or requests to review, update, or delete your information may be sent to info@WestMountSolutions.in.",
          ],
        },
      ]}
    />
  );
}
