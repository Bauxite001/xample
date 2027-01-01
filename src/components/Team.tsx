import Image from "next/image";
import { brand, team } from "@/content";

export function Team() {
  return (
    <section id="team" className="px-[var(--edge)]" aria-labelledby="team-title">
      <div className="on-photo grid overflow-hidden rounded-[var(--radius)] bg-brand text-white lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-14 px-[calc(var(--gutter)-var(--edge))] py-12 lg:col-span-7 lg:py-16">
          <h2 id="team-title" className="display text-[clamp(3.6rem,10vw,10rem)] font-[850] italic !leading-[0.9]">{team.heading}</h2>
          <div>
            <p className="max-w-[27rem] text-[1.25rem] leading-snug lg:text-[1.5rem]">{team.text}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {brand.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p}`} className="btn btn-sun !min-h-14 !px-7 text-[1.1875rem] tabular-nums">Call {p}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative aspect-[1/1.15] lg:col-span-5 lg:aspect-auto lg:min-h-[46rem]">
          <Image src={team.image} alt={team.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[50%_18%]" />
        </div>
      </div>
      <div className="h-24 lg:h-36" />
    </section>
  );
}
