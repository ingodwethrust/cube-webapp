import { Container } from "@/components/layout/Container";

const steps = [
  {
    title: "Create Your Account",
    text: "Your account and personal identity are guaranteed safe.",
  },
  {
    title: "Connect Bank Account",
    text: "Connect the bank account to start transactions.",
  },
  {
    title: "Start Build Portfolio",
    text: "Buy and sell popular currencies and keep track of them.",
  },
];

export function HowToSection() {
  return (
    <section id="support" className="mt-16">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-2xl font-semibold">How To Get Started</h2>
            <p className="mt-2 text-sm text-white/60">
              Simple and easy way to start your investment in cryptocurrency
            </p>
            <button className="mt-5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 py-2 text-sm font-semibold hover:opacity-90">
              Get Started
            </button>
          </div>

          <div className="grid gap-4">
            {steps.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="text-sm font-semibold">{s.title}</div>
                <div className="mt-1 text-sm text-white/60">{s.text}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}