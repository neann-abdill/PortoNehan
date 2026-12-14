"use client";

import { useRef } from "react";
import gsap from "gsap";
import { approachItems } from "@/data/content";
import {
  drawRule,
  prefersReducedMotion,
  registerGsap,
  useIsoLayoutEffect,
} from "@/lib/motion";

export function Approach() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    registerGsap();
    const section = root.current;
    const stageEl = stage.current;
    if (!section || !stageEl) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      drawRule(section.querySelector("[data-approach-rule]"));

      if (prefersReducedMotion()) return;

      const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]", stageEl);
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", stageEl);
      const bar = stageEl.querySelector("[data-approach-bar]");

      mm.add("(min-width: 768px)", () => {
        gsap.set(chapters.slice(1), { autoAlpha: 0 });

        const timeline = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: stageEl,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar) gsap.set(bar, { scaleX: self.progress });
            },
          },
        });

        timeline.to({}, { duration: 0.6 });

        chapters.forEach((chapter, index) => {
          if (index === 0) return;
          const at = (index - 1) * 0.9 + 0.5;

          timeline
            .to(
              chapters[index - 1],
              { autoAlpha: 0, yPercent: -12, duration: 0.35, ease: "power2.in" },
              at - 0.3
            )
            .fromTo(
              chapter,
              { autoAlpha: 0, yPercent: 16, clipPath: "inset(0% 0% 100% 0%)" },
              {
                autoAlpha: 1,
                yPercent: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.6,
              },
              at
            )
            .fromTo(
              chapter.querySelector("[data-chapter-num]"),
              { yPercent: 60 },
              { yPercent: 0, duration: 0.7 },
              at
            )
            .to(steps[index - 1], { opacity: 0.3, duration: 0.3 }, at)
            .to(steps[index], { opacity: 1, duration: 0.3 }, at);
        });

        timeline.to({}, { duration: 0.5 });
      });

      mm.add("(max-width: 767px)", () => {
        chapters.forEach((chapter) => {
          gsap.from(chapter, {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: chapter, start: "top 85%", once: true },
          });
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="approach" className="relative scroll-mt-20 bg-paper">
      <div className="shell flex items-center gap-4 pt-14 md:pt-20">
        <span className="kicker text-ink/55">03 / Approach</span>
        <span data-approach-rule className="hairline flex-1 origin-left" />
        <span className="kicker hidden text-ink/35 sm:block">Four moves</span>
      </div>

      <div
        ref={stage}
        data-approach-stage
        className="relative md:h-[100svh] md:overflow-hidden"
      >
        <div className="shell flex h-full flex-col justify-center py-16 md:py-0">
          <div className="grid grid-cols-12 items-center gap-x-6 gap-y-12">
            <div className="col-span-12 md:col-span-3">
              <h2 className="max-w-[14ch] font-display text-[clamp(1.8rem,2.7vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                A way of working guided by
                <span className="font-serif font-normal italic text-accent"> curiosity</span>.
              </h2>

              <ol className="mt-8 hidden space-y-2 border-t border-ink/15 pt-4 md:block">
                {approachItems.map((item, index) => (
                  <li
                    key={item.label}
                    data-step
                    className="flex items-baseline gap-3 text-[11px] uppercase tracking-[0.12em] transition-opacity duration-300"
                    style={{ opacity: index === 0 ? 1 : 0.3 }}
                  >
                    <span className="font-mono text-[9px] text-ink/40">{item.label}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative col-span-12 md:col-span-8 md:col-start-5 md:min-h-[54vh]">
              {approachItems.map((item, index) => (
                <div
                  key={item.label}
                  data-chapter
                  className={
                    index === 0
                      ? "relative flex flex-col justify-center"
                      : "relative flex flex-col justify-center md:absolute md:inset-0"
                  }
                >
                  <span
                    data-chapter-num
                    aria-hidden="true"
                    className="block select-none font-display text-[clamp(3.6rem,10vw,8rem)] font-bold leading-[0.8] tracking-[-0.06em] outline-type"
                  >
                    {item.label}
                  </span>
                  <h3 className="mt-4 max-w-[18ch] font-display text-[clamp(1.8rem,4.2vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.04em]">
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-[46ch] text-[clamp(0.95rem,1.25vw,1.1rem)] leading-relaxed text-ink/65">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 hidden md:block">
          <div className="shell pb-6">
            <div className="h-px w-full bg-ink/15">
              <div
                data-approach-bar
                className="h-px origin-left scale-x-0 bg-accent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
