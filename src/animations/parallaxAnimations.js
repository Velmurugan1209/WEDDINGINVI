import gsap from "gsap";

export function applyParallax(layers, progress) {
  Object.entries(layers).forEach(([el, range]) => {
    if (!el) return;
    const y = range[0] + (range[1] - range[0]) * progress;
    gsap.set(el, { y, force3D: true });
  });
}