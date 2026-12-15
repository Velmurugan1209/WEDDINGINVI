import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function splitReveal(el) {
  if (!el) return () => {};
  const ctx = gsap.context(() => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 85%" },
      y: 32,
      opacity: 0,
      duration: 1.15,
      ease: "power3.out",
    });
  });
  return () => ctx.revert();
}