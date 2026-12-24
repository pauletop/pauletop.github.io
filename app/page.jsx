"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import Photo from "@/components/Photo";
import Social from "@/components/Social";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  BambooSprig,
  LatticeCorners,
  ScrollDivider,
  SeigaihaWave,
  SumiMountains,
  VerticalStamp,
} from "@/components/EastAsianOrnaments";
import { Button } from "@/components/ui/button";
import {
  HERO_HIGHLIGHTS,
  HERO_ROLES,
  PROJECTS,
  SERVICES,
  SITE,
} from "@/lib/data";

const featuredProjects = PROJECTS.slice(0, 4);
const featuredServices = SERVICES.slice(0, 3);
const KANJI_NUMS = ["壱", "弐", "参", "肆", "伍", "陸"];
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Home() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  const previewProject =
    featuredProjects[activeProjectIdx] || featuredProjects[0];

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Sumi-e blossom branch washed into the paper background */}
      <img
        src="/assets/style/tree.png"
        alt=""
        aria-hidden="true"
        className="blossom-wash absolute -top-4 -left-16 w-[300px] sm:w-[420px] lg:w-[490px] h-auto z-0"
      />

      {/* Delicate Sumi-e bamboo silhouette in top-right margin */}
      <BambooSprig className="hidden md:block absolute top-6 right-4 lg:right-10 w-28 lg:w-36 h-44 text-jade/20 dark:text-jade/15 z-0" />

      {/* Hero — Immediately visible on load & route return; balanced 2-column layout */}
      <section className="relative z-10 container mx-auto pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1 relative">
            <VerticalStamp
              kanji="序・紹介"
              className="hidden xl:flex absolute -left-12 top-1 opacity-75"
            />

            {/* Crisp classical ledger eyebrow */}
            <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-ink-subtle">
              <span
                className="h-2 w-2 bg-seal inline-block"
                aria-hidden="true"
              />
              <span>{SITE.roleTag}</span>
              <span className="text-line-strong" aria-hidden="true">
                /
              </span>
              <span className="text-jade font-medium">
                {SITE.shortLocation}
              </span>
            </div>

            <h1 className="hero-title font-display font-bold text-ink">
              Code built with craft,{" "}
              <span className="group/brush relative inline-block italic text-seal hover:text-jade transition-colors duration-300 cursor-default">
                shipped cleanly
                {/* Animated dry-brush SVG underline */}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 240 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-2.5 text-seal/70 group-hover/brush:text-jade transition-colors duration-300 pointer-events-none"
                >
                  <motion.path
                    d="M3 8.5 C62 3.5, 165 2.5, 237 7.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.2,
                      ease: EASE_OUT_EXPO,
                    }}
                  />
                </motion.svg>
              </span>{" "}
              for remote teams.
            </h1>

            <p className="text-base sm:text-lg text-ink-muted max-w-[58ch] mx-auto lg:mx-0 leading-relaxed">
              CS graduate helping founders, teams, and solo clients turn ideas
              into maintainable software — specializing in{" "}
              <span className="inline-flex items-center font-mono text-sm sm:text-[15px] text-seal font-medium">
                <span className="text-line-strong mr-1">[</span>
                <Typewriter
                  words={HERO_ROLES}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  cursorColor="var(--seal)"
                  typeSpeed={52}
                  deleteSpeed={30}
                  delaySpeed={2200}
                />
                <span className="text-line-strong ml-1">]</span>
              </span>
            </p>

            {/* Architectural CTAs & Hanko Socials */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
              <Button asChild size="lg">
                <Link href="/contact" className="inline-flex items-center gap-2">
                  <span>Start a project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/projects" className="inline-flex items-center gap-2">
                  <span>Browse work</span>
                </Link>
              </Button>
              <div className="sm:pl-2">
                <Social />
              </div>
            </div>

            {/* Interactive Ruled Metrics Strip */}
            <div className="grid grid-cols-3 divide-x divide-line pt-5 mt-2 border-t border-line max-w-lg mx-auto lg:mx-0">
              {HERO_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`group/stat relative text-left py-1 transition-colors ${
                    idx > 0 ? "pl-4 sm:pl-5" : "pr-3"
                  }`}
                >
                  <div className="font-display text-2xl sm:text-[32px] font-bold text-ink group-hover/stat:text-seal transition-colors leading-none">
                    {item.value}
                  </div>
                  <div className="text-xs text-ink-muted mt-1.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Portrait + Artist Calligraphy Signature Colophon Column */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <Photo />
          </div>
        </div>

        {/* Faint Sumi-e mountain horizon along bottom of hero */}
        <SumiMountains className="absolute left-0 right-0 -bottom-2 h-28 sm:h-36 w-full text-ink -z-10" />
      </section>

      <RevealOnScroll className="container mx-auto">
        <ScrollDivider label="壱 · Services" />
      </RevealOnScroll>

      {/* Selected Services — Progressive scroll reveal + Interactive 3-Fold Byōbu */}
      <section className="relative z-10 container mx-auto py-16 lg:py-20">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex items-start gap-4">
            <VerticalStamp
              kanji="役務"
              className="hidden sm:flex pt-1 opacity-75"
            />
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
                What I can build
              </p>
              <h2 className="section-title font-display font-bold text-ink">
                Services for remote clients
              </h2>
            </div>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-seal transition-colors shrink-0"
          >
            <span>See all 6 services</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealOnScroll>

        <div className="border-y border-line-strong/60 divide-y md:divide-y-0 md:divide-x divide-line grid grid-cols-1 md:grid-cols-3">
          {featuredServices.map((service, idx) => {
            const isFocused = activeServiceIdx === idx;
            return (
              <RevealOnScroll
                key={service.id}
                as="article"
                delay={idx * 80}
                onMouseEnter={() => setActiveServiceIdx(idx)}
                onFocus={() => setActiveServiceIdx(idx)}
                className={`group relative py-8 px-3 md:px-7 flex flex-col justify-between gap-6 transition-colors duration-300 ${
                  isFocused ? "bg-surface/75" : "hover:bg-surface/45"
                }`}
              >
                {/* Sliding shared vermilion ink rule along top of active folding panel */}
                {isFocused && (
                  <motion.span
                    layoutId="home-byobu-top-bar"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="hidden md:block absolute top-0 left-0 right-0 h-[2px] bg-seal"
                  />
                )}

                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mincho text-lg font-bold transition-colors ${
                          isFocused ? "text-seal" : "text-ink-subtle"
                        }`}
                      >
                        {KANJI_NUMS[idx]}
                      </span>
                      <span className="outline-num text-4xl font-bold leading-none select-none">
                        {service.num}
                      </span>
                    </div>
                    <Code2
                      className={`h-4 w-4 transition-colors ${
                        isFocused ? "text-seal" : "text-ink-subtle"
                      }`}
                    />
                  </div>

                  <h3 className="font-display text-[26px] font-bold text-ink group-hover:text-seal transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-line">
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-ink-subtle">
                    {service.stack.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tech}
                        className="group-hover:text-ink transition-colors"
                      >
                        {tIdx > 0 && (
                          <span className="mr-3 text-line-strong">/</span>
                        )}
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/contact?scope=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-seal hover:text-seal-hover"
                  >
                    <span>Scope this work</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      <RevealOnScroll className="container mx-auto">
        <ScrollDivider label="弐 · Selected Work" />
      </RevealOnScroll>

      {/* Selected Projects — Progressive scroll reveal + Master-Detail Live Kakejiku Preview */}
      <section className="relative z-10 container mx-auto py-16 lg:py-20">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex items-start gap-4">
            <VerticalStamp
              kanji="作品"
              className="hidden sm:flex pt-1 opacity-75"
            />
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
                Recent builds · Hover row to inspect plate
              </p>
              <h2 className="section-title font-display font-bold text-ink">
                Selected projects
              </h2>
            </div>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-seal transition-colors shrink-0"
          >
            <span>Explore all {PROJECTS.length} projects</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive Index Ledger (Left 7 cols) */}
          <div className="lg:col-span-7 border-b border-line">
            {featuredProjects.map((project, idx) => {
              const isSelected = activeProjectIdx === idx;
              return (
                <RevealOnScroll
                  key={project.slug}
                  as="article"
                  delay={idx * 70}
                  onMouseEnter={() => setActiveProjectIdx(idx)}
                  onFocus={() => setActiveProjectIdx(idx)}
                  className={`group relative ledger-row py-6 px-3 sm:px-5 transition-colors duration-250 ${
                    isSelected ? "bg-seal-soft/35" : ""
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="home-project-active-edge"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-seal"
                    />
                  )}

                  <Link href="/projects" className="block space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-subtle">
                      <span className="text-seal font-semibold">
                        {KANJI_NUMS[idx]} · {project.num} —{" "}
                        {project.categoryLabel}
                      </span>
                      <span>{project.duration}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className={`font-display text-2xl sm:text-[28px] font-bold transition-colors leading-snug ${
                          isSelected
                            ? "text-seal"
                            : "text-ink group-hover:text-seal"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? "text-seal translate-x-0.5 -translate-y-0.5"
                            : "text-ink-subtle"
                        }`}
                      />
                    </div>

                    <p className="text-sm text-ink-muted leading-relaxed">
                      {project.shortDesc}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-jade font-medium">
                        {project.highlight}
                      </span>
                      <span className="font-mono text-[11px] text-ink-subtle">
                        {project.stack.slice(0, 3).join(" / ")}
                      </span>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Live Kakejiku Plate Preview (Right 5 cols — crossfades smoothly on hover) */}
          <RevealOnScroll
            delay={120}
            className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="shoji-panel p-4 space-y-4">
              <LatticeCorners size={18} className="text-seal/70" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={previewProject.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-4"
                >
                  <div className="relative h-56 overflow-hidden border border-line bg-canvas">
                    {previewProject.image ? (
                      <img
                        src={previewProject.image}
                        alt={previewProject.title}
                        className={`w-full h-full object-cover ${
                          previewProject.imagePosition || "object-top"
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between p-6 bg-[radial-gradient(circle_at_top_right,var(--seal-soft),transparent_68%)]">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-seal font-semibold">
                            {previewProject.visualTag}
                          </span>
                          <span className="outline-num text-4xl font-bold leading-none">
                            {previewProject.num}
                          </span>
                        </div>
                        <div>
                          <p className="font-display text-3xl font-bold text-ink">
                            {previewProject.visualStat}
                          </p>
                          <p className="text-xs text-ink-muted mt-1">
                            {previewProject.visualSub}
                          </p>
                        </div>
                      </div>
                    )}
                    <span className="absolute top-2.5 right-2.5 bg-surface/92 backdrop-blur-sm border border-line px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-seal">
                      Plate {previewProject.num}
                    </span>
                  </div>

                  {/* Quick architecture metrics inside live preview */}
                  <div className="grid grid-cols-3 divide-x divide-line border-y border-line py-2.5">
                    {previewProject.metrics.map((m) => (
                      <div key={m.label} className="px-2 text-center">
                        <p className="font-display text-base font-bold text-ink leading-tight">
                          {m.value}
                        </p>
                        <p className="font-mono text-[9.5px] uppercase tracking-wider text-ink-subtle mt-0.5">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs px-1">
                    <span className="font-mono text-ink-subtle truncate pr-3">
                      {previewProject.role}
                    </span>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1 font-mono text-seal hover:text-seal-hover font-medium shrink-0"
                    >
                      <span>Full case study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Classical Scroll Banner Callout */}
      <RevealOnScroll
        as="section"
        className="relative z-10 container mx-auto pb-20"
      >
        <div className="group shoji-panel overflow-hidden">
          <LatticeCorners size={20} />
          <SeigaihaWave className="h-6 w-full text-line-strong/30" />

          <div className="p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-[62ch]">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-jade">
                <CheckCircle2 className="h-4 w-4" />
                <span>Async-friendly · Clear English · Fixed or hourly</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Need someone dependable to build, automate, or debug?
              </h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Send a short brief with your goal and timeline — I respond
                within 24 hours. Looking specifically for my ML research &amp;
                full-time engineer profile? Visit my dedicated single-page site
                below.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button asChild size="lg">
                <Link href="/contact" className="inline-flex items-center gap-2">
                  <span>Send a brief</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={SITE.mlePortfolioUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2"
                >
                  <span>MLE Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
