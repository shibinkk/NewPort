"use client";

import { ensureGsapRegistered, gsap, prefersReducedMotion } from "./gsap";

export function animateProjectsHorizontal(
  sectionEl: HTMLElement,
  pinWrapperEl: HTMLElement,
  trackEl: HTMLElement,
  progressBarEl: HTMLElement | null
): () => void {
  ensureGsapRegistered();

  if (prefersReducedMotion()) {
    return () => {};
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 1024px)", () => {
    const getScrollAmount = () => {
      const scrollDistance = trackEl.scrollWidth - pinWrapperEl.clientWidth;
      return Math.max(0, scrollDistance);
    };

    if (getScrollAmount() <= 0) return;

    const tween = gsap.to(trackEl, {
      x: () => -getScrollAmount(),
      ease: "none",
      force3D: true,
      scrollTrigger: {
        trigger: pinWrapperEl,
        start: "top 96px",
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        scrub: 0.25,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBarEl) {
            progressBarEl.style.transform = `scaleX(${self.progress})`;
          }
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  });

  mm.add("(max-width: 1023px)", () => {
    const cards = sectionEl.querySelectorAll("[data-project-card]");
    cards.forEach((card) => {
      gsap.from(card, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: card,
          start: "top 86%",
          once: true,
        },
      });
    });
  });

  return () => mm.revert();
}
