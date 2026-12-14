"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

export function smoothScrollTo(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function easeOutExpo(): string {
  return "expo.out";
}

/** Refresh trigger positions after fonts and lazy images settle. */
export function refreshScrollTriggers() {
  if (typeof window === "undefined") return;
  ScrollTrigger.refresh();
}

/** Animate a hairline rule drawing itself when a section arrives. */
export function drawRule(el: HTMLElement | null) {
  if (!el || prefersReducedMotion()) return;
  gsap.from(el, {
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1.2,
    ease: "expo.inOut",
    scrollTrigger: { trigger: el, start: "top 92%", once: true },
  });
}

export { gsap, ScrollTrigger };
