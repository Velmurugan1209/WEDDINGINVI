import * as THREE from "three";
import type { AnimationClip } from "three";
import { CLIP_PATTERNS, type OptionalClipRole, type RequiredClipRole } from "./gltfAssetConfig";

export function findClip(
  clips: AnimationClip[],
  role: RequiredClipRole | OptionalClipRole,
): AnimationClip | undefined {
  const pattern = CLIP_PATTERNS[role];
  return (
    clips.find((c) => pattern.test(c.name.trim())) ??
    clips.find((c) => pattern.test(c.name.replace(/\s+/g, "")))
  );
}

export type ClipReport = {
  groom: { clips: string[]; missing: RequiredClipRole[]; optionalMissing: OptionalClipRole[] };
  bride: { clips: string[]; missing: RequiredClipRole[]; optionalMissing: OptionalClipRole[] };
  ready: boolean;
};

export function auditClips(
  groomClips: AnimationClip[],
  brideClips: AnimationClip[],
): ClipReport {
  const auditSide = (clips: AnimationClip[]) => {
    const names = clips.map((c) => c.name);
    const missing = (["idle", "run"] as RequiredClipRole[]).filter(
      (r) => !findClip(clips, r),
    );
    const optionalMissing = (["sit", "wedding"] as OptionalClipRole[]).filter(
      (r) => !findClip(clips, r),
    );
    return { clips: names, missing, optionalMissing };
  };

  const groom = auditSide(groomClips);
  const bride = auditSide(brideClips);
  const ready = groom.missing.length === 0 && bride.missing.length === 0;

  return { groom, bride, ready };
}

/** Mixamo-style arm bones for subtle hand-in-hand posing between partners. */
const ARM_BONE_HINTS = {
  groomHand: [/rightforearm/i, /r_forearm/i, /hand\.r/i],
  groomUpper: [/rightarm/i, /r_upperarm/i],
  brideHand: [/leftforearm/i, /l_forearm/i, /hand\.l/i],
  brideUpper: [/leftarm/i, /l_upperarm/i],
};

export function findBone(
  root: THREE.Object3D,
  patterns: RegExp[],
): THREE.Bone | null {
  let found: THREE.Bone | null = null;
  root.traverse((o) => {
    if (found) return;
    if ((o as THREE.Bone).isBone && patterns.some((p) => p.test(o.name))) {
      found = o as THREE.Bone;
    }
  });
  return found;
}

export function applyHandHoldPose(
  groomRoot: THREE.Object3D,
  brideRoot: THREE.Object3D,
  strength: number,
) {
  if (strength <= 0.01) return;
  const gFore: THREE.Bone | null = findBone(groomRoot, ARM_BONE_HINTS.groomHand);
  const bFore: THREE.Bone | null = findBone(brideRoot, ARM_BONE_HINTS.brideHand);
  if (gFore) gFore.rotation.z += 0.35 * strength;
  if (bFore) bFore.rotation.z -= 0.35 * strength;
}