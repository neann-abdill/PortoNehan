"use client";

import { contactLinks } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Contact() {
  useReveal();
  return (
    <section id="contact" className="section-pad hairline-t scroll-mt-24">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 items-end">
          <div className="col-span-12 lg:col-span-7" data-reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted mb-4">Contact</p>
            <h2 className="font-display text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.02em] text-balance max-w-[11ch]">
              Have an idea? Let&apos;s make something <span className="italic">meaningful</span>.
            </h2>
            <p className="mt-6 text-muted text-base md:text-lg leading-relaxed max-w-[46ch]">
              I&apos;m open to learning opportunities, collaborations, and conversations about thoughtful digital work.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9" data-reveal>
            <div className="border-t border-line/70 pt-6">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted mb-5">Find me</p>
              <ul className="space-y-4">
                {contactLinks.map((link) => (
                  <li key={link.label} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-line/50 pb-3">
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-lg md:text-xl text-ink hover:text-muted transition-colors duration-200"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                    </a>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted/80">
                      {link.placeholder ? "Placeholder" : ""}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-muted leading-relaxed">
                Contact links are editable placeholders — replace them in <code className="font-mono text-[11px]">src/data/content.ts</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
