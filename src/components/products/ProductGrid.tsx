import type { Product } from "@/types/catalogue";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  columns?: 3 | 4;
  emptyMessage?: string;
  fullWidth?: boolean;
  hideAfterOnMobile?: number;
};

export function ProductGrid({
  products,
  columns = 3,
  emptyMessage = "No matching products were found.",
  fullWidth = false,
  hideAfterOnMobile,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-[4px] border border-border-stone bg-pure-white p-8 text-center">
        <p className="text-[16px] text-muted">{emptyMessage}</p>
      </div>
    );
  }

  const gridCols =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div
      className={`${fullWidth ? "relative left-1/2 w-screen -translate-x-1/2 px-3 sm:px-8 lg:px-14" : "w-full"} grid gap-2 ${gridCols}`}
    >
      {products.map((product, index) => (
        <div
          key={product.id}
          className={
            hideAfterOnMobile !== undefined && index >= hideAfterOnMobile
              ? "hidden sm:block"
              : undefined
          }
        >
          <ProductCard product={product} compactThreeColumn={columns === 3} />
        </div>
      ))}
    </div>
  );
}
