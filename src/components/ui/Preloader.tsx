"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "@/components/ui/Logo";
import { prefersReducedMotion, useIsoLayoutEffect } from "@/lib/motion";

declare global {
  interface Window {
    __preloaderComplete?: boolean;
  }
}

/**
 * Full-screen preloader shown on the first real page load. Tracks actual
 * image/font readiness, locks scroll, then exits with a curtain reveal that
 * hands off to the hero entrance animation.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(true);
  const [value, setValue] = useState(0);
  const progressRef = useRef({ v: 0 });
  const doneRef = useRef(false);
  const waitTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const fallbackTimer = useRef<number | null>(null);

  const markComplete = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    window.__preloaderComplete = true;
    window.dispatchEvent(new CustomEvent("preloader:complete"));
  };

  useIsoLayoutEffect(() => {
    if (typeof window === "undefined") return;

    // Respect reduced motion: skip the experience entirely.
    if (prefersReducedMotion()) {
      markComplete();
      return;
    }

    const alreadyLoaded =
      document.readyState === "complete" &&
      Array.from(document.images).every((img) => img.complete);
    if (alreadyLoaded) {
      markComplete();
      setActive(false);
      return;
    }

    // Lock background scroll.
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const images = Array.from(document.images);
    const total = Math.max(images.length, 1);
    let loaded = images.filter((img) => img.complete).length;

    const setProgress = (target: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(target)));
      gsap.to(progressRef.current, {
        v: clamped,
        duration: 0.45,
        ease: "power2.out",
        onUpdate: () => {
          setValue(Math.round(progressRef.current.v));
          if (bar.current) {
            bar.current.style.transform = `scaleX(${progressRef.current.v / 100})`;
          }
        },
      });
    };

    const updateFromImages = () => {
      setProgress((loaded / total) * 85);
    };

    const onLoad = () => {
      loaded = Math.min(total, loaded + 1);
      updateFromImages();
    };

    images.forEach((img) => {
      if (img.complete) return;
      img.addEventListener("load", onLoad, { once: true });
      img.addEventListener("error", onLoad, { once: true });
    });

    updateFromImages();

    const fontPromise = document.fonts?.ready?.then(() => {
      setProgress(Math.max(progressRef.current.v, 92));
    }) ?? Promise.resolve();

    const loadPromise = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      // Show 100 briefly, then exit.
      exitTimer.current = window.setTimeout(() => {
        const rootEl = root.current;
        if (!rootEl) {
          setActive(false);
          document.body.style.overflow = prevOverflow;
          document.documentElement.style.overflow = prevHtmlOverflow;
          markComplete();
          return;
        }
        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => {
            setActive(false);
            document.body.style.overflow = prevOverflow;
            document.documentElement.style.overflow = prevHtmlOverflow;
            markComplete();
            // Refresh scroll triggers after layout settles.
            window.setTimeout(() => {
              try {
                ScrollTrigger.refresh();
              } catch {
                /* ignore */
              }
            }, 120);
          },
        });
        // Typography slides away.
        if (word.current) {
          tl.to(word.current, { yPercent: -120, autoAlpha: 0, duration: 0.6 }, 0);
        }
        if (pct.current) {
          tl.to(pct.current, { autoAlpha: 0, y: -12, duration: 0.4 }, 0.05);
        }
        if (bar.current) {
          tl.to(bar.current.parentElement, { autoAlpha: 0, duration: 0.3 }, 0.1);
        }
        // Curtain lifts.
        tl.to(rootEl, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 0.25);
      }, 420);
    };

    // Wait for fonts + window load, but never longer than 4.5s.
    Promise.all([fontPromise, loadPromise]).then(() => {
      waitTimer.current = window.setTimeout(finish, 120);
    });
    fallbackTimer.current = window.setTimeout(finish, 4500);

    return () => {
      if (waitTimer.current) window.clearTimeout(waitTimer.current);
      if (exitTimer.current) window.clearTimeout(exitTimer.current);
      if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);
      images.forEach((img) => {
        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onLoad);
      });
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ink text-paper"
      style={{ willChange: "transform" }}
    >
      <div className="shell w-full">
        <p className="kicker mb-6 text-paper/50">Nehan — Portfolio</p>
        <div ref={word} className="overflow-hidden pb-2">
          <Logo
            title="NEHAN"
            className="h-[clamp(3.5rem,14vw,11rem)] w-auto text-paper"
          />
        </div>
        <div className="mt-10 flex items-center gap-6">
          <div className="relative h-px flex-1 overflow-hidden bg-paper/20">
            <div
              ref={bar}
              className="absolute inset-y-0 left-0 w-full origin-left bg-[#3EC2FF]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span
            ref={pct}
            className="font-mono text-sm tabular-nums text-paper/80"
          >
            {String(value).padStart(3, "0")}%
          </span>
        </div>
        <p className="kicker mt-4 text-paper/40">Preparing the work</p>
      </div>
    </div>
  );
}
