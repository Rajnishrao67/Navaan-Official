import { Globe, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 border-b border-line bg-midnight/95">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <ShieldCheck
            className="h-3.5 w-3.5 shrink-0 text-gold"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
            {siteConfig.announcement.primary}
          </span>
        </div>

        <div className="flex items-center gap-2 text-mist">
          <Globe
            className="hidden h-3.5 w-3.5 shrink-0 text-gold/80 sm:block"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-mist">
            {siteConfig.announcement.secondary}
          </span>
        </div>
      </div>
    </div>
  );
}
