import gsap from "gsap";

export function swayPalms(palmEls) {
  return palmEls.filter(Boolean).map((el, i) =>
    gsap.to(el, {
      rotation: i % 2 ? 2.5 : -2,
      transformOrigin: "50% 100%",
      duration: 4 + i,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    }),
  );
}