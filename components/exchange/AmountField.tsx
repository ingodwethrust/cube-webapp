import { AmountInput } from "@/components/exchange/AmountInput";
import { CurrencySelect } from "@/components/exchange/CurrencySelect";

export function AmountField({
  label,
  amount,
  onAmountChange,
  currency,
  onCurrencyChange,
  readOnly,
}: {
  label: string;
  amount: string;
  onAmountChange: (v: string) => void;
  currency: "USDT" | "USD" | "EUR";
  onCurrencyChange: (c: "USDT" | "USD" | "EUR") => void;
  readOnly?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-2 flex items-center gap-3">
        <AmountInput value={amount} onChange={onAmountChange} readOnly={readOnly} />
        <CurrencySelect value={currency} onChange={onCurrencyChange} />
      </div>
    </div>
  );
}