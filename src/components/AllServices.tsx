import { services } from "@/content";

export function AllServices() {
  return (
    <section id="all" className="wrap py-24 lg:py-36" aria-labelledby="all-title">
      <h2 id="all-title" className="display h2">{services.allHeading}</h2>
      <ul className="mt-10 grid gap-x-8 border-t-2 border-brand md:grid-cols-2 lg:mt-14">
        {services.all.map((s) => (
          <li key={s.name} className="border-b border-ink/20 py-5 lg:py-6">
            <h3 className="display h3">{s.name}</h3>
            <p className="mt-1 text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
