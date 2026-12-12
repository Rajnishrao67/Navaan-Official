import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";

interface FinalCtaSectionProps {
  title?: string;
  subtitle?: string;
}

export function FinalCtaSection({
  title = "Let's grow together.",
  subtitle = "Schedule a 30-minute discovery call to align brand authority, demand generation, and web execution into one disciplined growth roadmap.",
}: FinalCtaSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(43, 125, 240, 0.24), rgba(26, 63, 209, 0.14) 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          WebkitMaskImage:
            "radial-gradient(60% 60% at 50% 50%, #000, transparent)",
          maskImage: "radial-gradient(60% 60% at 50% 50%, #000, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] text-center">
        <div className="mx-auto max-w-2xl">
          <UsaBadge compact className="mb-6" />
          <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={siteConfig.calendlyUrl}
              external
              variant="primary"
            >
              Book a discovery call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="ghost">
              Send a brief
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
