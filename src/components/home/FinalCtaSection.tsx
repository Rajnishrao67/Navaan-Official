import { ArrowRight, Mail } from "lucide-react";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/data/site";

interface FinalCtaSectionProps {
  title?: string;
  subtitle?: string;
}

export function FinalCtaSection({
  title = "Let's grow together.",
  subtitle = "Talk to us about turning strategy into measurable outcomes.",
}: FinalCtaSectionProps) {
  return (
    <section
      id="contact-cta"
      className="section-stacked bg-navy py-20 pb-28 text-ivory sm:py-28 sm:pb-36"
    >
      <FloatingIcons icons={["rocket", "mail"]} />

      <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <ScrollReveal delay={0}>
          <div className="glass-card !transform-none rounded-[16px] px-6 py-14 text-center sm:px-10 sm:py-[72px]">
            <ScrollReveal delay={0.06} y={20}>
              <h2 className="font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ivory">
                {title}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.14} y={18}>
              <p className="mx-auto mt-3.5 mb-8 max-w-[520px] text-base leading-relaxed text-mist sm:text-lg">
                {subtitle}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.22} y={16}>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButton
                  href={siteConfig.calendlyUrl}
                  external
                  variant="primary"
                >
                  Book a discovery call
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </MagneticButton>
                <MagneticButton href={siteConfig.emailHref} variant="ghost">
                  <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {siteConfig.email}
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
