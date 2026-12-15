import gsap from "gsap";

/**
 * Attach quickSetters for parallax layers — call returned updater on each progress tick.
 * @param {Record<string, HTMLElement | null>} layerRefs keyed like parallax.sky etc.
 */
export function createParallaxSetters(layerRefs) {
  /** @type {Record<string, (value: number) => void>} */
  const setters = {};
  for (const [key, el] of Object.entries(layerRefs)) {
    if (el) setters[key] = gsap.quickSetter(el, "y", "px");
  }
  return setters;
}

/**
 * One-shot ambient motion for clouds / palms (infinite yoyo).
 * @param {HTMLElement[]} nodes
 */
export function startAmbientDrift(nodes) {
  const tweens = nodes.filter(Boolean).map((el, i) =>
    gsap.to(el, {
      x: i % 2 === 0 ? 18 : -14,
      duration: 9 + i * 2.5,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    }),
  );
  return () => tweens.forEach((t) => t.kill());
}

/**
 * Finale celebration pulse when wedding arc begins.
 * @param {HTMLElement | null} node
 * @param {number} weddingWeight 0–1
 */
export function pulseWeddingGlow(node, weddingWeight) {
  if (!node || weddingWeight <= 0.02) return undefined;
  return gsap.fromTo(
    node,
    { scale: 1, opacity: 0.55 },
    {
      scale: 1.08,
      opacity: 1,
      duration: 2.4,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      overwrite: "auto",
    },
  );
}