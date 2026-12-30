import { brand, closing, services } from "@/content";
import { Mark } from "./Mark";

export function Footer() {
  const contact = [brand.phone, brand.email, brand.area].filter(Boolean);
  return (
    <footer className="wrap border-t border-ink/20 pb-8 pt-20 lg:pt-28">
      <Mark className="mx-auto w-[min(34rem,80%)]" />
      <p className="display mx-auto mt-14 max-w-[14em] text-center text-[clamp(1.9rem,3.6vw,3.5rem)] lg:mt-20">
        {closing[0]} <span className="text-ink-soft">{closing[1]}</span>
      </p>
      <div className="mt-20 grid gap-10 border-t border-ink/20 pt-8 sm:grid-cols-3 lg:mt-28">
        <nav aria-label="Footer">
          <h2 className="font-[600]">This page</h2>
          <ul className="mt-3 text-ink-soft">
            {[["Rooms", "#rooms"], ["Services", "#services"], ["The last look", "#last-look"], ["Book a clean", "#book"]].map(([l, h]) => (
              <li key={h}><a href={h} className="inline-block py-1 underline-offset-4 hover:underline">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-[600]">Cleaning</h2>
          <ul className="mt-3 text-ink-soft">
            {services.list.map((s) => (
              <li key={s.name} className="py-1">{s.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-[600]">Contact</h2>
          <ul className="mt-3 text-ink-soft">
            {contact.length ? contact.map((c) => <li key={c} className="py-1">{c}</li>) : <li className="py-1">Phone, email and area to be confirmed</li>}
          </ul>
        </div>
      </div>
      <p className="note mt-14 text-center">© {new Date().getFullYear()} {brand.name}. Demonstration site with sample words and images.</p>
    </footer>
  );
}
