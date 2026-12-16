import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/StructuredData";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore WestMount Solutions' seven integrated growth, brand, and marketing services: Personal Branding, Social Media Management, Performance Marketing, Brand Design, Enterprise Branding, Website Creation, and Email Marketing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "WestMount Solutions Services",
          url: `${siteConfig.siteUrl}/services`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: services.map((s, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: s.title,
              url: `${siteConfig.siteUrl}/services/${s.slug}`,
            })),
          },
        }}
      />
      <section className="relative isolate overflow-hidden bg-ink pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(50% 55% at 78% 40%, rgba(43, 125, 240, 0.28), transparent 70%), linear-gradient(160deg, #070D26 0%, #0A1333 55%, #0C1A4A 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-fine-grid pointer-events-none absolute inset-0 -z-10 opacity-45"
          style={{
            WebkitMaskImage:
              "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
            maskImage: "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
          }}
        />
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <UsaBadge className="mb-7" />
          <SectionHeading
            as="h1"
            eyebrow="Practice Areas"
            title="Seven growth disciplines. One accountable firm."
            description="Every engagement is built around commercial clarity, disciplined creative execution, and measurable pipeline growth — available as focused pillars or a unified growth mandate."
          />
        </div>
      </section>

      <section className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36">
        <FloatingIcons icons={["trend", "pen"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ScrollReveal
                key={service.slug}
                delay={(idx % 3) * 0.09}
                className="flex"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="glass-card group flex w-full flex-col justify-between p-8"
                >
                <div>
                  <div className="flex items-center justify-between border-b border-deep/10 pb-4">
                    <span className="font-display text-xs font-semibold tracking-wider text-royal">
                      {service.index}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-body2 group-hover:text-royal">
                      Practice
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-2xl font-semibold text-deep">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-royal">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-body2">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-deep/10 pt-5">
                    {service.deliverables.slice(0, 3).map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 text-xs font-medium text-deep/85"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-deep/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-deep group-hover:text-royal">
                    View Scope & Process
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-royal transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
