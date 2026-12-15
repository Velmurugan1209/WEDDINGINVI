/** Expected GLB paths (public URL). */
export const GLTF_ASSETS = {
  groom: "/assets/models/groom.glb",
  bride: "/assets/models/bride.glb",
  /** Optional: both characters + paired hand-hold run in one file */
  couplePaired: "/assets/models/couple-paired.glb",
} as const;

/**
 * Clip name patterns (case-insensitive). First match wins.
 * Export these exact names from Mixamo / Blender for reliable blending.
 */
export const CLIP_PATTERNS = {
  idle: /idle|standing|stand|tpose|t-pose/i,
  run: /run|running|jog|sprint|walk/i,
  sit: /^(sit|sitting|seat|sitdown|sit_down)$/i,
  wedding: /^(wedding|thaali|mangalyam|ceremony|marry)$/i,
} as const;

export type RequiredClipRole = "idle" | "run";
export type OptionalClipRole = "sit" | "wedding";

export const REQUIRED_CLIPS: RequiredClipRole[] = ["idle", "run"];
export const OPTIONAL_CLIPS: OptionalClipRole[] = ["sit", "wedding"];