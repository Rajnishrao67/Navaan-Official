import { ReactNode } from "react";

interface UsaBadgeProps {
  compact?: boolean;
  className?: string;
}

export function UsaEmblem({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.25L4.5 5.4V11.4C4.5 16.35 7.7 20.85 12 22.25C16.3 20.85 19.5 16.35 19.5 11.4V5.4L12 2.25Z"
        stroke="#C9A24B"
        strokeWidth="1.35"
      />
      <rect x="7.5" y="7.5" width="3.5" height="3.5" fill="#2F5BFF" fillOpacity="0.85" />
      <path d="M12.5 8.2H16.5" stroke="#E8D4A0" strokeWidth="1.2" />
      <path d="M12.5 10.6H16.5" stroke="#C9A24B" strokeWidth="1.2" />
      <path d="M7.5 13.5H16.5" stroke="#E8D4A0" strokeWidth="1.2" />
      <path d="M8.5 16H15.5" stroke="#C9A24B" strokeWidth="1.2" />
    </svg>
  );
}

export function UsaBadge({
  compact = false,
  className = "",
}: UsaBadgeProps): ReactNode {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-[2px] border border-gold/35 bg-midnight/70 backdrop-blur-md ${
        compact ? "px-3 py-1.5" : "px-4 py-2"
      } ${className}`.trim()}
    >
      <UsaEmblem className={compact ? "w-3.5 h-3.5" : "w-4 h-4"} />
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
        REGISTERED IN THE USA
      </span>
    </div>
  );
}
