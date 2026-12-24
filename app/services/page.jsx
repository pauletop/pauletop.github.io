"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  BambooSprig,
  LatticeCorners,
  ScrollDivider,
  SeigaihaWave,
  VerticalStamp,
} from "@/components/EastAsianOrnaments";
import { Button } from "@/components/ui/button";
import { SERVICES, WORKFLOW_STEPS } from "@/lib/data";

const KANJI_NUMS = ["壱", "弐", "参", "肆", "伍", "陸"];
const STEP_ARTIFACTS = [
  "Written scope breakdown, risk check & realistic delivery window within 24h.",
  "Clean Git commits, async staging previews & zero unnecessary status meetings.",
  "Tested code, reproducible Docker / README setup & post-handover sanity check.",
];

export default function ServicesPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="relative overflow-x-clip">
      <BambooSprig className="hidden md:block absolute top-4 right-6 lg:right-12 w-28 h-40 text-jade/20 dark:text-jade/15 pointer-events-none" />

      <div className="container mx-auto py-12 lg:py-16 space-y-16 relative z-10">
        {/* Header */}
        <header className="flex items-start gap-5 max-w-3xl">
          <VerticalStamp
            kanji="壱・役務"
            className="hidden sm:flex pt-1.5 opacity-80 shrink-0"
          />
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
              Freelance &amp; Remote Services
            </p>
            <h1 className="section-title font-display font-bold text-ink">
              Practical engineering help —{" "}
              <span className="italic text-seal hover:text-jade transition-colors duration-300 cursor-default">
                without the agency overhead
              </span>
              .
            </h1>
            <p className="text-base sm:text-lg text-ink-muted max-w-[62ch]">
              Available for fixed-scope projects, ongoing part-time coding,
              automation scripts, or technical review. Everything ships with
              clear setup docs and clean commits.
            </p>
          </div>
        </header>

        <ScrollDivider label="Catalog · 役務一覧" />

        {/* Services — Shoji Partition Grid */}
        <section className="relative border border-line bg-surface/45">
          <LatticeCorners size={20} className="text-seal/60" />

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
            {SERVICES.map((service, idx) => {
              const isRightCol = idx % 2 === 1;
              const hasTopBorder = idx >= 2;
              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: (idx % 2) * 0.06 }}
                  className={`group relative p-7 sm:p-9 flex flex-col justify-between gap-6 hover:bg-seal-soft/30 transition-colors duration-300 ${
                    isRightCol ? "md:border-l md:border-line" : ""
                  } ${hasTopBorder ? "md:border-t md:border-line" : ""}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mincho text-xl font-bold text-seal/85">
                          {KANJI_NUMS[idx]}
                        </span>
                        <span className="outline-num text-5xl font-bold leading-none select-none">
                          {service.num}
                        </span>
                      </div>
                      <Link
                        href={`/contact?scope=${encodeURIComponent(service.title)}`}
                        aria-label={`Inquire about ${service.title}`}
                        className="h-10 w-10 border border-line-strong bg-canvas flex items-center justify-center text-ink group-hover:bg-seal group-hover:border-seal group-hover:text-[#fffdf7] group-hover:-rotate-12 transition-all duration-200 shrink-0"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-seal transition-colors">
                        {service.title}
                      </h2>
                      <p className="font-mono text-xs text-jade mt-1">
                        {service.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {service.desc}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <Check className="h-4 w-4 text-jade shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-4 border-t border-line font-mono text-[11px] text-ink-subtle">
                    {service.stack.map((tech, tIdx) => (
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
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Interactive Clickable Workflow Scroll Stepper */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
                Workflow · 進行手順 (Click or hover any seal)
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                How remote collaboration works
              </h2>
            </div>
            <span className="font-mono text-xs text-jade">
              Stage {WORKFLOW_STEPS[activeStep]?.step} of 03
            </span>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {/* Base horizontal ink track on desktop */}
            <span
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-5 right-5 h-px bg-line-strong"
            />
            {/* Animated vermilion ink fill across active stage */}
            <motion.span
              aria-hidden="true"
              animate={{ scaleX: (activeStep + 1) / WORKFLOW_STEPS.length }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              style={{ transformOrigin: "left" }}
              className="hidden md:block absolute top-5 left-5 right-5 h-[2px] bg-seal"
            />

            {WORKFLOW_STEPS.map((item, idx) => {
              const isCurrent = activeStep === idx;
              const isPassed = idx <= activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="group relative text-left space-y-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-seal"
                >
                  <div className="flex items-center gap-3 relative z-10">
                    <span
                      className={`h-10 w-10 border-2 font-mincho font-bold text-base flex items-center justify-center transition-all duration-250 ${
                        isCurrent
                          ? "bg-seal border-seal text-[#fffdf7] scale-110"
                          : isPassed
                          ? "bg-surface border-seal text-seal"
                          : "bg-canvas border-line-strong text-ink-muted group-hover:border-seal group-hover:text-seal"
                      }`}
                    >
                      {KANJI_NUMS[idx]}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold bg-canvas pr-3 transition-colors ${
                        isCurrent ? "text-seal" : "text-ink-subtle"
                      }`}
                    >
                      STEP {item.step}
                    </span>
                  </div>
                  <h3
                    className={`font-display text-2xl font-bold transition-colors ${
                      isCurrent
                        ? "text-seal"
                        : "text-ink group-hover:text-seal"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Dynamic stage deliverable banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="border-l-2 border-seal bg-surface/65 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-seal mr-2">
                  What you receive at Step {WORKFLOW_STEPS[activeStep].step}:
                </span>
                <span className="text-ink">{STEP_ARTIFACTS[activeStep]}</span>
              </div>
              <Link
                href="/contact"
                className="font-mono text-xs text-jade hover:text-seal shrink-0"
              >
                Start Step 01 →
              </Link>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Bottom Scroll Callout */}
        <section className="group shoji-panel overflow-hidden">
          <LatticeCorners size={18} />
          <SeigaihaWave className="h-5 w-full text-line-strong/30" />
          <div className="p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Have a scope or quick task in mind?
              </h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Tell me what you need built or fixed — I&apos;ll reply with an
                honest plan and timeline.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link href="/contact" className="inline-flex items-center gap-2">
                <span>Discuss your project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
