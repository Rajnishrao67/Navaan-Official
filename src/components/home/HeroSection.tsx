"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ServicesOrbit } from "@/components/home/ServicesOrbit";
import { TrustStrip } from "@/components/home/TrustStrip";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";
import { brandMotion } from "@/styles/brand";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-10 [contain:layout_paint]">
      {/* Deep Navy Gradient with Soft Blue & Cyan Light (GPU-promoted static layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 transform-gpu"
        style={{
          background: [
            "radial-gradient(50% 55% at 78% 42%, rgba(43, 125, 240, 0.3), transparent 70%)",
            "radial-gradient(38% 40% at 6% 4%, rgba(60, 203, 240, 0.14), transparent 70%)",
            "radial-gradient(45% 40% at 40% 108%, rgba(26, 63, 209, 0.35), transparent 70%)",
            "linear-gradient(160deg, #070D26 0%, #0A1333 55%, #0C1A4A 100%)",
          ].join(", "),
        }}
      />

      {/* Faint Fine 72px Architectural Grid */}
      <div
        aria-hidden="true"
        className="bg-fine-grid pointer-events-none absolute inset-0 -z-10 transform-gpu opacity-50"
        style={{
          WebkitMaskImage:
            "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
          maskImage: "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
        }}
      />

      <div className="mx-auto grid w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] grid-cols-1 items-center gap-12 py-12 lg:min-h-[min(760px,calc(100svh-110px))] lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: brandMotion.ease }}
            className="mb-7"
          >
            <UsaBadge />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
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
            transition={{ duration: 0.7, delay: 0.16, ease: brandMotion.ease }}
            className="mt-6 max-w-[540px] text-[clamp(16px,1.5vw,19px)] leading-relaxed text-mist"
          >
            From brand and 360° marketing to performance growth, we deliver
            structured solutions that help businesses scale sustainably and
            execute with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: brandMotion.ease }}
            className="mt-9 flex flex-wrap gap-3.5"
          >
            <MagneticButton href="#services" variant="primary">
              Explore services
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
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

      <TrustStrip />
    </section>
  );
}
