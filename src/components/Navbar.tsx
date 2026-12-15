"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ColorIcon } from "@/components/TechLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profileData } from "@/data/profile";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollUI = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const nextScrolled = scrollTop > 24;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      const bar = progressBarRef.current;
      if (bar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        bar.style.transform = `scaleX(${nextProgress})`;
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollUI);
      }
    };

    updateScrollUI();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 will-change-transform transition-colors duration-200 ${
        scrolled
          ? "border-b border-border-hairline bg-paper/95 shadow-[0_1px_10px_rgba(20,20,19,0.03)]"
          : "border-b border-transparent bg-paper/75"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-border-hairline bg-stone-soft transition-colors group-hover:border-ink">
            <Image
              src="/images/shibin-avatar.jpg"
              alt={profileData.name}
              fill
              sizes="32px"
              className="object-cover object-top"
              priority
            />
          </span>
          <span>{profileData.name}</span>
          <span className="hidden font-mono text-[11px] font-normal text-ink-muted sm:inline">
            / SDET
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href={profileData.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-stone-soft"
          >
            <ColorIcon name="pdf" size={15} />
            Resume
            <ArrowUpRight className="h-3 w-3 text-ink-muted" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="h-9 w-9" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-hairline bg-surface text-ink"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle global scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full origin-left bg-accent will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-border-hairline bg-paper px-6 pb-6 pt-3 md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-stone-soft"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profileData.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-paper"
              >
                <ColorIcon name="pdf" size={16} />
                Open Resume PDF
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
