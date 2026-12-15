type Props = { visible: boolean; blend: number };

export function WeddingFinaleDecor({ visible, blend }: Props) {
  if (!visible) return null;
  const o = Math.min(1, Math.max(0, blend));

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[3]"
      style={{ opacity: o }}
      aria-hidden
    >
      <div className="absolute inset-x-[8%] bottom-[18%] top-[22%] rounded-t-[40%] border border-white/30 bg-gradient-to-b from-white/10 to-transparent" />

      <svg
        className="absolute bottom-[22%] left-1/2 w-[min(90vw,520px)] -translate-x-1/2"
        viewBox="0 0 400 120"
        fill="none"
      >
        <path
          d="M20 100 Q200 10 380 100"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M40 100 Q200 35 360 100"
          stroke="rgba(255,220,200,0.5)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      <div className="absolute bottom-[20%] left-[12%] h-16 w-16 rounded-full bg-rose-200/40 blur-md" />
      <div className="absolute bottom-[24%] right-[14%] h-20 w-20 rounded-full bg-amber-100/50 blur-md" />

      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_6px_rgba(255,220,180,0.9)]"
          style={{
            left: `${8 + (i % 12) * 7.5}%`,
            top: `${28 + Math.floor(i / 12) * 6}%`,
            opacity: 0.5 + (i % 3) * 0.15,
            animation: `float-soft ${3 + (i % 4)}s ease-in-out infinite`,
            animationDelay: `${i * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}