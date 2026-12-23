"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE } from "@/lib/data";

export default function Photo() {
  return (
    <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] mx-auto select-none">
      {/* Subtle outer dashed orbital stroke (compositor transform only) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 w-full h-full text-line-strong animate-ring-slow pointer-events-none"
      >
        <circle
          cx="200"
          cy="200"
          r="192"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="6 10 28 10"
        />
      </svg>

      {/* Authentic vermilion brush ring reshaped into a circle to hug the portrait */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-[7.5%] pointer-events-none z-10"
      >
        <Image
          src="/assets/style/frame-elip.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 240px, (max-width: 1024px) 290px, 325px"
          className="object-fill brush-ring-tint"
        />
      </motion.div>

      {/* Portrait crop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-[78%] h-[78%] rounded-full overflow-hidden border border-line bg-surface shadow-[var(--shadow-soft)]"
      >
        <Image
          src="/assets/photo2.jpg"
          alt={`Portrait of ${SITE.fullName}`}
          fill
          priority
          sizes="(max-width: 640px) 220px, (max-width: 1024px) 265px, 296px"
          className="object-cover object-[50%_22%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent"
        />
      </motion.div>

      {/* Small vermilion studio badge anchored bottom-right */}
      <div className="hidden sm:flex items-center gap-2 absolute -bottom-1 -right-2 z-20 rounded-full border border-line bg-surface-elevated/95 backdrop-blur-sm px-3.5 py-1.5 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-jade animate-pulse-soft" />
        <span className="font-mono text-[11px] font-medium text-ink">
          GMT+7 · Remote Ready
        </span>
      </div>
    </div>
  );
}
