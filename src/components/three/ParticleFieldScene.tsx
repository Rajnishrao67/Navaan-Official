"use client";

import dynamic from "next/dynamic";
import { useCanRender3D } from "@/hooks/useCanRender3D";

function ParticleFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(20, 32, 74, 0.55) 0%, rgba(12, 18, 38, 0.85) 55%, #070B16 100%)",
      }}
    />
  );
}

const DynamicParticleCanvas = dynamic(() => import("./ParticleFieldCanvas"), {
  ssr: false,
  loading: () => <ParticleFallback />,
});

export function ParticleFieldScene() {
  const enable3D = useCanRender3D();

  if (!enable3D) {
    return <ParticleFallback />;
  }

  return <DynamicParticleCanvas />;
}
