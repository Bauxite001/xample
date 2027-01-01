# CLEANIT

Website for CLEANIT Domestic and Environmental Services Ltd.

Built with Next.js, React, TypeScript, Tailwind CSS, GSAP and Lenis.

## See it

You need [Node.js](https://nodejs.org) 20.9 or newer. The finished site is already in the `out` folder, so there is nothing to install or build. In this folder, run:

```bash
npm start
```

It opens in your browser by itself. If it doesn't, use the address shown in the window. It is usually <http://127.0.0.1:4300>.

## Edit it

```bash
npm install
npm run dev
```

Open the address it shows. When you're happy, run `npm run build` to refresh the `out` folder, then `npm start`.

To publish, upload the contents of `out` to any host. Vercel and Netlify can also build the project directly.

## The opening

The letters of the name rise, **CLEAN** and **IT** part and a soap bubble inflates in the gap with a clean room inside it. It grows until you are inside, then pops.

- It plays on every load and reload.
- A click, key press or scroll speeds it up.
- It is skipped for visitors who prefer reduced motion, for links to a section, and in browsers without WebGL2. They see the finished page.

After that, the hero keeps going: each new room arrives dirty and a bubble cleans it. "Pause cleaning" stops it.

## Change the content

All words, phone numbers and photo choices are in `src/content.ts`. Photos live in `public/rooms`. Run `npm run build` afterwards.

- **Clean and dirty pairs** need the same camera position.
- `hero.slides[0]` is the room inside the opening bubble. Use a wide, bright photo.

## Check with CLEANIT before launch

- **WhatsApp:** the booking form opens a WhatsApp message to 07035000134. Confirm that number is on WhatsApp, or change `brand.whatsapp`.
- **Services:** the full list in `services.all` was written for them. Remove anything they don't offer.
- **Promises:** the checklist, the fumigation text and "we stand by you until the work is done" need their agreement.
- **Photos:** the rooms are illustrations, not CLEANIT jobs. The team photo comes from their flyer, so ask for the original file and confirm they may use it.
- **Logo:** redrawn from the flyer in `src/components/wordmark-paths.ts`. Use the original artwork if they have it.
- **Search engines:** remove the `robots` line in `src/app/layout.tsx` when the site is approved.

## Where things are

| Path | What it is |
| --- | --- |
| `src/content.ts` | Words and photo choices |
| `src/app/globals.css` | Colours, type sizes, opening styles |
| `src/components/Hero.tsx` | Opening and hero timeline |
| `src/components/bubble-gl.ts` | Draws the bubble and the pop |
| `src/components/Suds.tsx` | The foam you can pop |
| `src/components/Fumigation.tsx` | The cockroaches and the fog |
| `src/components/Rooms.tsx` | Stacking rooms cleaned by scrolling |
| `public/soap` | Bubble images |

Typefaces: Montserrat and Figtree, both under the SIL Open Font License (see `src/fonts`).
