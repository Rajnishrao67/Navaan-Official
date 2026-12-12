"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode, useEffect } from "react";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  // Throttled glass card pointer spotlight (--mx, --my) without JS wheel hijacking
  useEffect(() => {
    let rafId = 0;
    let lastEvent: PointerEvent | null = null;

    const updateSpotlight = () => {
      if (!lastEvent) return;
      const target = lastEvent.target as HTMLElement | null;
      const card = target?.closest?.(".glass-card") as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
      card.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      lastEvent = e;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateSpotlight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
