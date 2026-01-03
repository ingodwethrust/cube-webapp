import Link from "next/link";
import { Container } from "@/components/layout/Container";

const cols = [
  {
    title: "About Us",
    items: ["About", "Careers", "Blog", "Legal & privacy"],
  },
  {
    title: "Services",
    items: ["Applications", "Buy Crypto", "Affiliate", "Institutional Services"],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-black/20">
      <Container className="py-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold">Name of company</div>
            <p className="mt-3 text-sm text-white/60">
              2026 Name of company. All rights reserved
            </p>
            <div className="mt-4 flex gap-3 text-white/60">
              <span className="h-9 w-9 rounded-xl bg-white/5" />
              <span className="h-9 w-9 rounded-xl bg-white/5" />
              <span className="h-9 w-9 rounded-xl bg-white/5" />
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold">{c.title}</div>
              <ul className="mt-4 space-y-2 text-sm text-white/60">
                {c.items.map((it) => (
                  <li key={it}>
                    <Link href="#" className="hover:text-white">
                      {it}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}