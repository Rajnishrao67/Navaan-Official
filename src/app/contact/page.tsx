import { ArrowUpRight, Calendar, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ConnectForm } from "@/components/ui/ConnectForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { contactFaqs } from "@/data/faq";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Let's Connect",
  description:
    "Talk to Navaan about turning strategy into measurable outcomes. Book a 30-minute discovery call or send us your brief.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line bg-ink py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <UsaBadge className="mb-7" />
          <h1 className="max-w-4xl font-display text-5xl font-medium leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
            Let&apos;s Connect: talk to us about turning strategy into
            measurable outcomes.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Speak directly with our leadership desk regarding brand positioning,
            founder authority, web architecture, or performance growth.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-midnight/60 py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Direct contact + Calendly */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[2px] border border-line bg-midnight p-8 space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
                  Direct Channels
                </p>

                <div className="space-y-4 border-y border-line py-6">
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center gap-4 text-ivory transition-colors hover:text-gold-light"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-ink">
                      <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                        Telephone
                      </div>
                      <div className="text-base font-medium">
                        {siteConfig.phone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={siteConfig.emailHref}
                    className="flex items-center gap-4 text-ivory transition-colors hover:text-gold-light"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-ink">
                      <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                        Email
                      </div>
                      <div className="text-base font-medium">
                        {siteConfig.email}
                      </div>
                    </div>
                  </a>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Calendar
                      className="h-4 w-4 text-gold"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory">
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
                    variant="gold"
                    className="w-full"
                  >
                    Schedule via Calendly
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>

              <div className="rounded-[2px] border border-line bg-ink/85 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-light">
                  {siteConfig.usRegistration.footerLine}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-mist">
                  Entity: {siteConfig.usRegistration.entityName} ·{" "}
                  {siteConfig.usRegistration.state}
                  <br />
                  Address: {siteConfig.usRegistration.address}
                </p>
              </div>
            </div>

            {/* Right column: Inquiry Form */}
            <div className="lg:col-span-7">
              <ConnectForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQ */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Engagement FAQ"
                title="Before we speak."
                description="What to expect from your initial discovery call, proposal cadence, and onboarding process."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={contactFaqs} idPrefix="contact-faq" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
