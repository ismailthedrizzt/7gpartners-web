import { site } from "@/content/site";

export function About() {
  return (
    <section id="about" className="border-t border-white/10 bg-ink-soft/40 py-24">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="section-title mt-4">{site.about.title}</h2>
        </div>
        <div>
          {site.about.body.map((paragraph) => (
            <p key={paragraph} className="mb-5 text-slate-300">
              {paragraph}
            </p>
          ))}
          <ul className="mt-4 space-y-3">
            {site.about.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm text-slate-300">
                <span aria-hidden className="text-gold">
                  —
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
