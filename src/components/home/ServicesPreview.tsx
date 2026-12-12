"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceItem, services } from "@/data/services";

function ServiceTiltCard({ service }: { service: ServiceItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 7,
      rotateY: (x - 0.5) * 7,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative w-[84vw] shrink-0 snap-start sm:w-[370px] lg:w-[390px]"
      style={{ perspective: "1000px" }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="relative flex h-full min-h-[370px] flex-col justify-between overflow-hidden rounded-[2px] border border-line bg-midnight/95 p-8 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-gold/55"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            tilt.rotateX === 0 && tilt.rotateY === 0
              ? "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), border-color 400ms ease"
              : "transform 140ms ease-out, border-color 400ms ease",
        }}
      >
        {/* Subtle Gold + Royal Edge Glow on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(201, 162, 75, 0.14), rgba(47, 91, 255, 0.06) 45%, transparent 75%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="font-mono text-xs tracking-[0.24em] text-gold">
              {service.index}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist group-hover:text-gold-light transition-colors">
              Pillar
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl sm:text-3xl font-medium leading-snug text-ivory">
            {service.title}
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-light/90">
            {service.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            {service.summary}
          </p>
        </div>

        <div className="relative z-10 mt-8 flex items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory group-hover:text-gold-light transition-colors">
            Inspect Practice
          </span>
          <ArrowRight
            className="h-4 w-4 text-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        </div>
      </Link>
    </div>
  );
}

export function ServicesPreview() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(420, rail.clientWidth * 0.8);
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-b border-line bg-midnight/60 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Seven disciplines, orchestrated as one."
            description="Every engagement is built around brand authority, conversion architecture, and measurable pipeline growth."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Scroll services left"
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-line bg-ink/80 text-ivory transition-colors hover:border-gold/60 hover:text-gold-light"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Scroll services right"
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-line bg-ink/80 text-ivory transition-colors hover:border-gold/60 hover:text-gold-light"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <MagneticButton href="/services" variant="ghost" className="ml-2">
              All Services
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Rail */}
      <div className="mt-12">
        <div
          ref={railRef}
          aria-label="Navaan services showcase"
          className="no-scrollbar mx-auto flex max-w-[1280px] snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8"
        >
          {services.map((service) => (
            <ServiceTiltCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
