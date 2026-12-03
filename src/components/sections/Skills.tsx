"use client";

import { skills } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Skills() {
  useReveal();
  return (
    <section id="skills" className="section-pad hairline-t scroll-mt-24">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-start">
          <div className="col-span-12 md:col-span-4" data-reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted mb-4">Skills & Technologies</p>
            <h2 className="font-display text-[clamp(2rem,3vw,3rem)] leading-[1.05] text-balance max-w-[14ch]">
              Tools I work with and continue exploring.
            </h2>
            <p className="mt-5 text-muted leading-relaxed max-w-[36ch]">
              A practical set of technologies I use while learning, building, and experimenting with digital products.
            </p>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6" data-reveal>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-x-4 gap-y-5 md:gap-y-6 border-t border-line/70 pt-6">
              {skills.map((skill, i) => (
                <li key={skill} className="flex items-baseline gap-3 py-1 border-b border-line/50 pb-3">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg md:text-xl text-ink tracking-[-0.01em]">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
