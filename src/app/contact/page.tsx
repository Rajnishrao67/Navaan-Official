import { ArrowUpRight, Calendar, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import { BreadcrumbJsonLd, FaqJsonLd, JsonLd } from "@/components/seo/StructuredData";
import { ConnectForm } from "@/components/ui/ConnectForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { contactFaqs } from "@/data/faq";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Let's Connect",
  description:
    "Talk to Navaan about turning strategy into measurable outcomes. Book a 30-minute discovery call or send us your brief.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Let's Connect", path: "/contact" },
        ]}
      />
      <FaqJsonLd items={contactFaqs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Let's Connect | NAVAAN",
          url: `${siteConfig.siteUrl}/contact`,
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
          <ScrollReveal immediate delay={0} y={16}>
            <UsaBadge className="mb-7" />
          </ScrollReveal>
          <ScrollReveal immediate delay={0.08} y={24}>
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-7xl">
              Let&apos;s Connect: talk to us about turning strategy into
              measurable outcomes.
            </h1>
          </ScrollReveal>
          <ScrollReveal immediate delay={0.18} y={20}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
              Speak directly with our leadership desk regarding brand positioning,
              founder authority, web architecture, or performance growth.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-stacked bg-navy py-20 pb-28 text-ivory sm:py-28 sm:pb-36">
        <FloatingIcons icons={["mail", "chat"]} />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-5">
              <ScrollReveal delay={0}>
                <div className="glass-card !transform-none space-y-6 p-8">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                  Direct Channels
                </p>

                <div className="space-y-4 border-y border-line py-6">
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center gap-4 text-ivory transition-colors hover:text-cyan"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-ink">
                      <Phone className="h-4 w-4 text-cyan" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-mist">
                        Telephone
                      </div>
                      <div className="text-base font-medium">
                        {siteConfig.phone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={siteConfig.emailHref}
                    className="flex items-center gap-4 text-ivory transition-colors hover:text-cyan"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-ink">
                      <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-mist">
                        Email
                      </div>
                      <div className="text-base font-medium">
                        {siteConfig.email}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={siteConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-ink/80 px-3.5 py-2 text-xs font-semibold text-ivory transition-colors hover:border-cyan/50 hover:text-cyan"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5 text-cyan" />
                      LinkedIn
                    </a>
                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-ink/80 px-3.5 py-2 text-xs font-semibold text-ivory transition-colors hover:border-cyan/50 hover:text-cyan"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-cyan" />
                      Instagram
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Calendar
                      className="h-4 w-4 text-cyan"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-ivory">
                      30-Minute Discovery Call
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-mist">
                    A candid 30-minute session covering your growth goals,
                    current marketing channels, budget range, and timeline — with
                    no obligation.
                  </p>
                  <MagneticButton
                    href={siteConfig.calendlyUrl}
                    external
                    variant="primary"
                    className="w-full"
                  >
                    Book a discovery call
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.12}>
                <div className="glass-card !transform-none p-6">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-cyan">
                    {siteConfig.usRegistration.footerLine}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-mist">
                    Entity: {siteConfig.usRegistration.entityName} ·{" "}
                    {siteConfig.usRegistration.state}
                    <br />
                    Address: {siteConfig.usRegistration.address}
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={0.1}>
                <ConnectForm />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQ (Light stacked section) */}
      <section className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36">
        <FloatingIcons icons={["spark", "globe"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <ScrollReveal delay={0}>
                <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                  Engagement FAQ
                </p>
                <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-deep sm:text-4xl">
                  Before we speak.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-body2">
                  What to expect from your initial discovery call, proposal
                  cadence, and onboarding process.
                </p>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion
                items={contactFaqs}
                idPrefix="contact-faq"
                surface="light"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
