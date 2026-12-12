"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { animateHeroEntrance } from "@/animations/heroAnimations";
import { ColorIcon } from "@/components/TechLogo";
import { profileData } from "@/data/profile";

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    return animateHeroEntrance(containerRef.current);
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="bg-editorial-grid relative flex min-h-[92vh] flex-col justify-between border-b border-border-hairline pt-28 pb-10 sm:pt-36 sm:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div
          data-hero-eyebrow
          className="mb-8 inline-flex flex-wrap items-center gap-3 rounded-full border border-border-hairline bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted shadow-[0_1px_2px_rgba(20,20,19,0.03)]"
        >
          <span className="inline-flex items-center gap-2 text-ink">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            {profileData.role}
          </span>
          <span className="text-border-hairline" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ColorIcon name="location" size={14} />
            {profileData.location}
          </span>
        </div>

        <div className="max-w-4xl">
          <h1 className="text-[clamp(3rem,8vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                {profileData.name}
              </span>
            </span>
            <span className="block overflow-hidden pb-2 font-serif text-[clamp(2.5rem,6.6vw,5.25rem)] font-normal italic text-ink-muted">
              <span data-hero-line className="block">
                Quality, engineered end to end.
              </span>
            </span>
          </h1>

          <p
            data-hero-meta
            className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl"
          >
            {profileData.tagline}
          </p>

          <div
            data-hero-meta
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink/90"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profileData.resumePath}
              download="Shibin_KK_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border-hairline bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-stone-soft"
            >
              <ColorIcon name="pdf" size={16} />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Bottom editorial bar: key metrics + scroll prompt */}
      <div className="mx-auto mt-16 w-full max-w-6xl px-6 lg:px-8">
        <div
          data-hero-meta
          className="grid grid-cols-2 gap-6 border-t border-border-hairline pt-8 sm:grid-cols-4"
        >
          {profileData.highlights.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div
          data-hero-scroll
          className="mt-8 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-ink-muted"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            Scroll to explore
          </a>
          <span className="hidden sm:inline">
            Playwright · Selenium · Postman · JMeter
          </span>
        </div>
      </div>
    </section>
  );
}
