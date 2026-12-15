import gsap from "gsap";

/** Intro: couple approach, face each other, begin run blend. */
export function coupleIntroTimeline(groomEl, brideEl, unitEl) {
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
  if (!groomEl || !brideEl || !unitEl) return tl;

  tl.set([groomEl, brideEl], { opacity: 0, y: 40 })
    .set(unitEl, { x: "-12vw", opacity: 0 })
    .to(unitEl, { opacity: 1, duration: 0.6 })
    .to(groomEl, { opacity: 1, x: "-2vw", duration: 1.2 }, "-=0.2")
    .to(brideEl, { opacity: 1, x: "2vw", duration: 1.2 }, "-=1")
    .to(groomEl, { x: "0vw", duration: 0.8, ease: "power2.inOut" })
    .to(brideEl, { x: "0vw", duration: 0.8, ease: "power2.inOut" }, "<")
  .to(unitEl, { x: "0vw", duration: 1, ease: "power1.out" }, "-=0.4");

  return tl;
}