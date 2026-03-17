"use client";

import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5">
      <div className="text-sm text-white/60">Loading 3D lab…</div>
    </div>
  ),
});

export default function SplineEmbed({ scene }) {
  if (!scene) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5">
        <div className="max-w-sm text-center text-sm text-white/70">
          Paste your Spline Scene URL into <code className="text-white">sceneUrl</code>{" "}
          in <code className="text-white">src/app/page.js</code>.
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
      <Spline scene={scene} />
    </div>
  );
}

