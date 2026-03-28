import React, { useState, useEffect, useCallback } from "react";

const BrainFlush = () => {
  const [text, setText] = useState("");
  const [timer, setTimer] = useState(420); // 7 minutes
  const [isFlushed, setIsFlushed] = useState(false);

  const handleFlush = useCallback(() => {
    setText(""); // The Purge
    setIsFlushed(true);
    // Logic to move to the 3-minute "Install" phase follows
  }, []);

  useEffect(() => {
    if (timer > 0 && !isFlushed) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
    if (timer === 0 && !isFlushed) {
      handleFlush();
    }
  }, [timer, isFlushed, handleFlush]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-stone-900 border border-stone-800 rounded-lg">
      {!isFlushed ? (
        <>
          <div className="flex justify-between mb-4 text-stone-500 font-mono">
            <span>PHASE 1: THE PURGE</span>
            <span>
              {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, "0")}
            </span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Dump the gunk here... let it out."
            className="w-full h-64 bg-transparent text-stone-300 opacity-30 focus:opacity-50 outline-none resize-none transition-opacity duration-500"
          />
        </>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center animate-pulse">
          <p className="text-teal-500 text-sm tracking-widest mb-4">
            PHASE 2: INSTALLING TRUTH
          </p>
          <blockquote className="text-center italic text-stone-200 text-xl font-serif">
            &quot;Until you make the unconscious conscious, it will direct your life and you
            will call it fate.&quot;
          </blockquote>
          <p className="mt-4 text-stone-500 text-xs">— Carl Jung</p>
        </div>
      )}
    </div>
  );
};

export default BrainFlush;
