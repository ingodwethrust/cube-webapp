"use client";

import { Container } from "@/components/layout/Container";
import { TrustBar } from "@/components/landing/TrustBar";
import { FeatureCard } from "@/components/landing/FeatureCard";
import { ExchangeWidget } from "@/components/exchange/ExchangeWidget";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-12 sm:py-16">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-140px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-fuchsia-600/25 blur-[90px]" />
        <div className="absolute left-[10%] top-[180px] h-[260px] w-[260px] rounded-full bg-indigo-500/20 blur-[90px]" />
      </div>

      <Container className="space-y-10">
        <TrustBar />

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">
              Transfer and Exchange Money{" "}
              <span className="text-fuchsia-400">With Easy</span>
            </h1>

            <div className="grid gap-4 sm:grid-cols-3">
              <FeatureCard
                title="Best Rates"
                description="Experience the best rates guaranteed for our clients."
              />
              <FeatureCard
                title="USD, EUR, and More!"
                description="Flexible payment options: cards & SEPA transfers."
              />
              <FeatureCard
                title="Support 24/7"
                description="Our team is ready to assist you anytime."
              />
            </div>
          </div>

          <div className="lg:pt-8">
            <ExchangeWidget />
          </div>
        </div>
      </Container>
    </section>
  );
}