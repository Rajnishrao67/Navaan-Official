import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div
      className="relative z-50 border-b border-line px-4 py-2.5 text-center text-[13px] text-mist"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(43, 125, 240, 0.12), transparent)",
      }}
    >
      <span className="inline-flex items-center justify-center gap-2">
        <ShieldCheck
          className="h-4 w-4 shrink-0 text-cyan"
          aria-hidden="true"
        />
        <span>
          <strong className="font-semibold text-ivory">
            {siteConfig.announcement.highlight}
          </strong>{" "}
          {siteConfig.announcement.rest}
        </span>
      </span>
    </div>
  );
}
