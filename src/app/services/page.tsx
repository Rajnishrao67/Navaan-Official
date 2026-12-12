import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Navaan's seven integrated growth, brand, and marketing services: Personal Branding, Social Media Management, Performance Marketing, Brand Design, Enterprise Branding, Website Creation, and Email Marketing.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-ink py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <UsaBadge className="mb-7" />
          <SectionHeading
            eyebrow="Practice Areas"
            title="Seven growth disciplines. One accountable firm."
            description="Every engagement is built around commercial clarity, disciplined creative execution, and measurable pipeline growth — available as focused pillars or a unified growth mandate."
          />
        </div>
      </section>

      <section className="border-b border-line bg-midnight py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-[2px] border border-line bg-ink/85 p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-gold/60 hover:bg-navy/25"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="font-mono text-xs tracking-[0.24em] text-gold">
                      {service.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist group-hover:text-gold-light">
                      Practice
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-2xl sm:text-3xl font-medium text-ivory">
                    {service.title}
                  </h2>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-light/90">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mist">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-line pt-5">
                    {service.deliverables.slice(0, 3).map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 text-xs text-ivory/80"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 bg-gold"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory group-hover:text-gold-light">
                    View Scope & Process
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
