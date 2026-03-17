"use client";

import dynamic from "next/dynamic";

const AiLabScene = dynamic(() => import("./AiLabScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5">
      <div className="text-xs text-white/60">Initializing AI Lab…</div>
    </div>
  ),
});

export default function AiLabCanvas() {
  return <AiLabScene />;
}

