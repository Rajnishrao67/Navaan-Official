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
      <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-ivory sm:text-4xl lg:text-[46px]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
