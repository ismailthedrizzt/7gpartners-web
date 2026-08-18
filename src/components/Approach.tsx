import { site } from "@/content/site";

export function Approach() {
  return (
    <section id="approach" className="border-t border-white/10 bg-ink-soft/40 py-24">
      <div className="container-page">
        <p className="eyebrow">How we work</p>
        <h2 className="section-title mt-4">Diagnose, decide, deliver</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {site.approach.map((phase) => (
            <li
              key={phase.step}
              className="rounded-xl border border-white/10 bg-ink p-6"
            >
              <span className="text-sm font-semibold text-gold">{phase.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {phase.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {phase.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
