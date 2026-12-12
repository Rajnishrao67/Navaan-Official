"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { testimonials } from "@/data/testimonials";
import { brandMotion } from "@/styles/brand";

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 8500);

    return () => clearInterval(timer);
  }, [paused]);

  const current = testimonials[active];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="border-b border-line bg-navy/45 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Client Perspectives"
              title="Trusted by founders scaling across borders."
              description="Placeholder testimonials marked TODO below pending verified client sign-off."
            />

            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActive(
                    (prev) =>
                      (prev - 1 + testimonials.length) % testimonials.length
                  )
                }
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-ivory transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActive((prev) => (prev + 1) % testimonials.length)
                }
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-ivory transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="ml-4 flex items-center gap-2">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    aria-current={idx === active ? "true" : undefined}
                    className={`h-[3px] rounded-full transition-all duration-500 ${
                      idx === active
                        ? "w-10 bg-brand-gradient"
                        : "w-5 bg-line hover:bg-cyan/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal delay={0.14}>
              <div className="relative min-h-[280px] rounded-[10px] border border-line bg-ink/85 p-8 backdrop-blur-md sm:p-12">
              <Quote
                className="mb-6 h-7 w-7 text-cyan/80"
                aria-hidden="true"
              />
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: brandMotion.ease }}
                  className="space-y-8"
                >
                  <p className="font-display text-xl font-medium leading-snug text-ivory sm:text-2xl">
                    “{current.quote}”
                  </p>
                  <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <div>
                      <div className="font-semibold text-ivory">
                        {current.author}
                      </div>
                      <div className="mt-0.5 text-xs text-mist">
                        {current.role} · {current.company}
                      </div>
                    </div>
                    <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan">
                      {current.region}
                    </span>
                  </footer>
                </motion.blockquote>
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
