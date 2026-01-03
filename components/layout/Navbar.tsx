import Link from "next/link";
import { Container } from "@/components/layout/Container";

const nav = [
  { label: "Home", href: "#home" },
  { label: "Businesses", href: "#products" },
  { label: "Support", href: "#support" },
  { label: "Legal", href: "#legal" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#07030f]/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-fuchsia-500/80 to-violet-500/80" />
          <span className="text-sm font-semibold tracking-wide">Хуйкин обмен</span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="text-sm text-white/70 hover:text-white"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#login"
            className="hidden rounded-xl px-4 py-2 text-sm text-white/70 hover:text-white md:inline-flex"
          >
            Login
          </Link>
          <Link
            href="#signup"
            className="inline-flex rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-4 py-2 text-sm font-semibold hover:opacity-90"
          >
            Sign Up
          </Link>
        </div>
      </Container>
    </header>
  );
}