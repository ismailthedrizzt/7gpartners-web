import { site } from "@/content/site";

export function Sectors() {
  return (
    <section id="sectors" className="border-t border-white/10 py-24">
      <div className="container-page">
        <p className="eyebrow">Where we work</p>
        <h2 className="section-title mt-4">Sectors we know from the inside</h2>
        <ul className="mt-10 flex flex-wrap gap-3">
          {site.sectors.map((sector) => (
            <li
              key={sector}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-300"
            >
              {sector}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
