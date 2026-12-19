"use client";

import { useState } from "react";
import Link from "next/link";

const sampleFinishes = [
  { name: "Natural", color: "#c7b398" },
  { name: "Oak", color: "#a47d5d" },
  { name: "Walnut", color: "#604638" },
  { name: "Charcoal", color: "#343633" },
];

export function ProductDetailOptions() {
  const [selectedFinish, setSelectedFinish] = useState(sampleFinishes[0]);

  return (
    <div className="divide-y divide-ink/10">
      <fieldset className="space-y-3 px-5 py-5">
        <div className="flex items-center justify-between gap-3">
          <legend className="text-[13px] font-medium text-ink">Surface finish</legend>
          <span className="text-[11px] text-muted">ⓘ</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {sampleFinishes.map((finish) => {
            const selected = selectedFinish.name === finish.name;
            return (
              <button
                key={finish.name}
                type="button"
                aria-label={`Preview ${finish.name} sample finish`}
                aria-pressed={selected}
                onClick={() => setSelectedFinish(finish)}
                className={`aspect-square border p-1.5 transition-colors ${selected ? "border-ink" : "border-transparent hover:border-muted"}`}
              >
                <span className="block h-full w-full" style={{ backgroundColor: finish.color }} />
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <span>{selectedFinish.name}</span>
          <Link href="#product-enquiry" className="text-[10px] font-medium uppercase tracking-[0.06em] underline underline-offset-4">
            Request a sample
          </Link>
        </div>
      </fieldset>

      <div className="px-5 py-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[13px] font-medium text-ink">Material reference</p>
          <span className="text-[11px] text-muted">ⓘ</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-14 w-14 border border-ink/10 bg-[#78513d]" aria-hidden="true" />
          <div>
            <p className="text-[12px] font-medium">Natural wood tone</p>
            <p className="mt-1 text-[10px] leading-relaxed text-muted">Illustrative sample · confirm material options</p>
          </div>
        </div>
      </div>

      <Link href="#product-specifications" className="block px-5 py-4 text-[12px] font-medium transition-colors hover:text-wakefield-green">
        View dimensions &amp; specifications
      </Link>
    </div>
  );
}
