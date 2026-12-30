import { LETTERS, MARK } from "./wordmark-paths";

/** The wordmark. It takes its colour from the text around it. */
export function Mark({ className, title = "Sample" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={`0 ${MARK.top} ${MARK.width} ${MARK.height}`} className={className} fill="currentColor" role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      {LETTERS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
