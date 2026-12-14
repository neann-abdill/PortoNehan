"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

type MagneticProps = {
  children: ReactNode;
  /** How far the element follows the pointer. 0.2 - 0.5 works best. */
  strength?: number;
  className?: string;
};

/** Pulls its child toward the pointer, then settles back with an elastic feel. */
export function Magnetic({ children, strength = 0.32, className = "" }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      xTo((event.clientX - (rect.left + rect.width / 2)) * strength);
      yTo((event.clientY - (rect.top + rect.height / 2)) * strength);
    };
    const onEnter = () => gsap.to(el, { scale: 1.03, duration: 0.4, ease: "power3.out" });
    const onLeave = () => {
      xTo(0);
      yTo(0);
      gsap.to(el, { scale: 1, duration: 0.5, ease: "power3.out" });
    };
    const onDown = () => gsap.to(el, { scale: 0.955, duration: 0.18, ease: "power2.out" });
    const onUp = () =>
      gsap.to(el, { scale: 1.03, duration: 0.6, ease: "elastic.out(1, 0.5)" });

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      gsap.set(el, { x: 0, y: 0, scale: 1 });
    };
  }, [strength]);

  return (
    <span ref={ref} className={`inline-flex will-change-transform ${className}`}>
      {children}
    </span>
  );
}
