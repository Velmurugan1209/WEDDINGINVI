import { useEffect, useRef } from "react";
import { animateWaveReveal } from "../../animations/transitionAnimations";

/** Cinematic wave wipe when approaching wedding destination. */
export function WaveTransition({ active, onRevealed = undefined }) {
  const waveRef = useRef(null);
  const overlayRef = useRef(null);
  const firedRef = useRef(false);

  useEffect(() => {
    if (!active || firedRef.current) return;
    if (!waveRef.current || !overlayRef.current) return;
    firedRef.current = true;
    const tl = animateWaveReveal(waveRef.current, overlayRef.current, () => {
      onRevealed?.();
    });
    return () => tl.kill();
  }, [active, onRevealed]);

  return (
    <div className="pointer-events-none absolute inset-0 z-[8] overflow-hidden" aria-hidden>
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-sunset-peach/20 opacity-0"
      />
      <svg
        ref={waveRef}
        className="absolute inset-x-[-10%] bottom-0 h-[120%] w-[120%] text-turquoise/90"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 520 C240 380 480 620 720 480 C960 340 1200 580 1440 420 V900 H0 Z"
        />
      </svg>
    </div>
  );
}