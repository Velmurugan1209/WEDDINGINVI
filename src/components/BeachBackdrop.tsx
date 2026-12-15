type Props = { bright?: boolean };

/** Light sky-blue & white coastal scene with animated clouds and waves */
export function BeachBackdrop({ bright = true }: Props) {
  const sky = bright
    ? "linear-gradient(180deg, #87CEEB 0%, #B8E2F8 35%, #E8F6FC 62%, #FFFFFF 100%)"
    : "linear-gradient(180deg, #7EC8E8 0%, #C5E8F7 50%, #F8FCFF 100%)";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0" style={{ background: sky }} />

      <div className="cloud cloud--1" />
      <div className="cloud cloud--2" />
      <div className="cloud cloud--3" />

      <div className="absolute bottom-[32%] left-0 right-0 h-px bg-white/60 md:bottom-[34%]" />

      <div className="absolute bottom-0 left-0 right-0 h-[38%] md:h-[36%]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#5EB4D6] via-[#7ECAE8]/85 to-transparent" />
        <Wave layer="1" />
        <Wave layer="2" />
        <Wave layer="3" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[14%] bg-gradient-to-t from-[#F5FAFD] via-white/80 to-transparent" />
    </div>
  );
}

function Wave({ layer }: { layer: "1" | "2" | "3" }) {
  const cls =
    layer === "1"
      ? "wave--1 text-[#6EC5E8]/70"
      : layer === "2"
        ? "wave--2 text-[#8ED4F0]/55"
        : "wave--3 text-[#A8DDF5]/45";
  return (
    <svg
      className={`absolute w-[200%] max-w-none ${cls}`}
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
    >
      <path fill="currentColor" d="M0 42 Q200 18 400 42 T800 42 T1200 42 V90 H0Z" />
    </svg>
  );
}