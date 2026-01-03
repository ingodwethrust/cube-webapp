export function FeatureCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-base font-semibold">{title}</div>
      <p className="mt-2 text-sm text-white/60">{text}</p>
      <button className="mt-4 text-sm font-semibold text-fuchsia-300 hover:text-fuchsia-200">
        Read more →
      </button>
    </div>
  );
}