import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { ProductsSection } from "@/components/landing/ProductsSection";
import { HowToSection } from "@/components/landing/HowToSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#07030f] text-white">
      <Navbar />
      <Hero />
      <ProductsSection />
      <HowToSection />
      <Footer />
    </main>
  );
}