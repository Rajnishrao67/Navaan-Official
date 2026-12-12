import { ArrowUpRight } from "lucide-react";
import { ParticleFieldScene } from "@/components/three/ParticleFieldScene";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <ParticleFieldScene />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(20, 32, 74, 0.32) 0%, rgba(7, 11, 22, 0.85) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 text-center sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light">
            {siteConfig.usRegistration.badge}
          </p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.06] text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={siteConfig.calendlyUrl}
              external
              variant="gold"
            >
              Book a Discovery Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="ghost">
              Send a Brief
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
