import type { CSSProperties } from "react";
import { siteConfig } from "@/data/site";

const cellClasses = [
  "py-[22px] pr-6 pl-0",
  "py-[22px] px-6 border-l border-line",
  "py-[22px] pr-6 pl-0 min-[961px]:pl-6 border-t min-[961px]:border-t-0 min-[961px]:border-l border-line",
  "py-[22px] px-6 border-t min-[961px]:border-t-0 border-l border-line",
] as const;

export function TrustStrip() {
  return (
    <div className="relative z-10 border-t border-line bg-[#050A1C]/50">
      <div className="mx-auto grid w-[min(1180px,100%-32px)] grid-cols-2 sm:w-[min(1180px,100%-48px)] min-[961px]:grid-cols-4">
        {siteConfig.heroFacts.map((fact, idx) => (
          <div
            key={fact.title}
            style={{ "--fi": idx } as CSSProperties}
            className={`hero-fact-in text-[15px] leading-snug text-mist ${
              cellClasses[idx] ?? "py-[22px] px-6 border-l border-line"
            }`}
          >
            <b className="mb-0.5 block font-display text-[16px] font-semibold text-ivory">
              {fact.title}
            </b>
            {fact.subtitle}
          </div>
        ))}
      </div>
    </div>
  );
}
