"use client";

import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function RisingNMonolith() {
  const groupRef = useRef<THREE.Group>(null);
  const outerGlassRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const mouseTarget = useRef({ x: 0, y: 0 });
  const scrollTarget = useRef(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 0.55;
      mouseTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    const onScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 700);
      scrollTarget.current = Math.min(1.4, window.scrollY / heroHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const icosaWireGeo = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(2.15, 0);
    const edges = new THREE.EdgesGeometry(base);
    base.dispose();
    return edges;
  }, []);

  const nDiagonalConfig = useMemo(() => {
    // Rising diagonal connecting bottom-left (-0.52, -0.78) to top-right (0.52, 0.78)
    const length = Math.hypot(1.04, 1.56);
    const angle = -Math.atan2(1.04, 1.56);
    return { length, angle };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetY = elapsed * 0.16 + mouseTarget.current.x * 0.65;
      const targetX =
        Math.sin(elapsed * 0.25) * 0.08 -
        mouseTarget.current.y * 0.45 +
        scrollTarget.current * 0.22;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        dt * 2.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        dt * 2.2
      );
    }

    if (outerGlassRef.current) {
      outerGlassRef.current.rotation.y = -elapsed * 0.08;
      outerGlassRef.current.rotation.z = Math.sin(elapsed * 0.18) * 0.06;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -elapsed * 0.08;
      wireRef.current.rotation.z = Math.sin(elapsed * 0.18) * 0.06;
    }

    // Scroll-linked subtle camera dolly
    const desiredCamY = -scrollTarget.current * 0.9;
    const desiredCamZ = 6.2 + scrollTarget.current * 1.15;
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      desiredCamY,
      dt * 3
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      desiredCamZ,
      dt * 3
    );
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.35}>
      <group ref={groupRef}>
        {/* Outer faceted dark-glass icosahedron */}
        <mesh ref={outerGlassRef}>
          <icosahedronGeometry args={[1.95, 0]} />
          <meshPhysicalMaterial
            color="#0C1226"
            roughness={0.12}
            metalness={0.1}
            transmission={0.72}
            thickness={1.5}
            ior={1.52}
            clearcoat={1}
            clearcoatRoughness={0.1}
            attenuationColor="#14204A"
            attenuationDistance={2.2}
          />
        </mesh>

        {/* Gold hairline wireframe shell */}
        <lineSegments ref={wireRef} geometry={icosaWireGeo}>
          <lineBasicMaterial
            color="#C9A24B"
            transparent
            opacity={0.35}
          />
        </lineSegments>

        {/* Inner brushed champagne-gold geometric "N" monolith */}
        <group scale={0.95}>
          {/* Left vertical pillar */}
          <mesh position={[-0.52, 0, 0]}>
            <boxGeometry args={[0.17, 1.65, 0.24]} />
            <meshStandardMaterial
              color="#C9A24B"
              metalness={1}
              roughness={0.2}
            />
          </mesh>

          {/* Right vertical pillar */}
          <mesh position={[0.52, 0, 0]}>
            <boxGeometry args={[0.17, 1.65, 0.24]} />
            <meshStandardMaterial
              color="#C9A24B"
              metalness={1}
              roughness={0.2}
            />
          </mesh>

          {/* Rising diagonal */}
          <mesh
            position={[0, 0, 0]}
            rotation={[0, 0, nDiagonalConfig.angle]}
          >
            <boxGeometry args={[0.16, nDiagonalConfig.length, 0.22]} />
            <meshStandardMaterial
              color="#E8D4A0"
              metalness={1}
              roughness={0.18}
            />
          </mesh>

          {/* Crown rotated gold diamond */}
          <mesh position={[0.68, 1.05, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial
              color="#E8D4A0"
              metalness={1}
              roughness={0.15}
              emissive="#C9A24B"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.35} color="#9BA6BF" />
      <directionalLight
        position={[5, 6, 4]}
        intensity={2.2}
        color="#E8D4A0"
      />
      <pointLight
        position={[-5, 2.5, -3]}
        intensity={18}
        distance={16}
        color="#2F5BFF"
      />
      <pointLight
        position={[3.5, -3.5, 2]}
        intensity={9}
        distance={14}
        color="#C9A24B"
      />

      {/* Offline procedural studio reflection environment */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#E8D4A0"
          position={[4, 4, 3]}
          scale={[6, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#2F5BFF"
          position={[-5, 1, -2]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#C9A24B"
          position={[0, -5, 2]}
          scale={[8, 8, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <RisingNMonolith />

      <Sparkles
        count={48}
        scale={[9, 6, 6]}
        size={1.6}
        speed={0.22}
        opacity={0.45}
        color="#E8D4A0"
      />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.38}
          luminanceThreshold={0.78}
          luminanceSmoothing={0.45}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
