import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis + ScrollTrigger scroller proxy (call once per app root). */
export function bindLenisScrollTrigger(lenis) {
  lenis.on("scroll", ScrollTrigger.update);
  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      if (arguments.length && value !== undefined) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
  });
}

/** Reveal elements with editorial stagger. */
export function revealOnScroll(root, selector = "[data-reveal]") {
  const els = root.querySelectorAll(selector);
  if (!els.length) return () => {};
  const ctx = gsap.context(() => {
    gsap.from(els, {
      scrollTrigger: {
        trigger: root,
        start: "top 78%",
        toggleActions: "play none none none",
      },
      y: 48,
      opacity: 0,
      duration: 1.1,
      stagger: 0.12,
      ease: "power3.out",
    });
  }, root);
  return () => ctx.revert();
}