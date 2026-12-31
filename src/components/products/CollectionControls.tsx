"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDownUp, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/types/catalogue";

export type ProductSort = "default" | "name-asc" | "name-desc";

export function sortProducts(products: Product[], sort: ProductSort) {
  if (sort === "default") return products;
  return [...products].sort((a, b) =>
    sort === "name-asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );
}

type CollectionControlsProps = {
  filters: ReactNode;
  filterOnly?: boolean;
  onOpenFilter?: () => void;
  onApply?: () => void;
  activeFilters: number;
  resultCount: number;
  clearFilters: () => void;
  sort: ProductSort;
  setSort: (sort: ProductSort) => void;
  columns: 3 | 5;
  setColumns: (columns: 3 | 5) => void;
};

const sortOptions: { value: ProductSort; label: string }[] = [
  { value: "default", label: "Recommended" },
  { value: "name-asc", label: "Name, A to Z" },
  { value: "name-desc", label: "Name, Z to A" },
];

export function CollectionControls({
  filterOnly, onOpenFilter, onApply, filters, activeFilters, resultCount, clearFilters, sort, setSort, columns, setColumns,
}: CollectionControlsProps) {
  const [panel, setPanel] = useState<"filter" | "sort" | null>(null);

  function openFilter() {
    onOpenFilter?.();
    setPanel("filter");
  }

  return (
    <>
      {filterOnly ? (
        <button type="button" aria-label="Filter products" aria-haspopup="dialog" onClick={openFilter}
          className="relative grid size-11 shrink-0 place-items-center rounded-full border border-border-stone bg-white">
          <SlidersHorizontal size={18} aria-hidden="true" />
          {activeFilters > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-deep-forest px-1.5 text-[11px] text-white">{activeFilters}</span>}
        </button>
      ) : (
        <div className="flex items-center gap-4 sm:gap-5">
          <button type="button" aria-label={onOpenFilter ? "Filter products" : undefined} aria-haspopup="dialog" onClick={openFilter} className="inline-flex cursor-pointer items-center gap-2 py-2 text-[11px] font-semibold uppercase">
            Filter <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            {activeFilters > 0 && <span className="rounded-full bg-ink px-1.5 text-[10px] text-white">{activeFilters}</span>}
          </button>
          <button type="button" aria-haspopup="dialog" onClick={() => setPanel("sort")} className="inline-flex cursor-pointer items-center gap-2 py-2 text-[11px] font-semibold uppercase">
            Sort <ArrowDownUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <div className="hidden items-center gap-1 md:flex" aria-label="Grid view">
            <span className="mr-1 text-[11px] font-semibold uppercase">View</span>
            <button type="button" aria-label="Three column view" aria-pressed={columns === 3} onClick={() => setColumns(3)} className={`cursor-pointer p-1 ${columns === 3 ? "opacity-100" : "opacity-40"}`}>
              <ColumnViewIcon count={3} />
            </button>
            <button type="button" aria-label="Five column view" title="Five column view" aria-pressed={columns === 5} onClick={() => setColumns(5)} className={`cursor-pointer p-1 ${columns === 5 ? "opacity-100" : "opacity-40"}`}>
              <ColumnViewIcon count={5} />
            </button>
          </div>
        </div>
      )}
      {panel && (
        <CollectionDrawer title={panel === "filter" ? "Filter" : "Sort"} onClose={() => setPanel(null)}>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 sm:px-8" data-lenis-prevent>
            {panel === "filter" ? filters : (
              <fieldset className="space-y-1">
                <legend className="sr-only">Sort products</legend>
                {sortOptions.map((option) => (
                  <label key={option.value} className="flex cursor-pointer items-center justify-between border-b border-ink/10 py-4 text-sm">
                    {option.label}
                    <input type="radio" name="product-sort" value={option.value} checked={sort === option.value} onChange={() => setSort(option.value)} className="h-4 w-4 accent-wakefield-green" />
                  </label>
                ))}
              </fieldset>
            )}
          </div>
          <div className="flex items-center gap-4 border-t border-ink/15 px-6 py-5 sm:px-8">
            {panel === "filter" && (
              <button type="button" onClick={clearFilters} className="cursor-pointer text-sm font-semibold underline underline-offset-4">Clear filters</button>
            )}
            <button type="button" onClick={() => { if (panel === "filter") onApply?.(); setPanel(null); }} disabled={Boolean(onOpenFilter && panel === "filter" && !resultCount)}
              className={onOpenFilter && panel === "filter"
                ? "ml-auto min-h-12 cursor-pointer rounded-full bg-deep-forest px-4 text-sm font-semibold text-white disabled:opacity-50"
                : "ml-auto min-h-12 cursor-pointer bg-ink px-6 text-sm font-semibold text-white"}>
              {panel === "filter" ? `Show ${resultCount} product${onOpenFilter && resultCount === 1 ? "" : "s"}` : "Done"}
            </button>
          </div>
        </CollectionDrawer>
      )}
    </>
  );
}

function ColumnViewIcon({ count }: { count: 3 | 5 }) {
  return (
    <svg viewBox="0 0 18 18" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {count === 3 ? (
        <rect x="2" y="2" width="14" height="14" />
      ) : (
        <>
          <rect x="2" y="2" width="5.5" height="14" />
          <rect x="10.5" y="2" width="5.5" height="14" />
        </>
      )}
    </svg>
  );
}

function CollectionDrawer({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="collection-drawer fixed inset-y-0 right-0 left-auto m-0 ml-auto h-[100dvh] max-h-none w-[min(420px,100vw)] max-w-none border-0 bg-[#f5f1ea] p-0 text-ink backdrop:bg-black/35"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-ink/15 px-6 py-5 sm:px-8">
          <h2 className="text-[24px] font-medium tracking-[-0.035em]">{title}</h2>
          <button type="button" autoFocus onClick={onClose} aria-label={`Close ${title.toLowerCase()}`} className="flex h-10 w-10 cursor-pointer items-center justify-center">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function SubcategoryFilter({
  options, selected, onChange,
}: {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  if (!options.length) return null;
  return (
    <fieldset className="space-y-1">
      <legend className="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em]">Subcategories</legend>
      {options.map((option) => (
        <label key={option} className="flex cursor-pointer items-center justify-between gap-3 border-b border-ink/10 py-3 text-sm">
          {option}
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={(event) => onChange(event.target.checked ? [...selected, option] : selected.filter((item) => item !== option))}
            className="h-4 w-4 accent-wakefield-green"
          />
        </label>
      ))}
    </fieldset>
  );
}
