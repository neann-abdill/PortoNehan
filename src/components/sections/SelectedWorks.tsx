"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { projects } from "@/data/projects";
import { SplitLine } from "@/components/ui/Split";
import { ArrowUpRight } from "@/components/ui/Doodles";
import { attachTilt } from "@/lib/interactions";
import {
  drawRule,
  prefersReducedMotion,
  registerGsap,
  smoothScrollTo,
  useIsoLayoutEffect,
} from "@/lib/motion";

const widths = ["lg:w-[42vw]", "lg:w-[30vw]", "lg:w-[54vw]", "lg:w-[34vw]"];
const heights = ["lg:h-[44vh]", "lg:h-[58vh]", "lg:h-[38vh]", "lg:h-[52vh]"];
const offsets = ["lg:mt-0", "lg:mt-[8vh]", "lg:mt-0", "lg:mt-[12vh]"];

export function SelectedWorks() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useIsoLayoutEffect(() => {
    registerGsap();
    const section = root.current;
    const stageEl = stage.current;
    const trackEl = track.current;
    if (!section || !stageEl || !trackEl) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      drawRule(section.querySelector("[data-works-rule]"));

      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", trackEl);
      const projectPanels = gsap.utils.toArray<HTMLElement>("[data-project]", trackEl);

      mm.add("(min-width: 1024px)", () => {
        const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);

        const intro = trackEl.querySelector("[data-panel]");
        if (intro) {
          gsap.from(intro.querySelectorAll("[data-char]"), {
            yPercent: 115,
            duration: 0.9,
            stagger: 0.02,
            ease: "expo.out",
            scrollTrigger: { trigger: section, start: "top 65%", once: true },
          });
        }

        const tween = gsap.to(trackEl, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: stageEl,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress.current) {
                gsap.set(progress.current, { scaleX: self.progress });
              }
              if (counter.current) {
                const index = Math.min(
                  projectPanels.length,
                  Math.max(1, Math.ceil(self.progress * projectPanels.length))
                );
                counter.current.textContent = `0${index} / 0${projectPanels.length}`;
              }
            },
          },
        });

        panels.forEach((panel) => {
          const media = panel.querySelector("[data-media]");
          const inner = panel.querySelector("[data-media-inner]");
          const title = panel.querySelector("[data-title]");

          if (media) {
            gsap.from(media, {
              clipPath: "inset(0% 0% 100% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left 96%",
                end: "left 58%",
                scrub: 0.6,
              },
            });
          }

          if (inner) {
            gsap.from(inner, {
              xPercent: 10,
              scale: 1.18,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left 100%",
                end: "left 40%",
                scrub: 0.8,
              },
            });
          }

          if (title) {
            gsap.from(title, {
              yPercent: 118,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left 88%",
                once: true,
              },
            });
          }

          const meta = panel.querySelectorAll("[data-panel-meta]");
          if (meta.length) {
            gsap.from(meta, {
              autoAlpha: 0,
              y: 26,
              duration: 0.8,
              stagger: 0.08,
              ease: "expo.out",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left 86%",
                once: true,
              },
            });
          }
        });
      });

      mm.add("(max-width: 1023px)", () => {
        projectPanels.forEach((panel) => {
          const media = panel.querySelector("[data-media]");
          const meta = panel.querySelectorAll("[data-panel-meta]");

          if (media) {
            gsap.from(media, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1.1,
              ease: "expo.inOut",
              scrollTrigger: { trigger: panel, start: "top 88%", once: true },
            });
          }
          if (meta.length) {
            gsap.from(meta, {
              autoAlpha: 0,
              y: 24,
              duration: 0.8,
              stagger: 0.07,
              ease: "expo.out",
              scrollTrigger: { trigger: panel, start: "top 82%", once: true },
            });
          }
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Each cover leans toward the pointer; touches stay flat on touch screens.
  useIsoLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const cleanups = gsap.utils
      .toArray<HTMLElement>("[data-tilt]", section)
      .map((el) => attachTilt(el, { max: 4, scale: 1.01 }));
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <section ref={root} id="works" className="relative scroll-mt-0 bg-night text-paper">
      <div className="shell flex items-center gap-4 pt-10 md:pt-14">
        <span className="kicker text-paper/50">02 / Selected works</span>
        <span data-works-rule className="h-px flex-1 origin-left bg-paper/20" />
        <span className="kicker hidden text-paper/35 sm:block">Moves sideways</span>
      </div>

      <div
        ref={stage}
        data-works-stage
        className="relative lg:flex lg:h-[100svh] lg:items-center lg:overflow-hidden"
      >
        <div
          ref={track}
          data-works-track
          className="flex flex-col gap-16 px-[clamp(1.15rem,3vw,3.25rem)] py-16 lg:h-full lg:flex-row lg:items-center lg:gap-[5vw] lg:px-0 lg:py-0 lg:pl-[4vw] lg:pr-[10vw]"
        >
          {/* intro panel */}
          <div data-panel className="shrink-0 lg:w-[34vw]">
            <p className="kicker mb-6 text-paper/40">A horizontal showcase</p>
            <h2 className="font-display text-[clamp(2.9rem,7vw,6.4rem)] font-bold uppercase leading-[0.82] tracking-[-0.05em]">
              <SplitLine text="SELECTED" />
              <span className="block text-accent">
                <SplitLine text="WORKS" />
              </span>
            </h2>
            <p
              data-panel-meta
              className="mt-8 max-w-[34ch] text-sm leading-relaxed text-paper/60"
            >
              A selection of things I&apos;ve been building and learning through — presented
              honestly, with room to grow.
            </p>
            <div
              data-panel-meta
              className="mt-10 flex items-center gap-3 kicker text-paper/35"
            >
              <span className="h-px w-10 bg-paper/30" />
              Keep scrolling
            </div>
          </div>

          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            const isOpen = openId === project.id;
            return (
              <article
                key={project.id}
                data-project
                data-panel
                className={`group relative shrink-0 ${widths[index % widths.length]} ${offsets[index % offsets.length]}`}
              >
                <div
                  data-media
                  data-tilt
                  data-cursor
                  data-cursor-label="View project"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-label={`Preview ${project.title}`}
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    setOpenId(isOpen ? null : project.id);
                  }}
                  className={`relative h-[44vh] overflow-hidden border border-paper/15 bg-ink-soft sm:h-[52vh] ${heights[index % heights.length]}`}
                >
                  <div data-media-inner className="absolute inset-0">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 1023px) 92vw, 54vw"
                      className="object-cover opacity-90 transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-night/85 via-night/10 to-transparent"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-4 z-[5] flex -translate-y-1 items-center gap-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 md:left-6"
                  >
                    <span className="h-px w-6 bg-accent" />
                    <span className="kicker text-paper/70">Open preview</span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-3 font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-none outline-type-paper opacity-80 md:right-6"
                  >
                    {number}
                  </span>

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 md:inset-x-6 md:bottom-5">
                    <div className="min-w-0">
                      <p className="kicker text-paper/55">{project.category}</p>
                      <h3 className="mt-1.5 overflow-hidden">
                        <span
                          data-title
                          className="block font-serif text-[clamp(1.7rem,3vw,2.9rem)] italic leading-[1.05]"
                        >
                          {project.title}
                        </span>
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-paper/30 transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div
                    aria-hidden={!isOpen}
                    className={`absolute inset-0 z-10 flex flex-col justify-between bg-night/92 p-5 transition-opacity duration-500 md:p-6 ${
                      isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    <span className="kicker text-accent">{project.category}</span>
                    <p className="max-w-[22ch] font-serif text-[clamp(1.6rem,2.6vw,2.4rem)] italic leading-[1.05] text-paper">
                      Case study soon — still learning in public.
                    </p>
                    <span className="kicker text-paper/40">Click to close</span>
                  </div>
                </div>

                <div
                  data-panel-meta
                  className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-3"
                >
                  <p className="max-w-[46ch] text-[12.5px] leading-relaxed text-paper/55">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1" aria-label={`Technologies for ${project.title}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="kicker text-paper/35">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}

          {/* end panel */}
          <div data-panel className="flex shrink-0 flex-col justify-center lg:w-[26vw]">
            <p className="kicker text-paper/40">End of the line — {String(projects.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
            <p className="mt-5 font-serif text-[clamp(2rem,4vw,3.4rem)] italic leading-[0.95] text-paper">
              More experiments are on the way.
            </p>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollTo("#contact");
              }}
              data-cursor-label="Talk"
              className="group mt-8 inline-flex w-fit items-center gap-3 border border-paper/25 px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 hover:border-accent hover:bg-accent"
            >
              Talk about an idea
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden lg:block">
          <div className="flex items-center justify-between gap-6 px-[clamp(1.15rem,3vw,3.25rem)] pb-5">
            <span ref={counter} className="font-mono text-[10px] tracking-[0.18em] text-paper/50">
              01 / {String(projects.length).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-paper/20">
              <div ref={progress} className="h-px origin-left scale-x-0 bg-accent" />
            </div>
            <span className="kicker text-paper/35">Drag by scrolling</span>
          </div>
        </div>
      </div>
    </section>
  );
}
