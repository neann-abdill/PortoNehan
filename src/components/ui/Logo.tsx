type LogoProps = {
  className?: string;
  title?: string;
};

/**
 * NEHAN monogram — a custom mark that replaces the plain "NEHAN" wordmark.
 * Uses currentColor so it adapts to any surface (including blend modes).
 */
export function Logo({ className, title = "NEHAN" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <path
        d="M9 41V7L55 41V7"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="49" y="3" width="8" height="8" fill="currentColor" transform="rotate(45 53 7)" />
    </svg>
  );
}
