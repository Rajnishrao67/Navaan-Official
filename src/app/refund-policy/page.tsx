import type { Metadata } from "next";
import { LegalPageShell } from "@/components/layout/LegalPageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund Policy",
  description:
    "Engagement billing and refund policy terms for WestMount Solutions growth and marketing mandates.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Commercial Terms"
      title="Refund Policy"
      effectiveDate="2026 (TODO: Legal & finance confirmation)"
      summary="This policy outlines how retainers, project milestones, and cancellations are handled across WestMount Solutions client engagements."
      sections={[
        {
          heading: "Retainer & Milestone Commitments",
          body: [
            "Because WestMount Solutions allocates dedicated senior strategists, designers, engineers, and media specialists upon engagement kickoff, work already completed or active monthly retainer periods are governed strictly by the cancellation and notice windows defined in your signed agreement.",
          ],
        },
        {
          heading: "Unused Prepayments & Disputes",
          body: [
            "TODO: Insert finalized refund eligibility window, notice period (e.g., 15 or 30 days prior to next billing cycle), and third-party ad spend pass-through terms.",
            "For any billing clarification, please write to info@westmountsolutions.in.",
          ],
        },
      ]}
    />
  );
}
