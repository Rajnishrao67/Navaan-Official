import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";

export interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  summary: string;
  sections: LegalSection[];
}

export function LegalPageShell({
  eyebrow,
  title,
  effectiveDate,
  summary,
  sections,
}: LegalPageShellProps) {
  return (
    <article className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mist transition-colors hover:text-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Return Home
          </Link>
          <UsaBadge compact />
        </div>

        <header className="max-w-3xl border-b border-line pb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
            {eyebrow} · Effective {effectiveDate}
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
            {summary}
          </p>
        </header>

        <div className="mt-12 max-w-3xl divide-y divide-line border-b border-line">
          {sections.map((section, idx) => (
            <section key={section.heading} className="py-8 space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ivory">
                <span className="mr-3 font-mono text-xs tracking-[0.2em] text-gold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              {section.body.map((para) => (
                <p
                  key={para}
                  className="text-sm sm:text-base leading-relaxed text-mist"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-10 max-w-3xl rounded-[2px] border border-line bg-midnight p-6 text-xs leading-relaxed text-mist">
          <span className="font-mono uppercase tracking-[0.2em] text-gold-light">
            Corporate Notice:
          </span>{" "}
          {siteConfig.usRegistration.entityName} ({siteConfig.usRegistration.state}),{" "}
          {siteConfig.usRegistration.address}. For legal or compliance notices,
          write to {siteConfig.email}.
        </div>
      </div>
    </article>
  );
}
