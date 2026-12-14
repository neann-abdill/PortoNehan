"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Three-part cursor: a fast dot, a trailing ring, and a small label pill for
 * elements with `data-cursor-label`. Solid cyan (#3EC2FF) with a subtle dark
 * outline keeps it visible on both paper and ink sections without relying on
 * blend modes.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [text, setText] = useState("");
  const labelText = useRef("");
  const hovered = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dotEl = dot.current;
    const ringEl = ring.current;
    const labelEl = label.current;
    if (!dotEl || !ringEl || !labelEl) return;

    document.documentElement.classList.add("cursor-on");
    gsap.set([dotEl, ringEl, labelEl], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dotEl, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dotEl, "y", { duration: 0.08, ease: "power2.out" });
    const ringX = gsap.quickTo(ringEl, "x", { duration: 0.55, ease: "power3.out" });
    const ringY = gsap.quickTo(ringEl, "y", { duration: 0.55, ease: "power3.out" });
    const labelX = gsap.quickTo(labelEl, "x", { duration: 0.7, ease: "power3.out" });
    const labelY = gsap.quickTo(labelEl, "y", { duration: 0.7, ease: "power3.out" });

    let shown = false;

    const ringScale = () => {
      if (!hovered.current) return 1;
      return labelText.current ? 2.3 : 1.7;
    };

    const onMove = (event: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([dotEl, ringEl], { opacity: 1, duration: 0.25 });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      labelX(event.clientX + 24);
      labelY(event.clientY + 20);
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor], input, textarea, select"
      ) as HTMLElement | null;
      hovered.current = Boolean(target);
      const nextLabel = target?.dataset.cursorLabel ?? "";
      labelText.current = nextLabel;
      if (nextLabel) setText(nextLabel);

      gsap.to(ringEl, {
        scale: ringScale(),
        borderColor: target
          ? "rgba(62,194,255,1)"
          : "rgba(62,194,255,0.65)",
        duration: 0.45,
        ease: "power3.out",
      });
      gsap.to(dotEl, { scale: target ? 0 : 1, duration: 0.35, ease: "power3.out" });
      gsap.to(labelEl, {
        autoAlpha: nextLabel ? 1 : 0,
        duration: 0.25,
        ease: "power2.out",
      });
    };

    const onDown = () =>
      gsap.to(ringEl, { scale: ringScale() * 0.78, duration: 0.2, overwrite: "auto" });
    const onUp = () =>
      gsap.to(ringEl, {
        scale: ringScale(),
        duration: 0.4,
        ease: "elastic.out(1, 0.6)",
        overwrite: "auto",
      });
    const onLeave = () => {
      shown = false;
      gsap.to([dotEl, ringEl, labelEl], { opacity: 0, duration: 0.25 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("cursor-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9000]">
      <div
        ref={dot}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#3EC2FF] shadow-[0_0_0_1.5px_rgba(14,13,11,0.55),0_0_10px_rgba(62,194,255,0.5)]"
      />
      <div
        ref={ring}
        className="fixed left-0 top-0 h-10 w-10 rounded-full border-[1.5px] border-[#3EC2FF] shadow-[0_0_0_1px_rgba(14,13,11,0.28)]"
      />
      <div
        ref={label}
        className="fixed left-0 top-0 whitespace-nowrap rounded-full bg-[#3EC2FF] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink opacity-0 shadow-[0_0_0_1px_rgba(14,13,11,0.28)]"
      >
        {text}
      </div>
    </div>
  );
}
