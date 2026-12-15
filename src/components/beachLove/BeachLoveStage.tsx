import { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { WeddingFinaleDecor } from "../cinematic/WeddingFinaleDecor";
import { PhotorealBeachLayers } from "./PhotorealBeachLayers";
import { FootprintTrail } from "./FootprintTrail";
import { WaveTransition } from "./WaveTransition";
import { CoupleAnimation } from "./CoupleAnimation";
import { WaterSplashCanvas } from "./WaterSplashCanvas";
import { pulseWeddingGlow } from "./gsapStoryAnimations";
import { getStoryScrollState } from "./storyScrollState";

type Props = { progress: number };

/** Primary 2D cinematic stage — doodle couple on layered beach (no 3D GLB). */
export function BeachLoveStage({ progress }: Props) {
  const story = useMemo(() => getStoryScrollState(progress), [progress]);
  const skyRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const palmsRef = useRef<HTMLDivElement>(null);
  const oceanFarRef = useRef<HTMLDivElement>(null);
  const oceanNearRef = useRef<HTMLDivElement>(null);
  const sandRef = useRef<HTMLDivElement>(null);

  const layerRefs = {
    sky: skyRef,
    sun: sunRef,
    clouds: cloudsRef,
    palms: palmsRef,
    oceanFar: oceanFarRef,
    oceanNear: oceanNearRef,
    sand: sandRef,
  };

  useLayoutEffect(() => {
    const tween = pulseWeddingGlow(sunRef.current, story.weddingWeight);
    return () => {
      tween?.kill();
    };
  }, [story.weddingWeight]);

  useLayoutEffect(() => {
    const entries: [HTMLElement | null, number][] = [
      [skyRef.current, story.parallax.sky],
      [cloudsRef.current, story.parallax.clouds],
      [palmsRef.current, story.parallax.palms],
      [oceanFarRef.current, story.parallax.oceanFar],
      [oceanNearRef.current, story.parallax.oceanNear],
      [sandRef.current, story.parallax.sand],
    ];
    entries.forEach(([el, y]) => {
      if (el) gsap.set(el, { y });
    });
  }, [story.parallax]);

  const coupleAnchorX = 50 + story.coupleX * 0.35;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <PhotorealBeachLayers story={story} layerRefs={layerRefs} />
      <FootprintTrail
        progress={story.progress}
        runIntensity={story.runIntensity}
        coupleX={story.coupleX}
      />
      <WaterSplashCanvas story={story} coupleAnchorX={coupleAnchorX} />
      <WaveTransition active={story.weddingWeight > 0.55} />
      <CoupleAnimation
        runPhase={story.runPhase}
        runIntensity={story.runIntensity}
        coupleX={story.coupleX}
        coupleBottom={story.coupleBottom}
        coupleScale={story.coupleScale}
        sunset={story.sunset}
        weddingWeight={story.weddingWeight}
      />
      <WeddingFinaleDecor
        visible={story.weddingWeight > 0.08}
        blend={story.weddingWeight}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[6]"
        style={{
          background: `radial-gradient(ellipse 85% 65% at 50% 42%, transparent 35%, rgba(15,45,70,${
            0.1 + story.sunset * 0.12
          }) 100%)`,
        }}
      />
    </div>
  );
}