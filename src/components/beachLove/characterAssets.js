/**
 * Bride & groom illustrations (yours) — served from public/assets.
 * Source masters:
 *   bride: Gemini_Generated_Image.png
 *   groom: Gemini_Generated_Image (1).png
 * Do not swap for stock art. Add run frames to `.run[]` when you have sprite sheets.
 */
export const BRIDE_IMAGE = "/assets/characters/bride.png";
export const GROOM_IMAGE = "/assets/characters/groom.png";

/** @type {{ idle: string, run: string[] }} */
export const BRIDE_SPRITES = {
  idle: BRIDE_IMAGE,
  run: [],
};

/** @type {{ idle: string, run: string[] }} */
export const GROOM_SPRITES = {
  idle: GROOM_IMAGE,
  run: [],
};

export function pickCharacterSrc(sprites, runPhase, runIntensity) {
  const frames = sprites.run;
  if (frames.length > 0 && runIntensity > 0.12) {
    const i = Math.floor(runPhase * frames.length) % frames.length;
    return frames[i];
  }
  return sprites.idle;
}