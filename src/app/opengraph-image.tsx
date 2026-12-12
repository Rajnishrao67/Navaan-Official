import { ImageResponse } from "next/og";

export const alt = "NAVAAN — Built to Scale. Designed to Execute.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 75% 25%, rgba(47, 91, 255, 0.16) 0%, #0C1226 42%, #070B16 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          border: "1px solid rgba(201, 162, 75, 0.28)",
          color: "#F4EFE6",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
              <defs>
                <linearGradient
                  id="ogGold"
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
                stroke="url(#ogGold)"
                strokeWidth="1.2"
              />
              <path
                d="M13 36V12L35 36V12"
                stroke="url(#ogGold)"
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
                fill="url(#ogGold)"
              />
            </svg>
            <span
              style={{
                fontSize: "28px",
                letterSpacing: "0.34em",
                color: "#F4EFE6",
              }}
            >
              NAVAAN
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(201, 162, 75, 0.4)",
              background: "rgba(12, 18, 38, 0.8)",
              padding: "10px 18px",
              fontSize: "14px",
              letterSpacing: "0.22em",
              color: "#E8D4A0",
            }}
          >
            REGISTERED IN THE USA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: "68px",
              lineHeight: 1.05,
              color: "#F4EFE6",
              maxWidth: "900px",
            }}
          >
            Built to Scale. Designed to Execute.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#9BA6BF",
              maxWidth: "820px",
            }}
          >
            Founder-focused growth, brand, and 360° marketing — operated as one
            integrated system for businesses worldwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(201, 162, 75, 0.22)",
            paddingTop: "24px",
            fontSize: "16px",
            letterSpacing: "0.18em",
            color: "#C9A24B",
          }}
        >
          <span>GROWTH · BRAND · PERFORMANCE</span>
          <span>NAVAAN.CO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
