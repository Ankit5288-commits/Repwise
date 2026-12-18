import Link from "next/link";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_65%)]" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <Link className="text-lg font-semibold tracking-tight" href="/">
          Repwise
        </Link>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
          Starter template
        </span>
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">
            A clean place to begin
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
            Build your next idea with a clear foundation.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            This simple Next.js starter is ready for your main project. Replace
            this screen with your product experience and keep the foundation
            focused as you grow.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              className="rounded-full bg-sky-400 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
              href="#next-step"
            >
              Start building
            </a>
            <a
              className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noreferrer"
            >
              Read the Next.js docs
            </a>
          </div>
        </div>

        <div
          id="next-step"
          className="mt-24 grid max-w-4xl gap-4 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
          {[
            ["App Router", "Modern routing and layouts are ready to extend."],
            ["TypeScript", "Safer code with a strong starting point for your team."],
            ["Tailwind CSS", "Fast, responsive styling without a heavy design system."],
          ].map(([title, description]) => (
            <div key={title}>
              <h2 className="font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto w-full max-w-6xl px-6 py-6 text-sm text-slate-500 lg:px-8">
        Edit <code className="text-slate-300">src/app/page.tsx</code> to make
        this screen your own.
      </footer>
    </main>
  );
}
