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
      <section className="relative isolate overflow-hidden border-b border-line bg-ink py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(50% 55% at 85% 30%, rgba(43, 125, 240, 0.24), transparent 70%)",
          }}
        />
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <UsaBadge className="mb-7" />
          <SectionHeading
            eyebrow="Practice Areas"
            title="Seven growth disciplines. One accountable firm."
            description="Every engagement is built around commercial clarity, disciplined creative execution, and measurable pipeline growth — available as focused pillars or a unified growth mandate."
          />
        </div>
      </section>

      <section className="border-b border-line bg-navy/40 py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-[10px] border border-line bg-ink/85 p-8 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-cyan/55 hover:bg-navy/70"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="font-display text-xs font-semibold tracking-wider text-cyan">
                      {service.index}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-mist transition-colors group-hover:text-cyan">
                      Practice
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-2xl font-semibold text-ivory">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-cyan/90">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mist">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-line pt-5">
                    {service.deliverables.slice(0, 3).map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 text-xs text-ivory/85"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory transition-colors group-hover:text-cyan">
                    View Scope & Process
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-cyan transition-transform duration-300 group-hover:translate-x-1.5"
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
