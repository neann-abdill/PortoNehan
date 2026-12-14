import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  /** Full loop duration in seconds. */
  speed?: number;
  className?: string;
  trackClassName?: string;
  separator?: string;
};

/** A seamless, hover-pausing ticker. Duplicate content is hidden from assistive tech. */
export function Marquee({
  items,
  speed = 34,
  className = "",
  trackClassName = "",
  separator = "\u2726",
}: MarqueeProps) {
  const style = { "--marquee-duration": `${speed}s` } as CSSProperties;

  return (
    <div className={`marquee ${className}`} role="presentation">
      <div className={`marquee-track ${trackClassName}`} style={style}>
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {items.map((item, index) => (
              <span key={`${group}-${index}`} className="flex items-center">
                {item}
                <span aria-hidden="true" className="mx-5 text-accent md:mx-8">
                  {separator}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
