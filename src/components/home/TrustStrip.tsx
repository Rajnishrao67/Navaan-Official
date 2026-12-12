"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig, TrustMetric } from "@/data/site";

function CountUpMetric({ metric }: { metric: TrustMetric }) {
  const [displayValue, setDisplayValue] = useState<number>(metric.value);
  const hasAnimatedRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      hasAnimatedRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          // Calm ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(eased * metric.value));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        setDisplayValue(0);
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [metric.value]);

  return (
    <div
      ref={ref}
      className="flex flex-col justify-between gap-3 px-6 py-8 sm:px-8 lg:py-10"
    >
      <div className="font-display text-5xl font-medium tracking-tight text-gold sm:text-6xl">
        {displayValue}
        <span className="text-gold-light">{metric.suffix}</span>
      </div>
      <div className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-ivory/90">
        {metric.label}
      </div>
    </div>
  );
}

export function TrustStrip() {
  return (
    <section
      aria-label="Firm scale and track record"
      className="border-b border-line bg-midnight"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0 border-x border-line">
          {siteConfig.trustMetrics.map((metric) => (
            <CountUpMetric key={metric.label} metric={metric} />
          ))}
        </div>
      </div>
    </section>
  );
}
