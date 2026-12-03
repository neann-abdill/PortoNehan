"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/content";

export function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-[2px]">
      <div className="container-editorial flex items-center justify-between py-4 md:py-5 border-b border-line/70">
        <a
          href="#top"
          onClick={(e) => handleNav(e, "#top")}
          className="font-display text-xl md:text-2xl tracking-tight text-ink hover:opacity-70 transition-opacity duration-200"
          aria-label="NEHAN home"
        >
          NEHAN
        </a>
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="group relative text-sm font-medium text-muted hover:text-ink transition-colors duration-200"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-300 ease-[var(--ease-standard)] group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center text-sm font-medium text-ink px-2 py-1"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="font-mono text-xs tracking-[0.12em] uppercase">{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <div
        id="mobile-nav"
        className={`md:hidden container-editorial overflow-hidden transition-[max-height,opacity] duration-300 ease-[var(--ease-standard)] ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-4 py-5 border-b border-line/70" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-base text-ink hover:text-muted transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
