"use client";

import gsap from "gsap";
import { isCoarsePointer, prefersReducedMotion } from "@/lib/motion";

/** True only when a precise pointer is present and motion is allowed. */
export function canHover(): boolean {
  return !prefersReducedMotion() && !isCoarsePointer();
}

type TiltOptions = {
  /** Maximum rotation in degrees at the edges. */
  max?: number;
  /** Scale while hovered. */
  scale?: number;
  perspective?: number;
};

/**
 * Tilts an element toward the pointer. Purely additive: it only writes
 * rotation and scale, so existing scroll tweens keep working.
 */
export function attachTilt(el: HTMLElement, options: TiltOptions = {}) {
  const { max = 4.5, scale = 1.012, perspective = 900 } = options;
  if (!canHover()) return () => {};

  gsap.set(el, { transformPerspective: perspective, transformStyle: "preserve-3d" });

  const rotateX = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" });
  const rotateY = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" });

  const onEnter = () => {
    gsap.to(el, { scale, duration: 0.6, ease: "power3.out" });
  };

  const onMove = (event: PointerEvent) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX(-ny * max * 2);
    rotateY(nx * max * 2);
  };

  const onLeave = () => {
    rotateX(0);
    rotateY(0);
    gsap.to(el, { scale: 1, duration: 0.7, ease: "power3.out" });
  };

  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);

  return () => {
    el.removeEventListener("pointerenter", onEnter);
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
    gsap.set(el, { rotationX: 0, rotationY: 0, scale: 1 });
  };
}

/**
 * Lets individual characters lean toward the pointer like iron filings.
 * The falloff radius keeps the reaction local, so the word never wiggles
 * all at once. Direct updates keep it frame-tight without fighting the
 * intro or scroll timelines.
 */
export function attachCharMagnet(container: HTMLElement) {
  if (!canHover()) return () => {};

  const getChars = () => gsap.utils.toArray<HTMLElement>("[data-char]", container);
  let chars = getChars();
  if (!chars.length) return () => {};

  let rects: DOMRect[] = [];
  const radius = 170;

  const measure = () => {
    rects = chars.map((char) => char.getBoundingClientRect());
  };

  const apply = (pointerX: number, pointerY: number) => {
    chars.forEach((char, index) => {
      const rect = rects[index];
      if (!rect) return;
      const dx = pointerX - (rect.left + rect.width / 2);
      const dy = pointerY - (rect.top + rect.height / 2);
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
      gsap.set(char, {
        x: dx * 0.09 * pull,
        y: dy * 0.12 * pull - 10 * pull,
        rotation: (dx / radius) * 6 * pull,
      });
    });
  };

  const onEnter = () => {
    if (getChars().length !== chars.length) chars = getChars();
    measure();
  };

  const onMove = (event: PointerEvent) => {
    if (!rects.length) measure();
    apply(event.clientX, event.clientY);
  };

  const onLeave = () => {
    rects = [];
    chars.forEach((char) => {
      gsap.to(char, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  container.addEventListener("pointerenter", onEnter);
  container.addEventListener("pointermove", onMove);
  container.addEventListener("pointerleave", onLeave);

  return () => {
    container.removeEventListener("pointerenter", onEnter);
    container.removeEventListener("pointermove", onMove);
    container.removeEventListener("pointerleave", onLeave);
    gsap.set(chars, { clearProps: "transform" });
  };
}

type PointerPlayOptions = {
  /** Maximum rotation in degrees. */
  rotate?: number;
  /** Maximum drift in pixels. */
  move?: number;
};

/** A small decorative object that turns and drifts with the pointer. */
export function attachPointerPlay(el: HTMLElement, options: PointerPlayOptions = {}) {
  const { rotate = 24, move = 8 } = options;
  if (!canHover()) return () => {};

  const rotation = gsap.quickTo(el, "rotation", { duration: 0.9, ease: "power3.out" });
  const x = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" });
  const y = gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" });

  const onMove = (event: PointerEvent) => {
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
    const ny = (event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2);
    rotation(nx * rotate);
    x(nx * move);
    y(ny * move);
  };

  window.addEventListener("pointermove", onMove, { passive: true });

  return () => {
    window.removeEventListener("pointermove", onMove);
    rotation(0);
    x(0);
    y(0);
  };
}
