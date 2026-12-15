"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { animateProjectsHorizontal } from "@/animations/projectAnimations";
import { ColorIcon, TechLogo } from "@/components/TechLogo";
import { projectsData } from "@/data/projects";

export function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !pinWrapperRef.current || !trackRef.current) {
      return;
    }
    return animateProjectsHorizontal(
      sectionRef.current,
      pinWrapperRef.current,
      trackRef.current,
      progressBarRef.current,
      projectsData.length,
      setActiveIndex
    );
  }, []);

  const activeProject = projectsData[activeIndex] ?? projectsData[0];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-b border-border-hairline bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
              03 / Featured Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Selected Projects &amp; QA Showcase
            </h2>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Scroll to scrub
            </span>
            <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Pinned horizontal track on desktop, vertical stack on mobile/tablet */}
      <div
        ref={pinWrapperRef}
        className="mt-8 overflow-hidden lg:mt-8"
      >
        <div
          ref={trackRef}
          className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:mx-0 lg:w-max lg:max-w-none lg:flex-row lg:gap-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:will-change-transform"
        >
          {projectsData.map((project) => (
            <article
              key={project.id}
              data-project-card
              className="grid overflow-hidden rounded-2xl border border-border-hairline bg-surface shadow-[0_2px_16px_rgba(20,20,19,0.03)] lg:w-[86vw] lg:max-w-[1000px] lg:shrink-0 lg:grid-cols-12"
            >
              {/* Visual showcase */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-border-hairline bg-stone-soft lg:col-span-5 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Project narrative: Problem, Approach, Outcome */}
              <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:px-7 lg:py-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                        <span>{project.index}</span>
                        <span className="text-ink-muted">/</span>
                        <span>{project.category}</span>
                      </span>
                      {project.id === "hrms-qa" && (
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-paper px-2.5 py-0.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/logos/espace.svg"
                            alt="Espace HRMS logo"
                            width={14}
                            height={13}
                            className="h-3 w-auto object-contain"
                          />
                          <span className="font-mono text-[10px] font-medium text-ink-muted">
                            Espace / Espacia
                          </span>
                        </div>
                      )}
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {project.title}
                  </h3>

                  <dl className="mt-3.5 space-y-2.5 text-[13px] leading-relaxed sm:text-sm">
                    <div>
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                        Problem
                      </dt>
                      <dd className="mt-0.5 text-ink-muted">
                        {project.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                        Approach
                      </dt>
                      <dd className="mt-0.5 text-ink-muted">
                        {project.approach}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                        Outcome
                      </dt>
                      <dd className="mt-0.5 text-ink">{project.outcome}</dd>
                    </div>
                  </dl>

                  <ul className="mt-3.5 space-y-1 border-t border-border-hairline pt-3">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-ink-muted"
                      >
                        <ColorIcon name="check" size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      <TechLogo name={tag} size={13} />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop horizontal scrub indicator */}
        <div className="mx-auto mt-5 hidden max-w-6xl px-8 lg:block">
          <div className="flex items-center justify-between gap-4 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-2 text-ink">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>
                {activeProject.index} — {activeProject.title}
              </span>
            </span>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {projectsData.map((project, idx) => (
                  <span
                    key={project.id}
                    className={`rounded px-1.5 py-0.5 text-[11px] transition-colors duration-200 ${
                      idx === activeIndex
                        ? "bg-accent-soft font-semibold text-accent"
                        : "text-ink-muted/70"
                    }`}
                  >
                    {project.index}
                  </span>
                ))}
              </div>
              <span className="text-ink-muted">
                0{activeIndex + 1} / 0{projectsData.length}
              </span>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-border-hairline"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-accent will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
