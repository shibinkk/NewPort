"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TechLogo } from "@/components/TechLogo";
import { qaKeyboardKeys, type QaKeyItem } from "@/data/skills";

type KeyTone = "ivory" | "sage" | "slate";

const KEY_BY_LEGEND: Record<string, { item: QaKeyItem; index: number }> = {};
qaKeyboardKeys.forEach((item, index) => {
  KEY_BY_LEGEND[item.legend] = { item, index };
});

function keycapClasses(tone: KeyTone, isPressed: boolean) {
  if (isPressed) {
    return "border-accent/80 bg-gradient-to-b from-[#EFFAF7] to-[#DCEFE9] text-accent";
  }
  switch (tone) {
    case "slate":
      return "border-[#4A5E59] bg-gradient-to-b from-[#6B827C] to-[#566B66] text-white hover:from-[#728A84] hover:to-[#5D736E]";
    case "sage":
      return "border-[#BDC9C3] bg-gradient-to-b from-[#E5ECE9] to-[#D2DDD8] text-[#2F3E3A] hover:from-[#EBF1EE] hover:to-[#DAE4DF]";
    case "ivory":
    default:
      return "border-[#DFDDD6] bg-gradient-to-b from-[#FFFFFF] to-[#F3F2EE] text-[#2B2B29] hover:from-[#FFFFFF] hover:to-[#F8F7F4]";
  }
}

function keycapShadow(tone: KeyTone, isPressed: boolean) {
  if (isPressed) {
    return "0 1px 0 #0F766E, 0 0 14px rgba(15,118,110,0.28), inset 0 1px 2px rgba(15,118,110,0.12)";
  }
  switch (tone) {
    case "slate":
      return "0 4px 0 #3E504B, 0 6px 10px rgba(20,20,19,0.16), inset 0 1px 0 rgba(255,255,255,0.22)";
    case "sage":
      return "0 4px 0 #B3C0BA, 0 6px 10px rgba(20,20,19,0.09), inset 0 1px 0 rgba(255,255,255,0.75)";
    case "ivory":
    default:
      return "0 4px 0 #CECCC4, 0 6px 10px rgba(20,20,19,0.08), inset 0 1px 0 rgba(255,255,255,0.95)";
  }
}

interface DecorativeKeyProps {
  label: string;
  subLabel?: string;
  colSpan: number;
  tone?: KeyTone;
  onClick?: () => void;
  ariaLabel?: string;
  glowColor?: string;
}

function MechanicalKey({
  label,
  subLabel,
  colSpan,
  tone = "ivory",
  onClick,
  ariaLabel,
  glowColor,
}: DecorativeKeyProps) {
  return (
    <div
      style={{ gridColumn: `span ${colSpan} / span ${colSpan}` }}
      className="relative"
    >
      {glowColor && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-0.5 -bottom-1.5 h-3.5 rounded-full"
          style={{
            background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 72%)`,
          }}
        />
      )}
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel || label}
        style={{ boxShadow: keycapShadow(tone, false) }}
        className={`relative flex h-10 w-full cursor-pointer flex-col items-center justify-center rounded-[7px] border px-1 font-mono text-[8px] font-semibold tracking-tight transition-transform duration-150 ease-out hover:-translate-y-[0.8px] active:translate-y-[3.5px] sm:h-11 sm:text-[9px] ${keycapClasses(
          tone,
          false
        )}`}
      >
        {subLabel && (
          <span className="text-[7px] leading-none opacity-70">{subLabel}</span>
        )}
        <span className="truncate leading-tight">{label}</span>
      </button>
    </div>
  );
}

interface ToolKeyProps {
  legend: string;
  colSpan?: number;
  isPressed: boolean;
  onSelect: () => void;
  glowColor: string;
  onKeyNav: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

function ToolKeycap({
  legend,
  colSpan = 4,
  isPressed,
  onSelect,
  glowColor,
  onKeyNav,
}: ToolKeyProps) {
  const entry = KEY_BY_LEGEND[legend];

  if (!entry) {
    return (
      <MechanicalKey
        label={legend}
        colSpan={colSpan}
        tone="ivory"
        glowColor={glowColor}
      />
    );
  }

  const { item } = entry;

  return (
    <div
      style={{ gridColumn: `span ${colSpan} / span ${colSpan}` }}
      className="relative"
    >
      {/* Subtle underglow matching reference keyboard without GPU blur filters */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-0.5 -bottom-1.5 h-4 rounded-full transition-opacity duration-200"
        style={{
          background: `radial-gradient(ellipse at center, ${
            isPressed ? "rgba(15, 118, 110, 0.55)" : glowColor
          } 0%, transparent 72%)`,
          opacity: isPressed ? 1 : 0.75,
        }}
      />
      <button
        id={`qa-key-${item.id}`}
        type="button"
        role="option"
        aria-selected={isPressed}
        aria-label={`${item.name} (${item.category})`}
        onClick={onSelect}
        onKeyDown={onKeyNav}
        style={{ boxShadow: keycapShadow("ivory", isPressed) }}
        className={`group relative flex h-10 w-full cursor-pointer flex-col items-center justify-center rounded-[7px] border p-1 transition-[transform,box-shadow,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-11 ${
          isPressed
            ? "translate-y-[3.5px]"
            : "hover:-translate-y-[1px] active:translate-y-[3.5px]"
        } ${keycapClasses("ivory", isPressed)}`}
      >
        {/* Top-left subtle QWERTY key legend */}
        <span
          className={`absolute left-1.5 top-0.5 font-mono text-[7px] font-semibold leading-none ${
            isPressed ? "text-accent" : "text-ink-muted/65"
          }`}
        >
          {item.legend}
        </span>

        {/* Active LED dot */}
        {isPressed && (
          <span
            aria-hidden="true"
            className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_5px_rgba(15,118,110,0.8)]"
          />
        )}

        {/* Colourful Tool Logo */}
        <TechLogo
          name={item.name}
          size={18}
          invertInDark={false}
          className="mt-1 h-[17px] w-[17px] transition-transform duration-200 group-hover:scale-110 sm:h-[19px] sm:w-[19px]"
        />
      </button>
    </div>
  );
}

const ROW_1_KEYS = [
  { label: "`", subLabel: "~" },
  { label: "1", subLabel: "!" },
  { label: "2", subLabel: "@" },
  { label: "3", subLabel: "#" },
  { label: "4", subLabel: "$" },
  { label: "5", subLabel: "%" },
  { label: "6", subLabel: "^" },
  { label: "7", subLabel: "&" },
  { label: "8", subLabel: "*" },
  { label: "9", subLabel: "(" },
  { label: "0", subLabel: ")" },
  { label: "-", subLabel: "_" },
  { label: "=", subLabel: "+" },
];

const ROW_2_LETTERS = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]"];
const ROW_3_LETTERS = ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'"];
const ROW_4_LETTERS = ["Z", "X", "C", "V", "B", "N", "M", "<", ">", "?"];

const UNDERGLOW_PALETTE = [
  "rgba(56, 189, 248, 0.35)",
  "rgba(45, 212, 191, 0.35)",
  "rgba(167, 139, 250, 0.32)",
  "rgba(251, 191, 36, 0.28)",
  "rgba(52, 211, 153, 0.35)",
];

function getGlow(colIndex: number) {
  return UNDERGLOW_PALETTE[colIndex % UNDERGLOW_PALETTE.length];
}

export function SkillsKeyboard() {
  // Defaultly show Playwright pressed with its corresponding description
  const [activeIndex, setActiveIndex] = useState(0);
  const [knobAngle, setKnobAngle] = useState(0);

  const activeKey: QaKeyItem = qaKeyboardKeys[activeIndex];

  const selectIndex = (nextIdx: number) => {
    const normalized =
      (nextIdx + qaKeyboardKeys.length) % qaKeyboardKeys.length;
    setActiveIndex(normalized);
    setKnobAngle((prev) => prev + 24);
  };

  const handleKeyNav = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (activeIndex + 1) % qaKeyboardKeys.length;
      selectIndex(next);
      document.getElementById(`qa-key-${qaKeyboardKeys[next].id}`)?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev =
        (activeIndex - 1 + qaKeyboardKeys.length) % qaKeyboardKeys.length;
      selectIndex(prev);
      document.getElementById(`qa-key-${qaKeyboardKeys[prev].id}`)?.focus();
    }
  };

  return (
    <div className="space-y-7">
      {/* Realistic 75% Mechanical Keyboard */}
      <div className="overflow-x-auto pb-2">
        <div
          style={{ perspective: "1400px" }}
          className="mx-auto min-w-[780px] max-w-[960px] pt-8"
        >
          <div className="relative">
            {/* White braided USB-C cable emerging from top-left like reference photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-[12%] z-0 flex flex-col items-center"
            >
              <div className="h-6 w-1.5 bg-gradient-to-b from-transparent via-[#E5E3DD] to-[#D4D1C8]" />
              <div className="h-3 w-3.5 rounded-t-[4px] border border-[#D4D1C8] bg-[#F5F4F0]" />
            </div>

            {/* Outer 3D Keyboard Case (light sage-ivory frame matching UI) */}
            <div className="relative z-10 rounded-[22px] border border-[#C8D3CE] border-b-[11px] border-b-[#B2C0BA] bg-gradient-to-b from-[#EAEFED] via-[#DCE4E0] to-[#CFD9D4] p-3 shadow-[0_26px_48px_-16px_rgba(20,20,19,0.18)] transition-transform duration-500 ease-out dark:border-[#323a37] dark:border-b-[#1f2623] dark:shadow-[0_26px_48px_-16px_rgba(0,0,0,0.55)] sm:p-4 lg:[transform:rotateX(7deg)] lg:hover:[transform:rotateX(2deg)]">
              {/* Inner recessed switch plate */}
              <div
                role="listbox"
                aria-label="75 percent mechanical QA stack keyboard"
                className="space-y-1.5 rounded-[14px] border border-[#BCC8C2] bg-[#434D4A] p-2 shadow-[inset_0_3px_10px_rgba(0,0,0,0.28)] sm:space-y-2 sm:p-2.5"
              >
                {/* ROW 0: Function Row + Rotary Knob (64 cols) */}
                <div className="grid grid-cols-[repeat(64,minmax(0,1fr))] items-center gap-1">
                  <MechanicalKey
                    label="ESC"
                    colSpan={4}
                    tone="slate"
                    onClick={() => selectIndex(0)}
                    ariaLabel="Reset to Playwright"
                    glowColor={getGlow(0)}
                  />
                  <div className="col-span-1" />
                  {["F1", "F2", "F3", "F4"].map((fn, idx) => (
                    <MechanicalKey
                      key={fn}
                      label={fn}
                      colSpan={4}
                      tone="ivory"
                      glowColor={getGlow(idx + 1)}
                    />
                  ))}
                  <div className="col-span-1" />
                  {["F5", "F6", "F7", "F8"].map((fn, idx) => (
                    <MechanicalKey
                      key={fn}
                      label={fn}
                      colSpan={4}
                      tone="sage"
                      glowColor={getGlow(idx + 5)}
                    />
                  ))}
                  <div className="col-span-1" />
                  {["F9", "F10", "F11", "F12"].map((fn, idx) => (
                    <MechanicalKey
                      key={fn}
                      label={fn}
                      colSpan={4}
                      tone="ivory"
                      glowColor={getGlow(idx + 9)}
                    />
                  ))}
                  <MechanicalKey
                    label="DEL"
                    colSpan={4}
                    tone="sage"
                    glowColor={getGlow(13)}
                  />

                  {/* 3D Metallic Rotary Knob (clickable to cycle tools) */}
                  <div className="col-span-5 flex items-center justify-center pl-1">
                    <motion.button
                      type="button"
                      onClick={() => selectIndex(activeIndex + 1)}
                      aria-label="Turn rotary knob to cycle next QA tool"
                      animate={{ rotate: knobAngle }}
                      whileTap={{ scale: 0.94 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 24,
                      }}
                      className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#9EB0A8] bg-gradient-to-br from-[#F7F9F8] via-[#DCE4E0] to-[#B4C3BC] shadow-[0_4px_0_#7F9189,0_6px_10px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-11 sm:w-11"
                    >
                      <span className="h-7 w-7 rounded-full border border-white/80 bg-gradient-to-br from-[#FFFFFF] to-[#D4DFDA] shadow-inner sm:h-8 sm:w-8" />
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 h-1.5 w-1 rounded-full bg-accent"
                      />
                    </motion.button>
                  </div>
                </div>

                {/* ROW 1: Number Row (64 cols) */}
                <div className="grid grid-cols-[repeat(64,minmax(0,1fr))] gap-1">
                  {ROW_1_KEYS.map((k, idx) => (
                    <MechanicalKey
                      key={k.label}
                      label={k.label}
                      subLabel={k.subLabel}
                      colSpan={4}
                      tone="ivory"
                      glowColor={getGlow(idx)}
                    />
                  ))}
                  <MechanicalKey
                    label="BACKSPACE"
                    colSpan={8}
                    tone="sage"
                    onClick={() => selectIndex(activeIndex - 1)}
                    ariaLabel="Previous QA tool"
                    glowColor={getGlow(13)}
                  />
                  <MechanicalKey
                    label="HOME"
                    colSpan={4}
                    tone="sage"
                    onClick={() => selectIndex(0)}
                    glowColor={getGlow(14)}
                  />
                </div>

                {/* ROW 2: TAB + Tool Logo Keys Q..P + [ ] + \ + PGUP (64 cols) */}
                <div className="grid grid-cols-[repeat(64,minmax(0,1fr))] gap-1">
                  <MechanicalKey
                    label="TAB"
                    colSpan={6}
                    tone="sage"
                    onClick={() => selectIndex(activeIndex + 1)}
                    glowColor={getGlow(0)}
                  />
                  {ROW_2_LETTERS.map((letter, idx) => {
                    const mapped = KEY_BY_LEGEND[letter];
                    return (
                      <ToolKeycap
                        key={letter}
                        legend={letter}
                        isPressed={
                          mapped ? mapped.index === activeIndex : false
                        }
                        onSelect={() => mapped && selectIndex(mapped.index)}
                        glowColor={getGlow(idx + 1)}
                        onKeyNav={handleKeyNav}
                      />
                    );
                  })}
                  <MechanicalKey
                    label="|"
                    subLabel="\"
                    colSpan={6}
                    tone="ivory"
                    glowColor={getGlow(13)}
                  />
                  <MechanicalKey
                    label="PGUP"
                    colSpan={4}
                    tone="sage"
                    onClick={() => selectIndex(activeIndex - 1)}
                    glowColor={getGlow(14)}
                  />
                </div>

                {/* ROW 3: CAPS + Tool Logo Keys A..G + H..L ; ' + ENTER + PGDN (64 cols) */}
                <div className="grid grid-cols-[repeat(64,minmax(0,1fr))] gap-1">
                  <MechanicalKey
                    label="CAPS"
                    colSpan={7}
                    tone="sage"
                    glowColor={getGlow(0)}
                  />
                  {ROW_3_LETTERS.map((letter, idx) => {
                    const mapped = KEY_BY_LEGEND[letter];
                    return (
                      <ToolKeycap
                        key={letter}
                        legend={letter}
                        isPressed={
                          mapped ? mapped.index === activeIndex : false
                        }
                        onSelect={() => mapped && selectIndex(mapped.index)}
                        glowColor={getGlow(idx + 2)}
                        onKeyNav={handleKeyNav}
                      />
                    );
                  })}
                  <MechanicalKey
                    label="ENTER"
                    colSpan={9}
                    tone="slate"
                    onClick={() => selectIndex(activeIndex + 1)}
                    ariaLabel="Next QA tool"
                    glowColor={getGlow(13)}
                  />
                  <MechanicalKey
                    label="PGDN"
                    colSpan={4}
                    tone="sage"
                    onClick={() => selectIndex(activeIndex + 1)}
                    glowColor={getGlow(14)}
                  />
                </div>

                {/* ROW 4: SHIFT + Discipline Logo Keys Z..M + < > ? + SHIFT + UP + LEDs (64 cols) */}
                <div className="grid grid-cols-[repeat(64,minmax(0,1fr))] items-center gap-1">
                  <MechanicalKey
                    label="SHIFT"
                    colSpan={9}
                    tone="sage"
                    glowColor={getGlow(0)}
                  />
                  {ROW_4_LETTERS.map((letter, idx) => {
                    const mapped = KEY_BY_LEGEND[letter];
                    return (
                      <ToolKeycap
                        key={letter}
                        legend={letter}
                        isPressed={
                          mapped ? mapped.index === activeIndex : false
                        }
                        onSelect={() => mapped && selectIndex(mapped.index)}
                        glowColor={getGlow(idx + 3)}
                        onKeyNav={handleKeyNav}
                      />
                    );
                  })}
                  <MechanicalKey
                    label="SHIFT"
                    colSpan={7}
                    tone="sage"
                    glowColor={getGlow(13)}
                  />
                  <MechanicalKey
                    label="▲"
                    colSpan={4}
                    tone="slate"
                    onClick={() => selectIndex(activeIndex - 1)}
                    ariaLabel="Previous tool"
                    glowColor={getGlow(14)}
                  />
                  {/* Three subtle status indicator LEDs on right like reference keyboard */}
                  <div className="col-span-4 flex flex-col items-center justify-center gap-1">
                    <span className="h-1 w-2.5 rounded-full bg-accent shadow-[0_0_5px_rgba(15,118,110,0.9)]" />
                    <span className="h-1 w-2.5 rounded-full bg-[#7A8C86]" />
                    <span className="h-1 w-2.5 rounded-full bg-[#7A8C86]" />
                  </div>
                </div>

                {/* ROW 5: CTRL WIN ALT SPACEBAR ALT FN + Arrows (64 cols) */}
                <div className="grid grid-cols-[repeat(64,minmax(0,1fr))] gap-1">
                  <MechanicalKey label="CTRL" colSpan={5} tone="sage" />
                  <MechanicalKey label="WIN" colSpan={5} tone="sage" />
                  <MechanicalKey label="ALT" colSpan={5} tone="sage" />
                  <MechanicalKey
                    label={`SPACE  ·  ACTIVE: ${activeKey.name.toUpperCase()}`}
                    colSpan={25}
                    tone="slate"
                    onClick={() => selectIndex(activeIndex + 1)}
                    ariaLabel="Press spacebar to cycle tools"
                    glowColor="rgba(15, 118, 110, 0.35)"
                  />
                  <MechanicalKey label="ALT" colSpan={5} tone="sage" />
                  <MechanicalKey label="FN" colSpan={5} tone="sage" />
                  <div className="col-span-2" />
                  <MechanicalKey
                    label="◀"
                    colSpan={4}
                    tone="slate"
                    onClick={() => selectIndex(activeIndex - 1)}
                    ariaLabel="Previous tool"
                  />
                  <MechanicalKey
                    label="▼"
                    colSpan={4}
                    tone="slate"
                    onClick={() => selectIndex(activeIndex + 1)}
                    ariaLabel="Next tool"
                  />
                  <MechanicalKey
                    label="▶"
                    colSpan={4}
                    tone="slate"
                    onClick={() => selectIndex(activeIndex + 1)}
                    ariaLabel="Next tool"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Animated Popup Description Card */}
      <div
        aria-live="polite"
        className="mx-auto max-w-[960px] overflow-hidden rounded-2xl border border-border-hairline bg-surface p-5 shadow-[0_18px_40px_-14px_rgba(20,20,19,0.09)] sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_8px_rgba(15,118,110,0.65)]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              Key [{activeKey.legend}] Pressed · {activeKey.keyCode}
            </span>
            <span className="hidden rounded-full border border-border-hairline bg-paper px-2.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline-block">
              {activeKey.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label="Previous tool key"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-hairline bg-paper text-ink transition-colors hover:border-ink/40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[3.5rem] text-center font-mono text-xs text-ink-muted">
              {activeIndex + 1} / {qaKeyboardKeys.length}
            </span>
            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label="Next tool key"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-hairline bg-paper text-ink transition-colors hover:border-ink/40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey.id}
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 grid items-center gap-6 md:grid-cols-12"
          >
            <div className="flex items-center gap-4 md:col-span-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-gradient-to-b from-[#FFFFFF] to-[#EFF7F5] shadow-[0_5px_0_#C7E0DA,0_10px_18px_rgba(15,118,110,0.12)] dark:from-[#1d2523] dark:to-[#131918] dark:shadow-[0_5px_0_#134e48,0_10px_18px_rgba(0,0,0,0.35)]">
                <TechLogo name={activeKey.name} size={32} />
              </div>
              <div>
                <span className="inline-block rounded-full border border-border-hairline bg-paper px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted md:hidden">
                  {activeKey.category}
                </span>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl md:mt-0">
                  {activeKey.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {activeKey.summary}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border-hairline bg-paper p-4 md:col-span-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                My Experience &amp; Usage
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeKey.usage}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
