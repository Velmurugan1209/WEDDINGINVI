import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollProgressRef } from "./scrollProgressRef";
import { getCinematicState } from "./scrollTimeline";

export function CameraRig() {
  const progressRef = useScrollProgressRef();

  useFrame((state) => {
    const cam = state.camera;
    const s = getCinematicState(progressRef.current);
    cam.position.set(0, s.cameraY, s.cameraZ);
    if ((cam as THREE.PerspectiveCamera).isPerspectiveCamera) {
      const pc = cam as THREE.PerspectiveCamera;
      pc.fov = s.cameraFov;
      pc.updateProjectionMatrix();
    }
    cam.lookAt(0, s.lookAtY, s.coupleZ);
  });

  return null;
}