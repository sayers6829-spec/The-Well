"use client";

import { useMemo, type CSSProperties } from "react";

type Dot = {
  id: string;
  xPct: number;
  yPct: number;
  sizePx: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  durationSec: number;
  delaySec: number;
};

function hashToSeed(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function SoulsDots({
  enabled,
  seed,
  count
}: {
  enabled: boolean;
  seed: string;
  count: number;
}) {
  const dots = useMemo(() => {
    const rand = mulberry32(hashToSeed(seed));
    const safeCount = Math.max(8, Math.min(42, count));

    const generated: Dot[] = [];
    for (let i = 0; i < safeCount; i++) {
      const xPct = 10 + rand() * 80;
      const yPct = 12 + rand() * 76;
      const sizePx = 2 + rand() * 4.5;
      const dx1 = 8 + rand() * 24;
      const dy1 = -8 - rand() * 22;
      const dx2 = -8 - rand() * 24;
      const dy2 = 6 + rand() * 22;
      const durationSec = 6 + rand() * 10;
      const delaySec = rand() * 3;
      generated.push({
        id: `${seed}-${i}`,
        xPct,
        yPct,
        sizePx,
        dx1,
        dy1,
        dx2,
        dy2,
        durationSec,
        delaySec
      });
    }
    return generated;
  }, [seed, count]);

  if (!enabled) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {dots.map((d) => (
        <div
          key={d.id}
          className="absolute rounded-full bg-cyan-200/70 shadow-[0_0_18px_rgba(34,211,238,0.65)]"
          style={
            {
              left: `${d.xPct}%`,
              top: `${d.yPct}%`,
              width: `${d.sizePx}px`,
              height: `${d.sizePx}px`,
              transform: "translate3d(-50%,-50%,0)",
              animation: `soulsDrift ${d.durationSec}s ease-in-out ${d.delaySec}s infinite`,
              willChange: "transform, opacity",
              // CSS variables consumed by the `soulsDrift` keyframes.
              ["--dx" as any]: `${d.dx1}px`,
              ["--dy" as any]: `${d.dy1}px`,
              ["--dx2" as any]: `${d.dx2}px`,
              ["--dy2" as any]: `${d.dy2}px`
            } as CSSProperties
          }
        >
          <span className="sr-only">Presence dot</span>
        </div>
      ))}
    </div>
  );
}

