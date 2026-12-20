import type { ReactNode } from "react";

export function CollectionHeader({
  title,
  controls,
}: {
  title: string;
  controls?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-5 px-5 pb-12 pt-14 sm:px-7 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
      <div>
        <h1 className="text-[34px] font-medium leading-[1.1] tracking-[-0.04em]">{title}</h1>
      </div>
      {controls && <div className="sm:pt-1">{controls}</div>}
    </header>
  );
}
