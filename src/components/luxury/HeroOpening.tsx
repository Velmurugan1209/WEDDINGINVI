import { forwardRef } from "react";
import { HERO_COPY, PHOTOS, WEDDING } from "../../data/siteConfig";

type Props = {
  visible: boolean;
  onShowDetails: () => void;
  onEnter: () => void;
};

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
        <p className="text-xs uppercase tracking-[0.42em] text-turquoise/90">
          {WEDDING.groom} &amp; {WEDDING.bride}
        </p>
        <h1 className="mt-8 font-display text-3xl font-medium leading-snug text-ivory-warm md:text-5xl md:leading-tight lg:text-6xl">
          {HERO_COPY.line1}
        </h1>
        <p className="mt-5 font-display text-xl italic text-champagne/95 md:text-3xl">
          {HERO_COPY.line2}
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={onShowDetails} className="btn-luxury">
            {HERO_COPY.detailsCta}
          </button>
          <button type="button" onClick={onEnter} className="btn-luxury-hero-outline">
            {HERO_COPY.cta}
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight/60 to-transparent" />
    </section>
  );
});