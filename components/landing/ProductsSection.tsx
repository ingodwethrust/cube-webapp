import { Container } from "@/components/layout/Container";
import { FeatureCard } from "@/components/landing/FeatureCard";

export function ProductsSection() {
  return (
    <section id="products" className="mt-14">
      <Container>
        <h2 className="text-2xl font-semibold">
          Company Name{" "}
          <span className="text-fuchsia-300">Products</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-white/60">
          Explore sensational features to prepare your best investment in
          cryptocurrency
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <FeatureCard
            title="Payment of wages"
            text="Do you need help paying wages? By cards, current account, cash or cryptocurrencies! We can help you with that!"
          />
          <FeatureCard
            title="Crypto to Crypto Exchange"
            text="Transfer a coin from network to network, or do a direct exchange from coin to coin."
          />
          <FeatureCard
            title="Cash Exchange"
            text="Buy or sell cryptocurrency for cash? Move cash around the world?"
          />
        </div>
      </Container>
    </section>
  );
}