export function AmountInput({
  value,
  onChange,
  readOnly,
}: {
  value: string;
  onChange: (v: string) => void;
  readOnly?: boolean;
}) {
  return (
    <input
      inputMode="decimal"
      className="w-full bg-transparent text-2xl font-semibold outline-none placeholder:text-white/20"
      value={value}
      readOnly={readOnly}
      onChange={(e) => {
        // мягкая фильтрация
        const v = e.target.value.replace(/[^\d.]/g, "");
        onChange(v);
      }}
      placeholder="0.00"
    />
  );
}