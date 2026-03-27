"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function LocalWellBadge({
  active,
  cityName
}: {
  active: boolean;
  cityName: string;
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="mx-auto w-full max-w-[560px] px-1"
      style={{ pointerEvents: "none" }}
    >
      <div
        className="organic flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-sky-100 backdrop-blur-xl bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
        aria-hidden={!active}
      >
        <MapPin size={16} className="text-sky-200/70" />
        <span>
          Local Well Active: Sharing space in <span className="text-sky-200">{cityName}</span>.
        </span>
      </div>
    </motion.div>
  );
}

