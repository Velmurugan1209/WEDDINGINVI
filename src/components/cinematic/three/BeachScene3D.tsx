import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState } from "react";
import { BeachEnvironment } from "./BeachEnvironment";
import { CameraRig } from "./CameraRig";
import { CoupleRig3D } from "./CoupleRig3D";
import type { ClipReport } from "./gltfClipUtils";
import { MissingGltfBanner } from "./MissingGltfNotice";
import { ScrollProgressRefContext } from "./scrollProgressRef";
import { SplashParticles } from "./SplashParticles";
import { WeddingDecor3D } from "./WeddingDecor3D";

type Props = {
  progress: number;
  onWebGLError?: () => void;
};

function useMobileGraphics() {
  return useMemo(() => {
    if (typeof window === "undefined") return { dpr: 1 as const, shadows: false };
    const narrow = window.matchMedia("(max-width: 768px)").matches;
    return { dpr: narrow ? (1 as const) : (1.5 as const), shadows: !narrow };
  }, []);
}

export function BeachScene3D({ progress, onWebGLError }: Props) {
  const progressRef = useRef(0);
  progressRef.current = progress;
  const ctx = useMemo(() => progressRef, []);
  const { dpr, shadows } = useMobileGraphics();
  const [clipReport, setClipReport] = useState<ClipReport | null>(null);
  const [loadError, setLoadError] = useState<string | undefined>();

  return (
    <div className="absolute inset-0 bg-sky-300">
      {(clipReport && !clipReport.ready) || loadError ? (
        <MissingGltfBanner report={clipReport} loadError={loadError} />
      ) : null}
      <Canvas
        shadows={shadows}
        dpr={dpr}
        frameloop="always"
        camera={{ position: [0, 1.6, 9.5], fov: 42, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          try {
            gl.setClearColor(0x000000, 0);
          } catch {
            onWebGLError?.();
          }
        }}
      >
        <ScrollProgressRefContext.Provider value={ctx}>
          <Suspense fallback={null}>
            <BeachEnvironment shadowsEnabled={shadows} />
            <CoupleRig3D
              onClipReport={setClipReport}
              onLoadError={(m) => setLoadError(m)}
            />
            <SplashParticles />
            <WeddingDecor3D />
            <CameraRig />
          </Suspense>
        </ScrollProgressRefContext.Provider>
      </Canvas>
    </div>
  );
}