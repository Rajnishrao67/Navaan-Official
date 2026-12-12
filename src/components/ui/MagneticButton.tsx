"use client";

import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "ghost";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: Variant;
  surface?: "dark" | "light";
  size?: "md" | "sm";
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
  surface = "dark",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const sizeClass =
    size === "sm" ? "px-[18px] py-2.5 text-[14px]" : "px-6 py-3.5 text-[15px]";

  const baseStyles =
    "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[12px] border font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan disabled:opacity-50 disabled:pointer-events-none";

  const variantStyles =
    variant === "primary"
      ? "border-transparent bg-brand-gradient text-white shadow-[0_6px_18px_-8px_rgba(26,63,209,0.6)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(26,63,209,0.75)]"
      : surface === "light"
        ? "border-[rgba(26,63,209,0.25)] bg-white/60 text-deep hover:-translate-y-0.5 hover:bg-white/90 hover:border-[rgba(26,63,209,0.45)]"
        : "border-line bg-white/[0.03] text-ivory hover:-translate-y-[3px] hover:border-[rgba(140,180,255,0.4)] hover:bg-white/[0.14] hover:backdrop-blur-md hover:shadow-[0_14px_40px_-12px_rgba(60,203,240,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]";

  const combined = `${baseStyles} ${sizeClass} ${variantStyles} ${className}`.trim();

  const sheen = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-0 -left-[120%] -z-10 h-full w-[55%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-[150%]"
    />
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combined}
          aria-label={ariaLabel}
        >
          {sheen}
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combined} aria-label={ariaLabel}>
        {sheen}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      aria-label={ariaLabel}
    >
      {sheen}
      {children}
    </button>
  );
}
