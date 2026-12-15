"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ScrollTrigger } from "@/animations/gsap";
import { CertificationsMarquee } from "@/components/CertificationsMarquee";
import { ColorIcon } from "@/components/TechLogo";
import {
  educationData,
  workExperienceData,
  type ExperienceItem,
} from "@/data/experience";

type TrackFilter = "all" | "work" | "education";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const orgLogoMap: Record<string, { src: string; alt: string }> = {
  gritstone: {
    src: "/logos/gritstone-logo.svg",
    alt: "Gritstone Technologies logo",
  },
  luminar: {
    src: "/logos/luminar.png",
    alt: "Luminar Technolab logo",
  },
};

const filterTabs: Array<{
  id: TrackFilter;
  label: string;
  count: number;
  iconName?: "briefcase" | "graduation";
}> = [
  {
    id: "all",
    label: "All",
    count: workExperienceData.length + educationData.length,
  },
  {
    id: "work",
    label: "Experience",
    count: workExperienceData.length,
    iconName: "briefcase",
  },
  {
    id: "education",
    label: "Education",
    count: educationData.length,
    iconName: "graduation",
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<TrackFilter>("all");
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.08 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const showWork = activeTab === "all" || activeTab === "work";
  const showEducation = activeTab === "all" || activeTab === "education";

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-border-hairline bg-stone-soft/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            animate={{
              opacity: isSectionInView ? 1 : 0,
              y: isSectionInView ? 0 : shouldReduceMotion ? 0 : 18,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              ease: EASE_OUT_EXPO,
            }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
              04 / Experience &amp; Education
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Career progression &amp; academic foundation.
            </h2>
          </motion.div>

          {/* Segmented switcher for Experience & Education */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{
              opacity: isSectionInView ? 1 : 0,
              y: isSectionInView ? 0 : shouldReduceMotion ? 0 : 14,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: EASE_OUT_EXPO,
            }}
            role="tablist"
            aria-label="Filter experience and education"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-border-hairline bg-surface p-1 shadow-[0_1px_4px_rgba(20,20,19,0.03)]"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
                    isActive ? "text-paper" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="experience-filter-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.iconName && (
                      <ColorIcon name={tab.iconName} size={13} />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                        isActive
                          ? "bg-paper/15 text-paper"
                          : "bg-stone-soft text-ink-muted"
                      }`}
                    >
                      0{tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Separated Experience & Education tracks with smooth transitions */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: EASE_OUT_EXPO,
            }}
            onAnimationComplete={() => {
              ScrollTrigger.refresh();
            }}
            className="mt-12"
          >
            {showWork && (
              <TimelineSection
                id="work-experience"
                title="Work Experience"
                badge={`${workExperienceData.length} Roles`}
                period="Apr 2025 – Present"
                iconName="briefcase"
                items={workExperienceData}
                reduceMotion={shouldReduceMotion}
              />
            )}

            {showWork && showEducation && (
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: isSectionInView ? 1 : 0,
                  opacity: isSectionInView ? 1 : 0,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : 0.15,
                  ease: EASE_OUT_EXPO,
                }}
                aria-hidden="true"
                className="my-12 h-[1px] origin-left bg-border-hairline"
              />
            )}

            {showEducation && (
              <TimelineSection
                id="education"
                title="Education"
                badge="Academic Foundation"
                period="2020 – 2024"
                iconName="graduation"
                items={educationData}
                reduceMotion={shouldReduceMotion}
                delayOffset={activeTab === "all" ? 0.08 : 0}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Certifications */}
        <CertificationsMarquee />
      </div>
    </section>
  );
}

function TimelineSection({
  id,
  title,
  badge,
  period,
  iconName,
  items,
  reduceMotion,
  delayOffset = 0,
}: {
  id: string;
  title: string;
  badge: string;
  period: string;
  iconName: "briefcase" | "graduation";
  items: ExperienceItem[];
  reduceMotion: boolean;
  delayOffset?: number;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 82%", "end 68%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  const fadeMaskStyle = {
    maskImage:
      "linear-gradient(to bottom, #000 0%, #000 calc(100% - 28px), transparent 100%)",
    WebkitMaskImage:
      "linear-gradient(to bottom, #000 0%, #000 calc(100% - 28px), transparent 100%)",
  } as const;

  return (
    <div id={id} className="scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <ColorIcon name={iconName} size={19} />
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            {title}
          </h3>
          <span className="rounded-full border border-border-hairline bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
            {badge}
          </span>
        </div>

        <span className="font-mono text-xs text-ink-muted">{period}</span>
      </div>

      {/* Timeline track */}
      <div ref={trackRef} className="relative mt-6 pl-8 sm:pl-10">
        {/* Centered track wrapper starting at the first node center (38px) */}
        <div
          aria-hidden="true"
          style={fadeMaskStyle}
          className="pointer-events-none absolute bottom-4 left-[11px] top-[38px] z-0 flex w-[2px] -translate-x-1/2 justify-center sm:left-[15px]"
        >
          {/* Background hairline */}
          <div className="absolute inset-y-0 w-[1px] bg-border-hairline" />
          {/* Scroll-driven auto-fill accent line */}
          <motion.div
            style={{ scaleY: reduceMotion ? 1 : smoothProgress }}
            className="relative h-full w-[2px] origin-top bg-accent"
          />
        </div>

        <div className="space-y-6">
          {items.map((item, idx) => {
            const cardDelay = reduceMotion ? 0 : delayOffset + idx * 0.1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: cardDelay,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative rounded-2xl border border-border-hairline bg-surface p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_8px_28px_rgba(20,20,19,0.05)] sm:p-8"
              >
                {/* Timeline node centered on the 11px / 15px track axis */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[21px] top-7 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center sm:-left-[25px]"
                >
                  <motion.span
                    initial={{ scale: reduceMotion ? 1 : 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                      delay: cardDelay,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="flex h-5 w-5 items-center justify-center rounded-full border border-border-hairline bg-surface"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </motion.span>
                </span>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                        <ColorIcon
                          name={item.type === "work" ? "briefcase" : "graduation"}
                          size={14}
                        />
                        {item.type === "work" ? "Experience" : "Education"}
                      </span>

                      {item.badge && (
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 text-xl font-semibold text-ink">
                      {item.role}
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                      {orgLogoMap[item.id] && (
                        <span className="inline-flex items-center rounded-md border border-border-hairline bg-[#faf9f6] px-2 py-1">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={orgLogoMap[item.id].src}
                            alt={orgLogoMap[item.id].alt}
                            className="h-4 w-auto object-contain"
                          />
                        </span>
                      )}
                      <p className="text-sm font-medium text-ink-muted">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs font-medium text-ink">
                      {item.period}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                      <ColorIcon name="location" size={13} />
                      {item.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-border-hairline pt-5 text-sm leading-relaxed text-ink-muted">
                  {item.summary.map((point, pointIdx) => (
                    <li key={pointIdx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
