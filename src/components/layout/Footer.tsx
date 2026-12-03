"use client";

export function Footer() {
  const year = new Date().getFullYear();
  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <footer className="hairline-t">
      <div className="container-editorial py-8 md:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl text-ink">NEHAN</span>
          <span className="text-sm text-muted">© {year}</span>
        </div>
        <button
          type="button"
          onClick={scrollTop}
          className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors duration-200"
        >
          <span>Back to top</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
        </button>
      </div>
    </footer>
  );
}
