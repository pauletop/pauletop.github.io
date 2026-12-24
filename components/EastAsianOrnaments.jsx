"use client";

import { useId } from "react";

/**
 * Classical Japanese Seigaiha (青海波) concentric wave pattern strip.
 * Adapts automatically to Washi Light and Sumi Dark via currentColor.
 */
export function SeigaihaWave({ className = "h-8 w-full text-line-strong/45" }) {
  const patternId = useId();
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={patternId}
          width="40"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          {/* Back row */}
          <path
            d="M0 20 A20 20 0 0 1 40 20 M6 20 A14 14 0 0 1 34 20 M12 20 A8 8 0 0 1 28 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          {/* Offset front row */}
          <path
            d="M-20 10 A20 20 0 0 1 20 10 M-14 10 A14 14 0 0 1 14 10 M-8 10 A8 8 0 0 1 8 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M20 10 A20 20 0 0 1 60 10 M26 10 A14 14 0 0 1 54 10 M32 10 A8 8 0 0 1 48 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Sino-Japanese geometric lattice corner brackets (Hồi văn / Kumiko accent).
 * Placed inside a `relative` container to give a crisp classical scroll feel
 * without heavy SaaS rounded-card borders.
 */
export function LatticeCorners({
  className = "text-line-strong group-hover:text-seal transition-colors duration-300",
  size = 18,
}) {
  const cornerPath = "M1 17 V1 H17 M5 17 V5 H17";
  return (
    <>
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        className={`pointer-events-none absolute top-0 left-0 ${className}`}
      >
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
      </svg>
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        className={`pointer-events-none absolute top-0 right-0 rotate-90 ${className}`}
      >
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
      </svg>
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        className={`pointer-events-none absolute bottom-0 right-0 rotate-180 ${className}`}
      >
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
      </svg>
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        className={`pointer-events-none absolute bottom-0 left-0 -rotate-90 ${className}`}
      >
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </>
  );
}

/**
 * Horizontal classical divider with a subtle Sino-Japanese Ruyi / cloud-knot centerpiece.
 */
export function ScrollDivider({ label, className = "" }) {
  return (
    <div
      aria-hidden={!label}
      className={`flex items-center gap-4 w-full select-none ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-line-strong to-line-strong" />
      <svg
        aria-hidden="true"
        width="54"
        height="16"
        viewBox="0 0 54 16"
        fill="none"
        className="text-seal/80 shrink-0"
      >
        {/* Subtle Ruyi cloud + diamond center */}
        <path
          d="M2 8 H16 C18 8 19 4 22 4 C24 4 25 6 27 8 C29 6 30 4 32 4 C35 4 36 8 38 8 H52"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M16 8 C18 8 19 12 22 12 C24 12 25 10 27 8 C29 10 30 12 32 12 C35 12 36 8 38 8"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="27" cy="8" r="1.8" fill="currentColor" />
      </svg>
      {label && (
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-subtle shrink-0">
          {label}
        </span>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-line-strong to-line-strong" />
    </div>
  );
}

/**
 * Atmospheric Sumi-e layered mist mountains (Shanshui / Suibokuga backdrop).
 */
export function SumiMountains({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 260"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Distant peak */}
      <path
        d="M0 240 L140 155 Q210 115 290 160 L430 92 Q500 58 585 118 L735 72 Q815 48 905 112 L1065 142 L1200 110 L1200 260 L0 260 Z"
        fill="currentColor"
        opacity="0.045"
      />
      {/* Mid-ground ridge */}
      <path
        d="M0 260 L195 178 Q275 146 355 190 L525 138 Q610 112 695 162 L875 125 Q965 106 1055 158 L1200 185 L1200 260 Z"
        fill="currentColor"
        opacity="0.06"
      />
      {/* Delicate ink ridge line */}
      <path
        d="M80 210 Q230 135 380 182 T710 140 T1120 175"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.14"
        fill="none"
      />
    </svg>
  );
}

/**
 * Delicate Sumi-e bamboo sprig ornament for asymmetric margins.
 */
export function BambooSprig({ className = "w-28 h-40 text-jade/25" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Culm (stem) with nodes */}
      <path
        d="M92 215 C90 165 86 118 78 65 C75 45 72 28 68 10"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M84 155 H95" stroke="currentColor" strokeWidth="2" />
      <path d="M77 104 H88" stroke="currentColor" strokeWidth="2" />
      <path d="M70 54 H80" stroke="currentColor" strokeWidth="1.8" />
      {/* Secondary twig */}
      <path
        d="M82 104 C64 92 48 84 32 76"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M75 54 C92 44 106 38 122 34"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Ink bamboo leaves */}
      <path
        d="M64 90 C44 76 24 72 10 78 C28 84 46 92 64 90 Z"
        fill="currentColor"
      />
      <path
        d="M52 84 C36 96 22 108 14 122 C30 112 44 100 52 84 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M94 44 C108 30 122 22 136 20 C122 32 108 42 94 44 Z"
        fill="currentColor"
      />
      <path
        d="M104 40 C116 46 126 56 132 68 C118 60 110 50 104 40 Z"
        fill="currentColor"
        opacity="0.8"
      />
      <path
        d="M72 34 C58 22 44 14 28 14 C44 24 58 32 72 34 Z"
        fill="currentColor"
        opacity="0.75"
      />
    </svg>
  );
}

/**
 * Classical Japanese Tategaki (vertical writing) chapter marker.
 */
export function VerticalStamp({ kanji, label, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`tategaki inline-flex items-center gap-2 select-none ${className}`}
    >
      <span className="font-display text-sm font-bold tracking-[0.28em] text-seal/85">
        {kanji}
      </span>
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
          {label}
        </span>
      )}
    </div>
  );
}
