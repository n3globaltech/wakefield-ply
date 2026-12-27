import type { ReactNode } from "react";

export function CollectionHeader({
  title,
  controls,
  as = "h1",
}: {
  title: string;
  controls?: ReactNode;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-5 px-5 pb-12 pt-14 sm:px-7 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
      <div>
        <Heading
          className={
            as === "h1"
              ? "text-[clamp(54px,9vw,148px)] font-black uppercase leading-[0.78] tracking-[-0.08em]"
              : "text-[clamp(32px,4.5vw,64px)] font-black uppercase leading-[0.86] tracking-[-0.05em]"
          }
        >
          {title}
        </Heading>
      </div>
      {controls && <div className="sm:pt-1">{controls}</div>}
    </header>
  );
}
