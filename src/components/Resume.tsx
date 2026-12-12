"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { animateRevealSection } from "@/animations/scrollAnimations";
import { ColorIcon } from "@/components/TechLogo";
import { profileData } from "@/data/profile";

export function Resume() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return animateRevealSection(sectionRef.current);
  }, []);

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="border-b border-border-hairline bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-8 rounded-3xl border border-border-hairline bg-surface p-8 sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-hairline bg-paper px-3 py-1 font-mono text-xs text-ink">
              <ColorIcon name="pdf" size={15} />
              Curriculum Vitae · PDF
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Need the complete resume?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Download or view the full two-page PDF detailing Shibin K K&apos;s
              SDET experience at Gritstone Technologies, Playwright MCP
              automation work, internships, education, projects, and
              certifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={profileData.resumePath}
              download="Shibin_KK_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink/90"
            >
              <ColorIcon name="pdf" size={16} />
              Download PDF
            </a>

            <a
              href={profileData.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-hairline bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-stone-soft"
            >
              Open in New Tab
              <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
