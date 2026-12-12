import { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className = "",
  children,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const HeadingTag = as;

  return (
    <div className={`max-w-3xl ${alignment} ${className}`.trim()}>
      <div
        className={`mb-4 inline-flex items-center gap-2.5 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span
          className="h-[2px] w-6 rounded-full bg-brand-gradient"
          aria-hidden="true"
        />
        <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
          {eyebrow}
        </span>
      </div>
      <HeadingTag
        className={`font-display font-semibold tracking-[-0.025em] text-ivory ${
          as === "h1"
            ? "text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
            : "text-3xl leading-[1.1] sm:text-4xl lg:text-[46px]"
        }`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
