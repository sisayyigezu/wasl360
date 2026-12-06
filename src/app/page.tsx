
export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-16">
      <section
        aria-labelledby="page-title"
        className="mx-auto w-full max-w-2xl"
      >
        <div
          aria-hidden="true"
          className="mb-8 h-1 w-12 bg-accent"
        />

        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Liwa · Al Dhafra · UAE
        </p>

        <h1
          id="page-title"
          className="text-5xl font-semibold tracking-tight text-primary sm:text-7xl"
        >
          WASL360
        </h1>

        <h2 className="mt-5 text-2xl font-medium text-primary sm:text-3xl">
          Beyond the Festival.
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Connecting visitor-generated value with lasting
          opportunities for Al Dhafra.
        </p>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-sm text-muted">
            Temporary visitors. Lasting opportunities.
          </p>
        </div>
      </section>
    </main>
  );
}
