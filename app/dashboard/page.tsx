export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Overview</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/60">Transactions</div>
          <div className="mt-2 text-2xl font-semibold">2,048</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/60">Status</div>
          <div className="mt-2 text-2xl font-semibold">Active</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/60">Support</div>
          <div className="mt-2 text-2xl font-semibold">24/7</div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm text-white/60">Next</div>
        <p className="mt-2 text-white/80">
          Here we will plug: profile, KYC, balances, order history, exchange flow, etc.
        </p>
      </div>
    </section>
  );
}