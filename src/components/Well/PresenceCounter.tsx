"use client";

import { motion } from "framer-motion";

export default function PresenceCounter({
  show,
  soulsCount
}: {
  show: boolean;
  soulsCount: number;
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="pointer-events-none"
    >
      <div className="mx-auto w-full max-w-[560px] px-2 text-center text-[13px] font-medium text-sky-100/80">
        {soulsCount} souls breathing with you.
      </div>
    </motion.div>
  );
}

