import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GLTF_ASSETS } from "./gltfAssetConfig";
import {
  applyHandHoldPose,
  auditClips,
  findClip,
  type ClipReport,
} from "./gltfClipUtils";
import { getAnimationWeights } from "./getAnimationWeights";
import { MissingGltfNotice } from "./MissingGltfNotice";
import { useScrollProgressRef } from "./scrollProgressRef";
import { getCinematicState } from "./scrollTimeline";

const HAND_SPACING = 0.42;
const RUN_TIME_SCALE = 3.2;

type Props = {
  onClipReport?: (report: ClipReport) => void;
};

export function GltfCoupleController({ onClipReport }: Props) {
  const progressRef = useScrollProgressRef();
  const rigRef = useRef<THREE.Group>(null);

  const groomGltf = useGLTF(GLTF_ASSETS.groom);
  const brideGltf = useGLTF(GLTF_ASSETS.bride);

  const groomScene = useMemo(() => groomGltf.scene.clone(true), [groomGltf.scene]);
  const brideScene = useMemo(() => brideGltf.scene.clone(true), [brideGltf.scene]);

  const groomAnims = useAnimations(groomGltf.animations, groomScene);
  const brideAnims = useAnimations(brideGltf.animations, brideScene);

  const report = useMemo(
    () => auditClips(groomGltf.animations, brideGltf.animations),
    [groomGltf.animations, brideGltf.animations],
  );

  useEffect(() => {
    onClipReport?.(report);
  }, [report, onClipReport]);

  useEffect(() => {
    [...Object.values(groomAnims.actions), ...Object.values(brideAnims.actions)].forEach(
      (action) => {
        if (!action) return;
        action.reset().play();
        action.paused = true;
      },
    );
  }, [groomAnims.actions, brideAnims.actions]);

  useEffect(() => {
    [groomScene, brideScene].forEach((root) => {
      root.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) {
          m.castShadow = true;
          m.receiveShadow = true;
        }
      });
    });
  }, [groomScene, brideScene]);

  useFrame(() => {
    const progress = progressRef.current;
    const world = getCinematicState(progress);
    const weights = getAnimationWeights(progress);
    const rig = rigRef.current;
    if (!rig || !report.ready) return;

    rig.position.set(0, world.coupleY, world.coupleZ);
    rig.scale.setScalar(world.coupleScale * 0.01);

    const groomClips = groomGltf.animations;
    const brideClips = brideGltf.animations;

    const idleG = findClip(groomClips, "idle")!;
    const runG = findClip(groomClips, "run")!;
    const sitG = findClip(groomClips, "sit");
    const idleB = findClip(brideClips, "idle")!;
    const runB = findClip(brideClips, "run")!;
    const sitB = findClip(brideClips, "sit");

    const syncPair = (
      groomRoot: THREE.Object3D,
      brideRoot: THREE.Object3D,
      gActions: typeof groomAnims.actions,
      bActions: typeof brideAnims.actions,
      gMixer: THREE.AnimationMixer,
      bMixer: THREE.AnimationMixer,
    ) => {
      const setWeight = (
        actions: Record<string, THREE.AnimationAction | null>,
        clip: THREE.AnimationClip | undefined,
        w: number,
      ) => {
        if (!clip) return;
        const a = actions[clip.name];
        if (!a) return;
        a.enabled = true;
        a.setEffectiveWeight(w);
        a.paused = true;
      };

      setWeight(gActions, idleG, weights.idle);
      setWeight(gActions, runG, weights.run);
      setWeight(gActions, sitG, weights.sit);
      setWeight(bActions, idleB, weights.idle);
      setWeight(bActions, runB, weights.run);
      setWeight(bActions, sitB, weights.sit);

      const runDuration = runG.duration || 1;
      const t = weights.runSegment * RUN_TIME_SCALE * runDuration;
      gMixer.setTime(t);
      bMixer.setTime(t);

      if (weights.sit > 0.01 && sitG && sitB) {
        const sitT = weights.sit * (sitG.duration || 1);
        gMixer.setTime(sitT);
        bMixer.setTime(sitT);
      }

      gMixer.update(0);
      bMixer.update(0);

      applyHandHoldPose(groomRoot, brideRoot, weights.run * 0.85 + weights.sit * 0.4);
    };

    syncPair(
      groomScene,
      brideScene,
      groomAnims.actions,
      brideAnims.actions,
      groomAnims.mixer,
      brideAnims.mixer,
    );
  });

  if (!report.ready) {
    return <MissingGltfNotice report={report} />;
  }

  return (
    <group ref={rigRef}>
      <primitive object={groomScene} position={[-HAND_SPACING, 0, 0]} />
      <primitive object={brideScene} position={[HAND_SPACING, 0, 0]} />
    </group>
  );
}
