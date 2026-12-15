import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useScrollProgressRef } from "./scrollProgressRef";
import { getCinematicState } from "./scrollTimeline";

export function WeddingDecor3D() {
  const progressRef = useScrollProgressRef();
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const w = getCinematicState(progressRef.current).weddingWeight;
    if (groupRef.current) {
      groupRef.current.visible = w > 0.15;
      groupRef.current.position.z = 4;
      groupRef.current.scale.setScalar(0.85 + w * 0.2);
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      <mesh position={[0, 1.6, 0]}>
        <torusGeometry args={[2.2, 0.04, 8, 64, Math.PI]} />
        <meshStandardMaterial color="#fff8f0" emissive="#ffddaa" emissiveIntensity={0.2} />
      </mesh>
      {[-1.8, 1.8].map((x) => (
        <mesh key={x} position={[x, 0.9, -0.6]}>
          <cylinderGeometry args={[0.04, 0.05, 1.8, 8]} />
          <meshStandardMaterial color="#fff5e8" />
        </mesh>
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            -2 + (i % 6) * 0.8,
            2.1 + Math.floor(i / 6) * 0.35,
            -0.3 + (i % 2) * 0.15,
          ]}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial
            color="#fff6d0"
            emissive="#ffcc66"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}