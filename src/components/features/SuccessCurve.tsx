import React from "react";

const SuccessCurve = ({ logs }: { logs: number[] }) => {
  // logs is an array of 1s (disciplines) and 0s (errors)
  const generatePath = (type: "success" | "failure") => {
    if (logs.length === 0) return "";

    let value = 100; // Starting point (baseline)
    const step = 400 / logs.length;
    const xs: number[] = [];
    const rawY: number[] = [];

    for (let i = 0; i < logs.length; i++) {
      const point = logs[i];
      const multiplier = type === "success" ? 1.05 : 0.95;
      if (point === (type === "success" ? 1 : 0)) {
        value *= multiplier;
      }
      xs.push(i * step);
      rawY.push(200 - value);
    }

    const minR = Math.min(...rawY);
    const maxR = Math.max(...rawY);
    const padTop = 8;
    const padBottom = 12;
    const yTop = padTop;
    const yBottom = 200 - padBottom;
    const band = yBottom - yTop;

    return xs
      .map((x, i) => {
        let y: number;
        if (maxR === minR) {
          y = (yTop + yBottom) / 2;
        } else {
          const t = (rawY[i] - minR) / (maxR - minR);
          y = yTop + t * band;
        }
        return `${x},${y}`;
      })
      .join(" ");
  };

  return (
    <div className="p-6 bg-stone-900 border border-stone-800 rounded-lg shadow-2xl">
      <h3 className="text-stone-400 font-serif tracking-widest uppercase mb-6">
        The Slight Edge Monitor
      </h3>
      <svg viewBox="0 0 400 200" className="w-full h-48 overflow-visible">
        {/* Success Curve (Teal) */}
        <polyline
          fill="none"
          stroke="#14b8a6"
          strokeWidth="3"
          strokeLinecap="round"
          points={generatePath("success")}
          className="drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]"
        />
        {/* Failure Curve (Subtle Stone) */}
        <polyline
          fill="none"
          stroke="#44403c"
          strokeWidth="1"
          strokeDasharray="4"
          points={generatePath("failure")}
        />
      </svg>
      <div className="mt-4 flex justify-between text-[10px] text-stone-500 uppercase tracking-tighter">
        <span>The Morning (Ego)</span>
        <span>The Afternoon (Soul)</span>
      </div>
    </div>
  );
};

export default SuccessCurve;
