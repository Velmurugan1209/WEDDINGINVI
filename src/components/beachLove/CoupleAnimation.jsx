import { useRef } from "react";
import { BrideCharacter } from "./BrideCharacter";
import { GroomCharacter } from "./GroomCharacter";

function HandClasp() {
  return (
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none" aria-hidden>
      <ellipse cx="14" cy="14" rx="10" ry="9" fill="rgba(255,230,210,0.95)" />
      <ellipse cx="30" cy="14" rx="10" ry="9" fill="rgba(255,228,208,0.95)" />
      <path
        d="M18 14 C20 10 24 10 26 14 C24 18 20 18 18 14Z"
        fill="rgba(240,200,175,0.9)"
      />
      <path
        stroke="rgba(180,120,90,0.35)"
        strokeWidth="0.6"
        d="M12 12 Q22 8 32 12"
      />
    </svg>
  );
}

/**
 * Hand-in-hand couple running along the beach — scroll-driven phase & intensity.
 * @param {{
 *   runPhase: number,
 *   runIntensity: number,
 *   coupleX: number,
 *   coupleBottom: number,
 *   coupleScale: number,
 *   sunset: number,
 *   weddingWeight: number,
 * }} layout from getStoryScrollState
 */
export function CoupleAnimation({
  runPhase,
  runIntensity,
  coupleX,
  coupleBottom,
  coupleScale,
  sunset,
  weddingWeight,
}) {
  const groomRef = useRef(null);
  const brideRef = useRef(null);

  const cycle = runPhase * Math.PI * 2;
  const unitBob = Math.sin(cycle) * 2.5 * runIntensity;
  const handPulse = 0.92 + Math.sin(cycle * 0.5) * 0.05 * runIntensity;
  const claspOpacity = 0.82 + runIntensity * 0.12;
  const settleRun = weddingWeight > 0.35;

  const overlap = "clamp(26px, 5vw, 50px)";

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-[5] flex justify-center"
      style={{
        bottom: `${coupleBottom}%`,
        transform: `translateX(${coupleX}vw) translateY(${unitBob}px) scale(${coupleScale})`,
        transformOrigin: "50% 100%",
        filter: `drop-shadow(0 ${10 + sunset * 16}px ${
          28 + sunset * 22
        }px rgba(22,77,99,${0.32 + sunset * 0.2}))`,
      }}
    >
      <div
        className="relative flex items-end justify-center"
        style={{
          transform: `rotate(${runIntensity * 1.2 - weddingWeight * 2}deg)`,
          transformOrigin: "50% 100%",
        }}
      >
        <GroomCharacter
          ref={groomRef}
          runPhase={runPhase}
          runIntensity={runIntensity * (1 - weddingWeight * 0.85)}
          settleRun={settleRun}
          className="relative z-[1]"
          style={{ marginRight: `-${overlap}` }}
        />

        <div
          className="absolute z-[3]"
          style={{
            left: "50%",
            bottom: "36%",
            transform: `translate(-50%, 0) scale(${handPulse})`,
            opacity: claspOpacity * (1 - weddingWeight * 0.15),
          }}
          aria-hidden
        >
          <HandClasp />
        </div>

        <BrideCharacter
          ref={brideRef}
          runPhase={runPhase}
          runIntensity={runIntensity * (1 - weddingWeight * 0.85)}
          settleRun={settleRun}
          className="relative z-[2]"
          style={{ marginLeft: `-${overlap}` }}
        />
      </div>

      <span
        className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[min(42vw,200px)] -translate-x-1/2 rounded-full bg-sky-900/25 blur-md"
        style={{ opacity: 0.28 + runIntensity * 0.35 }}
        aria-hidden
      />

      <span className="sr-only">
        Velu and Priya {runIntensity < 0.12 ? "standing" : "running"} together along the beach
      </span>
    </div>
  );
}