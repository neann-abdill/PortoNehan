"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero='wordmark']", { autoAlpha: 0, y: 20, duration: 0.8 })
        .from("[data-hero='headline']", { autoAlpha: 0, y: 24, duration: 0.9 }, "-=0.45")
        .from("[data-hero='support']", { autoAlpha: 0, y: 16, duration: 0.7 }, "-=0.5")
        .from("[data-hero='portrait']", { autoAlpha: 0, y: 18, duration: 0.9 }, "-=0.55")
        .from("[data-hero='scroll']", { autoAlpha: 0, duration: 0.6 }, "-=0.3");
    }, root);
    return () => ctx.revert();
  }, []);

  const scrollToWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.querySelector("#works");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section ref={root} className="min-h-[100svh] pt-28 md:pt-32 pb-12 md:pb-16 flex items-end">
      <div className="container-editorial w-full">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
          <div className="col-span-12 lg:col-span-7 xl:col-span-7">
            <p data-hero="wordmark" className="font-mono text-[11px] md:text-xs tracking-[0.22em] uppercase text-muted mb-6 md:mb-8">
              Nehan Abdillah — Student Developer / Creative Developer
            </p>
            <h1
              data-hero="headline"
              className="font-display text-[clamp(3.2rem,7.5vw,7rem)] leading-[0.95] tracking-[-0.02em] text-balance max-w-[12ch] md:max-w-[11ch]"
            >
              Building digital experiences with <span className="italic">curiosity</span> and intention.
            </h1>
            <div data-hero="support" className="mt-8 md:mt-10 max-w-xl">
              <p className="text-base md:text-lg text-muted leading-relaxed">
                Student developer exploring the intersection of technology, design, and meaningful digital experiences — based in Indonesia.
              </p>
              <p className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-none mt-8 text-ink/90">
                NEHAN
              </p>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-8 lg:col-span-5 xl:col-span-4 lg:col-start-9 self-end">
            <figure data-hero="portrait" className="relative w-full max-w-[420px] ml-auto">
              <div className="relative aspect-[4/5] overflow-hidden bg-line/20">
                <Image
                  src="/images/profile-placeholder.jpg"
                  alt="Portrait placeholder for Nehan Abdillah. Replace with a personal photograph."
                  fill
                  priority
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 420px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs font-mono tracking-[0.14em] uppercase text-muted">
                <span>Portrait Placeholder</span>
                <span>Indonesia</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div data-hero="scroll" className="mt-12 md:mt-16 pt-6 border-t border-line/70 flex items-center justify-between">
          <a
            href="#works"
            onClick={scrollToWorks}
            className="group inline-flex items-center gap-3 text-sm text-muted hover:text-ink transition-colors"
          >
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase">Scroll to selected works</span>
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
          </a>
          <span className="hidden sm:block font-mono text-[11px] tracking-[0.18em] uppercase text-muted">Editorial Digital Craft</span>
        </div>
      </div>
    </section>
  );
}
