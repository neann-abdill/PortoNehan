"use client";

import Image from "next/image";
import { projects } from "@/data/projects";
import { useReveal } from "@/lib/motion";

const layoutClasses: Record<string, string> = {
  landscape: "md:col-span-7",
  portrait: "md:col-span-5 md:mt-16 lg:mt-24",
  wide: "md:col-span-8 md:col-start-2",
  square: "md:col-span-4 md:col-start-8 md:-mt-8 lg:-mt-16",
};

const aspectClasses: Record<string, string> = {
  landscape: "aspect-[7/5]",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

export function SelectedWorks() {
  useReveal();

  return (
    <section id="works" className="section-pad hairline-t scroll-mt-24">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12 md:mb-16 items-end" data-reveal>
          <div className="col-span-12 md:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted mb-4">Selected Works</p>
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.75rem)] leading-[1.02] text-balance">
              Projects shaped by exploration and intent.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-5 md:col-start-8 text-muted text-base md:text-lg leading-relaxed max-w-[40ch]">
            A selection of things I&apos;ve been building and learning through — presented honestly, with room to grow.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-14 md:gap-y-20 items-start">
          {projects.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              className={`col-span-12 ${layoutClasses[project.layout] || "md:col-span-6"} group`}
            >
              <a
                href={project.href || undefined}
                className={`block ${project.href ? "cursor-pointer" : "cursor-default"}`}
                aria-label={project.href ? `View ${project.title}` : undefined}
                tabIndex={project.href ? 0 : -1}
              >
                <div className={`relative overflow-hidden bg-line/20 ${aspectClasses[project.layout] || "aspect-[4/3]"}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-standard)] group-hover:scale-[1.03]"
                  />
                </div>
              </a>
              <div className="mt-5 md:mt-6 grid grid-cols-12 gap-x-4 gap-y-3">
                <div className="col-span-12 sm:col-span-7">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-2xl md:text-[2rem] leading-tight">{project.title}</h3>
                  </div>
                  <p className="text-sm md:text-[0.98rem] text-muted leading-relaxed max-w-[46ch]">
                    {project.description}
                  </p>
                </div>
                <div className="col-span-12 sm:col-span-5 sm:text-right">
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-3">
                    {project.category}
                  </p>
                  <ul className="flex flex-wrap sm:justify-end gap-x-3 gap-y-1" aria-label={`Technologies for ${project.title}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="text-xs md:text-[13px] text-ink/80">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {project.href ? (
                    <p className="mt-3 text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors">View project</p>
                  ) : (
                    <p className="mt-3 font-mono text-[11px] tracking-[0.12em] uppercase text-muted/80">Link available when provided</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
