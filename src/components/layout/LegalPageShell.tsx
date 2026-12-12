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
    <article className="bg-ink pb-28 pt-20 sm:pb-36 sm:pt-28">
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mist transition-colors hover:text-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            Return Home
          </Link>
          <UsaBadge compact />
        </div>

        <header className="max-w-3xl border-b border-line pb-10">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
            {eyebrow} · Effective {effectiveDate}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
            {summary}
          </p>
        </header>

        <div className="mt-12 max-w-3xl divide-y divide-line border-b border-line">
          {sections.map((section, idx) => (
            <section key={section.heading} className="space-y-3 py-8">
              <h2 className="font-display text-2xl font-semibold text-ivory">
                <span className="mr-3 text-sm font-semibold text-cyan">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              {section.body.map((para) => (
                <p
                  key={para}
                  className="text-sm leading-relaxed text-mist sm:text-base"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-10 max-w-3xl rounded-[10px] border border-line bg-navy/65 p-6 text-xs leading-relaxed text-mist">
          <span className="font-semibold uppercase tracking-wider text-cyan">
            Corporate Notice:
          </span>{" "}
          {siteConfig.usRegistration.entityName} (
          {siteConfig.usRegistration.state}), {siteConfig.usRegistration.address}.
          For legal or compliance notices, write to {siteConfig.email}.
        </div>
      </div>
    </article>
  );
}
