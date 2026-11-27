"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { prefersReducedMotion } from "@/components/logo/playLogoAnimation";

let instance: Lenis | null = null;
export const getLenis = () => instance;

/** Smoothly scroll to a target (number, selector or element), with native fallback. */
export function scrollToTarget(target: number | string | HTMLElement, offset = 0) {
  if (instance) {
    instance.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, behavior });
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior });
  }
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Smooth scrolling is a desktop enhancement only. Touch devices keep native momentum
    // scrolling, which is smoother and avoids Safari repaint glitches.
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancelled = false;
    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      instance = new LenisCtor({ autoRaf: true, lerp: 0.1, anchors: { offset: -96 } });
    });
    return () => {
      cancelled = true;
      instance?.destroy();
      instance = null;
    };
  }, []);

  useEffect(() => {
    instance?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
