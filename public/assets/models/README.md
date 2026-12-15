# Rigged GLB assets (required for 3D couple)

The cinematic sequence (pages **3–7**) uses **real** skeletal GLBs via `useGLTF` + `AnimationMixer`.  
There are **no placeholder human figures** when these files are missing — you will see an on-screen notice instead.

## Files

| File | Purpose |
|------|---------|
| `groom.glb` | Rigged groom mesh + animation clips |
| `bride.glb` | Rigged bride mesh + animation clips |
| `couple-paired.glb` | *(Optional future)* single file with paired hand-hold run |

## Required animation clips (each model)

Export clips embedded **in the same GLB** (or re-export from Blender with actions):

| Role | Accepted names (case-insensitive) |
|------|-------------------------------------|
| **Idle** | `Idle`, `Standing`, `Stand`, `TPose` |
| **Run** | `Run`, `Running`, `Jog`, `Walk` |

## Optional clips

| Role | Names | Used for |
|------|-------|----------|
| **Sit** | `Sit`, `Sitting`, … | Scroll slowdown on beach (progress ~0.74–0.86) |
| **Wedding** | `Wedding`, `Thaali`, … | Reserved for ceremony (future IK / paired clip) |

Missing required clips are reported in the 3D overlay and browser console via `auditClips()`.

## Mixamo workflow

1. Rig groom and bride separately (same T-pose scale helps alignment).
2. Download **FBX** with **Without Skin** only once; with skin for each animation.
3. Prefer **in-place** run (not root motion) — world movement is driven by scroll in `scrollTimeline.ts`.
4. Merge actions in Blender → export **glTF Binary (.glb)** to this folder.
5. Hard refresh the site.

## Hand-holding

Best: custom **paired** run in Blender or one `couple-paired.glb`.  
Current code: synchronized run times + light **forearm bone** adjustment (`applyHandHoldPose` in `gltfClipUtils.ts`) when Mixamo bone names are detected.

## Config

Clip patterns: `src/components/cinematic/three/gltfAssetConfig.ts`