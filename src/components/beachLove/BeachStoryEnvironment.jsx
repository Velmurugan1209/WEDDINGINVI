import { useLayoutEffect, useRef } from "react";
import { createParallaxSetters, startAmbientDrift } from "./gsapStoryAnimations";

function Palm({ flip, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 200"
      fill="none"
      aria-hidden
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <path
        d="M58 200 Q62 120 60 70 Q58 40 56 20"
        stroke="#5A7A48"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M58 55 Q20 35 8 48" stroke="#6B9B52" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 48 Q95 28 112 42" stroke="#6B9B52" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 65 Q25 58 12 78" stroke="#7CAD5E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 62 Q98 55 108 72" stroke="#7CAD5E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 78 Q30 82 18 98" stroke="#8BBF68" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 75 Q102 80 115 95" stroke="#8BBF68" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Layered illustrated tropical beach — parallax driven by scroll state.
 */
export function BeachStoryEnvironment({ story, layerRefs }) {
  const {
    sunset,
    weddingWeight,
    parallax,
    waterLine,
    sandReveal,
    sparkle,
  } = story;

  const skyStyle = {
    background: `linear-gradient(180deg,
      ${mixColor("#87CEEB", "#F4B183", sunset)} 0%,
      ${mixColor("#B8E2F8", "#FAD4A8", sunset)} 28%,
      ${mixColor("#FFE8CC", "#FEC89A", sunset * 0.85)} ${48 + sunset * 8}%,
      ${mixColor("#FFF8F0", "#FFD6BA", sunset * 0.7)} 100%)`,
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div ref={layerRefs.sky} className="story-layer absolute inset-0" style={skyStyle} />

      <div
        ref={layerRefs.sun}
        className="story-layer absolute left-1/2 top-[14%] h-28 w-28 -translate-x-1/2 rounded-full md:h-36 md:w-36"
        style={{
          background: `radial-gradient(circle, rgba(255,240,200,${0.85 + sunset * 0.1}) 0%, rgba(255,200,140,${0.35 + sunset * 0.25}) 45%, transparent 72%)`,
          filter: `blur(${2 + weddingWeight * 4}px)`,
          opacity: 0.55 + sunset * 0.45,
        }}
      />

      <MotionClouds cloudsRef={layerRefs.clouds} parallaxY={parallax.clouds} sunset={sunset} />

      <div
        ref={layerRefs.palms}
        className="story-layer absolute inset-x-0 bottom-[28%] h-[45%]"
        style={{ transform: `translateY(${parallax.palms}px)` }}
      >
        <Palm className="absolute bottom-0 left-[2%] h-[38vh] w-auto opacity-90" />
        <Palm
          flip
          className="absolute bottom-0 right-[4%] h-[42vh] w-auto opacity-85"
        />
        <Palm className="absolute bottom-2 left-[18%] hidden h-[28vh] opacity-60 md:block" />
      </div>

      <div
        ref={layerRefs.oceanFar}
        className="story-layer absolute inset-x-0"
        style={{
          top: `${waterLine - 8}%`,
          height: "42%",
          transform: `translateY(${parallax.oceanFar}px)`,
          background: `linear-gradient(180deg,
            ${mixColor("#5EB4D6", "#3A8FB8", sandReveal * 0.3)} 0%,
            ${mixColor("#48A8D2", "#2E7FA6", sandReveal * 0.2)} 55%,
            ${mixColor("#7ECAE8", "#C4A882", sandReveal)} 100%)`,
        }}
      />

      <WaveBand className="story-wave story-wave--far" />
      <WaveBand className="story-wave story-wave--mid" />

      <div
        ref={layerRefs.oceanNear}
        className="story-layer absolute inset-x-0 bottom-0"
        style={{
          height: `${100 - waterLine + 6}%`,
          transform: `translateY(${parallax.oceanNear}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#5EB4D6]/90 via-[#7ECAE8]/75 to-transparent" />
        <WaveBand className="story-wave story-wave--near" />
        <WaveBand className="story-wave story-wave--foam" />
      </div>

      <div
        ref={layerRefs.sand}
        className="story-layer absolute inset-x-0 bottom-0"
        style={{
          height: `${14 + sandReveal * 10}%`,
          transform: `translateY(${parallax.sand}px)`,
          background: `linear-gradient(to top,
            #F5EBD8 0%,
            #FAF3E6 ${40 - sandReveal * 15}%,
            rgba(250,243,230,${0.55 + sandReveal * 0.4}) 100%)`,
          opacity: 0.35 + sandReveal * 0.65,
        }}
      />

      {weddingWeight > 0.12 && (
        <div
          className="story-layer absolute inset-0 z-[2]"
          style={{
            opacity: weddingWeight,
            background:
              "radial-gradient(ellipse 70% 50% at 50% 42%, rgba(255,220,180,0.35), transparent 65%)",
          }}
        >
          <img
            src="/assets/mandap.svg"
            alt=""
            className="absolute bottom-[19%] left-1/2 w-[min(88vw,480px)] -translate-x-1/2 opacity-90"
          />
        </div>
      )}

      {sparkle > 0.05 &&
        Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="story-sparkle absolute h-1 w-1 rounded-full bg-amber-100"
            style={{
              left: `${10 + (i % 10) * 8}%`,
              top: `${22 + Math.floor(i / 10) * 10}%`,
              opacity: sparkle * (0.4 + (i % 3) * 0.2),
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
    </div>
  );
}

function MotionClouds({ cloudsRef, parallaxY, sunset }) {
  useLayoutEffect(() => {
    const cloudEls = cloudsRef.current?.querySelectorAll(".story-cloud");
    if (!cloudEls?.length) return undefined;
    return startAmbientDrift([...cloudEls]);
  }, [cloudsRef]);

  return (
    <div
      ref={cloudsRef}
      className="story-layer absolute inset-x-0 top-0 h-[38%]"
      style={{ transform: `translateY(${parallaxY}px)` }}
    >
      <div
        className="story-cloud cloud cloud--1"
        style={{ opacity: 0.9 - sunset * 0.15 }}
      />
      <div
        className="story-cloud cloud cloud--2"
        style={{ opacity: 0.85 - sunset * 0.1 }}
      />
      <div
        className="story-cloud cloud cloud--3"
        style={{ opacity: 0.7 - sunset * 0.05 }}
      />
    </div>
  );
}

function WaveBand({ className }) {
  return (
    <svg
      className={`absolute w-[200%] max-w-none text-white/25 ${className}`}
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path fill="currentColor" d="M0 42 Q200 18 400 42 T800 42 T1200 42 V90 H0Z" />
    </svg>
  );
}

function mixColor(a, b, t) {
  const pa = hexRgb(a);
  const pb = hexRgb(b);
  const u = Math.min(1, Math.max(0, t));
  const r = Math.round(pa.r + (pb.r - pa.r) * u);
  const g = Math.round(pa.g + (pb.g - pa.g) * u);
  const bl = Math.round(pa.b + (pb.b - pa.b) * u);
  return `rgb(${r},${g},${bl})`;
}

function hexRgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

/** Hook up GSAP quickSetters for parallax layers. */
export function useBeachParallax(layerDomRefs, parallax) {
  const settersRef = useRef(null);

  useLayoutEffect(() => {
    settersRef.current = createParallaxSetters(layerDomRefs);
  }, [layerDomRefs]);

  useLayoutEffect(() => {
    const setters = settersRef.current;
    if (!setters) return;
    for (const [key, value] of Object.entries(parallax)) {
      if (setters[key]) setters[key](value);
    }
  }, [parallax]);
}