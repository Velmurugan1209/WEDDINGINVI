import gsap from "gsap";

/** Full-screen wave wipe for destination reveal. */
export function animateWaveReveal(waveEl, overlayEl, onMid) {
  const tl = gsap.timeline({
    onComplete: () => onMid?.(),
  });
  tl.set(waveEl, { yPercent: 110, opacity: 1 })
    .to(waveEl, { yPercent: -10, duration: 1.8, ease: "power2.inOut" })
    .to(
      overlayEl,
      { opacity: 1, duration: 0.9, ease: "power2.out" },
      "-=0.9",
    )
    .to(waveEl, { opacity: 0, duration: 0.6 }, "-=0.3");
  return tl;
}

export function heroExitTimeline(heroEl, onDone) {
  return gsap
    .timeline({ onComplete: onDone })
    .to(heroEl, {
      opacity: 0,
      y: -40,
      duration: 1.1,
      ease: "power3.inOut",
      pointerEvents: "none",
    });
}