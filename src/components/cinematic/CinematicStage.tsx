import { useEffect, useState } from "react";
import { BeachBackdrop } from "../BeachBackdrop";
import { BeachLoveStage } from "../beachLove/BeachLoveStage";

type Props = {
  progress: number;
};

/**
 * Scroll-pinned beach love story — 2D doodle couple only (no 3D GLB).
 */
export function CinematicStage({ progress }: Props) {
  const [nearCinematic, setNearCinematic] = useState(false);

  useEffect(() => {
    const page3 = document.getElementById("page-3");
    if (!page3) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNearCinematic(true);
      },
      { rootMargin: "120% 0px 120% 0px", threshold: 0 },
    );
    io.observe(page3);
    return () => io.disconnect();
  }, []);

  if (!nearCinematic) {
    return (
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <BeachBackdrop bright />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <BeachLoveStage progress={progress} />
    </div>
  );
}