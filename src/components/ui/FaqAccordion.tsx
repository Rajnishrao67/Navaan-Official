"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FaqItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
  surface?: "dark" | "light";
}

export function FaqAccordion({
  items,
  idPrefix = "faq",
  surface = "dark",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isLight = surface === "light";

  return (
    <div className="grid max-w-[820px] gap-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        const buttonId = `${idPrefix}-button-${idx}`;

        return (
          <ScrollReveal key={item.question} delay={idx * 0.05} y={18}>
            <div className="glass-card !transform-none p-0">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`flex w-full items-center justify-between gap-4 px-6 py-[22px] text-left font-display text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan ${
                isLight ? "text-deep" : "text-ivory"
              }`}
            >
              <span>{item.question}</span>
              <Plus
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 text-blue transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "rotate-[135deg]" : ""
                }`}
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "grid-rows-[1fr] pb-6 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden px-6">
                <p
                  className={`text-[15px] leading-relaxed ${
                    isLight ? "text-body2" : "text-mist"
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
