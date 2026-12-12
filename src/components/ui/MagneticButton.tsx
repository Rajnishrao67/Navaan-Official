"use client";

import Link from "next/link";
import { ReactNode, useRef, useState } from "react";

type Variant = "gold" | "ghost";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  external = false,
  variant = "gold",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setOffset({ x: relX, y: relY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 rounded-[2px] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold-light disabled:opacity-50 disabled:pointer-events-none";

  const variantStyles =
    variant === "gold"
      ? "bg-gold-gradient text-ink hover:brightness-110 border border-gold-light/60"
      : "bg-midnight/60 text-ivory border border-gold/30 hover:border-gold-light/70 hover:bg-navy/50";

  const combined = `${baseStyles} ${variantStyles} ${className}`.trim();

  const innerStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 160ms ease-out",
  };

  if (href) {
    if (external) {
      return (
        <div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="inline-block"
          style={innerStyle}
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combined}
            aria-label={ariaLabel}
          >
            {children}
          </a>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
        style={innerStyle}
      >
        <Link href={href} className={combined} aria-label={ariaLabel}>
          {children}
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      style={innerStyle}
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={combined}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    </div>
  );
}
