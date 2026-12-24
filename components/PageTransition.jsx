"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STAIR_COUNT = 5;

/**
 * Stuck-proof Next.js 15 App Router Page Transition.
 * Avoids wrapping `{children}` in Framer Motion's `<AnimatePresence mode="wait">`,
 * which can freeze cached routes at `opacity: 0` on client-side back/nav links.
 * Uses instant scroll reset + hardware-accelerated CSS keyframes keyed by `pathname`.
 */
export default function PageTransition({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="relative flex-1 flex flex-col">
      {/* Snappy 5-panel Washi/Sumi stair curtain reveal driven by compositor CSS keyframes */}
      <div
        key={`stairs-${pathname}`}
        aria-hidden="true"
        className="fixed inset-0 z-40 pointer-events-none flex overflow-hidden"
      >
        {[...Array(STAIR_COUNT)].map((_, index) => {
          const reverseIndex = STAIR_COUNT - index - 1;
          return (
            <div
              key={index}
              style={{ animationDelay: `${reverseIndex * 40}ms` }}
              className="h-full flex-1 bg-surface/95 border-t-2 border-seal/45 origin-bottom animate-stair-wipe"
            />
          );
        })}
      </div>

      {/* Non-blocking page entrance — ends cleanly at opacity: 1, transform: none */}
      <main
        key={`page-${pathname}`}
        className="flex-1 flex flex-col animate-page-reveal"
      >
        {children}
      </main>
    </div>
  );
}
