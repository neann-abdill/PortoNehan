"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    index: "01",
    ghost: "Question",
    words: ["Every", "project", "begins", "with", "a", "quiet"],
    accent: ["question."],
  },
  {
    index: "02",
    ghost: "Structure",
    words: ["Structure,", "rhythm,", "and", "code", "give", "it"],
    accent: ["shape."],
  },
  {
    index: "03",
    ghost: "Feeling",
    words: ["Then", "it", "becomes", "something", "you", "can"],
    accent: ["feel."],
  },
];

export function ScrollStudy() {
  const root = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = root.current;
    const stage = panel.current;
    if (!section || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const chapterEls = gsap.utils.toArray<HTMLElement>("[data-chapter]", stage);
      const ghostEls = gsap.utils.toArray<HTMLElement>("[data-ghost]", stage);
      const indicators = gsap.utils.toArray<HTMLElement>("[data-indicator]", stage);

      gsap.set(chapterEls.slice(1), { autoAlpha: 0 });
      gsap.set(ghostEls.slice(1), { autoAlpha: 0 });
      gsap.set(indicators.slice(1), { autoAlpha: 0 });

      // Opening chapter arrives as the panel comes into view.
      gsap.from(gsap.utils.toArray<HTMLElement>("[data-word]", chapterEls[0]), {
        autoAlpha: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=320%",
          pin: stage,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // The scene itself lasts three units of scroll.
      const TOTAL = 3;

      // Progress hairline + rotating mark run for the whole scene.
      tl.fromTo(
        "[data-progress]",
        { scaleX: 0 },
        { scaleX: 1, duration: TOTAL, ease: "none" },
        0
      );
      tl.fromTo(
        "[data-spin]",
        { rotate: 0 },
        { rotate: 225, duration: TOTAL, ease: "none" },
        0
      );

      // Ghost words drift slowly behind the statements.
      tl.fromTo(
        ghostEls,
        { xPercent: 2 },
        { xPercent: -3, duration: TOTAL, ease: "none" },
        0
      );

      const beats = [
        { enter: null, exit: 0.55 },
        { enter: 0.85, exit: 1.65 },
        { enter: 1.95, exit: null },
      ];

      beats.forEach((beat, i) => {
        if (beat.enter !== null) {
          tl.to(chapterEls[i], { autoAlpha: 1, duration: 0.01 }, beat.enter);
          tl.fromTo(
            gsap.utils.toArray<HTMLElement>("[data-word]", chapterEls[i]),
            { autoAlpha: 0, y: 34 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
            },
            beat.enter
          );
          tl.to(ghostEls[i], { autoAlpha: 1, duration: 0.35 }, beat.enter);
          tl.to(indicators[i], { autoAlpha: 1, duration: 0.2 }, beat.enter);
        }

        if (beat.exit !== null) {
          tl.to(
            chapterEls[i],
            { autoAlpha: 0, y: -28, duration: 0.3, ease: "power2.in" },
            beat.exit
          );
          tl.to(ghostEls[i], { autoAlpha: 0, duration: 0.3 }, beat.exit);
          tl.to(indicators[i], { autoAlpha: 0, duration: 0.2 }, beat.exit);
        }
      });

      // Final statement settles rather than leaving the frame.
      tl.fromTo(
        chapterEls[2],
        { scale: 0.985 },
        { scale: 1, duration: 1.05, ease: "none" },
        1.95
      );

      // Later sections mount after this pin changes page height, and webfonts
      // can reflow the statements — re-measure both once they settle.
      const refresh = () => ScrollTrigger.refresh();
      if (document.fonts) document.fonts.ready.then(refresh);
      const raf = requestAnimationFrame(refresh);
      return () => cancelAnimationFrame(raf);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="motion"
      aria-label="A study in motion"
      className="relative bg-ink text-paper"
    >
      <div
        ref={panel}
        data-motion-panel
        className="relative flex h-[100svh] min-h-[560px] w-full flex-col overflow-hidden"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 flex justify-between px-[8%]">
            {[0, 1, 2, 3].map((line) => (
              <span key={line} className="h-full w-px bg-paper/[0.07]" />
            ))}
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            {chapters.map((chapter) => (
              <span
                key={chapter.index}
                data-ghost
                className="absolute select-none whitespace-nowrap font-display text-[clamp(6rem,22vw,17rem)] leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(246,244,239,0.13)]"
              >
                {chapter.ghost}
              </span>
            ))}
          </div>

          <div
            data-spin
            className="absolute right-[8%] top-[22%] h-10 w-10 text-accent/80 md:h-16 md:w-16"
          >
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M24 2v44M2 24h44M8.7 8.7l30.6 30.6M39.3 8.7L8.7 39.3" />
            </svg>
          </div>
        </div>

        <div className="container-editorial relative z-10 flex items-center justify-between pt-24 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55 md:pt-28 md:text-[11px]">
          <span>A study in motion</span>
          <span className="relative block h-3 w-24 text-right tabular-nums">
            {chapters.map((chapter) => (
              <span
                key={chapter.index}
                data-indicator
                className="absolute right-0 top-0 whitespace-nowrap"
              >
                {chapter.index} / 03
              </span>
            ))}
          </span>
        </div>

        <div className="container-editorial relative z-10 grid flex-1 content-center">
          {chapters.map((chapter) => (
            <p
              key={chapter.index}
              data-chapter
              className="col-start-1 row-start-1 max-w-[18ch] font-display text-[clamp(2.1rem,5.6vw,4.75rem)] leading-[1.04] tracking-[-0.02em] text-balance"
            >
              {chapter.words.map((word, i) => (
                <span key={`word-${i}`} data-word className="mr-[0.2em] inline-block">
                  {word}
                </span>
              ))}
              {chapter.accent.map((word, i) => (
                <span
                  key={`accent-${i}`}
                  data-word
                  className="mr-[0.2em] inline-block italic text-accent"
                >
                  {word}
                </span>
              ))}
            </p>
          ))}
        </div>

        <div className="container-editorial relative z-10 pb-10 md:pb-12">
          <div className="h-px w-full bg-paper/15">
            <div data-progress className="h-px origin-left scale-x-0 bg-accent" />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
            <span>Question → Structure → Feeling</span>
            <span className="hidden sm:inline">Keep scrolling</span>
          </div>
        </div>
      </div>
    </section>
  );
}
