import { Html } from "@react-three/drei";
import type { ClipReport } from "./gltfClipUtils";
import { GLTF_ASSETS } from "./gltfAssetConfig";

type Props = {
  report?: ClipReport | null;
  loadError?: string;
};

export function MissingGltfNotice({ report, loadError }: Props) {
  return (
    <Html center position={[0, 1.4, 0]} zIndexRange={[100, 0]}>
      <div className="mx-4 max-w-md rounded-2xl border border-amber-200/80 bg-white/95 p-5 text-left shadow-lg backdrop-blur-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
          3D models required
        </p>
        <p className="mt-2 text-sm leading-snug text-sky-900">
          Add rigged GLB characters with animation clips to enable the cinematic couple.
          The site will not use placeholder figures.
        </p>
        <ul className="mt-3 list-inside list-disc text-xs text-sky-800">
          <li>
            <code className="text-[0.7rem]">{GLTF_ASSETS.groom}</code>
          </li>
          <li>
            <code className="text-[0.7rem]">{GLTF_ASSETS.bride}</code>
          </li>
        </ul>
        <p className="mt-2 text-xs text-sky-700">
          Required clips per model: <strong>Idle</strong>, <strong>Run</strong> (exact names or
          patterns in <code>gltfAssetConfig.ts</code>).
          Optional: <strong>Sit</strong>, <strong>Wedding</strong>.
        </p>
        {loadError && (
          <p className="mt-2 text-xs text-red-700">Load error: {loadError}</p>
        )}
        {report && !report.ready && (
          <div className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-950">
            <p className="font-medium">Missing animation clips</p>
            <p>Groom missing: {report.groom.missing.join(", ") || "none"}</p>
            <p>Bride missing: {report.bride.missing.join(", ") || "none"}</p>
            <p className="mt-1 opacity-80">
              Found groom: [{report.groom.clips.join(", ") || "none"}]
            </p>
            <p className="opacity-80">
              Found bride: [{report.bride.clips.join(", ") || "none"}]
            </p>
          </div>
        )}
      </div>
    </Html>
  );
}

/** Same copy for non-Three fallback (WebGL error / before canvas mounts). */
export function MissingGltfBanner({
  report,
  loadError,
}: {
  report?: ClipReport | null;
  loadError?: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[20%] z-20 flex justify-center px-4">
      <div className="max-w-md rounded-2xl border border-amber-200/80 bg-white/92 p-5 shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
          3D models required
        </p>
        <p className="mt-2 text-sm text-sky-900">
          Place <strong>groom.glb</strong> and <strong>bride.glb</strong> in{" "}
          <code className="text-xs">public/assets/models/</code> with Idle + Run clips.
        </p>
        {loadError && <p className="mt-2 text-xs text-red-700">{loadError}</p>}
        {report && !report.ready && (
          <p className="mt-2 text-xs text-amber-900">
            Missing clips — groom: {report.groom.missing.join(", ") || "ok"}; bride:{" "}
            {report.bride.missing.join(", ") || "ok"}
          </p>
        )}
      </div>
    </div>
  );
}