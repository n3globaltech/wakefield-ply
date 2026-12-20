"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

export function VideoPlayer({ id, title }: { id: string; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [playing]);

  const openPlayer = () => {
    dialogRef.current?.showModal();
    setPlaying(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={openPlayer}
        aria-label={`Play ${title}`}
        className="group block w-full text-left focus-visible:outline-offset-4"
      >
        <span
          className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-soft-stone bg-cover bg-center"
          style={{ backgroundImage: `url(https://img.youtube.com/vi/${id}/hqdefault.jpg)` }}
        >
          <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-pure-white text-ink transition-transform group-hover:scale-110 sm:h-16 sm:w-16">
            <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
          </span>
        </span>
        <span className="mt-4 block text-[20px] font-semibold tracking-[-0.025em] text-ink sm:text-[22px]">
          {title}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setPlaying(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        aria-label={`Video player for ${title}`}
        className="fixed inset-0 m-auto max-h-[94dvh] w-[min(92vw,1200px,calc(80dvh*16/9))] max-w-none overflow-auto border-0 bg-ink p-0 text-pure-white backdrop:bg-black/80"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="text-sm font-medium sm:text-base">{title}</p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close video"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {playing && (
          <iframe
            className="block aspect-video w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </dialog>
    </>
  );
}
