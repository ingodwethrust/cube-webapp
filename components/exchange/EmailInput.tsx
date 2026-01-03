"use client";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function EmailInput({ value, onChange }: Props) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      type="email"
      placeholder="Email"
      className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none placeholder:text-white/30 focus:border-white/20"
      autoComplete="email"
      aria-label="Contact email"
    />
  );
}