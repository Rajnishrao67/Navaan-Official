"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceItem, services } from "@/data/services";

function ServiceTiltCard({ service }: { service: ServiceItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 6,
      rotateY: (x - 0.5) * 6,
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
      className="group relative w-[84vw] shrink-0 snap-start sm:w-[360px] lg:w-[380px]"
      style={{ perspective: "1000px" }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-[10px] border border-line bg-navy/65 p-8 backdrop-blur-md transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-cyan/50"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            tilt.rotateX === 0 && tilt.rotateY === 0
              ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease"
              : "transform 140ms ease-out, border-color 300ms ease",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(60, 203, 240, 0.14), rgba(43, 125, 240, 0.08) 45%, transparent 75%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="font-display text-xs font-semibold tracking-wider text-cyan">
              {service.index}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-mist transition-colors group-hover:text-cyan">
              Practice
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-semibold leading-snug text-ivory">
            {service.title}
          </h3>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-cyan/90">
            {service.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            {service.summary}
          </p>
        </div>

        <div className="relative z-10 mt-8 flex items-center justify-between border-t border-line pt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-ivory transition-colors group-hover:text-cyan">
            Inspect Practice
          </span>
          <ArrowRight
            className="h-4 w-4 text-cyan transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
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
    const step = Math.min(400, rail.clientWidth * 0.8);
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-b border-line bg-navy/35 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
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
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-ivory transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Scroll services right"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-ivory transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <MagneticButton href="/services" variant="ghost" className="ml-2">
              All Services
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <div
          ref={railRef}
          aria-label="Navaan services showcase"
          className="no-scrollbar mx-auto flex w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {services.map((service) => (
            <ServiceTiltCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
