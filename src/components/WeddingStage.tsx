import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ASSETS,
  googleCalendarUrl,
  weddingVenueMapsUrl,
  SCROLL,
  STAGE,
  WEDDING,
} from "../data/weddingConfig";
import { RsvpModal } from "./RsvpModal";

gsap.registerPlugin(ScrollTrigger);

const acts = SCROLL.acts;

const Layer = forwardRef<
  HTMLDivElement,
  { className?: string; children?: ReactNode; style?: CSSProperties }
>(({ className, children, style }, ref) => (
  <div ref={ref} className={className} style={style}>
    {children}
  </div>
));
Layer.displayName = "Layer";

export function WeddingStage() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const skyRef = useRef<HTMLDivElement>(null);
  const wavesFarRef = useRef<HTMLDivElement>(null);
  const wavesNearRef = useRef<HTMLDivElement>(null);
  const shoreRef = useRef<HTMLDivElement>(null);
  const mandapRef = useRef<HTMLImageElement>(null);
  const boatWrapRef = useRef<HTMLDivElement>(null);
  const coupleBoatRef = useRef<HTMLDivElement>(null);
  const coupleWalkRef = useRef<HTMLDivElement>(null);
  const coupleSeatedRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);

  const [rsvpOpen, setRsvpOpen] = useState(false);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.2 });
    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const boatFloat = gsap.to(boatWrapRef.current, {
        rotation: 2.5,
        y: "+=6",
        duration: 2.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(wavesFarRef.current, {
        xPercent: -8,
        duration: 10,
        repeat: -1,
        ease: "none",
      });
      gsap.to(wavesNearRef.current, {
        xPercent: -12,
        duration: 7,
        repeat: -1,
        ease: "none",
      });
      gsap.to(scrollCueRef.current, {
        y: 8,
        duration: 1.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.set(boatWrapRef.current, { left: "50%", xPercent: -50, transformOrigin: "50% 80%" });
      gsap.set([coupleWalkRef.current, coupleSeatedRef.current], {
        left: "50%",
        xPercent: -50,
        transformOrigin: "50% 100%",
      });

      const cx = (n: number) => -50 + n;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: SCROLL.scrub,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      tl.fromTo(
        boatWrapRef.current,
        {
          xPercent: cx(STAGE.boat.start.xPercent),
          yPercent: STAGE.boat.start.yPercent,
          scale: STAGE.boat.start.scale,
        },
        {
          xPercent: cx(STAGE.boat.sailEnd.xPercent),
          yPercent: STAGE.boat.sailEnd.yPercent,
          scale: STAGE.boat.sailEnd.scale,
          duration: acts.sailEnd,
        },
        0
      );

      tl.fromTo(introRef.current, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.04);
      tl.to(introRef.current, { autoAlpha: 0, y: -12, duration: 0.08 }, acts.sailEnd - 0.1);
      tl.to(scrollCueRef.current, { autoAlpha: 0, duration: 0.05 }, 0.06);

      tl.to(
        wavesFarRef.current,
        { xPercent: STAGE.waves.driftXPercent, autoAlpha: 0, duration: 0.12 },
        acts.sailEnd
      );
      tl.to(wavesNearRef.current, { autoAlpha: 0, duration: 0.1 }, acts.sailEnd);

      tl.fromTo(
        shoreRef.current,
        { xPercent: STAGE.shore.off.xPercent, autoAlpha: 0 },
        { xPercent: STAGE.shore.on.xPercent, autoAlpha: 1, duration: 0.14 },
        acts.sailEnd + 0.02
      );

      tl.to(
        boatWrapRef.current,
        {
          xPercent: cx(STAGE.boat.shoreEnd.xPercent),
          yPercent: STAGE.boat.shoreEnd.yPercent,
          duration: 0.16,
        },
        acts.sailEnd + 0.04
      );

      tl.to(skyRef.current, { filter: "brightness(1.05)", duration: 0.1 }, acts.sailEnd);

      tl.to(boatWrapRef.current, { autoAlpha: 0, duration: 0.06 }, acts.shoreEnd);
      tl.to(coupleBoatRef.current, { autoAlpha: 0, duration: 0.06 }, acts.shoreEnd);

      tl.set(coupleWalkRef.current, { autoAlpha: 1 }, acts.shoreEnd + 0.01);
      tl.fromTo(
        coupleWalkRef.current,
        {
          xPercent: cx(STAGE.coupleWalk.start.xPercent),
          yPercent: STAGE.coupleWalk.start.yPercent,
          scale: STAGE.coupleWalk.start.scale,
        },
        {
          xPercent: cx(STAGE.coupleWalk.mandap.xPercent),
          yPercent: STAGE.coupleWalk.mandap.yPercent,
          scale: STAGE.coupleWalk.mandap.scale,
          duration: acts.walkEnd - acts.shoreEnd - 0.02,
        },
        acts.shoreEnd + 0.02
      );

      const walkStart = acts.shoreEnd + 0.05;
      const walkDur = acts.walkEnd - walkStart;
      const steps = 6;
      for (let i = 0; i < steps; i++) {
        const t = walkStart + (walkDur / steps) * i;
        const seg = walkDur / steps / 4;
        tl.to(coupleWalkRef.current, { yPercent: "+=1.8", duration: seg }, t);
        tl.to(coupleWalkRef.current, { yPercent: "-=1.8", duration: seg }, t + seg);
        tl.to(
          coupleWalkRef.current,
          { rotation: i % 2 === 0 ? 1.2 : -1.2, duration: seg * 2 },
          t
        );
      }
      tl.to(coupleWalkRef.current, { rotation: 0, duration: 0.04 }, acts.walkEnd - 0.02);

      tl.fromTo(
        mandapRef.current,
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 0.12 },
        acts.shoreEnd + 0.08
      );

      tl.to(coupleWalkRef.current, { autoAlpha: 0, duration: 0.05 }, acts.walkEnd);
      tl.to(coupleSeatedRef.current, { autoAlpha: 1, duration: 0.08 }, acts.walkEnd + 0.03);
      tl.to(petalsRef.current, { autoAlpha: 1, duration: 0.1 }, acts.walkEnd + 0.02);

      tl.fromTo(
        inviteRef.current,
        { autoAlpha: 0, y: 48 },
        { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" },
        acts.walkEnd + 0.06
      );

      boatFloat.eventCallback("onInterrupt", () => boatFloat.kill());
    }, wrapper);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-0.5 bg-champagne/40">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-maroon to-gold"
        />
      </div>

      <div
        ref={wrapperRef}
        className="relative w-full"
        style={{ height: `${SCROLL.trackHeightVh}vh` }}
        id="journey"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <div className="relative mx-auto h-full w-full max-w-[430px] overflow-hidden bg-ivory md:max-h-[920px] md:shadow-2xl">
            <Layer
              ref={skyRef}
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background:
                  "linear-gradient(180deg, #F6D9A8 0%, #FADBB8 22%, #F5E6DC 48%, #FBF7F0 78%, #F3EBE0 100%)",
              }}
            />

            <Layer
              ref={wavesFarRef}
              className="absolute bottom-[28%] left-0 z-10 h-[18%] w-[130%]"
            >
              <img src={ASSETS.wavesFar} alt="" className="h-full w-full object-cover" />
            </Layer>

            <Layer ref={shoreRef} className="absolute bottom-0 left-0 z-20 h-[52%] w-full opacity-0">
              <img
                src={ASSETS.shore}
                alt=""
                className="h-full w-full object-cover object-bottom"
              />
            </Layer>

            <img
              ref={mandapRef}
              src={ASSETS.mandap}
              alt=""
              className="pointer-events-none absolute bottom-[14%] left-1/2 z-30 w-[78%] -translate-x-1/2 opacity-0"
            />

            <Layer
              ref={boatWrapRef}
              className="absolute top-[32%] z-40 w-[72%] will-change-transform"
            >
              <img src={ASSETS.boatBack} alt="" className="w-full" draggable={false} />
              <Layer
                ref={coupleBoatRef}
                className="absolute bottom-[22%] left-1/2 flex w-[88%] -translate-x-1/2 items-end justify-between"
              >
                <CoupleImg side="groom" className="w-[46%]" />
                <CoupleImg side="bride" className="w-[46%] -scale-x-100" />
              </Layer>
              <img
                src={ASSETS.boatFront}
                alt=""
                className="absolute bottom-0 left-0 w-full"
                draggable={false}
              />
            </Layer>

            <Layer
              ref={coupleWalkRef}
              className="absolute top-[38%] z-50 flex w-[70%] items-end justify-between opacity-0 will-change-transform"
            >
              <CoupleImg side="groom" className="w-[48%]" />
              <CoupleImg side="bride" className="w-[48%] -scale-x-100" />
            </Layer>

            <Layer
              ref={coupleSeatedRef}
              className="absolute bottom-[18%] z-50 flex w-[58%] items-end justify-center gap-1 opacity-0"
            >
              <CoupleImg side="groom" className="h-[120px] w-auto object-contain object-bottom" />
              <CoupleImg
                side="bride"
                className="h-[120px] w-auto -scale-x-100 object-contain object-bottom"
              />
            </Layer>

            <Layer
              ref={wavesNearRef}
              className="pointer-events-none absolute bottom-[26%] left-0 z-[60] h-[12%] w-[140%] opacity-80"
            >
              <img src={ASSETS.wavesNear} alt="" className="h-full w-full object-cover" />
            </Layer>

            <Layer ref={petalsRef} className="pointer-events-none absolute inset-0 z-[65] opacity-0">
              <Petals />
            </Layer>

            <Layer
              ref={introRef}
              className="pointer-events-none absolute inset-x-0 top-[14%] z-[70] px-6 text-center opacity-0"
            >
              <p className="font-tamil text-xs tracking-wide text-maroon/80">{WEDDING.taglineTamil}</p>
              <p className="mt-3 font-display text-lg italic text-maroon/90">{WEDDING.introLine}</p>
              <h1 className="mt-2 font-display text-3xl text-maroon">
                {WEDDING.groom} <span className="text-blush">&</span> {WEDDING.bride}
              </h1>
            </Layer>

            <Layer
              ref={scrollCueRef}
              className="pointer-events-none absolute bottom-8 left-1/2 z-[70] -translate-x-1/2 text-center"
            >
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-maroon/50">
                Scroll to begin journey
              </p>
              <p className="mt-1 text-maroon/40">↓</p>
            </Layer>

            <Layer ref={inviteRef} className="absolute inset-x-3 bottom-4 z-[70] opacity-0">
              <div className="rounded-2xl border border-white/60 bg-white/75 p-4 shadow-glass backdrop-blur-xl">
                <p className="text-center font-tamil text-xs text-maroon/80">{WEDDING.taglineTamil}</p>
                <h2 className="mt-1 text-center font-display text-2xl text-maroon">
                  {WEDDING.groom} & {WEDDING.bride}
                </h2>
                <p className="mt-1 text-center font-display text-sm text-maroon/90">
                  {WEDDING.dateDisplay}
                </p>
                <p className="text-center text-xs text-gold">{WEDDING.muhurthamTime}</p>
                <p className="mt-2 text-center text-xs leading-snug text-maroon/75">
                  {WEDDING.venue.name}
                  <br />
                  {WEDDING.venue.address}
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={weddingVenueMapsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-full bg-maroon py-2.5 text-center text-sm font-medium text-white"
                  >
                    Open in Google Maps
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRsvpOpen(true)}
                      className="rounded-full border border-maroon/25 py-2 text-sm text-maroon"
                    >
                      RSVP
                    </button>
                    <a
                      href={googleCalendarUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-maroon/25 py-2 text-center text-sm text-maroon"
                    >
                      Add to calendar
                    </a>
                  </div>
                </div>
              </div>
            </Layer>
          </div>
        </div>
      </div>

      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </>
  );
}

function CoupleImg({ side, className = "" }: { side: "groom" | "bride"; className?: string }) {
  return (
    <img
      src={side === "groom" ? ASSETS.groom : ASSETS.bride}
      alt=""
      className={`pointer-events-none select-none drop-shadow-lg ${className}`}
      draggable={false}
    />
  );
}

function Petals() {
  return (
    <>
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-2 w-2 rounded-full bg-blush/80"
          style={{
            left: `${8 + (i * 5.2) % 88}%`,
            top: `${(i * 11) % 55}%`,
            opacity: 0.5 + (i % 5) * 0.1,
          }}
        />
      ))}
    </>
  );
}