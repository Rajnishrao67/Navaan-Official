"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Rocket, Target, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { FloatingIcons } from "@/components/ui/FloatingIcons";

const steps = [
  {
    num: "1",
    title: "Discover",
    body: "A 30-minute call on your goals, channels, budget and timeline.",
    Icon: Compass,
  },
  {
    num: "2",
    title: "Strategise",
    body: "A focused plan with clear priorities and an honest view on fit.",
    Icon: Target,
  },
  {
    num: "3",
    title: "Execute",
    body: "Brand, content, campaigns and web delivered by one team.",
    Icon: Rocket,
  },
  {
    num: "4",
    title: "Optimise",
    body: "Track results, learn fast and scale what works.",
    Icon: TrendingUp,
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-process-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.8,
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
      id="process"
      className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36"
    >
      <FloatingIcons icons={["compass", "target"]} light />

      <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="mb-14 max-w-[660px]" data-process-reveal>
          <h2 className="font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-deep">
            A clear path from first call to measurable growth.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-body2 sm:text-lg">
            Four steps, one accountable team.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ num, title, body, Icon }) => (
            <div
              key={num}
              data-process-reveal
              className="glass-card relative p-7"
            >
              <span className="absolute right-6 top-5 font-display text-[15px] font-semibold text-blue">
                {num}
              </span>
              <div className="mb-5 grid h-[52px] w-[52px] place-items-center rounded-[12px] bg-brand-gradient text-white shadow-[0_6px_14px_-6px_rgba(26,63,209,0.5)]">
                <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-deep">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-body2">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
