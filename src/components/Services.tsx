import Image from "next/image";
import { services } from "@/content";

/** The intro stays put on the left while the panels slide over each other, headers showing. */
export function Services() {
  return (
    <section id="services" className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-40" aria-labelledby="services-title">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <h2 id="services-title" className="display h2 max-w-[8em]">{services.heading}</h2>
          <p className="mt-6 max-w-[24rem] text-[1.1875rem] text-ink-soft">{services.intro}</p>
          <p className="note mt-6">{services.note}</p>
        </div>
      </div>
      <ul className="grid gap-5 lg:col-span-7">
        {services.list.map((s, i) => (
          <li key={s.name} className="overflow-hidden rounded-[var(--radius)] bg-white lg:sticky" style={{ top: `calc(5.75rem + ${i} * 4.6rem)` }}>
            <h3 className="display h3 flex h-[4.6rem] items-center gap-4 border-t border-foam px-5 lg:px-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/soap/bubble.webp" alt="" width={38} height={38} loading="lazy" />
              {s.name}
            </h3>
            <div className="grid sm:grid-cols-2">
              <p className="px-5 pb-6 text-[1.0625rem] text-ink-soft sm:self-end lg:px-7 lg:pb-7">{s.text}</p>
              <div className="relative aspect-[4/3] sm:aspect-[1/0.92]">
                <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
