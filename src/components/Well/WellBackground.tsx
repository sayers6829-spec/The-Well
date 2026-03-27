"use client";

import { motion } from "framer-motion";

export default function WellBackground({
  isActive,
  shimmerKey
}: {
  isActive: boolean;
  shimmerKey: number;
}) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Base gradient (Midnight -> Deep Sea) */}
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#020617_0%,#0f172a_100%)]" />

      {/* Active gradient shift (subtle, higher-water blues) */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(160deg,#031b3d_0%,#0a2a4d_100%)]"
        initial={false}
        animate={{ opacity: isActive ? 0.95 : 0.0 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />

      {/* Tap shimmer: quick water-like sheen */}
      <motion.div
        key={shimmerKey}
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 0.98, filter: "blur(18px)" }}
        animate={{
          opacity: [0, 0.22, 0],
          scale: [0.98, 1.02, 1.0],
          filter: ["blur(18px)", "blur(10px)", "blur(18px)"]
        }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(60% 50% at 55% 45%, rgba(103,232,249,0.22) 0%, rgba(56,189,248,0.10) 32%, rgba(2,6,23,0) 70%)"
        }}
      />

      {/* Soft glows to enhance glass depth */}
      <div className="absolute -top-24 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-[-140px] left-[-70px] h-[320px] w-[320px] rounded-full bg-sky-500/10 blur-3xl" />

      {/* Grain/noise overlay (cheap via repeating-radial-gradient) */}
      <div className="absolute inset-0 opacity-[0.09] [background-image:repeating-radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.25),rgba(255,255,255,0.0)_2px)]" />
    </div>
  );
}

