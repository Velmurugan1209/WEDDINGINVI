import { forwardRef, useMemo } from "react";
import { pickCharacterSrc, BRIDE_SPRITES } from "./characterAssets";
import { computeRunPose } from "./runCycle";

/**
 * Bride doodle — flat PNG: whole-body bounce, lean, and dress/hair sway via transforms only.
 * Supports future sprite run frames via BRIDE_SPRITES.run[].
 */
export const BrideCharacter = forwardRef(function BrideCharacter(
  { runPhase = 0, runIntensity = 0, className = "", style = {}, alt = "Priya", settleRun = false },
  ref,
) {
  const pose = useMemo(
    () => computeRunPose(runPhase, runIntensity, "bride"),
    [runPhase, runIntensity],
  );

  const src = pickCharacterSrc(BRIDE_SPRITES, runPhase, runIntensity);

  const rotate =
    pose.leanForward + pose.torsoTwist + pose.dressSway * 0.35 + pose.headNod * 0.25;
  const translateY = pose.bodyBob + pose.legLift;

  return (
    <motionWrap
      className={className}
      style={{
        transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
        transformOrigin: pose.transformOrigin,
        ...style,
      }}
    >
      <div
        className="relative inline-block"
        style={{
          transform: `rotate(${pose.hairSway + pose.dressSway * 0.2}deg)`,
          transformOrigin: "50% 18%",
        }}
      >
        <img
          ref={ref}
          src={src}
          alt={settleRun ? alt : ""}
          className="h-[48vh] max-h-[480px] w-auto max-w-none object-contain object-bottom select-none"
          style={{
            transform: `translateY(${pose.shoulderRoll * 0.15}px)`,
            filter: `brightness(${1 - runIntensity * 0.02})`,
          }}
          draggable={false}
          decoding="async"
        />
        {runIntensity > 0.08 && (
          <span
            className="pointer-events-none absolute inset-x-[8%] bottom-[12%] top-[45%] opacity-[0.12]"
            aria-hidden
            style={{
              transform: `skewX(${pose.dressSway * 0.4}deg)`,
              transformOrigin: "50% 80%",
              background:
                "linear-gradient(120deg, transparent, rgba(255,220,230,0.45), transparent)",
            }}
          />
        )}
      </div>
    </motionWrap>
  );
});

function motionWrap({ className, style, children }) {
  return (
    <div className={`will-change-transform ${className}`} style={style}>
      {children}
    </div>
  );
}