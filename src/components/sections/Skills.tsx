"use client";

import { useRef } from "react";
import gsap from "gsap";
import { skills } from "@/data/content";
import { Marquee } from "@/components/ui/Marquee";
import {
  drawRule,
  prefersReducedMotion,
  registerGsap,
  useIsoLayoutEffect,
} from "@/lib/motion";

export function Skills() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      drawRule(el.querySelector("[data-skills-rule]"));

      if (prefersReducedMotion()) return;

      gsap.from("[data-skill-row]", {
        y: 34,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.055,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector("[data-skill-list]"), start: "top 84%", once: true },
      });

      gsap.fromTo(
        "[data-skill-marquee]",
        { xPercent: 6 },
        {
          xPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.from("[data-skills-head]", {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 78%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="skills"
      className="relative scroll-mt-20 overflow-hidden bg-paper-deep py-20 md:py-28"
    >
      <div className="shell flex items-center gap-4">
        <span className="kicker text-ink/55">04 / Toolkit</span>
        <span data-skills-rule className="hairline flex-1 origin-left" />
        <span className="kicker hidden text-ink/35 sm:block">Used, not ranked</span>
      </div>

      <div className="shell mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8 md:mt-14">
        <h2
          data-skills-head
          className="col-span-12 max-w-[15ch] font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.045em] md:col-span-7"
        >
          Tools I work with and keep{" "}
          <span className="font-serif font-normal italic text-accent">exploring.</span>
        </h2>
        <p
          data-skills-head
          className="col-span-12 max-w-[40ch] text-sm leading-relaxed text-ink/60 md:col-span-4 md:col-start-9"
        >
          A practical set of technologies I use while learning, building, and experimenting with
          digital products.
        </p>
      </div>

      <div className="mt-12 overflow-hidden border-y border-ink/15 py-5 md:mt-16 md:py-7">
        <div data-skill-marquee>
          <Marquee
            speed={38}
            separator="✺"
            items={skills.map((skill) => (
              <span
                key={skill}
                data-marquee-word
                className="font-display text-[clamp(2.2rem,5.5vw,5rem)] font-bold uppercase leading-none tracking-[-0.05em] outline-type"
              >
                {skill}
              </span>
            ))}
          />
        </div>
      </div>

      <div className="shell mt-14 md:mt-20">
        <ul data-skill-list className="border-t border-ink/20">
          {skills.map((skill, index) => (
            <li
              key={skill}
              data-skill-row
              data-cursor
              className="group relative isolate overflow-hidden border-b border-ink/20"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-[0.55s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
              />
              <div className="relative flex items-center gap-4 py-4 transition-colors duration-300 group-hover:text-paper md:gap-8 md:py-5">
                <span className="w-7 shrink-0 font-mono text-[10px] tracking-[0.1em] text-ink/40 transition-colors group-hover:text-paper/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-[clamp(1.5rem,3.4vw,2.7rem)] font-medium leading-none tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:group-hover:translate-x-5">
                  {skill}
                </span>
                <span className="hidden font-serif text-sm italic text-paper/0 transition-colors duration-300 group-hover:text-paper/80 sm:block">
                  in the toolbox
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 rotate-45 items-center justify-center border border-ink/20 transition-all duration-500 group-hover:rotate-0 group-hover:border-paper/40"
                >
                  <span className="font-mono text-[11px]">+</span>
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 flex items-center gap-3 kicker text-ink/40">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Still adding new tools every week
        </p>
      </div>
    </section>
  );
}
