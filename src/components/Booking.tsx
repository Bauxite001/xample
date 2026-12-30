"use client";

import { useState } from "react";
import { booking, brand, services } from "@/content";

function Choice({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 font-[560]">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative cursor-pointer">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer absolute inset-0 cursor-pointer opacity-0" />
            <span className="flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-5 peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-glove-deep">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Booking() {
  const [place, setPlace] = useState(booking.places[0]);
  const [kind, setKind] = useState(services.list[0].name);
  const [often, setOften] = useState(booking.often[2]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(f.get("name")).trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.get("email")).trim())) next.email = "Enter an email address, like name@example.com.";
    setErrors(next);
    // Demo only. Connect this to an inbox, booking tool or database before launch (see README).
    setDone(!Object.keys(next).length);
  }

  const err = (k: string) => errors[k] && <span id={`${k}-error`} className="mt-2 block text-[#a3203b]">{errors[k]}</span>;
  const field = (k: string) => ({ name: k, className: "input", "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <section id="book" className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-40" aria-labelledby="book-title">
      <div className="lg:col-span-5">
        <h2 id="book-title" className="display h2 max-w-[7em]">{booking.heading}</h2>
        <p className="display mt-8 max-w-[15em] text-[clamp(1.5rem,2.2vw,2.1rem)] !leading-[1.2] text-ink-soft" aria-live="polite">
          {place}, {kind.toLowerCase()}, {often.toLowerCase()}.
        </p>
        <dl className="mt-10 grid gap-1 text-ink-soft">
          {([["Phone", brand.phone], ["Email", brand.email], ["Area", brand.area]] as const).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5rem_1fr]">
              <dt>{k}</dt>
              <dd>{v || "To be confirmed"}</dd>
            </div>
          ))}
        </dl>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-9 lg:col-span-7">
        <Choice legend="Where" name="place" options={booking.places} value={place} onChange={setPlace} />
        <Choice legend="What kind" name="kind" options={services.list.map((s) => s.name)} value={kind} onChange={setKind} />
        <Choice legend="How often" name="often" options={booking.often} value={often} onChange={setOften} />
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="font-[560]">
            Your name
            <input {...field("name")} type="text" autoComplete="name" />
            {err("name")}
          </label>
          <label className="font-[560]">
            Email
            <input {...field("email")} type="email" autoComplete="email" />
            {err("email")}
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <button className="btn !min-h-14 !px-8 text-[1.125rem]">Ask for a quote</button>
          <p role="status" className="min-w-0 flex-1 basis-64">{done && "This is a demo site, so nothing was sent."}</p>
        </div>
      </form>
    </section>
  );
}
