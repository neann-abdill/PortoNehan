"use client";

import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { prefersReducedMotion, smoothScrollTo, useIsoLayoutEffect } from "@/lib/motion";
import { ArrowUpRight } from "@/components/ui/Doodles";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-footer-word]", {
        yPercent: 55,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="relative bg-night text-paper">
      <div className="shell flex flex-wrap items-center justify-between gap-6 border-t border-paper/15 py-7">
        <p className="kicker text-paper/45">© {year} Nehan Abdillah</p>

        <button
          type="button"
          onClick={() => smoothScrollTo("#top")}
          data-cursor-label="Top"
          className="press group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-paper/70 hover:text-paper"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-paper/25 transition-colors group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
            <ArrowUpRight className="h-3.5 w-3.5 -rotate-45 transition-transform duration-500 group-hover:-translate-y-0.5" />
          </span>
          Back to top
        </button>

        <p className="kicker text-paper/45">Next.js · GSAP · ScrollTrigger</p>
      </div>

      <div className="overflow-hidden">
        <p
          data-footer-word
          aria-hidden="true"
          className="footer-word shell whitespace-nowrap pb-6 text-center font-display text-[clamp(4rem,23.5vw,22rem)] font-bold uppercase leading-[0.76] tracking-[-0.06em] outline-type-paper"
        >
          {Array.from("NEHAN").map((char, index) => (
            <span key={`${char}-${index}`} style={{ "--i": index } as CSSProperties}>
              {char}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
