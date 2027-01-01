import { HOUSE, LETTERS, MARK } from "./wordmark-paths";

type Props = { className?: string; title?: string; /** Include the house and broom */ house?: boolean };

/** The CLEANIT logo. It takes its colour from the text around it. */
export function Mark({ className, title = "CLEANIT", house }: Props) {
  // With the house, the lettering sits beside it at the size and height used on the flyer.
  const scale = house ? 37.5 / MARK.xHeight : 1;
  const x = house ? HOUSE.width + 6 : 0;
  const width = house ? x + MARK.width * scale : MARK.width;
  return (
    <svg viewBox={house ? `0 0 ${width} 100` : `0 ${MARK.top} ${MARK.width} ${MARK.height}`} className={className} fill="currentColor" role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      {house && <path d={HOUSE.d} fillRule="evenodd" />}
      <g transform={house ? `translate(${x} 70) scale(${scale})` : undefined}>
        {LETTERS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
