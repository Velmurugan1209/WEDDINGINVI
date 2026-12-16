import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import bgFull from "../../paralex effect/Gemini_Generated_Image (6).png";
import midLayer from "../../paralex effect/Gemini_Generated_Image (7).png";
import endLayer from "../../paralex effect/Gemini_Generated_Image (8).png";

gsap.registerPlugin(ScrollTrigger);

/** Extra vertical bleed so y-parallax never exposes empty edges */
const LAYER_SHELL =
  "absolute -top-[32%] left-0 h-[164%] w-full will-change-transform [backface-visibility:hidden]";
const LAYER_PICTURE =
  "absolute inset-0 h-full w-full object-cover object-[50%_42%] md:object-[50%_40%]";

/** Uniform scale keeps (6)(7)(8) registered while covering the viewport */
const PARALLAX_SCALE = 1.12;

type LayerProps = {
  src: string;
  className?: string;
  eager?: boolean;
};

function LayerImg({ src, className = "", eager = false }: LayerProps) {
  return (
    <img
      src={src}
      alt=""
      className={className}
      decoding={eager ? "sync" : "async"}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
    />
  );
}

export function InviteTempleBackdrop({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || reducedMotion) return;

    const scroll = {
      trigger: wrap,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.75,
    };

    const cleanups: (() => void)[] = [];

    const tweenLayer = (el: HTMLElement | null, travel: number) => {
      if (!el) return;
      gsap.set(el, { transformOrigin: "50% 40%", force3D: true, scale: PARALLAX_SCALE });
      const tween = gsap.fromTo(
        el,
        { yPercent: -travel, scale: PARALLAX_SCALE },
        {
          yPercent: travel,
          scale: PARALLAX_SCALE,
          ease: "none",
          scrollTrigger: scroll,
        },
      );
      cleanups.push(() => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };

    tweenLayer(bgRef.current, 4);
    tweenLayer(midRef.current, 7);
    tweenLayer(endRef.current, 10);

    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      cleanups.forEach((fn) => fn());
    };
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className="relative isolate min-h-full bg-[#0c1624]">
      <div
        className="pointer-events-none fixed inset-0 z-0 min-h-[100dvh] min-h-[100svh] w-full overflow-hidden"
        aria-hidden
      >
        <div className="absolute inset-0 overflow-hidden">
          {/* Static sky fill — no parallax, prevents top gap at max scroll */}
          <div className="absolute inset-0 z-[1] scale-[1.14]">
            <LayerImg src={bgFull} eager className={LAYER_PICTURE} />
          </div>

          <div ref={bgRef} className={`${LAYER_SHELL} z-[5]`}>
            <LayerImg src={bgFull} eager className={LAYER_PICTURE} />
          </div>

          <div ref={midRef} className={`${LAYER_SHELL} z-[15]`}>
            <LayerImg src={midLayer} eager className={LAYER_PICTURE} />
          </div>

          <div ref={endRef} className={`${LAYER_SHELL} z-[25]`}>
            <LayerImg src={endLayer} eager className={LAYER_PICTURE} />
          </div>
        </div>

        <div
          className="absolute inset-0 z-[20] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(12,22,36,0.06) 0%, rgba(12,22,36,0) 42%, rgba(12,22,36,0.02) 70%, rgba(24,43,57,0.14) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col pb-12 md:pb-20" data-invite-flow>
        {children}
      </div>
    </div>
  );
}