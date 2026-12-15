import { useFrame } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { useScrollProgressRef } from "./scrollProgressRef";
import { getCinematicState } from "./scrollTimeline";

export function BeachEnvironment({ shadowsEnabled = true }: { shadowsEnabled?: boolean }) {
  const progressRef = useScrollProgressRef();
  const waterRef = useRef<THREE.Mesh>(null);
  const [sun, setSun] = useState<[number, number, number]>([80, 22, 80]);

  useFrame((state) => {
    const { sun: sunMix, waterY } = getCinematicState(progressRef.current);
    const t = state.clock.elapsedTime;
    setSun([60 + sunMix * 45, 16 + sunMix * 10, 75]);

    if (waterRef.current) {
      waterRef.current.position.y = waterY;
      const mat = waterRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.15 + sunMix * 0.25;
    }

    waterRef.current?.rotation.set(
      -Math.PI / 2 + Math.sin(t * 0.35) * 0.012,
      0,
      Math.sin(t * 0.22) * 0.008,
    );
  });

  return (
    <>
      <Sky
        distance={450000}
        sunPosition={sun}
        turbidity={6}
        rayleigh={1.1}
        mieCoefficient={0.004}
        mieDirectionalG={0.82}
      />
      <ambientLight intensity={0.55} />
      <directionalLight
        position={sun}
        intensity={1.35}
        castShadow={shadowsEnabled}
        shadow-mapSize={shadowsEnabled ? [1024, 1024] : undefined}
      />
      <hemisphereLight args={["#b8e6ff", "#e8d4b8", 0.45]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.35, -2]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#e8d0ad" roughness={0.92} metalness={0.05} />
      </mesh>

      <mesh
        ref={waterRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.05, -6]}
        receiveShadow
      >
        <planeGeometry args={[80, 50]} />
        <meshStandardMaterial
          color="#4eb8d8"
          roughness={0.18}
          metalness={0.55}
          emissive="#1a6080"
          emissiveIntensity={0.15}
          transparent
          opacity={0.92}
        />
      </mesh>
    </>
  );
}