import { useEffect, useMemo, useState } from "react";
import { WEDDING } from "../../data/siteConfig";
import {
  inviteCountdownShellClassName,
  inviteNameEyebrowClassName,
  inviteNameMetaLabelClassName,
  inviteNameMetaValueClassName,
} from "./InviteCard";

const TARGET_MS = new Date(WEDDING.dateIso).getTime();

const digitClassName =
  "font-display text-4xl font-medium tabular-nums tracking-tight text-[#FFF9F0] sm:text-5xl [text-shadow:0_2px_20px_rgba(0,0,0,0.65),0_0_2px_rgba(0,0,0,0.8)]";

function splitRemaining(ms: number) {
  const total = Math.max(0, ms);
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total % 86_400_000) / 3_600_000),
    minutes: Math.floor((total % 3_600_000) / 60_000),
    seconds: Math.floor((total % 60_000) / 1_000),
  };
}

function Unit({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex min-w-[4.5rem] flex-col items-center sm:min-w-[5.25rem]">
      <span className={digitClassName}>{String(value).padStart(2, "0")}</span>
      <span className={`mt-2 ${inviteNameMetaLabelClassName}`}>{label}</span>
    </div>
  );
}

type Props = { className?: string };

/** Live clock until wedding muhurtham (from `WEDDING.dateIso`). */
export function WeddingCountdown({ className = "" }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = useMemo(() => splitRemaining(TARGET_MS - now), [now]);
  const past = TARGET_MS <= now;

  return (
    <div
      className={`${inviteCountdownShellClassName} mb-8 text-center md:mb-10 ${className}`.trim()}
      aria-live="polite"
      aria-label="Countdown to wedding muhurtham"
    >
      <p className={inviteNameEyebrowClassName}>Countdown to muhurtham</p>
      <p className="mt-2 font-display text-sm text-ivory-warm [text-shadow:0_1px_14px_rgba(0,0,0,0.6)]">
        {WEDDING.dateDisplay} · {WEDDING.muhurthamTime.replace("Muhurtham · ", "")}
      </p>
      <p className="mt-1 text-sm text-champagne [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
        பிப்ரவரி 10க்கு இன்னும்
      </p>
      {past ? (
        <p className={`mt-6 text-xl ${inviteNameMetaValueClassName}`}>இன்று புதுமண தினம்</p>
      ) : (
        <div className="mt-8 flex flex-wrap justify-center gap-6 sm:gap-10">
          <Unit label="Days" value={remaining.days} />
          <Unit label="Hours" value={remaining.hours} />
          <Unit label="Minutes" value={remaining.minutes} />
          <Unit label="Seconds" value={remaining.seconds} />
        </div>
      )}
    </div>
  );
}