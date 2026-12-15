"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { prefersReducedMotion } from "@/animations/gsap";
import { ColorIcon } from "@/components/TechLogo";
import {
  certificationsData,
  type CertificationItem,
} from "@/data/experience";

const AUTO_SCROLL_SPEED_PX_PER_SEC = 48;

export function CertificationsMarquee() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const halfWidthRef = useRef(0);
  const isInViewRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startLoopRef = useRef<(() => void) | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Cache scrollWidth/2 via ResizeObserver and pause RAF when offscreen or hidden
  useEffect(() => {
    const scroller = scrollerRef.current;
    const container = containerRef.current;
    if (!scroller || !container) return;

    const updateHalfWidth = () => {
      halfWidthRef.current = scroller.scrollWidth / 2;
    };
    updateHalfWidth();

    const resizeObserver = new ResizeObserver(updateHalfWidth);
    resizeObserver.observe(scroller);

    if (prefersReducedMotion()) {
      return () => resizeObserver.disconnect();
    }

    let rafId = 0;
    let lastTime = 0;
    let carry = 0;

    const shouldRun = () =>
      isInViewRef.current &&
      !document.hidden &&
      !isHoveredRef.current &&
      !isDraggingRef.current &&
      selectedIndex === null;

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!shouldRun()) return;

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      const halfWidth = halfWidthRef.current;
      if (halfWidth > 0) {
        carry += AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
        if (carry >= 1) {
          const step = Math.floor(carry);
          carry -= step;
          let next = scroller.scrollLeft + step;
          if (next >= halfWidth) {
            next -= halfWidth;
          }
          scroller.scrollLeft = next;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && shouldRun()) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    startLoopRef.current = startLoop;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = Boolean(entries[0]?.isIntersecting);
        if (isInViewRef.current) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "150px 0px" }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      startLoopRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [selectedIndex]);

  // Attach window-level mouse drag listeners without calling setPointerCapture on pointerdown,
  // so child button clicks always fire reliably to expand certificates.
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const delta = e.clientX - dragStartXRef.current;
      if (Math.abs(delta) > 6) {
        didDragRef.current = true;
        setIsDragging(true);
      }
      if (didDragRef.current) {
        scroller.scrollLeft = dragStartScrollRef.current - delta;
      }
    };

    const onMouseUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
      startLoopRef.current?.();
      setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  // Keep manual scroll seamless when reaching either boundary using cached halfWidth
  const handleScrollWrap = () => {
    const scroller = scrollerRef.current;
    const halfWidth = halfWidthRef.current;
    if (!scroller || halfWidth <= 0) return;

    if (scroller.scrollLeft >= halfWidth) {
      scroller.scrollLeft -= halfWidth;
    } else if (scroller.scrollLeft <= 0 && isDraggingRef.current) {
      scroller.scrollLeft += halfWidth;
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = scroller.scrollLeft;
  };

  const nudgeScroll = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const halfWidth = halfWidthRef.current || scroller.scrollWidth / 2;
    const step = 360 * direction;

    if (direction < 0 && scroller.scrollLeft + step < 0 && halfWidth > 0) {
      scroller.scrollLeft += halfWidth;
    }

    scroller.scrollBy({ left: step, behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % certificationsData.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + certificationsData.length) % certificationsData.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const selectedCert: CertificationItem | null =
    selectedIndex !== null ? certificationsData[selectedIndex] : null;

  return (
    <div className="mt-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <ColorIcon name="diploma" size={22} />
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            Certifications
          </h3>
          <span className="rounded-full border border-border-hairline bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
            {certificationsData.length} Verified Credentials
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="hidden font-mono text-[11px] text-ink-muted md:inline">
            Scroll or drag · Click to expand
          </span>

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => nudgeScroll(-1)}
              aria-label="Scroll certificates left"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink transition-colors hover:border-ink/40 hover:bg-paper"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudgeScroll(1)}
              aria-label="Scroll certificates right"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink transition-colors hover:border-ink/40 hover:bg-paper"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Linear auto-scroll + manual horizontal scroll container */}
      <div
        ref={containerRef}
        className="relative mt-6 overflow-hidden rounded-2xl border border-border-hairline bg-surface/60"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          startLoopRef.current?.();
        }}
      >
        {/* Subtle edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-stone-soft/80 to-transparent sm:w-14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-stone-soft/80 to-transparent sm:w-14"
        />

        <div
          ref={scrollerRef}
          onScroll={handleScrollWrap}
          onMouseDown={handleMouseDown}
          className={`cert-scroll flex w-full overflow-x-auto py-6 pl-5 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Set 1 (interactive & accessible) */}
          <div className="flex shrink-0 gap-5 pr-5">
            {certificationsData.map((cert, index) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                onSelect={() => {
                  if (!didDragRef.current) setSelectedIndex(index);
                }}
              />
            ))}
          </div>

          {/* Set 2 (seamless loop duplicate) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 gap-5 pr-5 motion-reduce:hidden"
          >
            {certificationsData.map((cert, index) => (
              <CertificateCard
                key={`${cert.id}-dup`}
                cert={cert}
                tabIndex={-1}
                onSelect={() => {
                  if (!didDragRef.current) setSelectedIndex(index);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Certificate preview modal */}
      <AnimatePresence>
        {selectedCert && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm dark:bg-black/75 sm:p-6"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border-hairline bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border-hairline bg-paper px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                  <h4
                    id="cert-modal-title"
                    className="truncate text-base font-semibold text-ink sm:text-lg"
                  >
                    {selectedCert.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-ink"
                    >
                      Verify
                      <ExternalLink
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink transition-colors hover:bg-stone-soft"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex max-h-[72vh] w-full items-center justify-center bg-stone-soft/50 p-4 sm:p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} certificate from ${selectedCert.issuer}`}
                  className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
                />
              </div>

              <div className="flex items-center justify-between border-t border-border-hairline bg-paper px-5 py-3 text-xs text-ink-muted sm:px-6">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + certificationsData.length) %
                        certificationsData.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink hover:border-ink"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Prev
                </button>
                <span className="font-mono">
                  {selectedIndex + 1} / {certificationsData.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex + 1) % certificationsData.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink hover:border-ink"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CertificateCard({
  cert,
  onSelect,
  tabIndex = 0,
}: {
  cert: CertificationItem;
  onSelect: () => void;
  tabIndex?: number;
}) {
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={onSelect}
      className="group flex w-[290px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-border-hairline bg-surface text-left transition-colors duration-200 hover:border-ink/40 sm:w-[340px]"
    >
      <div className="relative h-[215px] w-full overflow-hidden border-b border-border-hairline bg-paper sm:h-[245px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cert.image}
          alt={`${cert.title} certificate issued by ${cert.issuer}`}
          loading="eager"
          decoding="async"
          draggable={false}
          className="h-full w-full object-contain p-2.5 transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-hairline bg-paper/95 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
            {cert.issuer}
          </p>
          <h4 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-ink">
            {cert.title}
          </h4>
        </div>
        <p className="mt-3 font-mono text-[11px] text-ink-muted">
          Issued {cert.date}
        </p>
      </div>
    </button>
  );
}
