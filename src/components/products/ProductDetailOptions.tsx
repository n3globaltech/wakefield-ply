"use client";

import Link from "next/link";

const finishColors: Record<string, string> = {
  Grey: "#3d3d3c",
  "Rose Gold": "#c7967d",
};

type ProductDetailOptionsProps = {
  finishes: string[];
  selectedFinishIndex: number;
  onSelectFinish: (index: number) => void;
};

export function ProductDetailOptions({
  finishes,
  selectedFinishIndex,
  onSelectFinish,
}: ProductDetailOptionsProps) {
  return (
    <div className="divide-y divide-ink/10">
      {finishes.length > 0 && (
        <fieldset className="px-5 py-5">
          <legend className="sr-only">Product colour</legend>
          <div className="flex items-center gap-2">
            {finishes.map((finish, index) => {
              const selected = selectedFinishIndex === index;
              return (
                <button
                  key={finish}
                  type="button"
                  aria-label={`Select ${finish}`}
                  aria-pressed={selected}
                  onClick={() => onSelectFinish(index)}
                  title={finish}
                  className={`grid h-8 w-8 place-items-center border transition-colors ${selected ? "border-ink" : "border-transparent hover:border-ink/25"}`}
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 border border-ink/15"
                    style={{ backgroundColor: finishColors[finish] || "#c7b398" }}
                  />
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <Link href="#product-specifications" className="block px-5 py-4 text-[12px] font-medium transition-colors hover:text-wakefield-green">
        View dimensions &amp; specifications
      </Link>
    </div>
  );
}
