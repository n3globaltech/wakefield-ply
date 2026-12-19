import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart/CartPageContent";

export const metadata: Metadata = {
  title: "Your Cart | Wakefield",
  description: "Review selected Wakefield product lines and request a quote.",
};

export default function CartPage() {
  return (
    <div className="min-h-[70svh] bg-[#faf7f0]">
      <CartPageContent />
    </div>
  );
}
