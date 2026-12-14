"use client";

import { useEffect } from "react";
import { refreshScrollTriggers, registerGsap } from "@/lib/motion";

/**
 * Registers GSAP once, then re-measures trigger positions after webfonts,
 * lazy images and the first paint. This keeps pinned sections accurate after
 * a refresh or a slow image load.
 */
export function MotionRoot() {
  useEffect(() => {
    registerGsap();

    const refresh = () => refreshScrollTriggers();
    const timers = [160, 700, 1600].map((ms) => window.setTimeout(refresh, ms));

    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    const images = Array.from(document.images).filter((image) => !image.complete);
    images.forEach((image) => image.addEventListener("load", refresh));

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("load", refresh);
      images.forEach((image) => image.removeEventListener("load", refresh));
    };
  }, []);

  return null;
}
