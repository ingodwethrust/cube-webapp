"use client";

import { useMemo, useState } from "react";
import { AmountField } from "@/components/exchange/AmountField";
import { EmailInput } from "@/components/exchange/EmailInput";
import { SubmitButton } from "@/components/exchange/SubmitButton";

type Currency = "USDT" | "USD" | "EUR";

export function ExchangeForm() {
  const [fromAmount, setFromAmount] = useState<string>("0.00");
  const [toAmount, setToAmount] = useState<string>("0.00");
  const [fromCur, setFromCur] = useState<Currency>("USDT");
  const [toCur, setToCur] = useState<Currency>("USD");
  const [email, setEmail] = useState<string>("");

  // заглушка “курса” для UI — потом подключишь реальный
  const rate = useMemo(() => {
    if (fromCur === toCur) return 1;
    if (fromCur === "USDT" && toCur === "USD") return 1;
    if (fromCur === "USD" && toCur === "USDT") return 1;
    if (fromCur === "EUR" && toCur === "USD") return 1.08;
    if (fromCur === "USD" && toCur === "EUR") return 0.92;
    return 1;
  }, [fromCur, toCur]);

  function handleFromChange(v: string) {
    setFromAmount(v);
    const n = Number(v || 0);
    setToAmount((n * rate).toFixed(2));
  }

  function handleSubmit() {
    // пока просто демо
    alert(
      `Proceed:\n${fromAmount} ${fromCur} → ${toAmount} ${toCur}\nEmail: ${email}`
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <AmountField
        label="You Pay"
        amount={fromAmount}
        onAmountChange={handleFromChange}
        currency={fromCur}
        onCurrencyChange={setFromCur}
      />

      <div className="flex items-center justify-center text-white/40">
        <span className="text-sm">⇅</span>
      </div>

      <AmountField
        label="You Get"
        amount={toAmount}
        onAmountChange={(v) => setToAmount(v)}
        currency={toCur}
        onCurrencyChange={setToCur}
        readOnly
      />

      <EmailInput value={email} onChange={setEmail} />

      <SubmitButton />
    </form>
  );
}