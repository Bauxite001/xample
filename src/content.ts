/**
 * Every word and photo on the site. Edit this file to change them.
 * "Sample" is a made-up brand and everything here is demonstration copy.
 */
export const brand = {
  name: "Sample",
  title: "Sample | Home and workplace cleaning",
  description: "A demonstration website for Sample, a cleaning company.",
  /** Leave a line empty and the site says it is to be confirmed. */
  phone: "",
  email: "",
  area: "",
};

export const hero = {
  headline: "Squeaky clean rooms",
  cta: "Book a clean",
  /** The first room is the one inside the opening bubble. The rest arrive dirty and get cleaned. */
  slides: [
    { name: "the lounge", clean: "/rooms/lounge.webp", dirty: "/rooms/lounge-before.webp" },
    { name: "the kitchen", clean: "/rooms/kitchen.webp", dirty: "/rooms/kitchen-before.webp" },
    { name: "the office", clean: "/rooms/office.webp", dirty: "/rooms/office-before.webp" },
    { name: "the living room", clean: "/rooms/living.webp", dirty: "/rooms/living-before.webp" },
  ],
};

export const statement = {
  text: "Most mess is small. A ring around the bath. Crumbs under the toaster. A thumbprint on the good glass. We get all of it, then we do the big stuff.",
  body: "Sample cleans homes and workplaces with hot water, good cloths and plenty of soap.",
};

export const suds = {
  heading: "There's a bath under there",
  hint: "Pop the foam to find it.",
  image: "/rooms/bathroom.webp",
  alt: "A spotless bathroom with a freestanding bath",
};

export const rooms = {
  heading: "Keep scrolling. We'll keep cleaning.",
  note: "Illustrations, not real Sample jobs.",
  list: [
    { name: "Kitchen", text: "Hob, hood, worktops, floor.", clean: "/rooms/kitchen.webp", dirty: "/rooms/kitchen-before.webp", alt: "A kitchen, wiped down and clear", from: [0.3, 0.62], focus: "50% 58%" },
    { name: "Bathroom", text: "Glass, grout, taps, mirrors.", clean: "/rooms/bathroom.webp", dirty: "/rooms/bathroom-before.webp", alt: "A bathroom with clear shower glass", from: [0.22, 0.4], focus: "50% 55%" },
    { name: "Living room", text: "Rugs, windows, everything in between.", clean: "/rooms/living.webp", dirty: "/rooms/living-before.webp", alt: "A tidy living room with a clean rug", from: [0.55, 0.7], focus: "50% 72%" },
    { name: "Office", text: "Desks, partitions, hard floors.", clean: "/rooms/office.webp", dirty: "/rooms/office-before.webp", alt: "An office with spotless glass walls", from: [0.72, 0.45], focus: "50% 50%" },
  ],
};

export const services = {
  heading: "Pick your kind of clean",
  intro: "A little and often, a proper scrub, or a full reset before the keys change hands.",
  note: "Proposed services. Swap in the real ones.",
  list: [
    { name: "Regular clean", text: "Weekly or fortnightly. Kitchens, bathrooms, floors and dusting, so it never builds up.", image: "/rooms/clutter-after.webp", alt: "A clear coffee table on a clean rug" },
    { name: "Deep clean", text: "Inside the oven, behind the taps, along the skirting. For places that have waited a while.", image: "/rooms/grease-after.webp", alt: "A degreased range cooker" },
    { name: "Moving clean", text: "An empty home, cleaned from ceiling to floor before you leave it or before you unpack.", image: "/rooms/smears-after.webp", alt: "Clear floor-to-ceiling windows" },
    { name: "Workplace clean", text: "Desks, meeting rooms and shared kitchens, done before the first person arrives.", image: "/rooms/office.webp", alt: "A clean glass-fronted office" },
  ],
};

export const lastLook = {
  heading: "Before we go, we look again",
  image: "/rooms/bathroom.webp",
  alt: "Clean taps, tiles and glass in a bathroom",
  checks: ["Taps dried", "Mirrors streak-free", "Bins emptied", "Under the sofa", "Tops of doors", "Cushions straight", "Lights off"],
};

export const booking = {
  heading: "What are we cleaning?",
  places: ["A flat", "A house", "An office", "Somewhere else"],
  often: ["Just once", "Every week", "Every two weeks", "Every month"],
};

export const closing = ["Clean is a small thing", "you notice all day."];
