import { runBlend, scrollRunCycle } from "../coupleMotion";

export type CinematicState = {
  coupleZ: number;
  coupleY: number;
  coupleScale: number;
  runWeight: number;
  cycle: number;
  weddingWeight: number;
  slowdown: number;
  cameraY: number;
  cameraZ: number;
  cameraFov: number;
  lookAtY: number;
  sun: number;
  waterY: number;
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function getCinematicState(progress: number): CinematicState {
  const p = easeOutCubic(progress);
  const runWeight = runBlend(progress) * (1 - Math.max(0, (progress - 0.82) / 0.12));
  const weddingWeight = Math.max(0, (progress - 0.8) / 0.2);
  const slowdown = 1 - Math.min(1, Math.max(0, (progress - 0.78) / 0.14));

  return {
    coupleZ: lerp(-11.5, 3.2, p),
    coupleY: lerp(-0.15, 0.42, p) * (1 - weddingWeight * 0.2),
    coupleScale: lerp(1.05, 1.75, p),
    runWeight: runWeight * slowdown,
    cycle: scrollRunCycle(progress),
    weddingWeight,
    slowdown,
    cameraY: lerp(1.65, 1.35, p),
    cameraZ: lerp(9.5, 5.2, p),
    cameraFov: lerp(42, 36, p),
    lookAtY: lerp(0.85, 1.25, p),
    sun: Math.min(1, Math.max(0, (progress - 0.25) / 0.6)),
    waterY: -0.05,
  };
}