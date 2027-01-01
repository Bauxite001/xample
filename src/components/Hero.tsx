"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { brand, hero } from "@/content";
import { BubbleGL, type BubbleState } from "./bubble-gl";
import { LETTERS, MARK } from "./wordmark-paths";

const DWELL = 3.6; // seconds a clean room is shown before the next dirty one
const DIRT = 1.5; // seconds a dirty room is shown before its bubble

/** The yellow brush stroke from the flyer. */
function Swoosh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 46" className={className} fill="currentColor" aria-hidden="true">
      <path d="M2 40C-2 33 8 25 34 19 98 5 214-5 316 9c5 1 5 5 0 5C214 9 112 17 26 41c-11 3-20 4-24-1Z" />
    </svg>
  );
}

export function Hero() {
  const card = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const mark = useRef<SVGSVGElement>(null);
  const loop = useRef<gsap.core.Timeline | null>(null);
  const stopped = useRef(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState({ name: hero.slides[0].name, clean: true });

  useEffect(() => {
    const html = document.documentElement;
    const reveal = () => {
      html.classList.remove("opening");
      setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return reveal();

    let gl: BubbleGL;
    try {
      gl = new BubbleGL(canvas.current!);
    } catch {
      return reveal(); // no WebGL: the hero photo simply stays
    }
    (window as { __bubble?: boolean }).__bubble = true;

    const s: BubbleState = { x: 0, y: 0, r: 0, wobble: 0, full: 0, pop: 0, mix: 0 };
    let dead = false;
    let visible = true;
    let current = 0;
    let intro: gsap.core.Timeline | null = null;
    const draw = (t: number) => gl.draw(s, t);
    const box = () => ({ w: canvas.current!.clientWidth, h: canvas.current!.clientHeight });

    /** Grow the bubble until we are inside it, then pop it. Shared by the opening and every slide. */
    const swell = (tl: gsap.core.Timeline, at: number, grow: number) => {
      tl.to(s, { r: () => gl.coverRadius(s.x, s.y), duration: grow, ease: "power3.in" }, at)
        .to(s, { full: 1, duration: grow * 0.62, ease: "sine.in" }, at + grow * 0.38)
        .to(s, { wobble: 0.012, duration: grow * 0.5 }, at + grow * 0.3)
        .add(() => {
          const { w, h } = box();
          gl.popAt = [w * gsap.utils.random(0.36, 0.64), h * gsap.utils.random(0.34, 0.56)];
        }, at + grow)
        .to(s, { pop: 1, duration: 0.62, ease: "power1.out" }, at + grow + 0.1);
      return at + grow + 0.1;
    };

    const settle = () => {
      gl.popAt = null;
      gl.draw(s, 0);
      gsap.ticker.remove(draw);
    };

    const next = async () => {
      if (dead) return;
      const index = (current + 1) % hero.slides.length;
      const slide = hero.slides[index];
      const [before, dirty, clean] = await Promise.all([gl.room(hero.slides[current].clean), gl.room(slide.dirty), gl.room(slide.clean)]).catch(() => []);
      if (dead || !before) return;
      const tl = gsap.timeline({ delay: DWELL, paused: stopped.current || !visible });
      loop.current = tl;
      tl.add(() => {
        const { w, h } = box();
        Object.assign(s, { x: w * gsap.utils.random(0.25, 0.75), y: h * gsap.utils.random(0.3, 0.6), r: 0, wobble: 0.05, full: 0, pop: 0, mix: 0 });
        gl.use("prev", before);
        gl.use("dirty", dirty);
        gl.use("clean", clean);
        gsap.ticker.add(draw);
      });
      tl.to(s, { mix: 1, duration: 0.7, ease: "none" }, 0.01);
      tl.add(() => setStatus({ name: slide.name, clean: false }), 0.4);
      tl.to(s, { r: () => Math.min(box().w, box().h) * 0.17, duration: 0.95, ease: "back.out(1.6)" }, DIRT);
      const popped = swell(tl, DIRT + 1.05, 1.15);
      tl.add(() => setStatus({ name: slide.name, clean: true }), popped);
      tl.add(() => {
        current = index;
        settle();
        next();
      });
    };

    const opening = () => {
      const svg = mark.current!;
      const letters = svg.querySelectorAll("path");
      const [left, right] = svg.querySelectorAll("[data-half]");
      const boxed = card.current!.getBoundingClientRect();
      const r = svg.getBoundingClientRect();
      const unit = r.width / MARK.width;
      const radius = Math.min(MARK.xHeight * unit * 0.8, boxed.width * 0.13);
      s.x = r.left - boxed.left + MARK.split * unit;
      s.y = r.top - boxed.top + (-MARK.top - MARK.xHeight / 2) * unit;
      // CLEAN and IT open by the same amount each side, so the whole name stays centred.
      const gap = (radius + 0.09 * MARK.xHeight * unit) / unit;
      gsap.set(letters, { y: MARK.height * 1.08 });
      svg.dataset.ready = "true";
      gsap.ticker.add(draw);

      intro = gsap.timeline({ delay: 0.15, onComplete: () => { settle(); next(); } });
      intro
        .to(letters, { y: 0, duration: 0.95, ease: "power4.out", stagger: 0.055 }, 0)
        .to(left, { x: -gap, duration: 1.0, ease: "back.out(1.5)" }, 1.15)
        .to(right, { x: gap, duration: 1.0, ease: "back.out(1.5)" }, 1.15)
        .to(s, { r: radius, duration: 1.0, ease: "back.out(1.9)" }, 1.18)
        .fromTo(s, { wobble: 0.11 }, { wobble: 0.028, duration: 1.3, ease: "power2.out" }, 1.18);
      const popped = swell(intro, 2.75, 1.2);
      // The letters are nudged outwards as the bubble pushes past them.
      intro.to(left, { x: `-=${(boxed.width * 0.2) / unit}`, duration: 1, ease: "power3.in" }, 2.8);
      intro.to(right, { x: `+=${(boxed.width * 0.2) / unit}`, duration: 1, ease: "power3.in" }, 2.8);
      intro.add(reveal, popped + 0.12);
    };

    const onResize = () => {
      gl.resize();
      if (s.pop === 1) gl.draw({ ...s, r: 1e5 }, 0);
    };
    window.addEventListener("resize", onResize);
    // A tap, key or scroll during the opening jumps to the pop.
    const hurry = () => {
      if (intro && html.classList.contains("opening")) intro.timeScale(3);
    };
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, hurry, { passive: true }));

    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!loop.current) return;
      if (visible && !stopped.current) loop.current.play();
      else loop.current.pause();
    });
    seen.observe(card.current!);

    gl.room(hero.slides[0].clean)
      .then((room) => {
        if (dead) return;
        gl.use("clean", room);
        if (html.classList.contains("opening")) {
          scrollTo(0, 0);
          opening();
        } else {
          Object.assign(s, { r: 1e5, full: 1, pop: 1 });
          settle();
          next();
        }
      })
      .catch(reveal);

    return () => {
      dead = true;
      intro?.kill();
      loop.current?.kill();
      gsap.ticker.remove(draw);
      seen.disconnect();
      window.removeEventListener("resize", onResize);
      events.forEach((e) => window.removeEventListener(e, hurry));
    };
  }, []);

  const toggle = () => {
    stopped.current = !stopped.current;
    setPaused(stopped.current);
    if (stopped.current) loop.current?.pause();
    else loop.current?.play();
  };

  return (
    <section id="top" className="hero">
      <div ref={card} className="hero-card on-photo">
        <Image src={hero.slides[0].clean} alt="A spotless room" fill priority sizes="100vw" quality={82} className="hero-photo object-cover" />
        <svg ref={mark} viewBox={`0 ${MARK.top} ${MARK.width} ${MARK.height}`} className="hero-mark" fill="var(--color-brand)" aria-hidden="true">
          <defs>
            <clipPath id="letter-line">
              <rect x={-20000} y={MARK.top - 20} width={44000} height={MARK.height + 40} />
            </clipPath>
          </defs>
          <g clipPath="url(#letter-line)">
            <g data-half>{LETTERS.slice(0, 5).map((d, i) => <path key={i} d={d} />)}</g>
            <g data-half>{LETTERS.slice(5).map((d, i) => <path key={i} d={d} />)}</g>
          </g>
        </svg>
        <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
        <div className="hero-ui absolute inset-0 bg-[linear-gradient(to_top,rgb(28_4_36/.8),rgb(28_4_36/.5)_42%,transparent_74%,transparent_80%,rgb(28_4_36/.42))]" aria-hidden="true" />
        <div className="hero-ui absolute inset-x-0 bottom-0 px-[calc(var(--gutter)-var(--edge))] pb-4 text-white lg:pb-5">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[auto_minmax(0,25rem)] lg:items-end lg:justify-between">
            <h1 className="display !leading-[0.95]">
              <span className="block text-[clamp(1.9rem,5vw,4.75rem)]">{hero.lead}</span>
              <span className="relative inline-block text-[clamp(5.2rem,15.5vw,15rem)] font-[850] italic !leading-[0.92] tracking-[-0.03em] pb-[0.03em] mb-[0.1em] [margin-left:-0.04em]">
                {hero.word}
                <Swoosh className="absolute -bottom-[0.17em] left-[6%] w-[74%] text-sun" />
              </span>
            </h1>
            <div className="max-lg:mt-2">
              <p className="display text-[clamp(1.6rem,2.7vw,2.6rem)] font-[800] italic text-sun">{hero.reply}</p>
              <p className="mt-2 max-w-[24rem] text-[1.0625rem] leading-snug lg:text-[1.1875rem]">{hero.text}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href="#book" className="btn btn-sun">{hero.cta} today</a>
                <a href={`tel:${brand.phones[0]}`} className="inline-flex min-h-11 items-center font-[640] underline underline-offset-4">Call {brand.phones[0]}</a>
              </div>
            </div>
          </div>
          <div className="mt-6 flex min-h-12 items-center justify-between gap-4 border-t border-white/45 pt-4 lg:mt-7">
            <p>
              {status.clean ? "All clean: " : "Now cleaning: "}
              {status.name}
            </p>
            <button type="button" onClick={toggle} className="min-h-11 cursor-pointer underline underline-offset-4 motion-reduce:hidden">
              {paused ? "Resume cleaning" : "Pause cleaning"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
