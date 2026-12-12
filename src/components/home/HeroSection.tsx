"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ServicesOrbit } from "@/components/home/ServicesOrbit";
import { TrustStrip } from "@/components/home/TrustStrip";
import { siteConfig } from "@/data/site";

const headlineWords = [
  "Brand",
  "and",
  "growth",
  "systems",
  "for",
  "founders",
  "ready",
  "to",
  "scale.",
];

const stars = [
  { left: "43%", top: "23%", d: "4.6s", s: "-0.3s" },
  { left: "70%", top: "16%", d: "4.5s", s: "-0.3s" },
  { left: "66%", top: "31%", d: "3.1s", s: "-2.6s" },
  { left: "10%", top: "34%", d: "3.4s", s: "-2.5s" },
  { left: "74%", top: "19%", d: "6.8s", s: "-3.8s" },
  { left: "76%", top: "11%", d: "5.3s", s: "-2.4s" },
  { left: "30%", top: "9%", d: "5.2s", s: "-0.8s" },
  { left: "55%", top: "22%", d: "5.2s", s: "-3.4s" },
  { left: "73%", top: "91%", d: "3.7s", s: "-3.5s" },
  { left: "83%", top: "28%", d: "4.5s", s: "-3.3s" },
  { left: "10%", top: "76%", d: "3.2s", s: "-1.2s" },
  { left: "89%", top: "72%", d: "4.7s", s: "-1.9s" },
  { left: "76%", top: "62%", d: "4.4s", s: "-1.5s" },
  { left: "25%", top: "93%", d: "6.1s", s: "-0.5s" },
  { left: "40%", top: "71%", d: "5.0s", s: "-2.1s" },
  { left: "59%", top: "40%", d: "5.4s", s: "-0.4s" },
  { left: "67%", top: "57%", d: "3.7s", s: "-2.1s" },
  { left: "64%", top: "57%", d: "3.2s", s: "-4.0s" },
  { left: "73%", top: "77%", d: "6.2s", s: "-4.9s" },
  { left: "45%", top: "92%", d: "4.4s", s: "-3.0s" },
  { left: "60%", top: "12%", d: "6.4s", s: "-5.7s" },
  { left: "62%", top: "93%", d: "5.7s", s: "-0.4s" },
  { left: "91%", top: "43%", d: "5.6s", s: "-6.0s" },
  { left: "59%", top: "40%", d: "5.9s", s: "-5.3s" },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const spot = spotRef.current;
    const stage = stageRef.current;
    if (!hero || !spot || !stage) return;

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (coarsePointer || reducedMotion) return;

    let rafId = 0;
    let latestEvent: MouseEvent | null = null;

    const updateParallax = () => {
      rafId = 0;
      const e = latestEvent;
      if (!e || !hero || !spot || !stage) return;

      const b = hero.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;

      spot.style.setProperty("--mx", `${x}px`);
      spot.style.setProperty("--my", `${y}px`);
      stage.style.translate = `${(x / b.width - 0.5) * -18}px ${(y / b.height - 0.5) * -14}px`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const handleMouseLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      stage.style.translate = "0 0";
    };

    hero.addEventListener("mousemove", handleMouseMove, { passive: true });
    hero.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate -mt-[78px] overflow-hidden pt-[78px] pb-10"
      style={{
        contain: "layout paint",
        background:
          "radial-gradient(48% 60% at 80% 45%, rgba(43, 125, 240, 0.26), transparent 70%), linear-gradient(165deg, #060C24 0%, #0A1333 60%, #0C1A4A 100%)",
      }}
    >
      {/* Fine 72px grid reveal mask */}
      <div
        aria-hidden="true"
        className="hero-grid-reveal bg-fine-grid pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage:
            "radial-gradient(65% 75% at 70% 45%, #000, transparent)",
          WebkitMaskImage:
            "radial-gradient(65% 75% at 70% 45%, #000, transparent)",
        }}
      />

      {/* Aurora spheres, spotlight & twinkling star field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <i
          className="hero-au-1 absolute -top-[14%] -left-[8%] aspect-square w-[min(46vw,640px)] rounded-full opacity-50 mix-blend-screen blur-[80px] will-change-transform"
          style={{ background: "rgba(60, 203, 240, 0.32)" }}
        />
        <i
          className="hero-au-2 absolute top-[6%] -right-[8%] aspect-square w-[min(46vw,640px)] rounded-full opacity-50 mix-blend-screen blur-[80px] will-change-transform"
          style={{ background: "rgba(43, 125, 240, 0.5)" }}
        />
        <i
          className="hero-au-3 absolute -bottom-[34%] left-[32%] aspect-square w-[min(46vw,640px)] rounded-full opacity-50 mix-blend-screen blur-[80px] will-change-transform"
          style={{ background: "rgba(26, 63, 209, 0.55)" }}
        />
        <div
          ref={spotRef}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(440px circle at var(--mx, 72%) var(--my, 45%), rgba(120, 170, 255, 0.13), transparent 62%)",
          }}
        />
        {stars.map((star, idx) => (
          <b
            key={idx}
            aria-hidden="true"
            className="hero-star absolute h-[3px] w-[3px] rounded-full bg-[#BFE3FF] opacity-35"
            style={
              {
                left: star.left,
                top: star.top,
                "--d": star.d,
                "--s": star.s,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Main Hero Grid */}
      <div className="mx-auto grid w-[min(1180px,100%-32px)] grid-cols-1 items-center gap-[48px] pt-[56px] pb-[64px] sm:w-[min(1180px,100%-48px)] min-[961px]:grid-cols-[1.1fr_0.9fr] min-[961px]:gap-[64px] min-[961px]:pt-[88px] min-[961px]:pb-[96px]">
        <div>
          <h1
            aria-label="Brand and growth systems for founders ready to scale."
            className="mb-[22px] max-w-[15ch] font-display text-[clamp(38px,5vw,64px)] leading-[1.06] font-semibold tracking-[-0.03em] text-ivory"
          >
            {headlineWords.map((word, idx) => (
              <span key={word}>
                <span className="hero-word">
                  <span style={{ "--n": idx } as CSSProperties}>{word}</span>
                </span>
                {idx < headlineWords.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p className="hero-lead-in mb-[34px] max-w-[50ch] text-[clamp(16px,1.4vw,19px)] leading-[1.6] text-mist">
            Strategy, creative and performance marketing from one accountable
            team, so you stop managing five separate vendors.
          </p>

          <div className="hero-cta-in flex flex-wrap gap-[14px]">
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[11px] border border-transparent px-[24px] py-[14px] text-[15px] font-semibold text-white shadow-[0_8px_22px_-10px_rgba(26,63,209,0.8)] transition-[background,border-color,transform] duration-200 hover:-translate-y-[1px] max-[520px]:w-full"
              style={{
                background: "linear-gradient(135deg, #2D6CEA, #1A3FD1)",
              }}
            >
              Book a 30-minute discovery call
            </a>
            <Link
              href="#services"
              className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[11px] border border-[rgba(140,180,255,0.3)] px-[24px] py-[14px] text-[15px] font-semibold text-ivory transition-[background,border-color,transform] duration-200 hover:border-[rgba(140,180,255,0.5)] hover:bg-white/[0.07] max-[520px]:w-full"
            >
              See our services
            </Link>
          </div>

          <p className="hero-note-in mt-[18px] text-[14px] text-mist">
            Built to scale. Designed to execute.
          </p>
        </div>

        <ServicesOrbit stageRef={stageRef} />
      </div>

      <TrustStrip />
    </section>
  );
}
