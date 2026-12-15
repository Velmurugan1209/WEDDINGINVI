import gsap from "gsap";

export function startOceanDrift(waveEls) {
  const tweens = waveEls.filter(Boolean).map((el, i) =>
    gsap.to(el, {
      xPercent: i % 2 ? -25 : -18,
      duration: 12 + i * 4,
      repeat: -1,
      ease: "none",
    }),
  );
  return () => tweens.forEach((t) => t.kill());
}