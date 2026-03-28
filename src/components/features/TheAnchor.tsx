import React, { useState, useEffect } from "react";

const TheAnchor = () => {
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Idle">(
    "Idle"
  );
  const [seconds, setSeconds] = useState(0);

  // Logic for the 4-4-6 Emergency Regulator
  const startAnchor = () => {
    setPhase("Inhale");
    setSeconds(4);
  };

  useEffect(() => {
    if (phase === "Idle") return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          if (phase === "Inhale") {
            setPhase("Hold");
            return 4;
          }
          if (phase === "Hold") {
            setPhase("Exhale");
            return 6;
          }
          if (phase === "Exhale") {
            setPhase("Idle");
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-stone-900 rounded-2xl shadow-xl">
      <div
        className={`w-32 h-32 rounded-full border-4 border-teal-500 transition-all duration-[1000ms] 
        ${phase === "Inhale" ? "scale-150 bg-teal-900/20" : ""}
        ${phase === "Hold" ? "scale-150 bg-teal-500/40 shadow-[0_0_20px_rgba(20,184,166,0.6)]" : ""}
        ${phase === "Exhale" ? "scale-100 bg-transparent" : ""}
      `}
      />

      <p className="mt-8 text-xl font-serif text-stone-200 tracking-widest uppercase">
        {phase === "Idle" ? "Ready to Anchor?" : `${phase}: ${seconds}s`}
      </p>

      {phase === "Idle" && (
        <button
          onClick={startAnchor}
          className="mt-4 px-6 py-2 border border-stone-500 text-stone-400 hover:text-teal-400 hover:border-teal-400 transition-colors"
        >
          Begin 4-4-6
        </button>
      )}
    </div>
  );
};

export default TheAnchor;
