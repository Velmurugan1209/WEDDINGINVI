import { forwardRef, useMemo } from "react";
import { pickCharacterSrc, GROOM_SPRITES } from "./characterAssets";
import { computeRunPose } from "./runCycle";

/**
 * Groom doodle — flat PNG run illusion via bounce, lean, and phased leg lift.
 */
export const GroomCharacter = forwardRef(function GroomCharacter(
  { runPhase = 0, runIntensity = 0, className = "", style = {}, alt = "Velu", settleRun = false },
  ref,
) {
  const pose = useMemo(
    () => computeRunPose(runPhase, runIntensity, "groom"),
    [runPhase, runIntensity],
  );

  const src = pickCharacterSrc(GROOM_SPRITES, runPhase, runIntensity);

  const rotate =
    pose.leanForward + pose.torsoTwist + pose.headNod * 0.3 + pose.armSwing * 0.12;
  const translateY = pose.bodyBob + pose.legLift;

  return (
    <div
      className={`will-change-transform ${className}`}
      style={{
        transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
        transformOrigin: pose.transformOrigin,
        ...style,
      }}
    >
      <img
        ref={ref}
        src={src}
        alt={settleRun ? alt : ""}
        className="h-[48vh] max-h-[480px] w-auto max-w-none object-contain object-bottom select-none"
        style={{
          transform: `rotate(${-pose.armSwing * 0.35}deg)`,
          transformOrigin: "62% 38%",
        }}
        draggable={false}
        decoding="async"
      />
    </div>
  );
});