import React, { useState } from "react";

type ShadowEntry = {
  id: string;
  date: string;
  category: string;
  text: string;
};

const newEntryId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `entry-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const ShadowLog = () => {
  const [entries, setEntries] = useState<ShadowEntry[]>([
    {
      id: "entry-seed",
      date: "2026-03-28",
      category: "Soul",
      text: "Standing in the Middle Lane today. The air in Lower Township is heavy but the Syntax is clear.",
    },
  ]);
  const [currentNote, setCurrentNote] = useState("");

  const saveEntry = () => {
    if (!currentNote.trim()) return;
    const newEntry: ShadowEntry = {
      id: newEntryId(),
      date: new Date().toISOString().split("T")[0],
      category: "Testimony",
      text: currentNote.trim(),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setCurrentNote("");
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-[#0a0a0a] text-stone-300 font-serif">
      <h2 className="text-2xl mb-6 border-b border-stone-800 pb-2 tracking-widest text-stone-500">
        THE SHADOW-LOG
      </h2>

      <textarea
        className="w-full h-40 bg-stone-900/50 p-4 mb-4 border border-stone-800 focus:border-teal-900 outline-none text-stone-200 leading-relaxed"
        placeholder="Record the Testimony... what did the Soul say today?"
        value={currentNote}
        onChange={(e) => setCurrentNote(e.target.value)}
      />

      <button
        onClick={saveEntry}
        className="mb-12 px-8 py-2 bg-stone-800 hover:bg-teal-950 text-stone-400 hover:text-teal-200 transition-all text-xs tracking-[0.2em]"
      >
        COMMIT TO SOUL-LOG
      </button>

      <div className="space-y-8">
        {entries.map((entry) => (
          <div key={entry.id} className="border-l-2 border-stone-800 pl-6 py-2">
            <div className="flex justify-between text-[10px] text-stone-600 mb-2 font-mono uppercase tracking-widest">
              <span>{entry.date}</span>
              <span>{entry.category}</span>
            </div>
            <p className="text-stone-400 leading-relaxed">{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShadowLog;
