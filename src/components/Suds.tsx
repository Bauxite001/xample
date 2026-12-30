"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { suds } from "@/content";

type Bubble = { x: number; y: number; r: number; pop: number };

/** A bathroom full of foam. Move, tap or drag to pop it. */
export function Suds() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const refill = useRef<() => void>(() => {});
  const clear = useRef<() => void>(() => {});
  const [left, setLeft] = useState(1);

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = document.createElement("img");
    let bubbles: Bubble[] = [];
    let total = 1;
    let raf = 0;
    let w = 0;
    let h = 0;
    let last: { x: number; y: number } | null = null;
    let touched = false;

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      for (const b of bubbles) {
        const r = b.r * (1 + b.pop * 0.28);
        ctx.globalAlpha = 1 - b.pop;
        ctx.drawImage(img, b.x - r, b.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
    };
    const step = () => {
      let busy = false;
      for (const b of bubbles) {
        if (b.pop > 0) {
          b.pop += 0.13;
          busy = true;
        }
      }
      bubbles = bubbles.filter((b) => b.pop < 1);
      paint();
      if (busy) raf = requestAnimationFrame(step);
      else {
        raf = 0;
        setLeft(bubbles.length / total);
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const fill = () => {
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const unit = Math.max(26, Math.min(w, h) * 0.062);
      bubbles = [];
      // Three layers: a packed base, then bigger bubbles, then a scatter of tiny ones on top.
      for (const [gap, min, max] of [[1.05, 0.95, 1.45], [1.7, 0.8, 1.9], [1.5, 0.25, 0.7]]) {
        const layer: Bubble[] = [];
        for (let y = -unit; y < h + unit; y += unit * gap)
          for (let x = -unit; x < w + unit; x += unit * gap)
            layer.push({ x: x + (Math.random() - 0.5) * unit * 1.1, y: y + (Math.random() - 0.5) * unit * 1.1, r: unit * (min + Math.random() ** 2 * (max - min)), pop: 0 });
        layer.sort(() => Math.random() - 0.5);
        bubbles.push(...layer);
      }
      total = bubbles.length;
      setLeft(1);
      paint();
    };
    const burst = (x: number, y: number, reach: number) => {
      for (const b of bubbles) {
        if (b.pop) continue;
        const d = Math.hypot(b.x - x, b.y - y);
        if (d < reach + b.r * 0.35) b.pop = 0.02 + Math.random() * 0.12;
      }
      kick();
    };
    const reach = () => Math.max(44, Math.min(w, h) * 0.085);
    const move = (e: PointerEvent) => {
      touched = true;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const from = last ?? { x, y };
      const n = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / reach()));
      for (let i = 1; i <= n; i++) burst(from.x + ((x - from.x) * i) / n, from.y + ((y - from.y) * i) / n, reach());
      last = { x, y };
    };
    const leave = () => void (last = null);

    refill.current = () => {
      touched = true;
      fill();
    };
    clear.current = () => {
      touched = true;
      bubbles.forEach((b) => (b.pop = 0.02 + Math.random() * 0.12));
      kick();
    };

    let width = 0;
    const resized = new ResizeObserver(([e]) => {
      if (Math.abs(e.contentRect.width - width) < 2) return;
      width = e.contentRect.width;
      fill();
    });
    // A few pops on arrival show what to do.
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        if (calm) return;
        for (let i = 0; i < 9; i++) timers.push(setTimeout(() => !touched && burst(w * (0.3 + i * 0.045), h * (0.56 - Math.sin(i * 0.55) * 0.14), reach() * 0.8), 350 + i * 110));
      },
      { threshold: 0.55 },
    );
    img.onload = () => {
      resized.observe(el);
      seen.observe(el);
    };
    img.src = "/soap/suds.webp";
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerup", leave);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      resized.disconnect();
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerup", leave);
    };
  }, []);

  const mostlyGone = left < 0.45;
  return (
    <section id="suds" aria-labelledby="suds-title" className="px-[var(--edge)]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 px-[calc(var(--gutter)-var(--edge))]">
        <div>
          <h2 id="suds-title" className="display h2">{suds.heading}</h2>
          <p className="mt-3 text-[1.125rem] text-ink-soft">{suds.hint}</p>
        </div>
        <button type="button" className="btn" onClick={() => (mostlyGone ? refill.current() : clear.current())}>
          {mostlyGone ? "More foam" : "Pop it all"}
        </button>
      </div>
      <div ref={root} className="relative h-[min(46rem,82svh)] touch-pan-y overflow-hidden rounded-[var(--radius)] bg-foam">
        <Image src={suds.image} alt={suds.alt} fill sizes="100vw" quality={82} className="object-cover object-[50%_66%]" />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      </div>
    </section>
  );
}
