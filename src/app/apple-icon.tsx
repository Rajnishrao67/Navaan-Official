import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#070B16",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="136" height="136" viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient
              id="g"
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
            stroke="url(#g)"
            strokeWidth="1.2"
          />
          <path
            d="M13 36V12L35 36V12"
            stroke="url(#g)"
            strokeWidth="2.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <rect
            x="33"
            y="8"
            width="5"
            height="5"
            transform="rotate(45 35.5 10.5)"
            fill="url(#g)"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
