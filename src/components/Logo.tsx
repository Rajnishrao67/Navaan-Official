import { useId } from "react";

interface LogoMarkProps {
  size?: number;
  className?: string;
}

export function LogoMark({ size = 40, className }: LogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `navaan-gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-label="Navaan"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="0"
          y1="0"
          x2="48"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8F6F2A" />
          <stop offset="0.45" stopColor="#E8D4A0" />
          <stop offset="1" stopColor="#C9A24B" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
      />
      <path
        d="M13 36V12L35 36V12"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect
        x="33"
        y="8"
        width="5"
        height="5"
        transform="rotate(45 35.5 10.5)"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({
  size = 40,
  showWordmark = true,
  className = "",
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <LogoMark size={size} />
      {showWordmark && (
        <span className="font-display text-xl font-medium tracking-[0.32em] text-ivory">
          NAVAAN
        </span>
      )}
    </div>
  );
}
