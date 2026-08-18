import { site } from "@/content/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_0%,rgba(201,162,39,0.18),transparent_70%)]"
      />
      <div className="container-page relative grid gap-12 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div>
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {site.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">{site.hero.body}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={site.hero.primaryCta.href}
              className="rounded-md bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-light"
            >
              {site.hero.primaryCta.label}
            </a>
            <a
              href={site.hero.secondaryCta.href}
              className="rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
            >
              {site.hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
          {site.stats.map((stat) => (
            <div key={stat.label} className="bg-ink-soft p-6">
              <dt className="text-3xl font-semibold text-gold">{stat.value}</dt>
              <dd className="mt-2 text-sm text-slate-400">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
