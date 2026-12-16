import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-warm-white">
      <Container className="py-24 sm:py-32">
        <div className="max-w-xl space-y-5">
          <EyebrowLabel>404 — PAGE NOT FOUND</EyebrowLabel>
          <h1 className="text-[36px] sm:text-[48px] font-semibold tracking-[-0.025em] leading-[1.08] text-ink">
            The Page You Requested Could Not Be Found.
          </h1>
          <p className="text-[16px] leading-[1.6] text-muted">
            The link may have moved or the product route is unavailable. Explore
            our eight product categories or request a quote directly.
          </p>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <Button href="/" variant="primary" withArrow>
              Back to Home
            </Button>
            <Button href="/products" variant="outline">
              Explore Products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
