"use client";

import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "./gsap";

export function animateAboutSection(container: HTMLElement): () => void {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const imageWrapper = container.querySelector("[data-about-media]");
    if (imageWrapper) {
      gsap.from(imageWrapper, {
        clipPath: "inset(12% 0% 12% 0% round 16px)",
        scale: 0.97,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        clearProps: "clipPath,transform,opacity",
        scrollTrigger: {
          trigger: imageWrapper,
          start: "top 84%",
          once: true,
        },
      });
    }

    const textItems = container.querySelectorAll("[data-about-stagger]");
    if (textItems.length) {
      gsap.from(textItems, {
        y: 24,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          once: true,
        },
      });
    }
  }, container);

  return () => ctx.revert();
}

export function animateSkillsSection(container: HTMLElement): () => void {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const heading = container.querySelectorAll("[data-skills-header]");
    if (heading.length) {
      gsap.from(heading, {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 84%",
          once: true,
        },
      });
    }

    const cards = container.querySelectorAll("[data-skill-card]");
    if (cards.length) {
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        stagger: 0.09,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-skills-grid]",
          start: "top 84%",
          once: true,
        },
      });
    }
  }, container);

  return () => ctx.revert();
}

export function animateExperienceSection(container: HTMLElement): () => void {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const line = container.querySelector("[data-timeline-line]");
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: "[data-timeline-list]",
            start: "top 78%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );
    }

    const items = container.querySelectorAll("[data-timeline-item]");
    items.forEach((item) => {
      gsap.from(item, {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          once: true,
        },
      });
    });

    ScrollTrigger.refresh();
  }, container);

  return () => ctx.revert();
}

export function animateRevealSection(container: HTMLElement): () => void {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const items = container.querySelectorAll("[data-reveal]");
    if (items.length) {
      gsap.from(items, {
        y: 24,
        opacity: 0,
        stagger: 0.09,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 84%",
          once: true,
        },
      });
    }
  }, container);

  return () => ctx.revert();
}
