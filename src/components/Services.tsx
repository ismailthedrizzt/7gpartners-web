import { site } from "@/content/site";

export function Services() {
  return (
    <section id="services" className="border-t border-white/10 py-24">
      <div className="container-page">
        <p className="eyebrow">What we do</p>
        <h2 className="section-title mt-4">
          Six practices, one accountable team
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border border-white/10 bg-ink-soft p-6 transition hover:border-gold/60"
            >
              <h3 className="text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {service.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
