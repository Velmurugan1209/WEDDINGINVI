import { useRef, useState } from "react";

const AUDIO_SRC = "/assets/audio/ocean-ambience.mp3";

/** User-initiated ambience only — add MP3 per ASSET_MANIFEST.md */
export function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);
  const [missing, setMissing] = useState(false);

  const toggle = async () => {
    if (!audioRef.current) {
      const a = new Audio(AUDIO_SRC);
      a.loop = true;
      a.volume = 0.35;
      a.onerror = () => setMissing(true);
      audioRef.current = a;
    }
    if (on) {
      audioRef.current?.pause();
      setOn(false);
      return;
    }
    try {
      await audioRef.current?.play();
      setOn(true);
    } catch {
      setMissing(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="fixed bottom-6 right-6 z-[90] rounded-full border border-ivory-warm/30 bg-midnight/50 px-4 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-ivory-warm backdrop-blur-md transition hover:border-champagne"
      aria-pressed={on}
    >
      {missing ? "Add ocean MP3" : on ? "Sound on" : "Sound off"}
    </button>
  );
}