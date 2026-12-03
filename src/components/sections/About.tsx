"use client";

import Image from "next/image";
import { useReveal } from "@/lib/motion";

export function About() {
  useReveal();

  return (
    <section id="about" className="section-pad hairline-t scroll-mt-24">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-14">
          <div className="col-span-12 md:col-span-4 lg:col-span-3" data-reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted mb-4">About</p>
            <h2 className="font-display text-[clamp(2rem,3vw,3rem)] leading-[1.05] text-balance">
              Learning, building, and shaping ideas with care.
            </h2>
          </div>

          <div className="col-span-12 md:col-span-8 lg:col-span-5 lg:col-start-5" data-reveal>
            <div className="space-y-5 text-[1.0625rem] md:text-lg leading-relaxed text-ink/90 max-w-[62ch]">
              <p>
                I&apos;m Nehan Abdillah, a student in Indonesia with a growing passion for programming and technology. What draws me in is the process of turning an idea into something people can actually see, use, and feel.
              </p>
              <p>
                My interests sit at the intersection of frontend development, UI/UX, and digital product building. I enjoy exploring how thoughtful interfaces, clear structure, and solid implementation can come together to create meaningful experiences.
              </p>
              <p>
                I&apos;m still learning and experimenting — building real projects, trying new tools, and refining my craft one step at a time. For me, development is as much about curiosity and intention as it is about code.
              </p>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-7 md:col-span-6 lg:col-span-3 lg:col-start-10 md:mt-8 lg:mt-16" data-reveal>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden bg-line/20">
                <Image
                  src="/images/about-placeholder.jpg"
                  alt="Placeholder image representing Nehan's workspace and process."
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
                A space for curiosity and craft
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
