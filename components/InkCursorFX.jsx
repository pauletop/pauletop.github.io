"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

export default function InkCursorFX() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 32 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 32 });

  const [ripples, setRipples] = useState([]);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    setFinePointer(mq.matches);

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleClick = (e) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setRipples((prev) => [
        ...prev.slice(-4),
        { id, x: e.clientX, y: e.clientY },
      ]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 700);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleClick, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleClick);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Continuous scroll-linked vermilion brush stroke at top of viewport */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-seal via-seal to-gold origin-left z-50 pointer-events-none"
      />

      {/* Soft ambient ink-wash halo following fine pointers */}
      {finePointer && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="fixed top-0 left-0 w-64 h-64 rounded-full pointer-events-none z-30 opacity-60 mix-blend-multiply dark:mix-blend-screen bg-[radial-gradient(circle,var(--seal-soft)_0%,transparent_68%)]"
        />
      )}

      {/* Tactile Sumi & Vermilion ink-drop ripple on every click */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      >
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              initial={{ opacity: 0.75, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ left: r.x - 16, top: r.y - 16 }}
              className="absolute w-8 h-8 rounded-full border border-seal/70 shadow-[0_0_12px_var(--seal-soft)]"
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
