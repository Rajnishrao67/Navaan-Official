"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { teamMembers } from "@/data/team";

interface KpiItem {
  value: number;
  suffix: string;
  label: string;
}

const kpis: KpiItem[] = [
  { value: 100, suffix: "+", label: "Clients every year" },
  { value: 50, suffix: "+", label: "International partners" },
  { value: 7, suffix: "", label: "Integrated services" },
];

const reasons = [
  {
    title: "One integrated system",
    body: "Brand, content, campaigns and web working together, not scattered vendors.",
  },
  {
    title: "Founder-led delivery",
    body: "Direct access to leadership who stay close to your results.",
  },
  {
    title: "Built around outcomes",
    body: "Every deliverable is tied to a measurable result.",
  },
];

function AnimatedKpi({ item }: { item: KpiItem }) {
  const [val, setVal] = useState(item.value);
  const doneRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || doneRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doneRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || doneRef.current) return;
        doneRef.current = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * item.value));
          if (p < 1) requestAnimationFrame(tick);
        };
        setVal(0);
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.value]);

  return (
    <div ref={ref} className="glass-card p-5">
      <b className="block font-display text-[clamp(34px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ivory">
        {val}
        {item.suffix}
      </b>
      <small className="text-sm text-ivory/75">{item.label}</small>
    </div>
  );
}

export function WhyWestMountSection() {
  return (
    <section
      id="why"
      className="section-stacked py-20 pb-28 text-ivory sm:py-28 sm:pb-36"
      style={{
        background: "linear-gradient(160deg, #0A1333, #101F52)",
      }}
    >
      <FloatingIcons icons={["shield", "globe"]} />

      <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <ScrollReveal delay={0}>
              <h2 className="font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ivory">
                Why founders choose WestMount Solutions.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
                A founder-led firm, registered in the USA, working with growing
                companies across the world.
              </p>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {kpis.map((item, idx) => (
                <ScrollReveal key={item.label} delay={0.12 + idx * 0.08}>
                  <AnimatedKpi item={item} />
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {reasons.map((reason, idx) => (
              <ScrollReveal key={reason.title} delay={0.06 + idx * 0.09}>
                <div className="glass-card flex items-start gap-4 p-5">
                  <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-cyan/[0.18] text-cyan">
                    <Check className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-ivory">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ivory/80">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            <div
              className={
                teamMembers.length > 1
                  ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
                  : "grid grid-cols-1 gap-4"
              }
            >
              {teamMembers.map((member, idx) => (
                <ScrollReveal key={member.id} delay={0.28 + idx * 0.08}>
                  <Link
                    href="/about"
                    className="glass-card group flex items-center gap-4 p-[18px]"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[14px] border border-white/20 bg-navy">
                      <Image
                        src={member.photoUrl}
                        alt={member.name}
                        fill
                        sizes="48px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ivory">
                        {member.name}
                      </h3>
                      <p className="text-[13px] text-ivory/75">{member.role}</p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
