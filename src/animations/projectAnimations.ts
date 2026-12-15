"use client";

import { ensureGsapRegistered, gsap, prefersReducedMotion } from "./gsap";

export function animateProjectsHorizontal(
  sectionEl: HTMLElement,
  pinWrapperEl: HTMLElement,
  trackEl: HTMLElement,
  progressBarEl: HTMLElement | null,
  totalProjects: number,
  onActiveIndexChange?: (index: number) => void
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

    let lastIndex = 0;

    const tween = gsap.to(trackEl, {
      x: () => -getScrollAmount(),
      ease: "none",
      force3D: true,
      onUpdate: function () {
        const progress = this.progress();
        if (progressBarEl) {
          progressBarEl.style.transform = `scaleX(${progress})`;
        }
        if (onActiveIndexChange && totalProjects > 1) {
          const nextIndex = Math.min(
            totalProjects - 1,
            Math.max(0, Math.round(progress * (totalProjects - 1)))
          );
          if (nextIndex !== lastIndex) {
            lastIndex = nextIndex;
            onActiveIndexChange(nextIndex);
          }
        }
      },
      scrollTrigger: {
        trigger: pinWrapperEl,
        start: "top 80px",
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        scrub: 0.25,
        anticipatePin: 1,
        invalidateOnRefresh: true,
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
