import bgFull from "../paralex effect/Gemini_Generated_Image (6).png";
import midLayer from "../paralex effect/Gemini_Generated_Image (7).png";
import endLayer from "../paralex effect/Gemini_Generated_Image (8).png";

const LAYER_URLS = [bgFull, midLayer, endLayer] as const;

let preloadPromise: Promise<void> | null = null;

function loadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to preload invite parallax: ${src}`));
    img.src = src;
  });
}

/** Decode all invite parallax layers before revealing the invite flow. */
export function preloadInviteParallax(): Promise<void> {
  if (!preloadPromise) {
    preloadPromise = Promise.all(LAYER_URLS.map(loadImage)).then(() => undefined);
  }
  return preloadPromise;
}