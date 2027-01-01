"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/content";
import { Mark } from "./Mark";

const LINKS = [
  ["Services", "#services"],
  ["Fumigation", "#fumigation"],
  ["Everything we do", "#all"],
] as const;

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > innerHeight - 90);
      if (Math.abs(y - last.current) > 5) {
        setHidden(y > last.current && y > 200);
        last.current = y;
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const plain = solid || open;
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-40 focus-within:translate-y-0 ${plain ? "bg-suds text-brand" : "on-photo text-white"} ${hidden && !open ? "-translate-y-full" : ""}`}>
      <div className="wrap grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div>
          <nav aria-label="Main" className="hidden gap-6 xl:gap-8 lg:flex">
            {LINKS.map(([l, h]) => (
              <a key={h} href={h} className="py-2 font-[520] underline-offset-[6px] hover:underline">{l}</a>
            ))}
          </nav>
          <button ref={toggle} type="button" className="-ml-2 min-h-11 cursor-pointer px-2 font-[560] lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <a href="#top" aria-label="CLEANIT, back to top">
          <Mark house className="h-9 lg:h-11" title="" />
        </a>
        <a href="#book" className="btn btn-sun justify-self-end !px-4 lg:!px-6">
          <span className="sm:hidden">Book</span>
          <span className="hidden sm:inline">{hero.cta}</span>
        </a>
      </div>
      <nav id="menu" aria-label="Main" hidden={!open} className="wrap pb-8 pt-2 lg:hidden">
        <ul>
          {LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)} className="display block py-2 text-[2.4rem]">{l}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
