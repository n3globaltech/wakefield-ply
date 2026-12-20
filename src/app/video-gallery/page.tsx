import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { VideoPlayer } from "@/components/gallery/VideoPlayer";

export const metadata: Metadata = {
  title: "Video Gallery | Wakefield Plywoods Impex Pvt. Ltd.",
  description: "Watch videos from Wakefield Plywoods, including plywood, Signature and Castillo Rain Gutter features.",
  alternates: { canonical: "/video-gallery" },
};

const videos = [
  { id: "5SMGlT60uC4", title: "#wakefieldply" },
  { id: "IoiFi_DQCcg", title: "Wakefield Ply" },
  { id: "uLIGer5T6bI", title: "Castillo Rain Gutter" },
  { id: "5LmyB7PbD6Y", title: "Wakefield Signature" },
  { id: "HqHQqwjb5VY", title: "Wakefield Plywoods" },
];

export default function VideoGalleryPage() {
  return (
    <>
      <section className="relative flex min-h-[380px] items-end overflow-hidden bg-deep-forest text-pure-white sm:min-h-[460px] lg:min-h-[520px]">
        <Image
          src="/images/hero/interior-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15" />
        <Container className="relative z-10 pb-12 pt-24 sm:pb-16 lg:pb-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Wakefield Plywoods</p>
          <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[60px] lg:text-[76px]">Video Gallery</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Explore Wakefield products and stories through our video collection.
          </p>
        </Container>
      </section>
      <section className="bg-pure-white text-ink" aria-label="Wakefield videos">
        <Container className="py-16 sm:py-20 lg:py-28">
          <h2 className="text-[30px] font-medium tracking-[-0.04em] sm:text-[42px]">Explore the videos</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
            {videos.map((video) => (
              <article key={video.id}>
                <VideoPlayer {...video} />
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
