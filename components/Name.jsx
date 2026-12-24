"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SealStamp from "./SealStamp";
import { SITE } from "@/lib/data";

const SEAL_MOTTOS = [
  { kanji: "富", note: "Software Craftsman · HCMC (GMT+7)" },
  { kanji: "匠", note: "Clean Architecture · Async Ready" },
  { kanji: "誠", note: "Honest Scope · Tested Handover" },
];

/**
 * Classical Portrait Colophon Signature ("Chữ lồng chữ").
 * - Back layer: Wide-tracked uppercase "PAUL" + petite lowercase "e"
 * - Front layer: Expressive Vietnamese ink-brush calligraphy ("Nguyễn Minh Phú") + clickable Hanko seal
 */
export default function Name({ className = "" }) {
  const [hovered, setHovered] = useState(false);
  const [mottoIdx, setMottoIdx] = useState(0);
  const [stampBurst, setStampBurst] = useState(0);

  const currentMotto = SEAL_MOTTOS[mottoIdx];

  const handleStampClick = () => {
    setMottoIdx((prev) => (prev + 1) % SEAL_MOTTOS.length);
    setStampBurst((prev) => prev + 1);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleStampClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleStampClick();
        }
      }}
      aria-label="Interactive artist signature seal — click to stamp motto"
      title="Click to press Hanko seal"
      className={`group relative flex flex-col items-center select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-seal ${className}`}
    >
      {/* Layered Name Lockup */}
      <div className="relative flex items-center justify-center px-8 py-2.5">
        {/* Background watermark layer: wide-spaced "PAUL" + petite "e" */}
        <motion.span
          aria-hidden="true"
          animate={{
            x: hovered ? 10 : 0,
            y: hovered ? -3 : 0,
            scale: hovered ? 1.03 : 1,
          }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          className="font-display outline-watermark pointer-events-none absolute inset-x-0 flex items-baseline justify-center leading-none font-bold uppercase whitespace-nowrap"
        >
          <span className="text-[50px] sm:text-[60px] tracking-[0.44em] sm:tracking-[0.5em]">
            PAUL
          </span>
          <span className="lowercase text-[14px] sm:text-[17px] tracking-normal -ml-4 sm:-ml-5 opacity-70 font-semibold">
            e
          </span>
        </motion.span>

        {/* Foreground Vietnamese ink-brush calligraphy signature + interactive Hanko seal */}
        <div className="relative z-10 flex items-center gap-3 pt-1">
          <motion.span
            animate={{
              x: hovered ? -4 : 0,
              y: hovered ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="font-calligraphy layered-name-shadow text-[32px] sm:text-[39px] leading-[1.12] text-seal group-hover:text-ink dark:group-hover:text-[#fffdf7] transition-colors duration-300"
          >
            {SITE.fullName}
          </motion.span>

          <div className="relative shrink-0">
            <motion.div
              key={stampBurst}
              initial={stampBurst > 0 ? { scale: 1.35, rotate: -14 } : false}
              animate={{
                scale: hovered ? 1.08 : 1,
                rotate: hovered ? -6 : 0,
              }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
            >
              <SealStamp
                label={currentMotto.kanji}
                size="sm"
                className="w-7 h-7 text-xs font-mincho bg-surface/90 group-hover:bg-seal group-hover:text-[#fffdf7]"
              />
            </motion.div>

            {/* Vermilion ink burst ring when clicked */}
            <AnimatePresence>
              {stampBurst > 0 && (
                <motion.span
                  key={`burst-${stampBurst}`}
                  initial={{ opacity: 0.85, scale: 0.7 }}
                  animate={{ opacity: 0, scale: 2.1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 border border-seal"
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Subtle cycling colophon caption under signature */}
      <div className="h-5 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentMotto.note}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-subtle group-hover:text-jade transition-colors"
          >
            {currentMotto.note}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
