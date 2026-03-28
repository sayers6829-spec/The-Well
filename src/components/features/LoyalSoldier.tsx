import React, { useState } from "react";

const LoyalSoldier = () => {
  const [egoTasks, setEgoTasks] = useState([
    "Check car metrics",
    "Worry about Forger",
    "Monitor the loop",
  ]);
  const [soulTasks, setSoulTasks] = useState([
    "Write The Wanderer's Testimony",
    "Practice Strategic Inactivity",
  ]);

  const discharge = (index: number) => {
    setEgoTasks((prev) => {
      const task = prev[index];
      if (task !== undefined) {
        console.log(`Honorable Discharge: ${task}. The Soul takes the lead.`);
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-stone-950 rounded-xl border border-stone-800">
      {/* The Soldier Column */}
      <div className="space-y-4">
        <h3 className="text-stone-500 font-mono text-xs uppercase tracking-[0.3em]">
          The Loyal Soldier (Survival)
        </h3>
        {egoTasks.map((task, i) => (
          <div
            key={task}
            className="flex justify-between items-center p-3 bg-stone-900 border border-stone-800 text-stone-400 text-sm"
          >
            <span>{task}</span>
            <button
              onClick={() => discharge(i)}
              className="text-[10px] border border-stone-700 px-2 py-1 hover:bg-stone-800 transition-colors"
            >
              DISCHARGE
            </button>
          </div>
        ))}
      </div>

      {/* The Soul Column */}
      <div className="space-y-4">
        <h3 className="text-teal-600 font-mono text-xs uppercase tracking-[0.3em]">
          The Soul's Calling (Being)
        </h3>
        {soulTasks.map((task) => (
          <div
            key={task}
            className="p-3 bg-teal-900/10 border border-teal-900/30 text-teal-200 text-sm italic"
          >
            {task}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoyalSoldier;
