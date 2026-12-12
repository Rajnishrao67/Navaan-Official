import { ReactNode } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  immediate?: boolean;
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  immediate,
  className = "",
  children,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const HeadingTag = as;
  const shouldMountImmediate = immediate ?? as === "h1";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`.trim()}>
      <ScrollReveal immediate={shouldMountImmediate} delay={0} y={18}>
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
      </ScrollReveal>

      <ScrollReveal immediate={shouldMountImmediate} delay={0.08} y={24}>
        <HeadingTag
          className={`font-display font-semibold tracking-[-0.025em] text-ivory ${
            as === "h1"
              ? "text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
              : "text-3xl leading-[1.1] sm:text-4xl lg:text-[46px]"
          }`}
        >
          {title}
        </HeadingTag>
      </ScrollReveal>

      {description && (
        <ScrollReveal immediate={shouldMountImmediate} delay={0.16} y={22}>
          <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
            {description}
          </p>
        </ScrollReveal>
      )}
      {children}
    </div>
  );
}
