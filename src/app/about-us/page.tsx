import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { AboutEditorialExperience } from "@/components/about/AboutEditorialExperience";

export const metadata: Metadata = {
  title: "About Us | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Learn about Wakefield Plywoods Impex Pvt. Ltd. in Kannur, Kerala, and our work supplying plywood and interior materials since 1991.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <>
      <AboutEditorialExperience />
      <CTASection />
    </>
  );
}
