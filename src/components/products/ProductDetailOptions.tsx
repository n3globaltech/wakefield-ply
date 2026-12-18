"use client";

import { useState } from "react";

const sampleFinishes = [
  { name: "Natural", color: "#c7b398" },
  { name: "Oak", color: "#a47d5d" },
  { name: "Walnut", color: "#604638" },
  { name: "Charcoal", color: "#343633" },
];

export function ProductDetailOptions() {
  const [selectedFinish, setSelectedFinish] = useState(sampleFinishes[0]);

  return (
    <fieldset className="space-y-3">
      <legend className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
        Sample finish preview
      </legend>
      <div className="flex items-center gap-3">
        {sampleFinishes.map((finish) => {
          const selected = selectedFinish.name === finish.name;
          return (
            <button
              key={finish.name}
              type="button"
              aria-label={`Preview ${finish.name} sample finish`}
              aria-pressed={selected}
              onClick={() => setSelectedFinish(finish)}
              className={`h-8 w-8 border p-1 transition-colors ${selected ? "border-ink" : "border-transparent hover:border-muted"}`}
            >
              <span className="block h-full w-full" style={{ backgroundColor: finish.color }} />
            </button>
          );
        })}
        <span className="ml-1 text-[12px] text-muted">{selectedFinish.name}</span>
      </div>
      <p className="text-[11px] leading-relaxed text-muted">
        Sample finish options are illustrative. Confirm available finishes with our team.
      </p>
    </fieldset>
  );
}
