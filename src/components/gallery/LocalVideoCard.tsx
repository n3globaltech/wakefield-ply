"use client";

import { useEffect, useRef } from "react";
import { Play, X } from "lucide-react";

type LocalVideoCardProps = {
  title: string;
  slug: string;
  decorative?: boolean;
};

export function LocalVideoCard({ title, slug, decorative = false }: LocalVideoCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLButtonElement>(null);
  const previewRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const preview = previewRef.current;
    if (!card || !preview) return;

    const mobile = window.matchMedia("(width < 1024px), (pointer: coarse)");
    let visible = false;
    const syncPlayback = () => {
      if (!visible || document.hidden || dialogRef.current?.open) {
        preview.pause();
        return;
      }
      preview.muted = true;
      void preview.play().catch(() => {
        // Autoplay may be denied on phones. Leave the poster and play button visible.
        if (preview.paused) preview.removeAttribute("data-playing");
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= (mobile.matches ? 0.55 : 0.15);
      syncPlayback();
    }, { threshold: [0.15, 0.55] });
    observer.observe(card);
    const dialog = dialogRef.current;
    dialog?.addEventListener("close", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      dialog?.removeEventListener("close", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      preview.pause();
    };
  }, []);

  function closePlayer() {
    videoRef.current?.pause();
    dialogRef.current?.close();
  }

  function openPlayer() {
    if (!dialogRef.current || !videoRef.current) return;
    previewRef.current?.pause();
    dialogRef.current.showModal();
    videoRef.current.load();
    void videoRef.current.play().catch(() => {});
  }

  return (
    <>
      <button
        ref={cardRef}
        type="button"
        onClick={openPlayer}
        tabIndex={decorative ? -1 : undefined}
        aria-label={`Play ${title}`}
        className="video-reel-card group relative block w-[64vw] max-w-[320px] text-left transition-[transform,opacity] duration-500 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.035] focus-visible:z-10 focus-visible:-translate-y-1.5 focus-visible:scale-[1.035] disabled:cursor-default sm:w-[34vw] lg:w-[25vw]"
      >
        <span
          className="relative flex aspect-[9/13] items-center justify-center overflow-hidden rounded-[10px] bg-soft-stone bg-cover bg-center"
          style={{ backgroundImage: `url(/videos/landing/${slug}.webp)` }}
        >
          <video
            ref={previewRef}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={(event) => event.currentTarget.setAttribute("data-playing", "")}
            onPause={(event) => event.currentTarget.removeAttribute("data-playing")}
            onError={(event) => event.currentTarget.removeAttribute("data-playing")}
            aria-hidden="true"
            tabIndex={-1}
            className="peer pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 data-[playing]:opacity-100"
          >
            <source src={`/videos/landing/${slug}.mp4`} type="video/mp4" />
            <source src={`/videos/landing/${slug}.webm`} type="video/webm" />
          </video>
          <span aria-hidden="true" className="pointer-events-none relative grid size-11 place-items-center rounded-full bg-black/50 text-white peer-data-[playing]:hidden">
            <Play size={20} fill="currentColor" />
          </span>
        </span>
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePlayer();
        }}
        aria-label={title}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(88vw,390px)] max-w-none overflow-hidden rounded-[12px] border border-wakefield-green/20 bg-pure-white p-2 text-ink shadow-[0_24px_90px_rgba(0,0,0,0.3)] backdrop:bg-deep-forest/60 backdrop:backdrop-blur-[10px]"
      >
        <div className="flex min-h-12 items-center justify-between gap-3 rounded-t-[6px] bg-deep-forest px-3 text-pure-white">
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-semibold uppercase leading-none tracking-[0.17em] text-white/65">Wakefield stories</p>
            <p className="mt-1 truncate text-[12px] font-medium leading-tight">{title}</p>
          </div>
          <button type="button" onClick={closePlayer} aria-label="Close video" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <video
          ref={videoRef}
          controls
          poster={`/videos/landing/${slug}.webp`}
          playsInline
          preload="none"
          className="mt-2 block aspect-[9/16] max-h-[calc(90dvh-64px)] w-full rounded-[7px] bg-ink object-contain"
        >
          <source src={`/videos/landing/${slug}.mp4`} type="video/mp4" />
          <source src={`/videos/landing/${slug}.webm`} type="video/webm" />
        </video>
      </dialog>
    </>
  );
}
