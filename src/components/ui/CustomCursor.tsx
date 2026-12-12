"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let x = -100;
    let y = -100;
    let hover = false;

    const render = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "1";
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (ringRef.current) {
        if (hover) {
          ringRef.current.classList.add("h-10", "w-10", "border-cyan/70", "bg-cyan/10");
          ringRef.current.classList.remove("h-6", "w-6", "border-cyan/40", "bg-transparent");
        } else {
          ringRef.current.classList.add("h-6", "w-6", "border-cyan/40", "bg-transparent");
          ringRef.current.classList.remove("h-10", "w-10", "border-cyan/70", "bg-cyan/10");
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      hover = Boolean(
        target?.closest("a, button, input, textarea, select, [role='button']")
      );
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    };

    const onLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden opacity-0 will-change-transform lg:block"
      style={{
        transform: "translate3d(-100px, -100px, 0)",
        transition: "opacity 200ms ease",
      }}
    >
      <div
        ref={ringRef}
        className="h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40 bg-transparent transition-[width,height,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    </div>
  );
}
