import type { Metadata } from "next";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/StructuredData";
import { ConnectForm } from "@/components/ui/ConnectForm";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about WestMount Solutions, a U.S.-registered growth, brand, and marketing firm led by Kartik Sagar.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About WestMount Solutions",
          url: `${siteConfig.siteUrl}/about`,
          mainEntity: teamMembers.map((m) => ({
            "@type": "Person",
            name: m.name,
            jobTitle: m.role,
            description: m.bio,
            image: `${siteConfig.siteUrl}${m.photoUrl}`,
            worksFor: { "@id": `${siteConfig.siteUrl}/#organization` },
          })),
        }}
      />
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(50% 55% at 78% 40%, rgba(43, 125, 240, 0.28), transparent 70%), radial-gradient(38% 40% at 8% 4%, rgba(60, 203, 240, 0.14), transparent 70%), linear-gradient(160deg, #070D26 0%, #0A1333 55%, #0C1A4A 100%)",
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
          <ScrollReveal immediate delay={0} y={16}>
            <UsaBadge className="mb-7" />
          </ScrollReveal>
          <ScrollReveal immediate delay={0.08} y={24}>
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-7xl">
              About WestMount Solutions
            </h1>
          </ScrollReveal>
          <ScrollReveal immediate delay={0.18} y={20}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg lg:text-xl">
              A U.S.-registered growth, brand, and marketing consultancy built for
              founders who demand institutional craft, operational clarity, and
              compounding commercial results.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Story (Light stacked section) */}
      <section className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36">
        <FloatingIcons icons={["compass", "spark"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ScrollReveal delay={0}>
                <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                  Our Story
                </p>
                <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-deep sm:text-4xl lg:text-[46px]">
                  Built around execution, not agency theatre.
                </h2>
              </ScrollReveal>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-body2 sm:text-lg lg:col-span-7">
              <ScrollReveal delay={0.08}>
                <p>
                  WestMount Solutions was founded on a straightforward
                  observation: ambitious
                  companies rarely stall from a lack of ideas — they stall when
                  brand positioning, digital architecture, and performance growth
                  are scattered across disconnected vendors with competing
                  priorities.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.16}>
                <p>
                  We built WestMount Solutions as one integrated growth firm.
                  From founder
                  personal branding and enterprise design systems to
                  high-converting web platforms, performance campaigns, and
                  lifecycle email engines, every discipline operates under a
                  single strategic standard and unified delivery cadence.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.24}>
                <p>
                  Registered in the United States under{" "}
                  {siteConfig.usRegistration.entityName} and operating globally
                  from {siteConfig.usRegistration.address}, we partner directly
                  with founders to turn brand credibility into durable pipeline.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership (Dark stacked section) */}
      <section className="section-stacked bg-navy py-20 pb-28 text-ivory sm:py-28 sm:pb-36">
        <FloatingIcons icons={["shield", "target"]} />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <SectionHeading
            eyebrow="Leadership"
            title="Hands-on partners, accountable for every mandate."
            description="WestMount Solutions is led directly by its founding leadership team — combining strategic governance with rigorous day-to-day operational fulfilment."
          />

          <div
            className={
              teamMembers.length > 1
                ? "mt-14 grid grid-cols-1 gap-8 md:grid-cols-2"
                : "mt-14 max-w-2xl"
            }
          >
            {teamMembers.map((member, idx) => (
              <ScrollReveal key={member.id} delay={idx * 0.12}>
                <article className="glass-card group h-full p-7 sm:p-9">
                <div className="relative mb-7 aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-line bg-ink">
                  {member.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photoUrl}
                      alt={`${member.name}, ${member.role}`}
                      className="h-full w-full object-cover object-top grayscale transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center grayscale transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale-0"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 35%, rgba(43, 125, 240, 0.25), rgba(10, 19, 51, 0.9) 65%, #050A1C 100%)",
                      }}
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-[16px] bg-brand-gradient shadow-[0_10px_28px_-8px_rgba(26,63,209,0.65)]">
                        <span className="font-display text-3xl font-semibold tracking-wider text-white">
                          {member.initials}
                        </span>
                      </div>
                      <span className="mt-4 text-[11px] font-medium uppercase tracking-wider text-mist/85">
                        TODO: Executive Portrait Placeholder
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-b border-line pb-4">
                  <h3 className="font-display text-3xl font-semibold text-ivory">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan">
                    {member.role}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-mist sm:text-base">
                  {member.bio}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {member.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-ivory/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsCarousel />

      {/* Let's Connect on About (Royal dark stacked section) */}
      <section
        className="section-stacked py-20 pb-28 text-ivory sm:py-28 sm:pb-36"
        style={{ background: "linear-gradient(160deg, #0A1333, #101F52)" }}
      >
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Let's Connect"
                title="Partner with our leadership desk."
                description="Whether you are repositioning an established brand or building a full-funnel growth engine from the ground up, send us a brief and our leadership desk will map out your growth priorities."
              />
            </div>
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.1}>
                <ConnectForm />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
