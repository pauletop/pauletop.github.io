"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Name from "./Name";
import { LatticeCorners } from "./EastAsianOrnaments";
import { SITE } from "@/lib/data";

export default function Photo() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const ringShiftX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const ringShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const photoShiftX = useTransform(smoothX, [-0.5, 0.5], [5, -5]);
  const photoShiftY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-[390px] mx-auto">
      {/* Interactive Kakejiku / Moon-Window (Marumado) Portrait Mount */}
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative flex items-center justify-center w-[268px] h-[268px] sm:w-[316px] sm:h-[316px] lg:w-[344px] lg:h-[344px] p-3 select-none"
      >
        {/* Subtle classical Kumiko lattice corners framing the moon window */}
        <LatticeCorners
          size={18}
          className="text-line-strong/75 group-hover:text-seal transition-colors duration-300"
        />

        {/* Outer celestial compass dashed SVG ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          fill="none"
          className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] text-line-strong group-hover:text-seal/55 transition-colors duration-500 animate-ring-slow pointer-events-none"
        >
          <circle
            cx="200"
            cy="200"
            r="190"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeDasharray="4 10 26 10"
          />
          {/* Cardinal East-Asian compass ticks */}
          <line
            x1="200"
            y1="2"
            x2="200"
            y2="14"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="200"
            y1="386"
            x2="200"
            y2="398"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="2"
            y1="200"
            x2="14"
            y2="200"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="386"
            y1="200"
            x2="398"
            y2="200"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        {/* Counter-rotating inner fine geometric ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          fill="none"
          className="absolute inset-5 w-[calc(100%-2.5rem)] h-[calc(100%-2.5rem)] text-jade/30 animate-ring-reverse pointer-events-none"
        >
          <circle
            cx="200"
            cy="200"
            r="182"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 14"
          />
        </svg>

        {/* Authentic vermilion brush ring with parallax depth */}
        <motion.div
          aria-hidden="true"
          style={{ x: ringShiftX, y: ringShiftY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-[8%] pointer-events-none z-10"
        >
          <Image
            src="/assets/style/frame-elip.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 230px, (max-width: 1024px) 275px, 300px"
            className="object-fill brush-ring-tint group-hover:scale-[1.02] transition-transform duration-500"
          />
        </motion.div>

        {/* Circular Marumado portrait crop */}
        <motion.div
          style={{ x: photoShiftX, y: photoShiftY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[76%] h-[76%] rounded-full overflow-hidden border border-line-strong bg-surface shadow-[var(--shadow-soft)]"
        >
          <Image
            src="/assets/Photo_1.jpeg"
            alt={`Portrait of ${SITE.fullName}`}
            fill
            priority
            sizes="(max-width: 640px) 210px, (max-width: 1024px) 250px, 275px"
            className="object-cover object-[50%_22%] opacity-100 dark:opacity-0 group-hover:scale-[1.04] transition-[opacity,transform] duration-500 ease-out"
          />
          <Image
            src="/assets/Photo_2.jpeg"
            alt={`Portrait of ${SITE.fullName}`}
            fill
            priority
            sizes="(max-width: 640px) 210px, (max-width: 1024px) 250px, 275px"
            className="object-cover object-[50%_22%] opacity-0 dark:opacity-100 group-hover:scale-[1.04] transition-[opacity,transform] duration-500 ease-out"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
          />
        </motion.div>
      </motion.div>

      {/* Artist Signature & Layered Watermark Colophon placed cleanly below portrait */}
      <Name />
    </div>
  );
}
