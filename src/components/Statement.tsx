"use client";

import { useRef } from "react";
import { statement } from "@/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Statement() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-word]", {
          color: "#cfbdd6",
          duration: 0.3,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: "[data-text]", start: "top 82%", end: "bottom 52%", scrub: true },
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="wrap py-24 lg:py-36" aria-label="About CLEANIT">
      <p data-text className="display max-w-[21em] text-[clamp(1.9rem,4.2vw,4.25rem)] !leading-[1.08]">
        {statement.text.split(" ").map((w, i) => (
          <span key={i} data-word>{w} </span>
        ))}
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 lg:mt-14">
        <p className="max-w-[26rem] text-[1.125rem] text-ink-soft">{statement.body}</p>
        <a href="#services" className="btn">See what we do</a>
      </div>
    </section>
  );
}
