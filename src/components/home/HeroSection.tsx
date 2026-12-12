"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe, ShieldCheck } from "lucide-react";
import { HeroScene } from "@/components/three/HeroScene";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";
import { brandMotion } from "@/styles/brand";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-116px)] flex-col justify-between overflow-hidden border-b border-line bg-ink">
      {/* 3D Interactive Monolith Backdrop */}
      <div className="pointer-events-none absolute inset-0 lg:left-[26%]">
        <HeroScene />
      </div>

      {/* Institutional Left-to-Right Contrast Scrim + Royal Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #070B16 0%, rgba(7, 11, 22, 0.92) 42%, rgba(7, 11, 22, 0.48) 74%, rgba(7, 11, 22, 0.25) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 25%, rgba(47, 91, 255, 0.14) 0%, rgba(47, 91, 255, 0) 52%)",
        }}
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-5 py-16 sm:px-8 lg:py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: brandMotion.ease }}
            className="mb-7"
          >
            <UsaBadge />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: brandMotion.ease }}
            className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.015em] text-ivory sm:text-6xl lg:text-[78px]"
          >
            Built to Scale.
            <span className="block text-ivory/95">Designed to Execute.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: brandMotion.ease }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg lg:text-xl"
          >
            From brand and 360° marketing to performance growth, we deliver
            structured solutions that help businesses scale sustainably and
            execute with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: brandMotion.ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="/services" variant="gold">
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={siteConfig.calendlyUrl}
              external
              variant="ghost"
            >
              Book a Discovery Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Repeated Thin Trust Strip Anchored at Hero Base */}
      <div className="relative z-10 border-t border-line bg-midnight/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory">
              {siteConfig.usRegistration.badge}
            </span>
          </div>

          <div className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />

          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
            Growth · Brand Strategy · Performance Marketing · Web Systems
          </p>

          <div className="hidden items-center gap-2 md:flex">
            <Globe className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
              North America · Europe · Middle East · APAC
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
