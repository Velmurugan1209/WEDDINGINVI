/** Scroll-driven couple motion (0 = standing in shallows, 1 = full run to shore). */

export function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** How much “running” vs standing; fades in after page 3 entry, eases out at finale. */
export function runBlend(progress: number) {
  const inRun = smoothstep(0.03, 0.12, progress);
  const outRun = 1 - smoothstep(0.8, 0.9, progress);
  return inRun * outRun;
}

/** Phase 0–1 tied to scroll only — reverses when user scrolls up. */
export function scrollRunPhase(progress: number, cycles = 16) {
  const p = progress * cycles;
  return p - Math.floor(p);
}

/** Continuous angle for sin-based limbs (radians). */
export function scrollRunCycle(progress: number, cycles = 16) {
  return progress * cycles * Math.PI * 2;
}

export function coupleDepth(progress: number) {
  const scale = 0.5 + progress * 0.72;
  const bottomPercent = 52 - progress * 17;
  return { scale, bottomPercent };
}