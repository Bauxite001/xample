"use client";

import Image from "next/image";
import { useRef } from "react";
import { lastLook } from "@/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function LastLook() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-check]").forEach((li) => {
          gsap
            .timeline({ scrollTrigger: { trigger: li, start: "top 74%", once: true } })
            .from(li.querySelector("path"), { strokeDashoffset: 1, duration: 0.4, ease: "power2.out" }, 0.1)
            .from(li.querySelector("[data-dot]"), { scale: 0.4, duration: 0.6, ease: "back.out(2.6)" }, 0)
            .from(li.querySelector("[data-label]"), { opacity: 0.35, duration: 0.3 }, 0.1);
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="last-look" className="px-[var(--edge)]" aria-labelledby="last-title">
      <div className="grid gap-12 rounded-[var(--radius)] bg-sun px-[calc(var(--gutter)-var(--edge))] py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-7">
          <h2 id="last-title" className="display h2 max-w-[8.5em]">{lastLook.heading}</h2>
          <ul className="mt-10 lg:mt-16">
            {lastLook.checks.map((c) => (
              <li key={c} data-check className="flex items-center gap-5 border-t border-ink/25 py-3.5">
                <span data-dot className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <svg viewBox="0 0 20 20" className="w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" pathLength={1} strokeDasharray={1} />
                  </svg>
                </span>
                <span data-label className="display h3">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[24rem] overflow-hidden rounded-[var(--radius)] lg:col-span-4 lg:col-start-9">
          <Image src={lastLook.image} alt={lastLook.alt} fill sizes="(min-width: 1024px) 34vw, 94vw" className="object-cover object-[78%_60%]" />
        </div>
      </div>
    </section>
  );
}
