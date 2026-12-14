type DoodleProps = {
  className?: string;
};

/** Four-point sparkle. */
export function Star({ className = "" }: DoodleProps) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M50 0c4.5 29 21 45.5 50 50-29 4.5-45.5 21-50 50-4.5-29-21-45.5-50-50C29 45.5 45.5 29 50 0Z" />
    </svg>
  );
}

/** Hand-drawn looking squiggle. */
export function Squiggle({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 20c12-16 24-16 36 0s24 16 36 0 24-16 36 0" />
    </svg>
  );
}

/** Dashed circle, good for a rotating badge. */
export function Orbit({ className = "" }: DoodleProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="46" strokeWidth="1.5" strokeDasharray="3 7" strokeLinecap="round" />
    </svg>
  );
}

/** Arrow that points up and to the right, used on buttons. */
export function ArrowUpRight({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
