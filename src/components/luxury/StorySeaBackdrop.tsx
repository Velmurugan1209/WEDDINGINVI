import { useEffect, useRef, type ReactNode } from "react";
import { PHOTOS } from "../../data/siteConfig";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const PARTS = PHOTOS.storyOceanVideoParts;

export function StorySeaBackdrop({ children }: { children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const partIndexRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const playCurrent = () => {
      video.src = PARTS[partIndexRef.current]!;
      video.load();
      void video.play().catch(() => undefined);
    };

    const onEnded = () => {
      partIndexRef.current = (partIndexRef.current + 1) % PARTS.length;
      playCurrent();
    };

    video.addEventListener("ended", onEnded);
    playCurrent();

    return () => video.removeEventListener("ended", onEnded);
  }, [reducedMotion]);

  return (
    <div className="relative isolate min-h-[100dvh] bg-[#0c3d5c]">
      <div
        className="pointer-events-none fixed inset-0 z-0 min-h-[100dvh] min-h-[100svh] w-full overflow-hidden"
        aria-hidden
      >
        <video
          ref={videoRef}
          className="story-ocean-gif"
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        />

        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/45 via-ocean-deep/15 to-ocean-deep/50" />
        <div className="absolute inset-0 bg-[#0a2540]/20" />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}