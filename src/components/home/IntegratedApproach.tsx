"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const approachPillars = [
  {
    index: "01",
    title: "Strategic Clarity First",
    body: "Before a single campaign launches, we align category positioning, buyer narrative, and commercial targets so every channel compounds the same thesis.",
  },
  {
    index: "02",
    title: "Brand & Performance Unified",
    body: "High-craft identity, founder authority, web engineering, and paid demand operate inside one cadence — eliminating handoff friction between creative and revenue teams.",
  },
  {
    index: "03",
    title: "Accountable Execution",
    body: "Structured sprints, clear telemetry, and senior operational stewardship ensure strategy moves off slide decks and into measurable market traction.",
  },
];

export function IntegratedApproach() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-approach-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-line bg-ink py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-approach-reveal>
            <SectionHeading
              eyebrow="Integrated Approach"
              title="One unified system built strictly for compounding growth."
              description="Disjointed vendors create disjointed perception. Navaan replaces fragmented retainers with a single growth architecture spanning brand positioning, executive presence, web systems, and measurable demand."
            />

            <div className="mt-10 rounded-[10px] border border-line bg-navy/50 p-6">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                Operating Standard
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-mist">
                Registered in the USA and structured for founders who require
                institutional craft alongside commercial speed.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {approachPillars.map((pillar) => (
                <div
                  key={pillar.index}
                  data-approach-reveal
                  className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-sm font-semibold tracking-wider text-cyan">
                      {pillar.index}
                    </span>
                  </div>
                  <div className="space-y-2.5 sm:col-span-10">
                    <h3 className="font-display text-2xl font-semibold text-ivory">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-mist sm:text-base">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
