import type { Metadata } from "next";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntegratedApproach } from "@/components/home/IntegratedApproach";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "NAVAAN | Built to Scale. Designed to Execute.",
  description:
    "Navaan is a U.S.-registered founder-focused growth, brand, and 360° marketing firm helping ambitious businesses scale sustainably worldwide.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <IntegratedApproach />
      <ServicesPreview />

      {/* Why Navaan / FAQ */}
      <section className="border-b border-line bg-ink py-20 sm:py-28 lg:py-32">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Why Navaan"
                title="Clarity before commitment."
                description="Direct answers on how our integrated growth practice operates for startups and consulting firms worldwide."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} idPrefix="home-faq" />
            </div>
          </div>
        </div>
      </section>

      <TestimonialsCarousel />
      <FinalCtaSection />
    </>
  );
}
