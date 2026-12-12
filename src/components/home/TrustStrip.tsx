"use client";

import { Globe, Layers, ShieldCheck, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig, TrustStat } from "@/data/site";

const iconMap = {
  shield: ShieldCheck,
  users: Users,
  globe: Globe,
  layers: Layers,
} as const;

function StatTile({ stat }: { stat: TrustStat }) {
  const Icon = iconMap[stat.icon];
  const [displayCount, setDisplayCount] = useState(stat.count ?? 0);
  const animatedRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stat.kind !== "counter" || typeof stat.count !== "number") return;
    const el = ref.current;
    if (!el || animatedRef.current) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      animatedRef.current = true;
      return;
    }

    const targetCount = stat.count;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        observer.disconnect();

        const duration = 850;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayCount(Math.round(eased * targetCount));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        setDisplayCount(0);
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.kind, stat.count]);

  return (
    <div
      ref={ref}
      className="flex items-center gap-4 border-t border-line px-3 py-5 first:border-t-0 md:border-l md:border-t-0 md:px-6 md:py-7 md:first:border-l-0 md:first:pl-0 [&:nth-child(2)]:border-t-0 [&:nth-child(odd)]:border-l-0 md:[&:nth-child(odd)]:border-l md:[&:nth-child(1)]:border-l-0"
    >
      <Icon
        className="h-[26px] w-[26px] shrink-0 text-cyan"
        strokeWidth={1.7}
        aria-hidden="true"
      />
      <div>
        <b className="block font-display text-[19px] font-semibold tracking-[-0.01em] text-ivory sm:text-[22px]">
          {stat.kind === "counter"
            ? `${displayCount}${stat.suffix ?? ""}`
            : stat.title}
        </b>
        <small className="text-sm text-mist">{stat.subtitle}</small>
      </div>
    </div>
  );
}

export function TrustStrip() {
  return (
    <section
      aria-label="Firm scale and U.S. registration"
      className="border-y border-line bg-navy/55 backdrop-blur-sm"
    >
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {siteConfig.trustStats.map((stat, idx) => (
            <ScrollReveal key={stat.subtitle} delay={idx * 0.06} y={18}>
              <StatTile stat={stat} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
