type SplitLineProps = {
  text: string;
  className?: string;
  charClassName?: string;
};

/**
 * Splits a line into individually maskable characters. The spans are rendered
 * in React (not injected after mount), so hydration stays clean.
 */
export function SplitLine({ text, className = "", charClassName = "" }: SplitLineProps) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className={`block overflow-hidden pb-[0.1em] -mb-[0.1em] ${className}`}
      >
      <span data-line className="block whitespace-nowrap">
        {Array.from(text).map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
          >
            <span data-char className={`inline-block ${charClassName}`}>
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        ))}
      </span>
      </span>
    </>
  );
}

/** Word spans for scroll-scrubbed reading moments. */
export function SplitWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} data-word>
          {word}
        </span>
      ))}
    </>
  );
}
