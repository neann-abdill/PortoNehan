"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { SplitLine } from "@/components/ui/Split";
import { Magnetic } from "@/components/ui/Magnetic";
import { Marquee } from "@/components/ui/Marquee";
import { ArrowUpRight, Star } from "@/components/ui/Doodles";
import { attachCharMagnet, attachPointerPlay } from "@/lib/interactions";
import {
  isCoarsePointer,
  prefersReducedMotion,
  registerGsap,
  smoothScrollTo,
  useIsoLayoutEffect,
} from "@/lib/motion";

const ticker = [
  "Anshorussunnah",
  "Uangku",
  "HaloWarga",
  "Personal portfolio",
  "Frontend",
  "UI / UX",
  "TypeScript",
  "React",
  "Still learning",
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const secretDot = useRef<HTMLSpanElement>(null);
  const starRef = useRef<HTMLSpanElement>(null);
  const [secret, setSecret] = useState(false);

  const revealSecret = () => {
    setSecret((value) => !value);
    const dot = secretDot.current;
    if (!dot || prefersReducedMotion()) return;
    gsap.fromTo(
      dot,
      { rotate: 0, scale: 1 },
      {
        rotate: 180,
        scale: 1.5,
        duration: 0.5,
        ease: "back.out(3)",
        yoyo: true,
        repeat: 1,
        clearProps: "transform",
      }
    );
  };

  useIsoLayoutEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;

    let ctx: ReturnType<typeof gsap.context> | null = null;
    let cancelled = false;

    const start = () => {
      if (cancelled || ctx) return;
      ctx = gsap.context(() => {
        if (prefersReducedMotion()) return;

        const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.12 });

        tl.from("[data-hero-kicker]", {
          yPercent: 130,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.09,
        })
          .from(
            "[data-hero-type] [data-char]",
            { yPercent: 118, duration: 1.15, stagger: 0.022 },
            0.12
          )
          .from("[data-hero-serif]", { autoAlpha: 0, y: 22, duration: 0.9 }, 0.62)
          .from(
            "[data-hero-figure]",
            { clipPath: "inset(100% 0% 0% 0%)", duration: 1.25, ease: "expo.inOut" },
            0.3
          )
          .from("[data-hero-photo]", { scale: 1.35, duration: 1.5 }, 0.3)
          .from(
            "[data-hero-plate]",
            { scale: 0.82, rotate: -14, autoAlpha: 0, duration: 1.1 },
            0.42
          )
          .from("[data-hero-support]", { autoAlpha: 0, y: 18, duration: 0.8 }, 0.85)
          .from(
            "[data-hero-action]",
            { autoAlpha: 0, y: 16, duration: 0.7, stagger: 0.08 },
            0.9
          )
          .from("[data-hero-scroll]", { autoAlpha: 0, duration: 0.7 }, 1.05)
          .from(
            "[data-hero-ticker]",
            { yPercent: 100, duration: 0.9, ease: "expo.inOut" },
            1.0
          );

        // The hero recedes while the next section arrives underneath it.
        gsap.to("[data-hero-type]", {
          yPercent: -16,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to("[data-hero-figure]", {
          yPercent: 24,
          rotate: 4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to("[data-hero-floor]", {
          autoAlpha: 0.35,
          ease: "none",
          scrollTrigger: { trigger: el, start: "70% top", end: "bottom top", scrub: true },
        });
      }, el);
    };

    if ((window as { __preloaderComplete?: boolean }).__preloaderComplete || prefersReducedMotion()) {
      start();
    } else {
      const handler = () => start();
      window.addEventListener("preloader:complete", handler, { once: true });
      const fallback = window.setTimeout(() => start(), 5000);
      return () => {
        cancelled = true;
        window.removeEventListener("preloader:complete", handler);
        window.clearTimeout(fallback);
        ctx?.revert();
      };
    }

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  // Pointer depth on the portrait and the colour plate.
  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion() || isCoarsePointer()) return;

    const layers = gsap.utils
      .toArray<HTMLElement>("[data-depth]", el)
      .map((layer) => ({
        x: gsap.quickTo(layer, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 1.1, ease: "power3.out" }),
        depth: Number(layer.dataset.depth ?? 1),
      }));

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      layers.forEach((layer) => {
        layer.x(nx * 30 * layer.depth);
        layer.y(ny * 22 * layer.depth);
      });
    };

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  // Individual headline characters lean toward the pointer.
  useIsoLayoutEffect(() => {
    const el = root.current?.querySelector<HTMLElement>("[data-hero-type]");
    if (!el) return;
    return attachCharMagnet(el);
  }, []);

  // A small star keeps an eye on the pointer.
  useIsoLayoutEffect(() => {
    const el = starRef.current;
    if (!el) return;
    return attachPointerPlay(el, { rotate: 32, move: 7 });
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate overflow-hidden bg-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        <span className="absolute left-1/4 top-0 h-full w-px bg-ink/[0.07]" />
        <span className="absolute left-2/4 top-0 h-full w-px bg-ink/[0.07]" />
        <span className="absolute left-3/4 top-0 h-full w-px bg-ink/[0.07]" />
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.45em] text-ink/30 xl:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Portfolio — MMXXVI
      </span>

      <div className="shell flex min-h-[calc(100svh-3.15rem)] flex-col justify-between pb-0 pt-20 lg:pt-28">
        <div className="flex items-start justify-between gap-6 pt-2">
          <div className="relative">
            <p className="kicker flex items-center gap-3 text-ink/60">
              <span data-hero-kicker className="inline-flex items-center">
                <button
                  type="button"
                  onClick={revealSecret}
                  aria-label="A tiny secret"
                  aria-expanded={secret}
                  data-cursor-label="Peek"
                  className="group -m-1.5 flex h-4 w-4 items-center justify-center rounded-full p-1.5"
                >
                  <span
                    ref={secretDot}
                    className="block h-2 w-2 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150"
                  />
                </button>
              </span>
              <span data-hero-kicker className="inline-block">
                Student developer — Indonesia
              </span>
            </p>
            <p
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-full mt-2 max-w-[30ch] font-serif text-[13px] italic leading-snug text-accent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                secret ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
              }`}
            >
              Psst — you found the tiny secret. Still learning, always building. ✺
            </p>
          </div>
          <div className="hidden text-right md:block">
            <span
              ref={starRef}
              className="ml-auto mb-2 flex h-3.5 w-3.5 justify-center text-accent"
            >
              <Star className="h-full w-full" />
            </span>
            <p className="kicker leading-relaxed text-ink/40">
              <span data-hero-kicker className="block">Open to learn</span>
              <span data-hero-kicker className="block">Open to collaborate</span>
            </p>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 items-end gap-x-6 gap-y-8 pb-6 pt-6 md:gap-y-10 md:pb-10 md:pt-10">
          <div className="col-span-12 lg:col-span-8">
            <h1
              data-hero-type
              className="font-display text-[clamp(2.9rem,min(8.6vw,13vh),8.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.05em]"
            >
              <SplitLine text="BUILDING" />
              <span className="block pl-[7%]">
                <SplitLine text="DIGITAL" />
              </span>
              <SplitLine text="EXPERIENCES" />
            </h1>

            <p
              data-hero-serif
              className="ml-auto mt-1 w-fit max-w-full font-serif text-[clamp(1.25rem,2.9vw,2.5rem)] italic leading-none text-accent"
            >
              with curiosity &amp; intention.
            </p>
          </div>

          <div className="col-span-10 col-start-3 sm:col-span-8 sm:col-start-5 lg:col-span-4 lg:col-start-9">
            <div className="relative ml-auto w-full max-w-[205px] sm:max-w-[250px] lg:max-w-[350px]">
              <span
                data-hero-plate
                data-depth="1.2"
                aria-hidden="true"
                className="absolute -left-4 -top-4 h-full w-full origin-bottom-left rotate-[-4deg] bg-accent"
              />

              <figure
                data-hero-figure
                data-depth="0.45"
                className="relative overflow-hidden border border-ink/15 bg-paper-deep"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    data-hero-photo
                    src="/images/nehan-portrait.webp"
                    alt="Portrait of Nehan Abdillah sitting outdoors at night."
                    fill
                    priority
                    sizes="(max-width: 640px) 70vw, (max-width: 1024px) 45vw, 350px"
                    className="object-cover object-[50%_40%]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-ink/15 bg-paper px-3 py-2">
                  <span className="kicker text-ink/45">Portrait / 01</span>
                  <span className="font-serif text-sm italic text-ink/70">Nehan</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div data-hero-floor className="border-t border-ink/15">
          <div className="flex flex-col gap-6 py-5 md:flex-row md:items-end md:justify-between md:gap-10 md:py-6">
            <div className="flex flex-1 flex-wrap items-end gap-x-10 gap-y-5">
              <p
                data-hero-support
                className="max-w-[40ch] text-[13px] leading-relaxed text-ink/60 md:text-sm"
              >
                Student developer exploring the intersection of technology, design, and
                meaningful digital experiences — based in Indonesia.
              </p>

              <div className="flex flex-wrap items-center gap-4 pb-1">
                <div data-hero-action>
                  <Magnetic strength={0.22}>
                    <a
                      href="#works"
                      onClick={(event) => {
                        event.preventDefault();
                        smoothScrollTo("#works");
                      }}
                      data-cursor-label="Works"
                      className="group inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent"
                    >
                      See the works
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                    </a>
                  </Magnetic>
                </div>
                <div data-hero-action>
                  <a
                    href="#about"
                    onClick={(event) => {
                      event.preventDefault();
                      smoothScrollTo("#about");
                    }}
                    className="link-line pb-0.5 text-[11px] uppercase tracking-[0.16em] text-ink/65"
                  >
                    About me
                  </a>
                </div>
              </div>
            </div>

            <div data-hero-scroll className="hidden items-center gap-3 md:flex md:flex-col md:items-end md:gap-2">
              <span className="kicker text-ink/40">Scroll to explore</span>
              <span className="relative block h-px w-16 overflow-hidden bg-ink/20 md:h-12 md:w-px">
                <span className="absolute inset-0 animate-[scrollcue_2s_ease-in-out_infinite] bg-accent md:animate-[scrollcuedown_2s_ease-in-out_infinite]" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero-ticker
        className="relative border-y border-ink/15 bg-paper-deep py-3"
      >
        <Marquee
          speed={42}
          separator="✺"
          items={ticker.map((item) => (
            <span key={item} className="kicker text-ink/60">
              {item}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
