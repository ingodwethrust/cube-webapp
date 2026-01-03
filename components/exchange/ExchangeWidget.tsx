import { ExchangeTabs } from "@/components/exchange/ExchangeTabs";
import { ExchangeForm } from "@/components/exchange/ExchangeForm";

export function ExchangeWidget() {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-5 shadow-[0_0_80px_rgba(168,85,247,0.12)]">
      <ExchangeTabs />
      <div className="mt-4">
        <ExchangeForm />
      </div>
    </div>
  );
}