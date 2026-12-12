import { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  children,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`.trim()}>
      <div
        className={`inline-flex items-center gap-3 mb-4 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-7 bg-gold/60" aria-hidden="true" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-gold-light">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.01em] text-ivory">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-mist">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
