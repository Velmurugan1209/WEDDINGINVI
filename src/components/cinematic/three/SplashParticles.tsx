import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useScrollProgressRef } from "./scrollProgressRef";
import { getCinematicState } from "./scrollTimeline";

type Drop = {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
};

const MAX = 120;

export function SplashParticles() {
  const progressRef = useScrollProgressRef();
  const dropsRef = useRef<Drop[]>([]);
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const positions = useMemo(() => new Float32Array(MAX * 3), []);
  const lastStep = useRef({ g: false, b: false });

  useFrame((_, dt) => {
    const { runWeight, cycle, coupleZ, coupleY } = getCinematicState(
      progressRef.current,
    );

    if (runWeight > 0.1) {
      const gDown = Math.sin(cycle) > 0.55;
      const bDown = Math.sin(cycle + Math.PI) > 0.55;
      const spawn = (xOff: number) => {
        for (let i = 0; i < 4; i++) {
          const slot = dropsRef.current.find((d) => d.life <= 0);
          const d = slot ?? {
            pos: new THREE.Vector3(),
            vel: new THREE.Vector3(),
            life: 0,
          };
          if (!slot) dropsRef.current.push(d);
          d.pos.set(xOff + (Math.random() - 0.5) * 0.2, coupleY + 0.05, coupleZ);
          d.vel.set(
            (Math.random() - 0.5) * 1.2,
            1.4 + Math.random() * 1.6,
            (Math.random() - 0.5) * 0.8,
          );
          d.life = 0.5 + Math.random() * 0.35;
        }
      };
      if (gDown && !lastStep.current.g) spawn(-0.28);
      if (bDown && !lastStep.current.b) spawn(0.28);
      lastStep.current = { g: gDown, b: bDown };
    } else {
      lastStep.current = { g: false, b: false };
    }

    for (const d of dropsRef.current) {
      if (d.life <= 0) continue;
      d.life -= dt;
      d.vel.y -= dt * 4.2;
      d.pos.addScaledVector(d.vel, dt);
    }

    let i = 0;
    for (const d of dropsRef.current) {
      if (d.life <= 0) continue;
      positions[i++] = d.pos.x;
      positions[i++] = d.pos.y;
      positions[i++] = d.pos.z;
    }
    const count = i / 3;
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setDrawRange(0, count);
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points geometry={geo}>
      <pointsMaterial
        color="#e8f8ff"
        size={0.06}
        transparent
        opacity={0.85}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}