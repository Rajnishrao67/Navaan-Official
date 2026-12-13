import type { Metadata } from "next";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntegratedApproach } from "@/components/home/IntegratedApproach";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyWestMountSection } from "@/components/home/WhyWestMountSection";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { homeFaqs } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "WestMount Solutions | Built to Scale. Designed to Execute.",
  description:
    "WestMount Solutions is a U.S.-registered founder-focused growth, brand, and 360° marketing firm helping ambitious businesses scale sustainably worldwide.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <FaqJsonLd items={homeFaqs} />
      <HeroSection />
      <IntegratedApproach />
      <ServicesPreview />
      <ProcessSection />
      <WhyWestMountSection />

      {/* FAQ (Light stacked paper section) */}
      <section
        id="faq"
        className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36"
      >
        <FloatingIcons icons={["spark", "chat"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="mb-12 max-w-[660px]">
            <ScrollReveal delay={0}>
              <h2 className="font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-deep">
                Frequently asked questions.
              </h2>
            </ScrollReveal>
          </div>
          <FaqAccordion items={homeFaqs} idPrefix="home-faq" surface="light" />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
