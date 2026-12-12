"use client";

import { Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function DriftField() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.025;
    groupRef.current.rotation.x = Math.sin(t * 0.06) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <Sparkles
        count={64}
        scale={[14, 7, 6]}
        size={1.5}
        speed={0.18}
        opacity={0.42}
        color="#C9A24B"
      />
      <Sparkles
        count={24}
        scale={[12, 6, 5]}
        size={1.2}
        speed={0.12}
        opacity={0.28}
        color="#2F5BFF"
      />
    </group>
  );
}

export default function ParticleFieldCanvas() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
    >
      <DriftField />
    </Canvas>
  );
}
