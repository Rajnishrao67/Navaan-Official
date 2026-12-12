import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "NAVAAN — Built to Scale. Designed to Execute.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "navaan-logo.jpg")
  );
  const dataUri = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dataUri}
              alt=""
              width={56}
              height={56}
              style={{ borderRadius: "14px" }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "0.26em",
                color: "#F5F8FF",
              }}
            >
              NAVAAN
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
          <span>GROWTH · BRAND · PERFORMANCE</span>
          <span style={{ color: "#9DAAC8" }}>NAVAAN.CO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
