"use client";

import { motion } from "framer-motion";

export default function EnterSilenceButton({
  entered,
  onClick
}: {
  entered: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.99 }}
      className="organic w-full max-w-[420px] px-5 py-4 text-center text-base font-semibold tracking-wide text-slate-50 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-xl bg-white/5"
      aria-label={entered ? "At the Well" : "Enter the Silence"}
    >
      <span className="block">
        {entered ? "At the Well." : "Enter the Silence"}
      </span>
      <span className="mt-1 block text-[12px] font-medium text-sky-200/70">
        {entered ? "Breath in. Presence out." : "One quiet moment, together."}
      </span>
    </motion.button>
  );
}

