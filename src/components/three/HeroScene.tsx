"use client";

import dynamic from "next/dynamic";
import { useCanRender3D } from "@/hooks/useCanRender3D";

function HeroStaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-ink"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 38%, rgba(47, 91, 255, 0.16) 0%, rgba(20, 32, 74, 0.45) 36%, rgba(12, 18, 38, 0.85) 65%, #070B16 100%)",
        }}
      />
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="absolute right-[-6%] top-1/2 h-[440px] w-[440px] -translate-y-1/2 opacity-25 sm:h-[560px] sm:w-[560px]"
      >
        <polygon
          points="300,40 520,168 520,432 300,560 80,432 80,168"
          stroke="#C9A24B"
          strokeWidth="1"
        />
        <polygon
          points="300,105 462,198 462,402 300,495 138,402 138,198"
          stroke="#E8D4A0"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M225 385V215L375 385V215"
          stroke="#C9A24B"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <rect
          x="375"
          y="175"
          width="18"
          height="18"
          transform="rotate(45 384 184)"
          fill="#E8D4A0"
        />
      </svg>
    </div>
  );
}

const DynamicHeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <HeroStaticFallback />,
});

export function HeroScene() {
  const enable3D = useCanRender3D();

  if (!enable3D) {
    return <HeroStaticFallback />;
  }

  return <DynamicHeroCanvas />;
}
