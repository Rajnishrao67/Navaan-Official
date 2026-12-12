"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ServicesOrbit } from "@/components/home/ServicesOrbit";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";
import { brandMotion } from "@/styles/brand";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* Radial Cyan / Blue / Royal Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: [
            "radial-gradient(55% 55% at 82% 45%, rgba(43, 125, 240, 0.32), transparent 70%)",
            "radial-gradient(40% 40% at 8% 0%, rgba(60, 203, 240, 0.16), transparent 70%)",
            "radial-gradient(50% 40% at 50% 110%, rgba(26, 63, 209, 0.35), transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Masked Architectural Grid */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          WebkitMaskImage:
            "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
          maskImage: "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
        }}
      />

      <div className="mx-auto grid w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] grid-cols-1 items-center gap-12 py-12 lg:min-h-[min(760px,calc(100svh-110px))] lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: brandMotion.ease }}
            className="mb-7"
          >
            <UsaBadge />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: brandMotion.ease }}
            className="font-display text-[clamp(40px,5.6vw,76px)] font-semibold leading-[1.04] tracking-[-0.03em] text-ivory"
          >
            Built to Scale.
            <br />
            Designed to Execute.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: brandMotion.ease }}
            className="mt-6 max-w-[540px] text-[clamp(16px,1.5vw,19px)] leading-relaxed text-mist"
          >
            From brand and 360° marketing to performance growth, we deliver
            structured solutions that help businesses scale sustainably and
            execute with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: brandMotion.ease }}
            className="mt-9 flex flex-wrap gap-3.5"
          >
            <MagneticButton href="/services" variant="primary">
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={siteConfig.calendlyUrl}
              external
              variant="ghost"
            >
              Book a discovery call
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: brandMotion.ease }}
        >
          <ServicesOrbit />
        </motion.div>
      </div>
    </section>
  );
}
