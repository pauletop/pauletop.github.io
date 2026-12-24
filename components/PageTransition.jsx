"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const STAIR_COUNT = 5;

export default function PageTransition({ children }) {
  const pathname = usePathname();

  return (
    <div className="relative flex-1 flex flex-col">
      {/* Top vermilion brush progress sweep */}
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

      {/* Snappy themed Washi/Sumi 5-panel stair curtain reveal on route change */}
      <div
        key={`stairs-${pathname}`}
        aria-hidden="true"
        className="fixed inset-0 z-40 pointer-events-none flex overflow-hidden"
      >
        {[...Array(STAIR_COUNT)].map((_, index) => {
          const reverseIndex = STAIR_COUNT - index - 1;
          return (
            <motion.div
              key={index}
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{
                duration: 0.36,
                delay: reverseIndex * 0.045,
                ease: EASE_OUT_EXPO,
              }}
              style={{ transformOrigin: "bottom" }}
              className="h-full flex-1 bg-surface/95 border-t-2 border-seal/45 will-change-transform"
            />
          );
        })}
      </div>

      {/* Smooth page entrance / exit */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 14, scale: 0.992 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.995 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
