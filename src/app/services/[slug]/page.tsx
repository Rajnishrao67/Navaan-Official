import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/StructuredData";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { getServiceBySlug, services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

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

  return buildPageMetadata({
    title: service.title,
    description: `${service.title} — ${service.tagline}. ${service.summary}`,
    path: `/services/${service.slug}`,
  });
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
      <ServiceJsonLd service={service} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink pb-24 pt-16 sm:pb-32 sm:pt-24">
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
            <ScrollReveal immediate delay={0} y={16}>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                Practice {service.index} · {service.tagline}
              </p>
            </ScrollReveal>
            <ScrollReveal immediate delay={0.08} y={24}>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-7xl">
                {service.title}
              </h1>
            </ScrollReveal>
            <ScrollReveal immediate delay={0.16} y={20}>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg lg:text-xl">
                {service.overview}
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.24} y={16}>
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
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Overview & Ideal For + 4-Step Process (Light section) */}
      <section className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36">
        <FloatingIcons icons={["compass", "target"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-10 border-b border-deep/10 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScrollReveal delay={0}>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                  Who This Is Built For
                </p>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug text-deep sm:text-3xl">
                  {service.idealFor}
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-deep/10 lg:pl-10">
              <ScrollReveal delay={0.1}>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                  Commercial Outcomes
                </p>
                <ul className="mt-4 space-y-3">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-deep/90 sm:text-base">
                        {outcome}
                      </span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>

          <div className="mt-16">
            <ScrollReveal delay={0}>
              <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                Execution Methodology
              </p>
              <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-deep sm:text-4xl">
                Four disciplined stages from strategy to scale.
              </h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {service.process.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 0.09} className="flex">
                  <div className="glass-card relative w-full p-7">
                    <span className="absolute right-6 top-5 font-display text-sm font-semibold text-blue">
                      {item.step}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-deep">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-body2">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Pagination (Royal dark section) */}
      <section
        className="section-stacked py-20 pb-28 text-ivory sm:py-28 sm:pb-36"
        style={{ background: "linear-gradient(160deg, #0A1333, #101F52)" }}
      >
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScrollReveal delay={0}>
                <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                  Deliverables
                </p>
                <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-ivory sm:text-4xl">
                  Tangible assets and operating cadences.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ivory/80">
                  Every deliverable is engineered for immediate commercial
                  deployment across your leadership, sales, and marketing teams.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.deliverables.map((deliverable, idx) => (
                  <ScrollReveal key={deliverable} delay={(idx % 2) * 0.08}>
                    <div className="glass-card flex h-full items-start gap-4 p-5">
                      <span className="font-display text-xs font-semibold tracking-wider text-cyan">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-ivory">
                        {deliverable}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2">
            <Link
              href={`/services/${prevService.slug}`}
              className="glass-card group flex items-center justify-between p-6"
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
              className="glass-card group flex items-center justify-between p-6"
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
