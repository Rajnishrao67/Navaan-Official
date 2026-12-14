import { ImageResponse } from "next/og";

export const alt =
  "WestMount Solutions — Built to Scale. Designed to Execute.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 82% 45%, rgba(43, 125, 240, 0.34), transparent 65%), radial-gradient(circle at 10% 0%, rgba(60, 203, 240, 0.18), transparent 55%), #050A1C",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          border: "1px solid rgba(140, 180, 255, 0.22)",
          color: "#F5F8FF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="58"
              height="58"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="46"
                height="46"
                rx="11"
                fill="#081236"
                stroke="#3CCBF0"
                strokeOpacity="0.6"
                strokeWidth="1.4"
              />
              <path
                d="M14.5 34L24 22.5L33.5 34"
                stroke="#2B7DF0"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5 34L17.8 16.8L24 26.5L30.2 16.8L37.5 34"
                stroke="#F5F8FF"
                strokeWidth="3.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M24 8.5L27.2 11.7L24 14.9L20.8 11.7Z" fill="#3CCBF0" />
            </svg>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: "#F5F8FF",
              }}
            >
              WestMount Solutions
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "999px",
              border: "1px solid rgba(60, 203, 240, 0.4)",
              background: "rgba(60, 203, 240, 0.1)",
              padding: "10px 20px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#3CCBF0",
            }}
          >
            Registered in the USA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#F5F8FF",
              maxWidth: "880px",
            }}
          >
            Built to Scale. Designed to Execute.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.5,
              color: "#9DAAC8",
              maxWidth: "820px",
            }}
          >
            From brand and 360° marketing to performance growth, we deliver
            structured solutions that help businesses scale sustainably.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(140, 180, 255, 0.18)",
            paddingTop: "24px",
            fontSize: "16px",
            letterSpacing: "0.14em",
            color: "#3CCBF0",
          }}
        >
          <span>WESTMOUNT SOLUTIONS · GROWTH · BRAND · PERFORMANCE</span>
          <span style={{ color: "#9DAAC8" }}>3578, Kamla Nagar, New Delhi, 110007</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
