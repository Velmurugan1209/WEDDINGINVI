import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CinematicStage } from "./CinematicStage";

type Props = {
  children: ReactNode;
};

export function CinematicJourney({ children }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const rig = document.getElementById("cinematic-rig");
    const page3 = document.getElementById("page-3");
    const page7 = document.getElementById("page-7");
    if (!rig || !page3 || !page7) return;

    const progressSt = ScrollTrigger.create({
      trigger: page3,
      endTrigger: page7,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => setProgress(self.progress),
    });

    const pinSt = ScrollTrigger.create({
      trigger: page3,
      endTrigger: page7,
      start: "top top",
      end: "bottom bottom",
      pin: rig,
      pinSpacing: false,
    });

    return () => {
      progressSt.kill();
      pinSt.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <div
        id="cinematic-rig"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-svh w-full max-w-[100vw] overflow-hidden"
      >
        <CinematicStage progress={progress} />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}