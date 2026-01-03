import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#07030f] text-white">
      <Navbar />
      <div className="mx-auto w-full max-w-md px-4 py-12">{children}</div>
      <Footer />
    </main>
  );
}