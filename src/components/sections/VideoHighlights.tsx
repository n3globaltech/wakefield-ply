import { LocalVideoCard } from "@/components/gallery/LocalVideoCard";
import { Container } from "@/components/ui/Container";

const highlights = [
  { slug: "lucky-draw-winner", title: "Go Big, Win Big · Lucky Draw Winner" },
  { slug: "go-big-win-big", title: "Go Big and Win Big" },
  { slug: "interior-materials", title: "Everything Your Interior Needs" },
  { slug: "finishing-touches", title: "From Materials to Finishing Touches" },
];

export function VideoHighlights() {
  return (
    <section className="video-highlights-section overflow-hidden bg-deep-forest py-14 text-pure-white sm:py-20 lg:py-24" aria-labelledby="video-highlights-heading">
      <Container>
        <h2 id="video-highlights-heading" className="text-[clamp(48px,8vw,120px)] font-black uppercase leading-[0.78] tracking-[-0.075em]">
          A Closer <span className="text-[#77bd9a]">Look</span>
        </h2>
      </Container>
      <div className="video-reel mt-8 overflow-hidden sm:mt-12">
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
