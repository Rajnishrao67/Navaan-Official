import { useId } from "react";

export function LogoMark({
  size = 36,
  animated = true,
  drawIntro = false,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  drawIntro?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const bgId = `wm-bg-${uid}`;
  const peakId = `wm-peak-${uid}`;
  const crestId = `wm-crest-${uid}`;
  const borderId = `wm-border-${uid}`;
  const sheenId = `wm-sheen-${uid}`;
  const clipId = `wm-clip-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-label="WestMount Solutions emblem"
      className={`block shrink-0 ${className}`.trim()}
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="4"
          y1="2"
          x2="44"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#0C1C52" />
          <stop offset="0.52" stopColor="#081236" />
          <stop offset="1" stopColor="#050B21" />
        </linearGradient>

        <linearGradient
          id={peakId}
          x1="10"
          y1="14"
          x2="38"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3CCBF0" />
          <stop offset="0.48" stopColor="#F5F8FF" />
          <stop offset="1" stopColor="#2B7DF0" />
        </linearGradient>

        <linearGradient
          id={crestId}
          x1="15"
          y1="22"
          x2="33"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3CCBF0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#1A3FD1" stopOpacity="0.85" />
        </linearGradient>

        <linearGradient
          id={borderId}
          x1="2"
          y1="2"
          x2="46"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3CCBF0" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="#2B7DF0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8CB4FF" stopOpacity="0.22" />
        </linearGradient>

        <linearGradient
          id={sheenId}
          x1="0"
          y1="0"
          x2="48"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#E6F4FF" stopOpacity="0.42" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <clipPath id={clipId}>
          <rect x="1" y="1" width="46" height="46" rx="11" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Base squircle */}
        <rect x="1" y="1" width="46" height="46" rx="11" fill={`url(#${bgId})`} />

        {/* Subtle atmospheric cyan top glow */}
        <circle cx="24" cy="11" r="18" fill="#2B7DF0" fillOpacity="0.22" />

        {/* Animated diagonal gloss sheen */}
        {animated && (
          <rect
            x="-14"
            y="-12"
            width="24"
            height="72"
            fill={`url(#${sheenId})`}
            className="wm-sheen pointer-events-none"
          />
        )}

        {/* Secondary geometric foundation ridge */}
        <path
          d="M14.5 34L24 22.5L33.5 34"
          stroke={`url(#${crestId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={drawIntro ? "wm-crest-animate" : undefined}
        />

        {/* Primary twin-peak WestMount (W/M) architectural monogram */}
        <path
          d="M10.5 34L17.8 16.8L24 26.5L30.2 16.8L37.5 34"
          stroke={`url(#${peakId})`}
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={drawIntro ? "wm-crest-animate" : undefined}
        />

        {/* Animated glowing cyan apex beacon */}
        <path
          d="M24 8.5L27.2 11.7L24 14.9L20.8 11.7Z"
          fill="#3CCBF0"
          className={animated ? "wm-beacon" : undefined}
        />
      </g>

      {/* Outer crisp gradient stroke */}
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="11"
        stroke={`url(#${borderId})`}
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function Logo({
  size = 36,
  showWordmark = true,
  animated = true,
  className = "",
}: {
  size?: number;
  showWordmark?: boolean;
  animated?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`group inline-flex items-center gap-2.5 sm:gap-3 ${className}`.trim()}
    >
      <div className="transition-transform duration-300 group-hover:scale-[1.04]">
        <LogoMark size={size} animated={animated} />
      </div>
      {showWordmark && (
        <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ivory sm:text-[16px]">
          WestMount{" "}
          <span className="bg-gradient-to-r from-[#3CCBF0] to-[#8CB4FF] bg-clip-text text-transparent">
            Solutions
          </span>
        </span>
      )}
    </div>
  );
}
