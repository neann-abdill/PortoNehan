"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { SplitWords } from "@/components/ui/Split";
import { ArrowUpRight } from "@/components/ui/Doodles";
import { attachTilt } from "@/lib/interactions";
import {
  drawRule,
  prefersReducedMotion,
  registerGsap,
  smoothScrollTo,
  useIsoLayoutEffect,
} from "@/lib/motion";

const statement =
  "I enjoy exploring how thoughtful interfaces, clear structure, and solid implementation can come together to create meaningful experiences.";

const paragraphs = [
  "I'm Nehan Abdillah, a student in Indonesia with a growing passion for programming and technology. What draws me in is the process of turning an idea into something people can actually see, use, and feel.",
  "My interests sit at the intersection of frontend development, UI/UX, and digital product building. I enjoy exploring how thoughtful interfaces, clear structure, and solid implementation can come together to create meaningful experiences.",
  "I'm still learning and experimenting — building real projects, trying new tools, and refining my craft one step at a time. For me, development is as much about curiosity and intention as it is about code.",
];

const tags = ["Frontend development", "UI / UX", "Digital products", "Always learning"];

export function About() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      drawRule(el.querySelector("[data-about-rule]"));

      if (prefersReducedMotion()) return;

      const sticky = el.querySelector("[data-statement-wrap]");

      gsap.fromTo(
        gsap.utils.toArray<HTMLElement>("[data-word]", el),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sticky,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.4,
          },
        }
      );

      gsap.from("[data-statement-figure]", {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sticky,
          start: "top 55%",
          end: "bottom 70%",
          scrub: 0.6,
        },
      });

      gsap.fromTo(
        "[data-statement-figure]",
        { yPercent: 14 },
        {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: sticky,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from("[data-statement-photo]", {
        scale: 1.22,
        ease: "none",
        scrollTrigger: {
          trigger: sticky,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 0.6,
        },
      });

      gsap.from("[data-bio] [data-reveal]", {
        y: 32,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector("[data-bio]"), start: "top 82%", once: true },
      });

      gsap.from("[data-tag]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector("[data-tags]"), start: "top 88%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // The portrait leans toward the pointer; the caption waits underneath.
  useIsoLayoutEffect(() => {
    const figure = root.current?.querySelector<HTMLElement>("[data-statement-figure]");
    if (!figure) return;
    return attachTilt(figure, { max: 3, scale: 1.005, perspective: 1100 });
  }, []);

  return (
    <section ref={root} id="about" className="relative scroll-mt-20 bg-paper">
      <div className="shell pt-14 md:pt-20">
        <div className="flex items-center gap-4">
          <span className="kicker text-ink/55">01 / About</span>
          <span data-about-rule className="hairline flex-1 origin-left" />
          <span className="kicker hidden text-ink/35 sm:block">A short reading</span>
        </div>
      </div>

      <div data-statement-wrap className="relative py-16 md:h-[215vh] md:py-0">
        <div className="md:sticky md:top-0 md:flex md:h-[100svh] md:items-center">
          <div className="shell grid w-full grid-cols-12 items-center gap-x-6 gap-y-12">
            <div className="col-span-12 md:col-span-8">
              <p className="mb-6 kicker text-ink/35 md:mb-10">Who I am</p>
              <p className="max-w-[20ch] font-display text-[clamp(1.65rem,4.2vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.038em] md:max-w-none">
                <SplitWords text={statement} />
              </p>
            </div>

            <div className="col-span-9 col-start-1 sm:col-span-7 sm:col-start-4 md:col-span-4 md:col-start-9">
              <figure
                data-statement-figure
                data-tilt
                className="group relative overflow-hidden border border-ink/15 bg-paper-deep"
              >
                <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
                  <Image
                    data-statement-photo
                    src="/images/about-placeholder.jpg"
                    alt="Placeholder image representing Nehan's workspace and process."
                    fill
                    sizes="(max-width: 768px) 75vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between gap-3 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="bg-paper/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/70">
                    In the middle of it
                  </span>
                  <span className="bg-night/70 px-2 py-1 font-serif text-xs italic text-paper">
                    Indonesia
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      <div data-bio className="shell border-t border-ink/15 pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-3">
            <p data-reveal className="kicker text-ink/45">
              The longer version
            </p>
            <a
              href="#works"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollTo("#works");
              }}
              data-reveal
              className="group mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]"
            >
              <span className="link-line pb-0.5">See the works</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>

          <div className="col-span-12 space-y-6 md:col-span-7 md:col-start-5">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                data-reveal
                className="max-w-[62ch] text-[clamp(0.98rem,1.25vw,1.15rem)] leading-[1.7] text-ink/75"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="col-span-12 md:col-span-2 md:col-start-11">
            <p data-reveal className="kicker text-ink/35">
              Interested in
            </p>
            <ul data-tags className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  data-tag
                  className="border border-ink/20 px-2.5 py-1.5 text-[11px] leading-tight text-ink/70"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
