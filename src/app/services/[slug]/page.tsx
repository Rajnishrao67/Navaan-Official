import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { getServiceBySlug, services } from "@/data/services";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: `${service.title} — ${service.tagline}. ${service.summary}`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const currentIdx = services.findIndex((s) => s.slug === service.slug);
  const prevService = services[(currentIdx - 1 + services.length) % services.length];
  const nextService = services[(currentIdx + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-ink py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mist transition-colors hover:text-ivory"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              All Services
            </Link>
            <UsaBadge compact />
          </div>

          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-gold-light">
              Practice {service.index} · {service.tagline}
            </p>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[1.04] text-ivory sm:text-6xl lg:text-7xl">
              {service.title}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg lg:text-xl">
              {service.overview}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={siteConfig.calendlyUrl}
                external
                variant="gold"
              >
                Book a Discovery Call
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="ghost">
                Request Scope Brief
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Ideal For */}
      <section className="border-b border-line bg-midnight py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
                Who This Is Built For
              </p>
              <p className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-snug text-ivory">
                {service.idealFor}
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
                Commercial Outcomes
              </p>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base text-ivory/90">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="border-b border-line bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Execution Methodology"
            title="Four disciplined stages from strategy to scale."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="rounded-[2px] border border-line bg-midnight p-7"
              >
                <div className="border-b border-line pb-4">
                  <span className="font-mono text-xs tracking-[0.24em] text-gold">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-b border-line bg-midnight py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Deliverables"
                title="Tangible assets and operating cadences."
                description="Every deliverable is engineered for immediate commercial deployment across your leadership, sales, and marketing teams."
              />
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.deliverables.map((deliverable, idx) => (
                  <div
                    key={deliverable}
                    className="flex items-start gap-4 rounded-[2px] border border-line bg-ink/85 p-5"
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-gold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-ivory">
                      {deliverable}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Service Pagination */}
          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2">
            <Link
              href={`/services/${prevService.slug}`}
              className="group flex items-center justify-between rounded-[2px] border border-line bg-ink/70 p-6 transition-colors hover:border-gold/55"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                  Previous Practice
                </span>
                <div className="mt-1 font-display text-2xl text-ivory group-hover:text-gold-light">
                  {prevService.title}
                </div>
              </div>
              <ArrowLeft
                className="h-4 w-4 text-gold transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group flex items-center justify-between rounded-[2px] border border-line bg-ink/70 p-6 transition-colors hover:border-gold/55"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                  Next Practice
                </span>
                <div className="mt-1 font-display text-2xl text-ivory group-hover:text-gold-light">
                  {nextService.title}
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection
        title={`Ready to deploy ${service.title}?`}
        subtitle="Book a 30-minute discovery session to review your current baseline, priorities, and recommended sprint roadmap."
      />
    </>
  );
}
