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
  const prevService =
    services[(currentIdx - 1 + services.length) % services.length];
  const nextService = services[(currentIdx + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-line bg-ink py-20 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(50% 55% at 85% 25%, rgba(43, 125, 240, 0.24), transparent 70%)",
          }}
        />
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mist transition-colors hover:text-ivory"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
              All Services
            </Link>
            <UsaBadge compact />
          </div>

          <div className="max-w-4xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              Practice {service.index} · {service.tagline}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-7xl">
              {service.title}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg lg:text-xl">
              {service.overview}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={siteConfig.calendlyUrl}
                external
                variant="primary"
              >
                Book a discovery call
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="ghost">
                Request scope brief
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Ideal For */}
      <section className="border-b border-line bg-navy/45 py-16 sm:py-20">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                Who This Is Built For
              </p>
              <p className="mt-3 font-display text-2xl font-semibold leading-snug text-ivory sm:text-3xl">
                {service.idealFor}
              </p>
            </div>

            <div className="border-t border-line pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                Commercial Outcomes
              </p>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-cyan"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-ivory/90 sm:text-base">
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
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <SectionHeading
            eyebrow="Execution Methodology"
            title="Four disciplined stages from strategy to scale."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="rounded-[10px] border border-line bg-navy/55 p-7"
              >
                <div className="border-b border-line pb-4">
                  <span className="font-display text-xs font-semibold tracking-wider text-cyan">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ivory">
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
      <section className="border-b border-line bg-navy/40 py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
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
                    className="flex items-start gap-4 rounded-[10px] border border-line bg-ink/85 p-5"
                  >
                    <span className="font-display text-xs font-semibold tracking-wider text-cyan">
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
              className="group flex items-center justify-between rounded-[10px] border border-line bg-ink/75 p-6 transition-colors hover:border-cyan/55"
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-mist">
                  Previous Practice
                </span>
                <div className="mt-1 font-display text-xl font-semibold text-ivory group-hover:text-cyan">
                  {prevService.title}
                </div>
              </div>
              <ArrowLeft
                className="h-4 w-4 text-cyan transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group flex items-center justify-between rounded-[10px] border border-line bg-ink/75 p-6 transition-colors hover:border-cyan/55"
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-mist">
                  Next Practice
                </span>
                <div className="mt-1 font-display text-xl font-semibold text-ivory group-hover:text-cyan">
                  {nextService.title}
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 text-cyan transition-transform group-hover:translate-x-1"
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
