import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Pinned cinematic camera — horizontal drift + subtle zoom on scrub.
 * @param {HTMLElement} pinEl
 * @param {HTMLElement} cameraEl
 * @param {HTMLElement} triggerEl
 */
export function createCinematicCamera(pinEl, cameraEl, triggerEl) {
  const st = ScrollTrigger.create({
    trigger: triggerEl,
    start: "top top",
    end: "bottom bottom",
    pin: pinEl,
    pinSpacing: false,
    scrub: 0.85,
    onUpdate: (self) => {
      const p = self.progress;
      gsap.set(cameraEl, {
        x: `${-6 + p * 14}vw`,
        scale: 1 + p * 0.06,
      });
    },
  });
  return () => st.kill();
}