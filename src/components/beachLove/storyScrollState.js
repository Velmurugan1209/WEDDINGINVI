import { runBlend, scrollRunPhase } from "../cinematic/coupleMotion";
import { smoothstep } from "./runCycle";

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Maps cinematic scroll progress (0–1) to scene + couple layout for 2D beach story.
 * @param {number} progress
 */
export function getStoryScrollState(progress) {
  const p = progress;
  const ease = smoothstep(0, 1, p);

  const weddingWeight = Math.max(0, (p - 0.78) / 0.22);
  const sunset = Math.min(1, Math.max(0, (p - 0.18) / 0.55));
  const runIntensity =
    runBlend(p) * (1 - Math.min(1, Math.max(0, (p - 0.8) / 0.14)));

  const runPhase = scrollRunPhase(p, 14);

  const coupleX = lerp(-8, 14, ease) - weddingWeight * 6;
  const coupleBottom = lerp(34, 22, ease) + weddingWeight * 4;
  const coupleScale = lerp(0.82, 1.18, ease) * (1 - weddingWeight * 0.08);

  const parallax = {
    sky: lerp(0, -18, ease),
    clouds: lerp(0, -42, ease),
    palms: lerp(0, -28, ease),
    oceanFar: lerp(0, -12, ease),
    oceanNear: lerp(0, -6, ease),
    sand: lerp(0, -3, ease),
  };

  const waterLine = lerp(58, 52, ease) + weddingWeight * 3;
  const sandReveal = smoothstep(0.45, 0.72, p);

  return {
    progress: p,
    ease,
    sunset,
    weddingWeight,
    runIntensity,
    runPhase,
    coupleX,
    coupleBottom,
    coupleScale,
    parallax,
    waterLine,
    sandReveal,
    sparkle: weddingWeight,
  };
}