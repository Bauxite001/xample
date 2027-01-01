"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { fumigation } from "@/content";

type Bug = { x: number; y: number; a: number; s: number; v: number; walk: number; run: boolean };
type Puff = { x: number; y: number; vx: number; vy: number; r: number; age: number; life: number };

/** Cockroaches wander the kitchen floor until the fog rolls in and they run for it. */
export function Fumigation() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dirty = useRef<HTMLDivElement>(null);
  const press = useRef<() => void>(() => {});
  const [phase, setPhase] = useState<"crawling" | "spraying" | "clear">("crawling");

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d");
    if (!ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let prev = 0;
    let bugs: Bug[] = [];
    let puffs: Puff[] = [];
    let spray = -1; // seconds since the fog started, or -1
    let on = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const fogSprite = document.createElement("canvas");
    fogSprite.width = fogSprite.height = 256;
    const fc = fogSprite.getContext("2d")!;
    const g = fc.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(255,253,255,.6)");
    g.addColorStop(0.5, "rgba(246,238,250,.26)");
    g.addColorStop(1, "rgba(240,228,246,0)");
    fc.fillStyle = g;
    fc.fillRect(0, 0, 256, 256);

    const size = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      w = r.width;
      h = r.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const infest = () => {
      const n = Math.round(Math.min(22, 9 + w / 70));
      bugs = Array.from({ length: n }, () => ({ x: rnd(0.06, 0.94) * w, y: rnd(0.36, 0.94) * h, a: rnd(0, 6.28), s: rnd(0.8, 1.35) * Math.max(0.8, Math.min(1.15, w / 700)), v: rnd(14, 38), walk: rnd(0, 9), run: false }));
      dirty.current!.style.maskImage = "";
      dirty.current!.style.visibility = "visible";
    };

    const drawBug = (b: Bug) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.a);
      ctx.scale(b.s, b.s);
      ctx.fillStyle = "rgba(20,8,4,.28)";
      ctx.beginPath();
      ctx.ellipse(-1, 4, 15, 7, 0, 0, 7);
      ctx.fill();
      ctx.strokeStyle = "#2c1308";
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const swing = Math.sin(b.walk + i * 2.1) * 3.5;
        for (const side of [-1, 1]) {
          const x = 6 - i * 7;
          ctx.beginPath();
          ctx.moveTo(x, side * 4);
          ctx.lineTo(x + (i === 0 ? 5 : -4) + swing * side, side * 10);
          ctx.lineTo(x + (i === 0 ? 9 : -10) + swing * side, side * 14);
          ctx.stroke();
        }
      }
      ctx.lineWidth = 0.9;
      const tw = Math.sin(b.walk * 0.5) * 3;
      ctx.beginPath();
      ctx.moveTo(14, -2);
      ctx.quadraticCurveTo(23, -6 + tw, 31, -10 + tw);
      ctx.moveTo(14, 2);
      ctx.quadraticCurveTo(23, 6 + tw, 31, 9 + tw);
      ctx.stroke();
      const shell = ctx.createLinearGradient(0, -7, 0, 7);
      shell.addColorStop(0, "#8a4a22");
      shell.addColorStop(0.45, "#5d2b12");
      shell.addColorStop(1, "#35160a");
      ctx.fillStyle = shell;
      ctx.beginPath();
      ctx.ellipse(-2, 0, 14, 6.6, 0, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#4a200d";
      ctx.beginPath();
      ctx.ellipse(10, 0, 5.4, 5.2, 0, 0, 7);
      ctx.fill();
      ctx.strokeStyle = "rgba(25,9,3,.7)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(-15, 0);
      ctx.stroke();
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000 || 0);
      prev = now;
      ctx.clearRect(0, 0, w, h);
      const front = spray < 0 ? -1e4 : -0.1 * w + (spray / 2.6) * 1.25 * w;
      if (spray >= 0) {
        spray += dt;
        if (front < w * 1.1) {
          for (let i = 0; i < 3; i++) puffs.push({ x: front - rnd(0, 70), y: rnd(0.25, 1.02) * h, vx: rnd(20, 90), vy: rnd(-26, -2), r: rnd(0.12, 0.24) * Math.max(w, 560), age: 0, life: rnd(1.9, 3.4) });
        }
        const e = front - 0.02 * w;
        dirty.current!.style.maskImage = `linear-gradient(95deg, transparent ${e - 130}px, #000 ${e + 30}px)`;
      }
      for (const b of bugs) {
        if (!b.run && front > b.x - 90) {
          b.run = true;
          b.a = rnd(-0.55, 0.55);
          b.v = rnd(330, 560);
        }
        if (!b.run) {
          b.a += rnd(-1, 1) * 3.4 * dt;
          if (b.x < 20) b.a = rnd(-0.6, 0.6);
          if (b.x > w - 20) b.a = Math.PI + rnd(-0.6, 0.6);
          if (b.y < h * 0.33) b.a = Math.PI / 2 + rnd(-0.6, 0.6);
          if (b.y > h - 16) b.a = -Math.PI / 2 + rnd(-0.6, 0.6);
        } else b.a += rnd(-1, 1) * 5 * dt;
        b.x += Math.cos(b.a) * b.v * dt;
        b.y += Math.sin(b.a) * b.v * dt;
        b.walk += b.v * dt * 0.42;
        drawBug(b);
      }
      bugs = bugs.filter((b) => !b.run || (b.x < w + 50 && b.y > -50 && b.y < h + 50));
      for (const p of puffs) {
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const t = p.age / p.life;
        const r = p.r * (0.55 + t * 0.95);
        ctx.globalAlpha = Math.max(0, Math.min(1, t * 6) * (1 - t));
        ctx.drawImage(fogSprite, p.x - r, p.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      puffs = puffs.filter((p) => p.age < p.life);
      if (spray > 2.7 && !puffs.length && !bugs.length) {
        spray = -1;
        dirty.current!.style.visibility = "hidden";
        setPhase("clear");
        raf = 0;
        return;
      }
      raf = on ? requestAnimationFrame(frame) : 0;
    };
    const run = () => {
      if (raf || !on) return;
      prev = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      clearTimeout(timer);
      if (spray >= 0) return;
      if (!bugs.length) infest();
      spray = 0;
      setPhase("spraying");
      run();
    };
    press.current = () => {
      if (spray >= 0) return;
      if (bugs.length) return start();
      infest();
      setPhase("crawling");
      run();
    };

    size();
    infest();
    let auto = true;
    const seen = new IntersectionObserver(
      ([e]) => {
        on = e.intersectionRatio > 0.05;
        if (on && (bugs.length || puffs.length)) run();
        if (auto && e.intersectionRatio > 0.6) {
          auto = false;
          timer = setTimeout(start, 1900);
        }
      },
      { threshold: [0, 0.06, 0.62] },
    );
    seen.observe(el);
    const resized = new ResizeObserver(() => {
      if (Math.abs(el.clientWidth - w) > 2) {
        size();
        if (spray < 0 && bugs.length) infest();
      }
    });
    resized.observe(el);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      seen.disconnect();
      resized.disconnect();
    };
  }, []);

  return (
    <section id="fumigation" className="px-[var(--edge)]" aria-labelledby="fum-title">
      <div className="on-photo grid overflow-hidden rounded-[var(--radius)] bg-brand text-white lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-12 px-[calc(var(--gutter)-var(--edge))] py-12 lg:col-span-5 lg:py-14">
          <div>
            <h2 id="fum-title" className="display text-[clamp(2.3rem,4.3vw,4.25rem)]">{fumigation.heading}</h2>
            <p className="mt-6 max-w-[27rem] text-[1.125rem] lg:text-[1.1875rem]">{fumigation.text}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#book" className="btn btn-sun">Book fumigation</a>
            <button type="button" disabled={phase === "spraying"} onClick={() => press.current()} className="min-h-11 cursor-pointer font-[600] underline underline-offset-4 disabled:cursor-default disabled:no-underline motion-reduce:hidden">
              {phase === "crawling" ? "Spray them now" : phase === "spraying" ? "Spraying" : "Let them back in"}
            </button>
          </div>
        </div>
        <div ref={root} className="relative aspect-[1/0.95] lg:col-span-7 lg:aspect-auto lg:min-h-[40rem]">
          <Image src={fumigation.after} alt={fumigation.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-[50%_100%]" />
          <div ref={dirty} className="absolute inset-0 motion-reduce:hidden" aria-hidden="true">
            <Image src={fumigation.before} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-[50%_100%]" />
          </div>
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        </div>
      </div>
    </section>
  );
}
