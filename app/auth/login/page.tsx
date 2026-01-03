import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur">
      <h1 className="text-2xl font-semibold">Login</h1>
      <p className="mt-2 text-sm text-white/70">
        Sign in to access your dashboard.
      </p>

      <form className="mt-6 space-y-4" action="/dashboard">
        <div className="space-y-2">
          <label className="text-sm text-white/80">Email</label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@domain.com"
            className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-white placeholder:text-white/40 outline-none focus:border-white/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-white/80">Password</label>
          <input
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-white placeholder:text-white/40 outline-none focus:border-white/20"
          />
        </div>

        <button
          type="submit"
          className="h-11 w-full rounded-xl bg-fuchsia-600 font-medium hover:bg-fuchsia-500 active:bg-fuchsia-700"
        >
          Continue
        </button>

        <div className="text-center text-sm text-white/70">
          No account?{" "}
          <Link className="text-white underline underline-offset-4" href="/auth/signup">
            Sign up
          </Link>
        </div>
      </form>
    </section>
  );
}