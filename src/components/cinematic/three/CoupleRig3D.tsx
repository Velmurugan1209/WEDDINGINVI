import { useEffect, useState } from "react";
import { GLTF_ASSETS } from "./gltfAssetConfig";
import { GltfCoupleController } from "./GltfCoupleController";
import type { ClipReport } from "./gltfClipUtils";
import { MissingGltfNotice } from "./MissingGltfNotice";

type Props = {
  onClipReport?: (report: ClipReport | null) => void;
  onLoadError?: (message: string) => void;
};

export function CoupleRig3D({ onClipReport, onLoadError }: Props) {
  const [assetsOk, setAssetsOk] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch(GLTF_ASSETS.groom, { method: "HEAD" }),
      fetch(GLTF_ASSETS.bride, { method: "HEAD" }),
    ])
      .then(([g, b]) => {
        if (!cancelled) setAssetsOk(g.ok && b.ok);
      })
      .catch((e) => {
        if (!cancelled) {
          setAssetsOk(false);
          onLoadError?.(String(e));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [onLoadError]);

  if (assetsOk === null) return null;

  if (!assetsOk) {
    return (
      <MissingGltfNotice
        loadError="groom.glb and/or bride.glb not found in public/assets/models/"
      />
    );
  }

  return <GltfCoupleController onClipReport={onClipReport} />;
}