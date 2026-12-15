import { useEffect, useRef } from "react";
import {
  createSplashState,
  drawSplashes,
  drawWaterSurface,
  spawnFootSplash,
  stepSplashState,
} from "../cinematic/waterSplash";

/**
 * Canvas splashes at the couple’s feet while running in shallow water.
 */
export function WaterSplashCanvas({ story, coupleAnchorX = 50 }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(createSplashState());
  const lastPhaseRef = useRef(0);
  const rafRef = useRef(0);

  const { runIntensity, runPhase, waterLine, progress } = story;
  const active = runIntensity > 0.2 && progress < 0.82;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const loop = () => {
      rafRef.current = requestAnimationFrame(loop);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const waterTop = (waterLine / 100) * h;
      ctx.clearRect(0, 0, w, h);

      if (active) {
        drawWaterSurface(ctx, w, h, waterTop, progress, t);
        const phaseStep = runPhase - lastPhaseRef.current;
        if (phaseStep < -0.4 || (phaseStep > 0 && Math.abs(phaseStep) > 0.35)) {
          const footX = (coupleAnchorX / 100) * w + (Math.random() - 0.5) * 24;
          const footY = waterTop + 12;
          spawnFootSplash(stateRef.current, footX, footY, runIntensity);
        }
        lastPhaseRef.current = runPhase;
        stepSplashState(stateRef.current, 1 / 60);
        drawSplashes(ctx, stateRef.current);
      } else {
        stateRef.current = createSplashState();
      }
      t += 1 / 60;
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [active, runIntensity, runPhase, waterLine, progress, coupleAnchorX]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
      aria-hidden
    />
  );
}