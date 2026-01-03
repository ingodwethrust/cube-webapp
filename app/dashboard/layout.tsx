import type { ReactNode } from "react";
import Link from "next/link";

function Sidebar() {
  return (
    <aside className="hidden md:block md:w-64">
      <div className="sticky top-0 h-screen border-r border-white/10 bg-black/20 p-4">
        <div className="text-lg font-semibold">Dashboard</div>

        <nav className="mt-6 space-y-1 text-sm">
          <Link className="block rounded-xl px-3 py-2 hover:bg-white/5" href="/dashboard">
            Overview
          </Link>
          <Link className="block rounded-xl px-3 py-2 hover:bg-white/5" href="/">
            Back to landing
          </Link>
          <Link className="block rounded-xl px-3 py-2 hover:bg-white/5" href="/auth/login">
            Log out (stub)
          </Link>
        </nav>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-black/10 px-4 py-3">
      <div className="text-sm text-white/70">Welcome back</div>
      <div className="text-sm text-white/80">user@email.com</div>
    </header>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#07030f] text-white">
      <div className="mx-auto flex w-full max-w-6xl">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Topbar />
          <div className="p-4">{children}</div>
        </div>
      </div>
    </main>
  );
}