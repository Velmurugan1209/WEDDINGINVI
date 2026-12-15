import { useRef, type RefObject } from "react";
import {
  coupleDepth,
  runBlend,
  scrollRunCycle,
} from "./coupleMotion";

const GROOM_SRC = "/assets/groom.png";
const BRIDE_SRC = "/assets/bride.png";

type Props = {
  progress: number;
  groomRef: RefObject<HTMLImageElement>;
  brideRef: RefObject<HTMLImageElement>;
  settleRun: boolean;
  sunset: number;
};

export function CoupleHandInHand({
  progress,
  groomRef,
  brideRef,
  settleRun,
  sunset,
}: Props) {
  const unitRef = useRef<HTMLDivElement>(null);

  const run = runBlend(progress);
  const cycle = scrollRunCycle(progress);
  const phase = cycle / (Math.PI * 2);

  const { scale, bottomPercent } = coupleDepth(progress);

  const unitBob = Math.sin(cycle) * 3.5 * run;
  const groomLeg = Math.sin(cycle) * 7 * run;
  const brideLeg = Math.sin(cycle + Math.PI) * 7 * run;
  const armSway = Math.sin(cycle * 0.5 + 0.4) * 2.5 * run;
  const lean = run * 1.8;

  const handPulse = 0.92 + Math.sin(cycle * 0.5) * 0.04 * run;
  const claspOpacity = 0.85 + run * 0.1;

  return (
    <div
      ref={unitRef}
      className="pointer-events-none absolute inset-x-0 z-[4] flex items-end justify-center"
      style={{
        bottom: `${100 - bottomPercent}%`,
        transform: `translateY(${unitBob}px) scale(${scale}) rotate(${lean}deg)`,
        transformOrigin: "50% 100%",
        filter: `drop-shadow(0 ${10 + progress * 18}px ${28 + progress * 18}px rgba(30,80,110,${0.28 + sunset * 0.14}))`,
      }}
    >
      <div className="relative flex items-end justify-center">
        <img
          ref={groomRef}
          src={GROOM_SRC}
          alt={settleRun ? "Velu" : ""}
          className="relative z-[1] h-[48vh] max-h-[480px] w-auto object-contain object-bottom will-change-transform md:h-[54vh]"
          style={{
            marginRight: "-clamp(28px, 5.5vw, 52px)",
            transform: `translateY(${groomLeg}px) rotate(${-armSway}deg)`,
            transformOrigin: "50% 88%",
          }}
          draggable={false}
        />

        <div
          className="absolute z-[3]"
          style={{
            left: "50%",
            bottom: "36%",
            transform: `translate(-50%, 0) scale(${handPulse})`,
            opacity: claspOpacity,
          }}
          aria-hidden
        >
          <HandClasp />
        </div>

        <img
          ref={brideRef}
          src={BRIDE_SRC}
          alt={settleRun ? "Priya" : ""}
          className="relative z-[2] h-[48vh] max-h-[480px] w-auto object-contain object-bottom will-change-transform md:h-[54vh]"
          style={{
            marginLeft: "-clamp(28px, 5.5vw, 52px)",
            transform: `translateY(${brideLeg}px) rotate(${armSway}deg)`,
            transformOrigin: "50% 88%",
          }}
          draggable={false}
        />
      </div>

      <span
        className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[min(42vw,200px)] -translate-x-1/2 rounded-full bg-sky-900/20 blur-md"
        style={{ opacity: 0.35 + progress * 0.25 }}
        aria-hidden
      />
      <span className="sr-only">
        Velu and Priya {run < 0.15 ? "standing" : "running"} hand in hand — scroll phase{" "}
        {phase.toFixed(2)}
      </span>
    </div>
  );
}

function HandClasp() {
  return (
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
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