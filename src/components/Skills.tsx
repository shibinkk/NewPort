"use client";

import { useEffect, useRef } from "react";
import { animateSkillsSection } from "@/animations/scrollAnimations";
import { SkillsKeyboard } from "@/components/SkillsKeyboard";

export function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return animateSkillsSection(sectionRef.current);
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-b border-border-hairline bg-stone-soft/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              data-skills-header
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent"
            >
              02 / Skills &amp; Technologies
            </p>
            <h2
              data-skills-header
              className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Tools &amp; disciplines across the QA stack.
            </h2>
          </div>
          <p
            data-skills-header
            className="max-w-md text-sm leading-relaxed text-ink-muted"
          >
            Click any logo keycap on the 75% mechanical keyboard below (or turn
            the rotary knob) to inspect each tool and testing discipline.
          </p>
        </div>

        <div data-skills-grid className="mt-10">
          <div data-skill-card>
            <SkillsKeyboard />
          </div>
        </div>
      </div>
    </section>
  );
}
