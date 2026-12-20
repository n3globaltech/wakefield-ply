"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";

export function SaveProductButton({ productName, dark = false }: { productName: string; dark?: boolean }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      aria-label={saved ? `Remove ${productName} from saved products` : `Save ${productName}`}
      aria-pressed={saved}
      onClick={() => setSaved((value) => !value)}
      className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-transparent transition-colors hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 ${dark ? "text-ink focus-visible:outline-ink" : "text-white focus-visible:outline-white"}`}
    >
      <Bookmark className="h-[17px] w-[17px]" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
