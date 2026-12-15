import { runBlend } from "../coupleMotion";

export type AnimWeights = {
  idle: number;
  run: number;
  sit: number;
  wedding: number;
  /** 0–1 scroll segment used to scrub run clip timeline */
  runSegment: number;
};

export function getAnimationWeights(progress: number): AnimWeights {
  const runBase = runBlend(progress);
  const sitIn = Math.max(0, (progress - 0.74) / 0.12);
  const sitHold = Math.max(0, (progress - 0.86) / 0.14);
  const wedding = Math.max(0, (progress - 0.8) / 0.2);

  const slowdown = 1 - Math.min(1, sitIn);
  const run = runBase * slowdown * (1 - sitHold * 0.85);
  const idle = Math.max(0, 1 - run - sitHold * 0.9) * (progress < 0.1 ? 1 : 0.35);
  const sit = Math.min(1, sitIn * (1 - wedding * 0.3) + sitHold * 0.7);

  const runSegment = Math.min(1, Math.max(0, (progress - 0.04) / 0.72));

  return { idle, run, sit, wedding, runSegment };
}