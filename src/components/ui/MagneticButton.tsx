"use client";

import Link from "next/link";
import { ReactNode, useRef, useState } from "react";

type Variant = "primary" | "ghost";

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
  variant = "primary",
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
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.12;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.16;
    setOffset({ x: relX, y: relY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 rounded-[10px] px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan disabled:opacity-50 disabled:pointer-events-none";

  const variantStyles =
    variant === "primary"
      ? "bg-brand-gradient text-white border border-transparent shadow-[0_8px_28px_-8px_rgba(43,125,240,0.7)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(60,203,240,0.6)]"
      : "border border-line bg-white/[0.03] text-ivory hover:bg-white/[0.08] hover:border-cyan/45";

  const combined = `${baseStyles} ${variantStyles} ${className}`.trim();

  const innerStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 140ms ease-out",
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
