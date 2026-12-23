"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function PageTransition({ children }) {
  const pathname = usePathname();

  return (
    <div className="relative flex-1 flex flex-col">
      {/* Subtle hairline vermilion brush sweep at the top on route change (compositor-only scaleX) */}
      <motion.div
        key={`bar-${pathname}`}
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{
          scaleX: [0, 1, 1],
          opacity: [1, 1, 0],
        }}
        transition={{
          duration: 0.55,
          times: [0, 0.65, 1],
          ease: EASE_OUT_EXPO,
        }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-seal origin-left z-50 pointer-events-none"
      />

      {/* Single smooth cross-fade + gentle lift (no blocking black overlays, no layout thrash) */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
