import type { Metadata } from "next";
import { FavouritesPageContent } from "@/components/favourites/FavouritesPageContent";

export const metadata: Metadata = {
  title: "Your Favourites | Wakefield",
  description: "Review your saved Wakefield products.",
};

export default function FavouritesPage() {
  return (
    <div className="min-h-[70svh] bg-[#faf7f0]">
      <FavouritesPageContent />
    </div>
  );
}
