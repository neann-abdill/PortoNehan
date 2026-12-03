"use client";

import { approachItems } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Approach() {
  useReveal();
  return (
    <section id="approach" className="section-pad hairline-t scroll-mt-24">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-12 md:mb-14" data-reveal>
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted mb-4">Personal Approach</p>
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.03] text-balance">
              A way of working guided by curiosity and care.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-5 md:col-start-8 text-muted text-base md:text-lg leading-relaxed max-w-[42ch] md:pt-10">
            I try to approach each project not just as something to finish, but as an opportunity to understand, experiment, and make something considered.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-12">
          <div className="col-span-12 lg:col-span-7 lg:col-start-1 space-y-10 md:space-y-12">
            {approachItems.map((item, idx) => (
              <div
                key={item.label}
                data-reveal
                className={`grid grid-cols-12 gap-x-4 gap-y-2 pb-8 border-b border-line/60 ${idx % 2 === 1 ? "md:pl-8 lg:pl-16" : ""}`}
              >
                <p className="col-span-12 sm:col-span-2 font-mono text-[11px] tracking-[0.18em] uppercase text-muted pt-1">
                  {item.label}
                </p>
                <div className="col-span-12 sm:col-span-10">
                  <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight mb-3">{item.title}</h3>
                  <p className="text-muted leading-relaxed max-w-[56ch]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <aside className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-24" data-reveal>
            <div className="border-t border-line/70 pt-6 lg:sticky lg:top-28">
              <p className="font-display text-xl md:text-2xl leading-snug text-ink/90">
                &ldquo;I&apos;m interested in building things that feel useful, clear, and quietly thoughtful.&rdquo;
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.16em] uppercase text-muted">An ongoing practice</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
