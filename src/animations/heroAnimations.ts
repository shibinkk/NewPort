"use client";

import { ensureGsapRegistered, gsap, prefersReducedMotion } from "./gsap";

export function animateHeroEntrance(container: HTMLElement): () => void {
  ensureGsapRegistered();

  if (prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out", duration: 0.85 },
    });

    tl.from("[data-hero-eyebrow]", {
      y: 16,
      opacity: 0,
      duration: 0.6,
      clearProps: "transform,opacity",
    })
      .from(
        "[data-hero-line]",
        {
          yPercent: 105,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          clearProps: "transform,opacity",
        },
        "-=0.3"
      )
      .from(
        "[data-hero-meta]",
        {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          clearProps: "transform,opacity",
        },
        "-=0.45"
      )
      .from(
        "[data-hero-scroll]",
        {
          y: 12,
          opacity: 0,
          duration: 0.6,
          clearProps: "transform,opacity",
        },
        "-=0.35"
      );
  }, container);

  return () => ctx.revert();
}
