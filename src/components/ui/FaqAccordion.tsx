"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { FaqItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
}

export function FaqAccordion({ items, idPrefix = "faq" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        const buttonId = `${idPrefix}-button-${idx}`;

        return (
          <div key={item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-display text-xs font-semibold tracking-wider text-cyan">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg font-semibold text-ivory sm:text-xl">
                  {item.question}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-line text-cyan transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "rotate-45 border-cyan/50 bg-cyan/10"
                    : "bg-white/[0.02]"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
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
              <div className="overflow-hidden pl-0 sm:pl-10">
                <p className="max-w-3xl text-sm leading-relaxed text-mist sm:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
