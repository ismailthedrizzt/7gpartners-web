import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-page flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <nav className="flex flex-wrap gap-6">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
