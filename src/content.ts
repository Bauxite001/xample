/** Every word, number and photo on the site. Edit this file to change them. */
export const brand = {
  name: "CLEANIT",
  legal: "CLEANIT Domestic and Environmental Services Ltd.",
  title: "CLEANIT | Home, office and industrial cleaning, fumigation",
  description: "CLEANIT Domestic and Environmental Services Ltd. Home, office and industrial cleaning, fumigation and more. Call 07035000134 or 09061697119.",
  phones: ["07035000134", "09061697119"],
  /** Quote requests open WhatsApp to this number. International format, no plus sign. */
  whatsapp: "2347035000134",
};

export const hero = {
  lead: "A cleaner called",
  word: "‘STAY’",
  reply: "That’s us!",
  text: "Steady showing up and standing by you in your time of need.",
  cta: "Book a cleaning",
  /** The first room is the one inside the opening bubble. The rest arrive dirty and get cleaned. */
  slides: [
    { name: "the living room", clean: "/rooms/lounge.webp", dirty: "/rooms/lounge-before.webp" },
    { name: "the kitchen", clean: "/rooms/kitchen.webp", dirty: "/rooms/kitchen-before.webp" },
    { name: "the office", clean: "/rooms/office.webp", dirty: "/rooms/office-before.webp" },
    { name: "the family room", clean: "/rooms/living.webp", dirty: "/rooms/living-before.webp" },
  ],
};

export const statement = {
  text: "Dust comes back. Grease comes back. Pests come back. So we stay: in homes, offices, factories and compounds, until the place is clean.",
  body: "CLEANIT Domestic and Environmental Services handles everyday cleaning and the heavy jobs too.",
};

export const team = {
  heading: "That’s us!",
  text: "Look for the purple shirts. When you call, we show up, and we stand by you until the work is done.",
  image: "/rooms/team.webp",
  alt: "Two smiling CLEANIT cleaners in purple uniform shirts, arms folded",
};

export const suds = {
  heading: "There’s a bath under there",
  hint: "Pop the foam to find it.",
  image: "/rooms/bathroom.webp",
  alt: "A spotless bathroom with a freestanding bath",
};

export const rooms = {
  heading: "Keep scrolling. We’ll keep cleaning.",
  note: "Pictures are for illustration.",
  list: [
    { name: "Kitchen", text: "Cooker, hood, worktops, floor.", clean: "/rooms/kitchen.webp", dirty: "/rooms/kitchen-before.webp", alt: "A kitchen, wiped down and clear", from: [0.3, 0.62], focus: "50% 58%" },
    { name: "Bathroom", text: "Glass, tiles, taps, mirrors.", clean: "/rooms/bathroom.webp", dirty: "/rooms/bathroom-before.webp", alt: "A bathroom with clear shower glass", from: [0.22, 0.4], focus: "50% 55%" },
    { name: "Living room", text: "Rugs, windows, everything in between.", clean: "/rooms/living.webp", dirty: "/rooms/living-before.webp", alt: "A tidy living room with a clean rug", from: [0.55, 0.7], focus: "50% 72%" },
    { name: "Office", text: "Desks, partitions, hard floors.", clean: "/rooms/office.webp", dirty: "/rooms/office-before.webp", alt: "An office with spotless glass walls", from: [0.72, 0.45], focus: "50% 50%" },
  ],
};

export const services = {
  heading: "Big mess, small mess, we clean it",
  intro: "One team for your house, your office and your factory floor.",
  main: [
    { name: "Home cleaning", text: "Kitchens, bathrooms, bedrooms and living rooms. One visit, or every week.", image: "/rooms/clutter-after.webp", alt: "A clear coffee table on a clean rug" },
    { name: "Office cleaning", text: "Desks, meeting rooms, toilets and reception, cleaned around your working hours.", image: "/rooms/office.webp", alt: "A clean glass-fronted office" },
    { name: "Industrial cleaning", text: "Factories, warehouses and workshops. Floors scrubbed, machines wiped down, dust cleared from high places.", image: "/rooms/floor.webp", alt: "A polished concrete floor in a large open building" },
    { name: "Deep cleaning", text: "Burnt-on grease, stained tiles and all the corners that get skipped.", image: "/rooms/grease-after.webp", alt: "A degreased cooker" },
    { name: "After-construction cleaning", text: "Cement dust, paint spots and rubble cleared, so you can move straight in.", image: "/rooms/smears-after.webp", alt: "Clear floor-to-ceiling windows" },
  ],
  allHeading: "Everything we do",
  all: [
    { name: "Home cleaning", text: "Regular or one-off" },
    { name: "Office cleaning", text: "Daily, weekly or monthly" },
    { name: "Industrial cleaning", text: "Factories, warehouses, workshops" },
    { name: "Fumigation and pest control", text: "Cockroaches, mosquitoes, bedbugs, termites, rats" },
    { name: "Deep cleaning", text: "Top to bottom, corners included" },
    { name: "After-construction cleaning", text: "Cement dust, paint and debris" },
    { name: "Moving in or out", text: "Empty homes, ready for keys" },
    { name: "Carpets, rugs and sofas", text: "Washed, stains treated, dried" },
    { name: "Windows and glass", text: "Inside and outside" },
    { name: "Compounds and drains", text: "Sweeping, weeding, gutters cleared" },
    { name: "Water tank washing", text: "Drained, scrubbed, rinsed" },
    { name: "Event cleaning", text: "Before guests arrive and after they leave" },
  ],
};

export const fumigation = {
  heading: "Fumigation that clears the room",
  text: "Cockroaches, mosquitoes, bedbugs, termites and rats. We find where they hide, treat it, and tell you when it’s safe to come back in.",
  before: "/rooms/kitchen-before.webp",
  after: "/rooms/kitchen.webp",
  alt: "A clean kitchen floor with no pests",
};

export const lastLook = {
  heading: "Before we go, we look again",
  image: "/rooms/bathroom.webp",
  alt: "Clean taps, tiles and glass in a bathroom",
  checks: ["Taps dried", "Mirrors streak-free", "Bins emptied", "Under the sofa", "Tops of doors", "Floors dry", "Lights off"],
};

export const booking = {
  heading: "Book a cleaning today",
  places: ["Home", "Office", "Factory or warehouse", "Shop", "School, church or hall", "Somewhere else"],
  often: ["Just once", "Every week", "Every two weeks", "Every month"],
};
