import { ShieldCheck } from "lucide-react";

interface UsaBadgeProps {
  compact?: boolean;
  className?: string;
}

export function UsaBadge({ compact = false, className = "" }: UsaBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-[rgba(140,180,255,0.3)] bg-white/[0.06] backdrop-blur-[10px] ${
        compact ? "px-3.5 py-1.5 text-xs" : "px-[18px] py-[9px] pl-3 text-sm"
      } font-semibold text-ivory ${className}`.trim()}
    >
      <ShieldCheck
        className={compact ? "h-4 w-4 text-cyan" : "h-5 w-5 text-cyan"}
        aria-hidden="true"
      />
      <span>Registered in the USA</span>
    </div>
  );
}
