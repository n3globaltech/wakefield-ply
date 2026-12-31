"use client";

import { useEffect, useRef } from "react";
import { LocalVideoCard } from "@/components/gallery/LocalVideoCard";
import { Container } from "@/components/ui/Container";

const highlights = [
  { slug: "lucky-draw-winner", title: "Go Big, Win Big · Lucky Draw Winner" },
  { slug: "go-big-win-big", title: "Go Big and Win Big" },
  { slug: "interior-materials", title: "Everything Your Interior Needs" },
  { slug: "finishing-touches", title: "From Materials to Finishing Touches" },
];

export function VideoHighlights() {
  const reelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reel = reelRef.current;
    const group = reel?.querySelector<HTMLElement>(".video-reel-group");
    if (!reel || !group) return;

    const mobile = window.matchMedia("(width < 1024px), (pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let touching = false;
    let frame = 0;
    let timer = 0;

    function stop() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame = timer = 0;
    }

    const start = () => {
      stop();
      if (!visible || touching || !mobile.matches || reduced.matches ||
          document.hidden || reel.querySelector("dialog[open], button:focus-visible")) return;

      // Use native scrolling for both the animation and swipes so they share a position.
      const width = group.getBoundingClientRect().width;
      if (!width) return;
      let position = reel.scrollLeft;
      const started = performance.now();
      let previous = started;
      const advance = (now: number) => {
        const elapsed = Math.min(64, Math.max(0, now - previous));
        const speed = Math.min(1, Math.max(0, (now - started) / 450));
        previous = now;
        position = (position + width * elapsed * speed / 38000) % width;
        reel.scrollLeft = position;
        frame = requestAnimationFrame(advance);
      };
      frame = requestAnimationFrame(advance);
    };

    const resumeLater = () => {
      stop();
      if (!touching) timer = window.setTimeout(start, 2500);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(reel);
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    reel.addEventListener("touchstart", () => {
      touching = true;
      stop();
    }, options);
    const release = () => {
      touching = false;
      resumeLater();
    };
    reel.addEventListener("touchend", release, options);
    reel.addEventListener("touchcancel", release, options);
    reel.addEventListener("wheel", resumeLater, options);
    reel.addEventListener("scroll", () => {
      // Momentum scrolling can continue after the finger lifts.
      if (timer) resumeLater();
    }, options);
    reel.addEventListener("focusin", resumeLater, options);
    reel.addEventListener("focusout", resumeLater, options);
    reel.addEventListener("close", resumeLater, { ...options, capture: true });
    document.addEventListener("visibilitychange", start, options);
    window.addEventListener("resize", start, options);
    mobile.addEventListener("change", start, options);
    reduced.addEventListener("change", start, options);
    return () => {
      stop();
      listeners.abort();
      observer.disconnect();
    };
  }, []);

  return (
    <section className="video-highlights-section overflow-hidden bg-deep-forest py-14 text-pure-white sm:py-20 lg:py-24" aria-labelledby="video-highlights-heading">
      <Container>
        <h2 id="video-highlights-heading" className="text-[clamp(48px,8vw,120px)] font-black uppercase leading-[0.78] tracking-[-0.075em]">
          A Closer <span className="text-[#77bd9a]">Look</span>
        </h2>
      </Container>
      <div ref={reelRef} className="video-reel mt-8 overflow-hidden sm:mt-12">
        <div className="video-reel-track flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="video-reel-group flex shrink-0 gap-3 pr-3 sm:gap-5 sm:pr-5"
            >
              {highlights.map((video) => (
                <LocalVideoCard key={video.slug} {...video} decorative={copy === 1} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
