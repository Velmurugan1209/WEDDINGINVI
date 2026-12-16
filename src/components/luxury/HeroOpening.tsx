import { forwardRef } from "react";
import { HERO_COPY, PHOTOS, WEDDING } from "../../data/siteConfig";

type Props = {
  visible: boolean;
  onShowDetails: () => void;
  onEnter: () => void;
};

/** Palm / foliage greens tuned for the beach hero background */
const PALM_LIGHT = "#A8E6C3";
const PALM_MID = "#5CB888";
const PALM_DEEP = "#2E7A55";

const heroTextShadow =
  "[text-shadow:0_2px_12px_rgba(0,0,0,0.85),0_1px_3px_rgba(0,0,0,0.9)]";

const palmTextShadow =
  "[text-shadow:0_2px_14px_rgba(8,28,18,0.9),0_1px_4px_rgba(0,0,0,0.85)]";

export const HeroOpening = forwardRef<HTMLElement, Props>(function HeroOpening(
  { visible, onShowDetails, onEnter },
  ref,
) {
  if (!visible) return null;

  return (
    <section
      ref={ref}
      id="hero"
      className="fixed inset-0 z-[80] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden"
    >
      <img src={PHOTOS.beachHero} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/55 via-ocean/35 to-midnight/65" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p
        className={`font-['Cormorant_Garamond',serif] text-[18px] sm:text-[20px] md:text-[24px] lg:text-[24px] font-bold tracking-[0.12em] md:tracking-[0.14em] text-white ${heroTextShadow}`}
       >
          {WEDDING.groom} &amp; {WEDDING.bride}
        </p>
        <h1
          className={`mt-8 font-display text-3xl font-normal leading-snug text-white md:text-5xl md:leading-tight lg:text-6xl ${heroTextShadow}`}
        >
          {HERO_COPY.line1}
        </h1>
        <p
          className={`mt-5 font-display text-xl font-normal italic md:text-3xl ${palmTextShadow}`}
          style={{ color: PALM_LIGHT }}
        >
          {HERO_COPY.line2}
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onShowDetails}
            className="inline-flex rounded-full border px-8 py-3.5 font-body text-xs font-medium uppercase tracking-[0.28em] text-white shadow-[0_8px_28px_rgba(20,60,40,0.45)] transition hover:brightness-110"
            style={{
              borderColor: `${PALM_MID}`,
              backgroundImage: `linear-gradient(to bottom, ${PALM_MID}, ${PALM_DEEP})`,
            }}
          >
            {HERO_COPY.detailsCta}
          </button>
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex rounded-full border-2 bg-midnight/25 px-8 py-3.5 font-body text-xs font-medium uppercase tracking-[0.28em] backdrop-blur-sm transition hover:bg-midnight/40"
            style={{
              borderColor: `${PALM_MID}cc`,
              color: PALM_LIGHT,
            }}
          >
            {HERO_COPY.cta}
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight/60 to-transparent" />
    </section>
  );
});