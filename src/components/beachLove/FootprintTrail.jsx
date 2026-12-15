import { useEffect, useRef } from "react";

/**
 * Sand footprints behind the running couple (scroll-synced).
 */
export function FootprintTrail({ progress, runIntensity, coupleX }) {
  const canvasRef = useRef(null);
  const marksRef = useRef([]);
  const lastPRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawFoot = (x, y, flip) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -1 : 1, 1);
      ctx.fillStyle = "rgba(120, 95, 70, 0.22)";
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 8, flip ? -0.3 : 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (runIntensity > 0.25 && progress < 0.82) {
        const step = progress - lastPRef.current;
        if (step > 0.008) {
          const x = (50 + coupleX * 0.4) / 100 * w + (Math.random() - 0.5) * 10;
          const y = h * 0.72;
          marksRef.current.push({ x, y, flip: marksRef.current.length % 2 === 0 });
          if (marksRef.current.length > 48) marksRef.current.shift();
          lastPRef.current = progress;
        }
      }

      marksRef.current.forEach((m) => drawFoot(m.x, m.y, m.flip));
      requestAnimationFrame(loop);
    };
    const id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", resize);
    };
  }, [progress, runIntensity, coupleX]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
      aria-hidden
    />
  );
}