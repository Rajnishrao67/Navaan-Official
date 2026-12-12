"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Compass, Rocket, Target } from "lucide-react";
import { useEffect, useRef } from "react";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";

const pillars = [
  {
    title: "Strategy",
    body: "Positioning and plans built around your market, your audience and your goals.",
    Icon: Compass,
  },
  {
    title: "Execution",
    body: "Campaigns, content and creative shipped on a steady, disciplined rhythm.",
    Icon: Rocket,
  },
  {
    title: "Alignment",
    body: "Every channel pulling toward the same measurable outcome.",
    Icon: Target,
  },
];

export function IntegratedApproach() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36"
    >
      <FloatingIcons icons={["compass", "rocket"]} light />

      <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div data-about-reveal>
            <h2 className="font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-deep">
              One system for brand, marketing and growth.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-body2 sm:text-lg">
              At Navaan, growth is strategy, execution and alignment working
              together. We help companies move forward with clarity, whether
              that means a sharper brand, marketing systems that perform, or a
              founder voice people trust.
            </p>
            <p className="mt-4 text-base leading-relaxed text-body2 sm:text-lg">
              Every engagement is grounded in structured thinking, practical
              execution and long-term impact, so you scale with confidence and
              without guesswork.
            </p>
            <div className="mt-8">
              <MagneticButton href="#services" variant="primary">
                See what we do
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </MagneticButton>
            </div>
          </div>

          <div className="grid gap-4">
            {pillars.map(({ title, body, Icon }) => (
              <div
                key={title}
                data-about-reveal
                className="glass-card flex items-start gap-4 p-7"
              >
                <div className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[12px] bg-brand-gradient text-white shadow-[0_6px_14px_-6px_rgba(26,63,209,0.5)]">
                  <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-deep">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-body2">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
