"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { navLinks } from "@/data/content";
import { ArrowUpRight } from "@/components/ui/Doodles";
import {
  prefersReducedMotion,
  registerGsap,
  smoothScrollTo,
  useIsoLayoutEffect,
} from "@/lib/motion";

const spyIds = ["about", "works", "approach", "skills", "contact"];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const progress = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || !progress.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const sections = spyIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const href = `#${entry.target.id}`;
          const tracked = navLinks.some((link) => link.href === href);
          setActive(tracked ? href : "");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));

    const first = sections[0];
    const onScroll = () => {
      if (first && window.scrollY < first.offsetTop - window.innerHeight * 0.5) {
        setActive("");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    smoothScrollTo(href);
    setOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] text-paper mix-blend-difference">
      <div className="shell relative flex items-center justify-between gap-4 py-4 md:py-5">
        <a
          href="#top"
          onClick={(event) => go(event, "#top")}
          className="group flex items-baseline gap-2"
          aria-label="NEHAN home"
        >
          <span className="font-display text-lg font-bold uppercase leading-none tracking-[-0.05em] md:text-xl">
            NEHAN
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-paper transition-transform duration-500 group-hover:scale-[2]" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => go(event, link.href)}
                aria-current={isActive ? "page" : undefined}
                className="nav-link group relative block py-1 text-[12px] uppercase tracking-[0.14em]"
              >
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                  >
                    {link.label}
                  </span>
                </span>
                <svg
                  aria-hidden="true"
                  data-active={isActive}
                  viewBox="0 0 70 6"
                  preserveAspectRatio="none"
                  fill="none"
                  className="nav-mark pointer-events-none absolute inset-x-0 -bottom-1 h-1.5 w-full"
                >
                  <path
                    d="M1 4c8-4 15-4 23 0s15 4 23 0 11-3 17-1"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(event) => go(event, "#contact")}
            data-cursor-label="Email"
            className="press hidden items-center gap-2 rounded-full border border-paper/45 px-4 py-2 text-[11px] uppercase tracking-[0.12em] hover:bg-paper hover:text-ink sm:inline-flex"
          >
            Say hello
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="press inline-flex h-10 items-center gap-2 rounded-full border border-paper/40 px-4 text-[11px] uppercase tracking-[0.12em] md:hidden"
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true" className="grid gap-1">
              <span
                className={`block h-px w-4 bg-paper transition-transform duration-300 ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-4 bg-paper transition-transform duration-300 ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

    </header>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[85] h-[2px]"
      >
        <div ref={progress} className="h-full origin-left scale-x-0 bg-accent" />
      </div>

      {/* mobile menu */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={`fixed inset-0 z-[75] md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-night transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
          }`}
        >
        <div className="relative flex h-full flex-col justify-between px-6 pb-8 pt-24 text-paper">
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => go(event, link.href)}
                style={{ transitionDelay: open ? `${220 + index * 80}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-paper/15 py-5 font-display text-[13vw] uppercase leading-none tracking-[-0.04em] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                {link.label}
                <span className="font-mono text-[10px] tracking-[0.2em] text-paper/40">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="kicker text-paper/40">Available for conversations</p>
              <p className="mt-2 max-w-[22ch] font-serif text-2xl italic leading-tight">
                Nehan Abdillah, Indonesia.
              </p>
            </div>
            <a
              href="#contact"
              onClick={(event) => go(event, "#contact")}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-paper"
              aria-label="Go to contact"
            >
              <ArrowUpRight className="h-6 w-6" />
            </a>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
