import { useLayoutEffect, useRef } from "react";
import { PHOTOS } from "../../data/siteConfig";
import { startOceanDrift } from "../../animations/oceanAnimations";
import { swayPalms } from "../../animations/beachAnimations";
export function PhotorealBeachLayers({ story, layerRefs }) {
  const { sunset, weddingWeight, parallax, waterLine, sandReveal } = story;
  const palmLeftRef = useRef(null);
  const palmRightRef = useRef(null);

  useLayoutEffect(() => {
    const waves = document.querySelectorAll(".photo-wave");
    return startOceanDrift([...waves]);
  }, []);

  useLayoutEffect(() => {
    const tweens = swayPalms([palmLeftRef.current, palmRightRef.current]);
    return () => tweens.forEach((t) => t.kill());
  }, []);

  const skyOpacity = 0.35 + sunset * 0.45 + weddingWeight * 0.15;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div ref={layerRefs.sky} className="absolute inset-0">
        <img
          src={PHOTOS.skySunset}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-ocean-deep/20 via-transparent to-ivory-warm/30"
          style={{ opacity: skyOpacity }}
        />
      </div>

      <div
        ref={layerRefs.clouds}
        className="absolute inset-x-0 top-0 h-[40%] opacity-80"
        style={{ transform: `translateY(${parallax.clouds}px)` }}
      >
        <div className="story-cloud cloud cloud--1" />
        <div className="story-cloud cloud cloud--2" />
        <div className="story-cloud cloud cloud--3" />
      </div>

      <div
        ref={layerRefs.oceanFar}
        className="absolute inset-0"
        style={{ transform: `translateY(${parallax.oceanFar}px)` }}
      >
        <img
          src={PHOTOS.ocean}
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-ocean-deep/25 mix-blend-multiply" />
      </div>

      <div
        ref={layerRefs.palms}
        className="absolute inset-0"
        style={{ transform: `translateY(${parallax.palms}px)` }}
      >
        <img
          ref={palmLeftRef}
          src={PHOTOS.palms}
          alt=""
          className="absolute bottom-0 left-[-8%] h-[72%] w-auto max-w-[55vw] object-cover object-bottom opacity-90 [mask-image:linear-gradient(to_right,black_40%,transparent)]"
          loading="lazy"
        />
        <img
          ref={palmRightRef}
          src={PHOTOS.palms}
          alt=""
          className="absolute bottom-0 right-[-12%] h-[68%] w-auto max-w-[50vw] scale-x-[-1] object-cover object-bottom opacity-85 [mask-image:linear-gradient(to_left,black_40%,transparent)]"
          loading="lazy"
        />
      </div>

      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: `${100 - waterLine + 8}%`,
          transform: `translateY(${parallax.oceanNear}px)`,
        }}
        ref={layerRefs.oceanNear}
      >
        <PhotoWave className="photo-wave bottom-[22%] opacity-50" />
        <PhotoWave className="photo-wave bottom-[12%] opacity-65" reverse />
        <PhotoWave className="photo-wave bottom-0 opacity-80" />
      </div>

      <div
        ref={layerRefs.sand}
        className="absolute inset-x-0 bottom-0"
        style={{
          height: `${22 + sandReveal * 14}%`,
          transform: `translateY(${parallax.sand}px)`,
          opacity: 0.5 + sandReveal * 0.5,
        }}
      >
        <img
          src={PHOTOS.beachHero}
          alt=""
          className="h-full w-full object-cover object-bottom"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory-warm via-sand/40 to-transparent" />
      </div>

      {weddingWeight > 0.15 && (
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: weddingWeight * 0.92 }}
        >
          <img
            src={PHOTOS.weddingCeremony}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/30 to-transparent" />
        </div>
      )}

      <div className="beach-grain absolute inset-0 opacity-[0.07]" />
    </div>
  );
}

function PhotoWave({ className, reverse }) {
  return (
    <svg
      className={`photo-wave absolute w-[200%] max-w-none text-white/30 ${className}`}
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path fill="currentColor" d="M0 42 Q200 18 400 42 T800 42 T1200 42 V90 H0Z" />
    </svg>
  );
}