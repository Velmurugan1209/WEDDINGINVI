import { useEffect, useState } from "react";
import type { WeddingMusicFlow } from "../../utils/weddingMusic";
import {
  getActiveMusicFlow,
  isUserPausedMusic,
  isWeddingMusicPlaying,
  pauseWeddingMusic,
  playWeddingMusic,
  resumeWeddingMusic,
} from "../../utils/weddingMusic";

export type PageMusicFlow = WeddingMusicFlow | "off";

type Props = { flow: PageMusicFlow };

export function AudioToggle({ flow }: Props) {
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    if (flow === "off") return;

    let cancelled = false;

    const start = async () => {
      if (isUserPausedMusic() && getActiveMusicFlow() === flow) {
        setPlaying(false);
        return;
      }
      const ok = await playWeddingMusic(flow);
      if (cancelled) return;
      setBlocked(!ok);
      setPlaying(ok);
    };

    void start();

    return () => {
      cancelled = true;
    };
  }, [flow]);

  const toggle = async () => {
    if (flow === "off") return;
    if (isWeddingMusicPlaying()) {
      pauseWeddingMusic();
      setPlaying(false);
      return;
    }
    const ok = await resumeWeddingMusic();
    if (!ok) {
      const started = await playWeddingMusic(flow);
      setBlocked(!started);
      setPlaying(started);
      return;
    }
    setPlaying(true);
    setBlocked(false);
  };

  if (flow === "off") return null;

  return (
    <button
      type="button"
      onClick={toggle}
      className="fixed bottom-6 right-6 z-[90] rounded-full border border-ivory-warm/30 bg-midnight/50 px-4 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-ivory-warm backdrop-blur-md transition hover:border-champagne"
      aria-pressed={playing}
    >
      {blocked ? "Tap for music" : playing ? "Music on" : "Music off"}
    </button>
  );
}