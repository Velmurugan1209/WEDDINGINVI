/** Scroll-synced run cycle math for flat single-frame doodles (no limb deformation). */

export function clamp01(n) {
  return Math.min(1, Math.max(0, n));
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * @param {number} phase 0–1 footfall phase
 * @param {number} intensity 0–1 run blend
 * @param {'bride' | 'groom'} role
 */
export function computeRunPose(phase, intensity, role) {
  const cycle = phase * Math.PI * 2;
  const lag = role === "bride" ? 0.5 : 0;
  const side = role === "bride" ? 1 : -1;

  const stride = Math.sin(cycle + lag * Math.PI);
  const strideOpp = Math.sin(cycle + lag * Math.PI + Math.PI);

  const bodyBob = Math.sin(cycle) * (3.8 + intensity * 2.2) * intensity;
  const leanForward = (4.2 + intensity * 3) * intensity * side * 0.35;
  const torsoTwist = Math.sin(cycle * 0.5) * 2.2 * intensity;
  const headNod = Math.sin(cycle + 0.3) * 1.8 * intensity;

  const legLift = stride * 9 * intensity;
  const footPlant = clamp01(1 - Math.abs(stride) * 0.85);

  const armSwing = strideOpp * 5.5 * intensity;
  const shoulderRoll = strideOpp * 2.4 * intensity;

  const dressSway = role === "bride" ? Math.sin(cycle - 0.2) * 4 * intensity : 0;
  const hairSway = role === "bride" ? Math.sin(cycle + 0.6) * 2.5 * intensity : 0;

  return {
    bodyBob,
    leanForward,
    torsoTwist,
    headNod,
    legLift,
    footPlant,
    armSwing,
    shoulderRoll,
    dressSway,
    hairSway,
    transformOrigin: role === "bride" ? "48% 88%" : "52% 88%",
  };
}