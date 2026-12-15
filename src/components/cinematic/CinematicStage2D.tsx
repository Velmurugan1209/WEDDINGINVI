import { BeachLoveStage } from "../beachLove/BeachLoveStage";

type Props = { progress?: number };

/** Full 2D storybook stage (same as primary cinematic renderer). */
export function CinematicStage2D({ progress = 0 }: Props) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <BeachLoveStage progress={progress} />
    </div>
  );
}