"use client";

import { useRef } from "react";
import gsap from "gsap";
import { contactLinks } from "@/data/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { Marquee } from "@/components/ui/Marquee";
import { SplitLine } from "@/components/ui/Split";
import { ArrowUpRight } from "@/components/ui/Doodles";
import {
  drawRule,
  prefersReducedMotion,
  registerGsap,
  useIsoLayoutEffect,
} from "@/lib/motion";

const socials = contactLinks.filter((link) => link.label.toLowerCase() !== "email");
const email = contactLinks.find((link) => link.label.toLowerCase() === "email");

export function Contact() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      drawRule(el.querySelector("[data-contact-rule]"));

      if (prefersReducedMotion()) return;

      // The dark contact sheet wipes up over the light section before it.
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "top 40%",
            scrub: 0.5,
          },
        }
      );

      gsap.from("[data-contact-head] [data-char]", {
        yPercent: 118,
        duration: 1,
        stagger: 0.018,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 65%", once: true },
      });

      gsap.from("[data-contact-intro]", {
        autoAlpha: 0,
        y: 24,
        duration: 0.9,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 60%", once: true },
      });

      gsap.fromTo(
        "[data-contact-drift]",
        { xPercent: 4 },
        {
          xPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      gsap.from("[data-contact-row]", {
        autoAlpha: 0,
        y: 26,
        duration: 0.8,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector("[data-contact-links]"), start: "top 85%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden bg-night text-paper"
    >
      <div className="shell flex items-center gap-4 pt-14 md:pt-20">
        <span className="kicker text-paper/50">05 / Contact</span>
        <span data-contact-rule className="h-px flex-1 origin-left bg-paper/20" />
        <span className="kicker text-paper/35">Indonesia · GMT+7</span>
      </div>

      <div className="relative mt-10 md:mt-16">
        <div
          aria-hidden="true"
          data-contact-drift
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[26vw] italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(241,237,228,0.16)]"
        >
          Say hello — Say hello — Say hello
        </div>

        <div className="shell relative grid grid-cols-12 items-end gap-x-6 gap-y-12 pb-16 md:pb-20">
          <h2
            data-contact-head
            className="col-span-12 font-display text-[clamp(2.5rem,7.4vw,7rem)] font-bold uppercase leading-[0.84] tracking-[-0.05em] lg:col-span-9"
          >
            <SplitLine text="LET'S MAKE" />
            <span className="block text-accent">
              <SplitLine text="SOMETHING" />
            </span>
            <span className="mt-2 block font-serif text-[0.6em] font-normal italic normal-case tracking-[-0.03em] text-paper/85">
              <SplitLine text="that matters." />
            </span>
          </h2>

          <div className="col-span-12 lg:col-span-3 lg:justify-self-end">
            {email && (
              <div data-contact-intro>
                <Magnetic strength={0.34}>
                  <a
                    href={email.href}
                    data-cursor-label="Email"
                    className="group relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-accent text-paper md:h-40 md:w-40"
                  >
                    <span aria-hidden="true" className="absolute inset-3 rounded-full border border-paper/30" />
                    <span className="relative block h-6 overflow-hidden font-serif text-2xl italic leading-none">
                      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                        Say hello
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                      >
                        Let&apos;s talk
                      </span>
                    </span>
                    <span className="mt-2 kicker text-paper/70">Email me</span>
                    <ArrowUpRight className="mt-2 h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </a>
                </Magnetic>
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        data-contact-links
        className="shell grid grid-cols-12 gap-x-6 gap-y-10 border-t border-paper/15 py-10 md:py-12"
      >
        <div data-contact-row className="col-span-12 md:col-span-4">
          <p className="kicker text-paper/40">Direct</p>
          {email && (
            <a
              href={email.href}
              data-cursor-label="Email"
              className="link-line mt-3 inline-block pb-1 font-serif text-xl italic text-paper md:text-2xl"
            >
              {email.href.replace("mailto:", "")}
            </a>
          )}
          <p className="mt-5 max-w-[26ch] text-[10px] leading-relaxed text-paper/30">
            Contact links are placeholders — edit src/data/content.ts.
          </p>
        </div>

        <ul className="col-span-12 md:col-span-7 md:col-start-6">
          {socials.map((link) => (
            <li key={link.label} data-contact-row>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                data-cursor-label="Visit"
                className="group relative isolate flex items-center justify-between gap-4 overflow-hidden border-t border-paper/15 py-4 last:border-b md:py-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-[0.55s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <span className="relative flex items-baseline gap-4 transition-colors duration-300 group-hover:text-paper">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-paper/35 transition-colors group-hover:text-paper/60">
                    {link.label.slice(0, 2)}
                  </span>
                  <span className="font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-none">
                    {link.label}
                  </span>
                </span>
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-paper">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-paper/15 py-4">
        <Marquee
          speed={30}
          separator="✺"
          items={["Let's talk", "Say hello", "Start a conversation", "Open to learn"].map(
            (item) => (
              <span
                key={item}
                className="font-serif text-[clamp(1.6rem,3.6vw,2.8rem)] italic leading-none text-paper/80"
              >
                {item}
              </span>
            )
          )}
        />
      </div>
    </section>
  );
}
