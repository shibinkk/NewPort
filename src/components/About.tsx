"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { animateAboutSection } from "@/animations/scrollAnimations";
import { TechLogo } from "@/components/TechLogo";
import { profileData } from "@/data/profile";

type FocusModeId = "e2e" | "api" | "load";

interface FocusMode {
  id: FocusModeId;
  label: string;
  summary: string;
  logos: string[];
}

const focusModes: FocusMode[] = [
  {
    id: "e2e",
    label: "UI & E2E",
    summary: "Playwright + MCP Server & Selenium suites for reliable cross-browser and mobile flows.",
    logos: ["Playwright", "MCP Server", "Selenium", "Appium"],
  },
  {
    id: "api",
    label: "API",
    summary: "REST contract checks, schema assertions, and edge-case validation via Postman.",
    logos: ["Postman"],
  },
  {
    id: "load",
    label: "Load",
    summary: "Baseline throughput and concurrency stress verification using Apache JMeter.",
    logos: ["JMeter"],
  },
];

const pillars = [
  {
    label: "Automation",
    detail: "Playwright, MCP & Selenium",
  },
  {
    label: "API & Load",
    detail: "Postman & Apache JMeter",
  },
  {
    label: "Manual QA",
    detail: "Functional, Regression & E2E",
  },
];

const stackLogos = [
  "Playwright",
  "MCP Server",
  "Selenium",
  "Appium",
  "Postman",
  "JMeter",
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeMode, setActiveMode] = useState<FocusModeId>("e2e");
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (!sectionRef.current) return;
    return animateAboutSection(sectionRef.current);
  }, []);

  const currentMode =
    focusModes.find((mode) => mode.id === activeMode) ?? focusModes[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-border-hairline bg-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Minimalist Editorial Philosophy & Mode Switcher */}
          <div className="lg:col-span-5">
            <div
              data-about-media
              className="flex flex-col justify-between gap-7 rounded-2xl border border-border-hairline bg-surface p-6 shadow-[0_2px_16px_rgba(20,20,19,0.03)] sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  Quality Philosophy
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  QA READY
                </span>
              </div>

              <blockquote className="font-serif text-2xl leading-[1.3] text-ink sm:text-[1.75rem]">
                &ldquo;Confidence in every release—through fast feedback and
                disciplined coverage.&rdquo;
              </blockquote>

              {/* Compact interactive discipline toggle */}
              <div className="rounded-xl border border-border-hairline bg-paper p-4">
                <div
                  role="tablist"
                  aria-label="Testing discipline preview"
                  className="inline-flex items-center gap-1 rounded-full border border-border-hairline bg-surface p-1"
                >
                  {focusModes.map((mode) => {
                    const isActive = mode.id === activeMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveMode(mode.id)}
                        className={`relative cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-paper"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="about-mode-pill"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 400, damping: 32 }
                            }
                            className="absolute inset-0 rounded-full bg-ink"
                          />
                        )}
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentMode.id}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.2,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="mt-3.5"
                  >
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {currentMode.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {currentMode.logos.map((logo) => (
                        <span
                          key={logo}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                        >
                          <TechLogo name={logo} size={13} />
                          {logo}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean tool strip */}
              <div className="flex items-center justify-between border-t border-border-hairline pt-4">
                <span className="font-mono text-[11px] text-ink-muted">
                  Core Stack
                </span>
                <div className="flex items-center gap-3">
                  {stackLogos.map((logo) => (
                    <span
                      key={logo}
                      title={logo}
                      className="transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <TechLogo name={logo} size={16} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Concise bio & hairline pillars */}
          <div className="lg:col-span-7">
            <p
              data-about-stagger
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent"
            >
              01 / About
            </p>
            <h2
              data-about-stagger
              className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
            >
              Structured testing meets{" "}
              <span className="font-serif font-normal italic text-ink-muted">
                modern automation.
              </span>
            </h2>

            <p
              data-about-stagger
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {profileData.bio[0]}
            </p>

            <dl
              data-about-stagger
              className="mt-8 grid gap-6 border-t border-border-hairline pt-6 sm:grid-cols-3"
            >
              {pillars.map((pillar) => (
                <div key={pillar.label}>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {pillar.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink">
                    {pillar.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
