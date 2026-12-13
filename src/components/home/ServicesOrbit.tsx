"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { LogoMark } from "@/components/Logo";

interface OrbitItem {
  label: string;
  href: string;
  x: string;
  y: string;
  xEnd: string;
  yEnd: string;
  icon: ReactNode;
}

const orbitItems: OrbitItem[] = [
  {
    label: "Personal branding",
    href: "/services/personal-branding",
    x: "50%",
    y: "8%",
    xEnd: "50",
    yEnd: "8",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
      </>
    ),
  },
  {
    label: "Social media",
    href: "/services/social-media-management",
    x: "82.8%",
    y: "23.8%",
    xEnd: "82.8",
    yEnd: "23.8",
    icon: (
      <path d="M21 12a8 8 0 0 1-11.6 7.1L3 20l1-4.6A8 8 0 1 1 21 12z" />
    ),
  },
  {
    label: "Performance",
    href: "/services/performance-marketing",
    x: "90.9%",
    y: "59.3%",
    xEnd: "90.9",
    yEnd: "59.3",
    icon: (
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
  },
  {
    label: "Brand design",
    href: "/services/brand-design-creative-strategy",
    x: "68.2%",
    y: "87.8%",
    xEnd: "68.2",
    yEnd: "87.8",
    icon: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5l4 4L8 20l-5 1 1-4.6z" />
      </>
    ),
  },
  {
    label: "Enterprise",
    href: "/services/enterprise-branding",
    x: "31.8%",
    y: "87.8%",
    xEnd: "31.8",
    yEnd: "87.8",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" />
      </>
    ),
  },
  {
    label: "Websites",
    href: "/services/website-creation-management",
    x: "9.1%",
    y: "59.3%",
    xEnd: "9.1",
    yEnd: "59.3",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    label: "Email",
    href: "/services/email-marketing",
    x: "17.2%",
    y: "23.8%",
    xEnd: "17.2",
    yEnd: "23.8",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
];

interface ServicesOrbitProps {
  stageRef?: React.RefObject<HTMLDivElement | null>;
}

export function ServicesOrbit({ stageRef }: ServicesOrbitProps) {
  const [introKey, setIntroKey] = useState(0);

  return (
    <div>
      <div
        ref={stageRef}
        id="stage"
        aria-label="WestMount Solutions logo surrounded by its seven services"
        className="relative mx-auto aspect-square w-full max-w-[500px] transition-[translate] duration-600 ease-out"
      >
        <div
          aria-hidden="true"
          className="hero-stage-glow pointer-events-none absolute inset-[18%] rounded-full blur-[34px]"
          style={{
            background:
              "radial-gradient(circle, rgba(43, 125, 240, 0.4), transparent 68%)",
          }}
        />

        <div key={introKey} className="relative h-full w-full">
          {/* Concentric dashed & solid rings */}
          <div className="hero-ring-1 pointer-events-none absolute inset-0 rounded-full border border-line" />
          <div className="hero-ring-2 pointer-events-none absolute inset-[15%] rounded-full border border-dashed border-line" />
          <div className="hero-ring-3 pointer-events-none absolute inset-[31%] rounded-full border border-line" />

          {/* Rotating Orbit + Radial Dashed Lines + 7 Service Chips */}
          <div className="hero-orbit pointer-events-none absolute inset-0">
            <svg
              className="hero-lines absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              {orbitItems.map((item) => (
                <line
                  key={item.href}
                  x1="50"
                  y1="50"
                  x2={item.xEnd}
                  y2={item.yEnd}
                  stroke="rgba(60, 203, 240, 0.3)"
                  strokeWidth="0.25"
                  strokeDasharray="1 1.4"
                />
              ))}
            </svg>

            {orbitItems.map((item, idx) => (
              <div
                key={item.href}
                style={
                  {
                    "--x": item.x,
                    "--y": item.y,
                    "--i": idx,
                  } as CSSProperties
                }
                className="hero-chip pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              >
                <Link
                  href={item.href}
                  aria-label={item.label}
                  className="hero-chip-spin group flex flex-col items-center gap-[8px]"
                >
                  <div
                    className="hero-tile grid aspect-square w-[clamp(46px,9vw,60px)] place-items-center rounded-[16px] border border-[rgba(140,180,255,0.25)] text-[clamp(20px,3.6vw,26px)] text-cyan shadow-[0_14px_34px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] transition-[border-color,transform] duration-200 group-hover:scale-105 group-hover:border-cyan/60"
                    style={{
                      background:
                        "linear-gradient(160deg, rgba(28, 49, 108, 0.88), rgba(10, 19, 51, 0.92))",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[1em] w-[1em] fill-none stroke-current"
                      strokeWidth={1.7}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <span className="hero-chip-label whitespace-nowrap text-[12px] text-mist transition-colors duration-200 group-hover:text-ivory max-[520px]:hidden">
                    {item.label}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {/* Cyan pulse shockwave */}
          <div
            aria-hidden="true"
            className="hero-wave pointer-events-none absolute top-1/2 left-1/2 z-[2] aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 rounded-[30%] border-2 border-cyan opacity-0"
          />

          {/* Vertical and horizontal alignment guides */}
          <div
            aria-hidden="true"
            className="hero-guide-v pointer-events-none absolute -top-[22%] -bottom-[22%] left-1/2 z-[1] w-px opacity-0"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(60, 203, 240, 0.8), transparent)",
            }}
          />
          <div
            aria-hidden="true"
            className="hero-guide-h pointer-events-none absolute top-1/2 -right-[22%] -left-[22%] z-[1] h-px opacity-0"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(60, 203, 240, 0.8), transparent)",
            }}
          />

          {/* Dashed selection box with 4 corner anchors */}
          <div
            aria-hidden="true"
            className="hero-sel pointer-events-none absolute top-1/2 left-1/2 z-[4] aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 border border-dashed border-[rgba(60,203,240,0.9)] opacity-0"
          >
            <i className="absolute -top-[4px] -left-[4px] h-[7px] w-[7px] border border-cyan bg-[#06102F]" />
            <i className="absolute -top-[4px] -right-[4px] h-[7px] w-[7px] border border-cyan bg-[#06102F]" />
            <i className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] border border-cyan bg-[#06102F]" />
            <i className="absolute -right-[4px] -bottom-[4px] h-[7px] w-[7px] border border-cyan bg-[#06102F]" />
          </div>

          {/* Center WestMount Solutions Animated Logo Core + Chromatic Snap Ghosts */}
          <div className="hero-core pointer-events-none absolute top-1/2 left-1/2 z-[3] aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 rounded-[24%] shadow-[0_0_0_10px_rgba(255,255,255,0.05),0_0_60px_rgba(60,203,240,0.35),0_24px_50px_-14px_rgba(0,0,0,0.6)]">
            <div
              aria-hidden="true"
              className="hero-ghost-1 absolute inset-0 rounded-[inherit] opacity-0 mix-blend-screen"
              style={{
                filter: "hue-rotate(-35deg) saturate(2) brightness(1.5)",
              }}
            >
              <LogoMark
                animated={false}
                className="h-full w-full rounded-[inherit]"
              />
            </div>
            <div
              aria-hidden="true"
              className="hero-ghost-2 absolute inset-0 rounded-[inherit] opacity-0 mix-blend-screen"
              style={{
                filter: "hue-rotate(45deg) saturate(2) brightness(1.5)",
              }}
            >
              <LogoMark
                animated={false}
                className="h-full w-full rounded-[inherit]"
              />
            </div>
            <LogoMark
              animated
              drawIntro
              className="h-full w-full rounded-[inherit]"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIntroKey((prev) => prev + 1)}
        className="mx-auto mt-3 block cursor-pointer rounded-[8px] px-3 py-2 text-[13px] font-medium text-mist transition-colors duration-200 hover:text-ivory"
      >
        Replay intro
      </button>
    </div>
  );
}
