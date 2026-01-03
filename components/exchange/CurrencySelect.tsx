"use client";

import * as React from "react";

export type CurrencyOption = {
  code: string;      // "USDT", "USD"
  label: string;     // "Tether", "US Dollar"
  network?: string;  // "TRC20"
};

type Props = {
  label: string;
  value: string;
  onChange: (next: string) => void;

  options?: CurrencyOption[]; // <-- optional
  disabled?: boolean;
  placeholder?: string;
  className?: string;
};

export function CurrencySelect({
  label,
  value,
  onChange,
  options = [],               // <-- дефолт
  disabled = false,
  placeholder = "Select",
  className = "",
}: Props) {
  const isEmpty = options.length === 0;

  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm text-white/70">{label}</span>

      <div className="relative">
        <select
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled || isEmpty}
          className="
            w-full appearance-none rounded-xl border border-white/10
            bg-white/5 px-4 py-3 text-white outline-none
            focus:border-white/20
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          {isEmpty ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}

          {options.map((o) => (
            <option key={o.code + (o.network ?? "")} value={o.code}>
              {o.label}
              {o.network ? ` (${o.network})` : ""}
            </option>
          ))}
        </select>

        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/60">
          ▾
        </span>
      </div>
    </label>
  );
}