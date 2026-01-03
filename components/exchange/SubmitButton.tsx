"use client";

import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  disabled?: boolean;
  loading?: boolean;
  onClick: () => void;
}>;

export function SubmitButton({ disabled, loading, onClick, children }: Props) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      onClick={onClick}
      className={[
        "w-full rounded-2xl px-4 py-3 text-sm font-medium transition",
        "bg-fuchsia-600 hover:bg-fuchsia-500",
        "disabled:cursor-not-allowed disabled:opacity-50",
      ].join(" ")}
    >
      {loading ? "Processing..." : children}
      Exchange
    </button>
  );
}