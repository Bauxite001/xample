import { brand, hero, services } from "@/content";
import { Mark } from "./Mark";

export function Footer() {
  return (
    <footer className="on-photo mx-[var(--edge)] mb-[var(--edge)] rounded-[var(--radius)] bg-brand px-[calc(var(--gutter)-var(--edge))] pb-8 pt-16 text-white lg:pt-24">
      <Mark house className="mx-auto w-[min(44rem,100%)]" />
      <p className="mt-3 text-center text-[clamp(0.95rem,1.7vw,1.5rem)] font-[600]">Domestic and Environmental Services Ltd.</p>
      <p className="display mx-auto mt-14 max-w-[17em] text-center text-[clamp(1.6rem,3vw,2.9rem)] !leading-[1.12] lg:mt-20">
        {hero.lead} <span className="italic text-sun">{hero.word}</span>. {hero.text}
      </p>
      <div className="mt-16 grid gap-10 border-t border-white/35 pt-8 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
        <div>
          <h2 className="font-[650]">Call us</h2>
          <ul className="mt-3">
            {brand.phones.map((p) => (
              <li key={p}><a href={`tel:${p}`} className="inline-block py-1 text-[1.25rem] tabular-nums underline-offset-4 hover:underline">{p}</a></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h2 className="font-[650]">Services</h2>
          <ul className="mt-3 gap-x-8 sm:columns-2">
            {services.all.map((s) => (
              <li key={s.name} className="py-1">{s.name}</li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-[650]">This page</h2>
          <ul className="mt-3">
            {[["Services", "#services"], ["Fumigation", "#fumigation"], ["Everything we do", "#all"], ["Book a cleaning", "#book"]].map(([l, h]) => (
              <li key={h}><a href={h} className="inline-block py-1 underline-offset-4 hover:underline">{l}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-14 text-center text-[0.875rem]">© {new Date().getFullYear()} {brand.legal}</p>
    </footer>
  );
}
