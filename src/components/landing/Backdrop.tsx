"use client";

import dynamic from "next/dynamic";

const ParticleScene = dynamic(() => import("@/components/3d/ParticleScene").then((m) => m.ParticleScene), {
  ssr: false,
  loading: () => <div className="static-starfield absolute inset-0" />,
});

/** Fixed full-screen particle field behind the page. */
export function Backdrop({ fixedPreset }: { fixedPreset?: number }) {
  return (
    <div className="fixed inset-0 z-0">
      <ParticleScene fixedPreset={fixedPreset} className="absolute inset-0" />
    </div>
  );
}
