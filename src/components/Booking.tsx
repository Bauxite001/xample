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
            <span className="flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-5 peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-sun-deep">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Booking() {
  const [place, setPlace] = useState(booking.places[0]);
  const [kind, setKind] = useState(services.all[0].name);
  const [often, setOften] = useState(booking.often[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [link, setLink] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Enter your name.";
    if (!get("area")) next.area = "Enter your area, so we know where to come.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const lines = [`Hello ${brand.name}, I'd like to book a cleaning.`, "", `Name: ${get("name")}`, `Area: ${get("area")}`, `Service: ${kind}`, `Place: ${place}`, `How often: ${often}`];
    if (get("more")) lines.push(`Details: ${get("more")}`);
    const url = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setLink(url);
    window.open(url, "_blank", "noopener");
  }

  const err = (k: string) => errors[k] && <span id={`${k}-error`} className="mt-2 block text-[#a3203b]">{errors[k]}</span>;
  const field = (k: string) => ({ name: k, className: "input", "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <section id="book" className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-36" aria-labelledby="book-title">
      <div className="lg:col-span-5">
        <h2 id="book-title" className="display h2 max-w-[6.5em]">{booking.heading}</h2>
        <p className="mt-6 max-w-[24rem] text-[1.125rem] text-ink-soft">Call us, or fill this in and it opens as a WhatsApp message, ready for you to send.</p>
        <ul className="mt-8 grid justify-items-start gap-1">
          {brand.phones.map((p) => (
            <li key={p}>
              <a href={`tel:${p}`} className="display inline-block py-1 text-[clamp(1.75rem,3vw,2.75rem)] tabular-nums text-brand underline-offset-8 hover:underline">{p}</a>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-9 lg:col-span-7">
        <Choice legend="What do you need?" name="kind" options={services.all.map((s) => s.name)} value={kind} onChange={setKind} />
        <Choice legend="Where is it?" name="place" options={booking.places} value={place} onChange={setPlace} />
        <Choice legend="How often?" name="often" options={booking.often} value={often} onChange={setOften} />
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="font-[560]">
            Your name
            <input {...field("name")} type="text" autoComplete="name" maxLength={80} />
            {err("name")}
          </label>
          <label className="font-[560]">
            Your area
            <input {...field("area")} type="text" autoComplete="address-level2" maxLength={120} />
            {err("area")}
          </label>
          <label className="font-[560] sm:col-span-2">
            Anything else? (optional)
            <input {...field("more")} type="text" maxLength={300} />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button className="btn !min-h-14 !px-8 text-[1.125rem]">Continue on WhatsApp</button>
          <p role="status" className="min-w-0 flex-1 basis-64">
            {link && (
              <>
                Press send in WhatsApp to finish. Didn’t open?{" "}
                <a href={link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open it here</a>.
              </>
            )}
          </p>
        </div>
      </form>
    </section>
  );
}
