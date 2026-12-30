# Sample

A demonstration website for a cleaning company with the placeholder name "Sample".

Built with Next.js, React, TypeScript, Tailwind CSS, GSAP and Lenis.

> The services, words and promises are samples, and the photos are illustrations, not real jobs.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run build
npm start
```

Open <http://localhost:3000>. While editing, use `npm run dev` instead of the last two commands.

## The opening

The letters of the name rise, the word parts, and a soap bubble inflates in the gap with a clean room inside it. It grows until you are inside, then pops.

- It plays on every load and reload.
- A click, key press or scroll speeds it up.
- It is skipped for visitors who prefer reduced motion, for links to a section, and in browsers without WebGL2. They see the finished page.

After that, the hero keeps going: each new room arrives dirty and a bubble cleans it. "Pause cleaning" stops it.

## Change the content

All words and photos are listed in `src/content.ts`. Photos live in `public/rooms`.

- **Clean and dirty pairs** need the same camera position.
- **Phone, email and area** say "To be confirmed" until you fill them in.
- `hero.slides[0]` is the room inside the opening bubble. Use a wide, bright photo.

## Change the name

1. Edit `brand` in `src/content.ts`.
2. The wordmark is drawn as outlines in `src/components/wordmark-paths.ts`, one path per letter. Replace the paths and the measurements beside them. `split` is where the bubble appears.
3. `Hero.tsx` puts the first three letters on the left of the bubble. Change the `3` in the two `slice` calls for a different name.
4. Search the project for "Sample" to catch the remaining labels.

## Before it goes live

- **The quote form doesn't send anything.** It checks the answers, then says it is a demo. Connect `submit` in `src/components/Booking.tsx` to an inbox, booking tool or database.
- Remove the `robots` line in `src/app/layout.tsx` so search engines can list the site.
- Replace the sample services and promises with real ones, and check you hold the rights to every photo.

## Where things are

| Path | What it is |
| --- | --- |
| `src/content.ts` | Words and photo choices |
| `src/app/globals.css` | Colours, type sizes, opening styles |
| `src/components/Hero.tsx` | Opening and hero timeline |
| `src/components/bubble-gl.ts` | Draws the bubble and the pop |
| `src/components/Suds.tsx` | The foam you can pop |
| `src/components/Rooms.tsx` | Stacking rooms cleaned by scrolling |
| `public/soap` | Bubble images |

Typefaces: Jost and Figtree, both under the SIL Open Font License (see `src/fonts`).
