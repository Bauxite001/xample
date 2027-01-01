"use client";

import Image from "next/image";
import { useRef } from "react";
import { rooms } from "@/content";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Cards pile up as you scroll. Each arrives dirty, and scrolling grows the bubble that cleans it. */
export function Rooms() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const ul = list.current!;
        const items = [...ul.children] as HTMLElement[];
        const parts = items.map((li) => ({
          card: li.firstElementChild as HTMLElement,
          dirty: li.querySelector<HTMLElement>("[data-dirty]")!,
          bubble: li.querySelector<HTMLElement>("[data-bubble]")!,
          from: li.dataset.from!.split(",").map(Number),
        }));
        let tops: number[] = [];
        let stick: number[] = [];
        let size = { w: 0, h: 0 };
        const measure = () => {
          // Work out where each card would sit without sticky positioning.
          const start = ul.getBoundingClientRect().top + scrollY;
          const gap = parseFloat(getComputedStyle(ul).rowGap) || 0;
          size = { w: parts[0].card.offsetWidth, h: parts[0].card.offsetHeight };
          tops = items.map((li, i) => start + i * (li.offsetHeight + gap));
          stick = items.map((li) => parseFloat(getComputedStyle(li).top) || 0);
        };
        const ease = gsap.parseEase("power2.in");
        const paint = () => {
          const vh = innerHeight;
          parts.forEach((p, i) => {
            const begin = tops[i] - vh * 0.5;
            const end = tops[i] - stick[i] + vh * 0.22;
            const t = gsap.utils.clamp(0, 1, (scrollY - begin) / (end - begin));
            const x = p.from[0] * size.w;
            const y = p.from[1] * size.h;
            const far = Math.hypot(Math.max(x, size.w - x), Math.max(y, size.h - y));
            const r = (0.1 + 0.9 * ease(t)) * far * 1.04 * Math.min(1, t * 9);
            // A hole in the dirt, exactly under the bubble.
            p.dirty.style.maskImage = t >= 1 ? "linear-gradient(transparent, transparent)" : `radial-gradient(circle at ${x}px ${y}px, transparent ${r - 1}px, #000 ${r}px)`;
            p.bubble.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${(r * 2.04) / 1000})`;
            p.bubble.style.opacity = String(t <= 0 ? 0 : 1 - gsap.utils.clamp(0, 1, (t - 0.88) / 0.1));
            // Cards underneath ease back as the next one lands.
            const over = tops[i + 1] ? gsap.utils.clamp(0, 1, (scrollY - (tops[i + 1] - vh)) / (vh - stick[i])) : 0;
            p.card.style.transform = `scale(${1 - over * 0.06})`;
          });
        };
        measure();
        paint();
        const st = ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: paint, onRefresh: () => { measure(); paint(); } });
        return () => {
          st.kill();
          parts.forEach((p) => {
            p.dirty.style.maskImage = "";
            p.card.style.transform = "";
            p.bubble.style.opacity = "0";
          });
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="rooms" className="pt-28 lg:pt-40" aria-labelledby="rooms-title">
      <div className="wrap text-center">
        <h2 id="rooms-title" className="display h2 mx-auto max-w-[12em]">{rooms.heading}</h2>
        <p className="note mt-4">{rooms.note}</p>
      </div>
      <ul ref={list} className="wrap mt-10 grid gap-[26vh] pb-[14vh] lg:mt-14">
        {rooms.list.map((r, i) => (
          <li key={r.name} data-from={r.from.join(",")} className="sticky" style={{ top: `calc(1.5rem + ${i * 0.9}rem)` }}>
            <article className="on-photo relative h-[min(50rem,82svh)] origin-top overflow-hidden rounded-[var(--radius)] text-white">
              <Image src={r.clean} alt={r.alt} fill sizes="94vw" quality={82} className="object-cover" style={{ objectPosition: r.focus }} />
              <div data-dirty className="absolute inset-0 motion-reduce:hidden" aria-hidden="true">
                <Image src={r.dirty} alt="" fill sizes="94vw" quality={82} className="object-cover" style={{ objectPosition: r.focus }} />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-bubble src="/soap/bubble.webp" alt="" width={1000} height={1000} loading="lazy" className="absolute left-0 top-0 max-w-none opacity-0 will-change-transform" />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(28_4_36/.72),transparent_46%)]" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 p-5 lg:p-8">
                <h3 className="display text-[clamp(3rem,7.5vw,7rem)] !leading-[0.92]">{r.name}</h3>
                <p className="text-[1.125rem]">{r.text}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
