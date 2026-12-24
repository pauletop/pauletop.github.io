"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  BambooSprig,
  LatticeCorners,
  ScrollDivider,
  VerticalStamp,
} from "@/components/EastAsianOrnaments";
import SealStamp from "@/components/SealStamp";
import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  RECOGNITION,
  SITE,
  SKILL_GROUPS,
} from "@/lib/data";

const TAB_ITEMS = [
  { value: "experience", label: "Experience", kanji: "職歴", icon: Briefcase },
  { value: "skills", label: "Skills & Stack", kanji: "技能", icon: Code2 },
  { value: "education", label: "Education", kanji: "学歴", icon: GraduationCap },
  { value: "about", label: "About & Info", kanji: "人物", icon: Search },
];

const KANJI_NUMS = ["壱", "弐", "参", "肆", "伍", "陸"];
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function ResumePage() {
  const [activeTab, setActiveTab] = useState("experience");
  const [hoveredEduIndex, setHoveredEduIndex] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [aboutReady, setAboutReady] = useState(false);
  const [aboutReplayKey, setAboutReplayKey] = useState(0);

  // Trigger signature terminal command typing reveal when opening About tab
  useEffect(() => {
    if (activeTab !== "about") return;
    setAboutReady(false);
    const timer = setTimeout(() => {
      setAboutReady(true);
    }, 1050);
    return () => clearTimeout(timer);
  }, [activeTab, aboutReplayKey]);

  return (
    <div className="relative overflow-x-clip">
      <BambooSprig className="hidden md:block absolute top-4 right-6 lg:right-12 w-28 h-40 text-jade/20 dark:text-jade/15 pointer-events-none" />

      <div className="container mx-auto py-12 lg:py-16 space-y-12 relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-start gap-5 max-w-2xl">
            <VerticalStamp
              kanji="参・経歴"
              className="hidden sm:flex pt-1.5 opacity-80 shrink-0"
            />
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
                Background &amp; Capabilities
              </p>
              <h1 className="section-title font-display font-bold text-ink">
                Resume &amp;{" "}
                <span className="italic text-seal hover:text-jade transition-colors duration-300 cursor-default">
                  track record
                </span>
              </h1>
              <p className="text-base text-ink-muted max-w-[60ch]">
                Remote engineering, code evaluation, internal tools, and
                full-stack builds. For my ML research &amp; full-time MLE
                single-page CV, visit{" "}
                <a
                  href={SITE.mlePortfolioUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-seal font-medium underline underline-offset-4 hover:text-seal-hover"
                >
                  nmphux.github.io/nmphux
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 group cursor-default">
            <SealStamp
              label={SITE.initials}
              size="md"
              className="text-sm font-mono group-hover:bg-seal group-hover:text-canvas group-hover:-rotate-6"
            />
            <div className="text-xs leading-snug">
              <p className="font-semibold text-ink group-hover:text-seal transition-colors">
                {SITE.fullName}
              </p>
              <p className="text-ink-muted font-mono">{SITE.shortLocation}</p>
            </div>
          </div>
        </header>

        <ScrollDivider label="履歴書 · Curriculum Vitae" />

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex flex-col lg:flex-row gap-8 lg:gap-12"
        >
          {/* Sidebar tabs with sliding shared-layout highlight */}
          <TabsList
            aria-label="Resume sections"
            className="flex flex-row lg:flex-col w-full lg:w-[240px] shrink-0 gap-2"
          >
            {TAB_ITEMS.map(({ value, label, kanji, icon: Icon }) => {
              const isActive = activeTab === value;
              return (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="relative overflow-hidden rounded-none gap-2.5 justify-between data-[state=active]:bg-transparent data-[state=active]:border-seal"
                >
                  {isActive && (
                    <motion.span
                      layoutId="resume-active-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-seal -z-0"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{label}</span>
                  </span>
                  <span
                    className={`relative z-10 hidden lg:inline font-display text-xs ${
                      isActive ? "text-[#fffdf7]/80" : "text-ink-subtle"
                    }`}
                  >
                    {kanji}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Animated content area */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              >
                {/* EXPERIENCE — Open Classical Vertical Ink Timeline (no stacked cards) */}
                <TabsContent value="experience" className="mt-0 space-y-8">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-3xl font-bold text-ink">
                      Experience
                    </h2>
                    <p className="text-sm sm:text-base text-ink-muted max-w-[65ch]">
                      Hands-on remote roles spanning code evaluation, GenAI
                      prototyping, internal tool engineering, and mentoring.
                    </p>
                  </div>

                  <div className="relative border-l border-line-strong/80 ml-2.5 pl-7 sm:pl-9 space-y-10">
                    {EXPERIENCE.map((item, idx) => (
                      <motion.article
                        key={`${item.company}-${item.position}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: idx * 0.055,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="group relative pb-8 border-b border-line last:border-b-0 last:pb-0 space-y-2.5"
                      >
                        {/* Vermilion timeline seal node */}
                        <span
                          aria-hidden="true"
                          className="absolute -left-[35px] sm:-left-[43px] top-1.5 h-3.5 w-3.5 bg-canvas border-2 border-seal group-hover:bg-seal group-hover:scale-110 transition-all duration-200"
                        />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-seal">
                            {KANJI_NUMS[idx]} · {item.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
                            <MapPin className="h-3.5 w-3.5" />
                            {item.location}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-2xl font-bold text-ink group-hover:text-seal transition-colors">
                            {item.position}
                          </h3>
                          <p className="text-sm font-medium text-jade mt-0.5">
                            {item.company}
                          </p>
                        </div>

                        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                          {item.summary}
                        </p>

                        <div className="flex flex-wrap gap-x-3 gap-y-1 pt-2 font-mono text-[11px] text-ink-subtle">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tag}
                              className="group-hover:text-ink transition-colors"
                            >
                              {tIdx > 0 && (
                                <span className="mr-3 text-line-strong">/</span>
                              )}
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </TabsContent>

                {/* SKILLS — Open Shoji Ledger Rows (no 4 boxed cards) */}
                <TabsContent value="skills" className="mt-0 space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-3xl font-bold text-ink">
                      Technical Stack
                    </h2>
                    <p className="text-sm sm:text-base text-ink-muted max-w-[65ch]">
                      Grouped by how I deliver client and remote engineering
                      work — hover or click any skill seal to highlight.
                    </p>
                  </div>

                  <div className="border-y border-line divide-y divide-line">
                    {SKILL_GROUPS.map((group, gIdx) => (
                      <motion.div
                        key={group.category}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: gIdx * 0.06,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start hover:bg-seal-soft/20 px-2 transition-colors"
                      >
                        <div className="md:col-span-4 space-y-1">
                          <span className="font-mono text-[11px] text-seal/85">
                            {KANJI_NUMS[gIdx]} · {group.items.length} tools
                          </span>
                          <h3 className="font-display text-xl font-bold text-ink group-hover:text-seal transition-colors">
                            {group.category}
                          </h3>
                        </div>

                        <div className="md:col-span-8 flex flex-wrap gap-2">
                          {group.items.map((skill) => {
                            const isSelected = selectedSkill === skill;
                            return (
                              <motion.button
                                key={skill}
                                type="button"
                                whileHover={{ y: -2, scale: 1.05 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() =>
                                  setSelectedSkill(isSelected ? null : skill)
                                }
                                className={`font-mono text-xs px-3 py-1.5 border transition-colors duration-200 cursor-pointer ${
                                  isSelected
                                    ? "bg-seal border-seal text-[#fffdf7] shadow-sm"
                                    : "bg-canvas/80 border-line text-ink hover:border-seal hover:bg-seal-soft hover:text-seal"
                                }`}
                              >
                                {skill}
                              </motion.button>
                            );
                          })}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                {/* EDUCATION — Lattice Scroll Panels with Hover-to-Type coursework */}
                <TabsContent value="education" className="mt-0 space-y-8">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-3xl font-bold text-ink">
                        Education &amp; Recognition
                      </h2>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-seal bg-seal-soft px-3 py-1 border border-seal/20">
                        <Sparkles className="h-3 w-3" />
                        Hover or tap to type coursework
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-ink-muted max-w-[65ch]">
                      Strong CS fundamentals from Ton Duc Thang University
                      paired with algorithmic competitions and applied
                      engineering courses.
                    </p>
                  </div>

                  <TooltipProvider delayDuration={120}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {EDUCATION.map((edu, index) => {
                        const isHovered = hoveredEduIndex === index;
                        return (
                          <Tooltip key={edu.degree}>
                            <TooltipTrigger asChild>
                              <motion.article
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.28,
                                  delay: index * 0.07,
                                  ease: EASE_OUT_EXPO,
                                }}
                                onMouseEnter={() => setHoveredEduIndex(index)}
                                onMouseLeave={() => setHoveredEduIndex(null)}
                                onFocus={() => setHoveredEduIndex(index)}
                                onBlur={() => setHoveredEduIndex(null)}
                                onClick={() =>
                                  setHoveredEduIndex(isHovered ? null : index)
                                }
                                tabIndex={0}
                                className={`group shoji-panel p-6 sm:p-7 space-y-3.5 text-left cursor-pointer transition-all duration-300 ${
                                  isHovered
                                    ? "border-seal bg-surface-elevated"
                                    : ""
                                }`}
                              >
                                <LatticeCorners
                                  size={16}
                                  className={
                                    isHovered
                                      ? "text-seal transition-colors duration-300"
                                      : "text-line-strong group-hover:text-seal transition-colors duration-300"
                                  }
                                />

                                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                                  <span className="text-seal font-medium">
                                    {KANJI_NUMS[index]} · {edu.duration}
                                  </span>
                                  <span
                                    className={`font-semibold px-2.5 py-0.5 transition-colors duration-200 ${
                                      isHovered
                                        ? "bg-seal text-[#fffdf7]"
                                        : "bg-jade-soft text-jade"
                                    }`}
                                  >
                                    {edu.detail}
                                  </span>
                                </div>

                                <div>
                                  <h3 className="font-display text-2xl font-bold text-ink group-hover:text-seal transition-colors">
                                    {edu.degree}
                                  </h3>
                                  <p className="text-sm font-medium text-ink-muted mt-0.5">
                                    {edu.institution} · {edu.location}
                                  </p>
                                </div>

                                {/* Concise feature pillars (max 3 static bullets — never duplicated in hover typing) */}
                                <ul className="space-y-1.5 pt-2.5 border-t border-line text-xs text-ink-muted">
                                  {edu.courseHighlights
                                    .slice(0, 3)
                                    .map((pillar) => (
                                      <li
                                        key={pillar}
                                        className="group-hover:text-ink transition-colors"
                                      >
                                        — {pillar}
                                      </li>
                                    ))}
                                </ul>

                                {/* Interactive live coursework & transcript grades ticker on hover */}
                                <div
                                  className={`flex items-center gap-2.5 min-h-[34px] px-3 py-1.5 border transition-colors duration-250 ${
                                    isHovered
                                      ? "border-seal/45 bg-seal-soft/45"
                                      : "border-line bg-canvas/65"
                                  }`}
                                >
                                  <span
                                    className={`w-2 h-2 shrink-0 transition-colors duration-200 ${
                                      isHovered
                                        ? "bg-seal animate-pulse-soft"
                                        : "bg-jade/70"
                                    }`}
                                  />
                                  <p
                                    className={`font-mono text-xs transition-colors duration-200 ${
                                      isHovered
                                        ? "text-seal font-medium"
                                        : "text-ink-subtle"
                                    }`}
                                  >
                                    {isHovered &&
                                    edu.hoverCoursework?.length > 0 ? (
                                      <Typewriter
                                        words={edu.hoverCoursework}
                                        typeSpeed={36}
                                        deleteSpeed={16}
                                        delaySpeed={1150}
                                        loop={0}
                                        cursor
                                        cursorStyle="_"
                                        cursorColor="var(--seal)"
                                      />
                                    ) : (
                                      "Hover for standout coursework & grades ▸"
                                    )}
                                  </p>
                                </div>
                              </motion.article>
                            </TooltipTrigger>
                            <TooltipContent side="bottom">
                              <p className="font-mono text-xs">
                                {edu.institution} — {edu.detail}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        );
                      })}
                    </div>
                  </TooltipProvider>

                  {/* Open Ruled Recognition Band (no card box) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.12,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="border-t border-line pt-6 space-y-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">
                      <Award className="h-4 w-4" />
                      <span>Recognition &amp; Competitions · 受賞歴</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink">
                      {RECOGNITION.map((rec) => (
                        <li
                          key={rec}
                          className="flex items-start gap-2.5 hover:text-seal transition-colors"
                        >
                          <span className="text-seal mt-0.5">▪</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </TabsContent>

                {/* ABOUT — Signature terminal `$ cat about_paul.md` + Open Ruled Ledger */}
                <TabsContent value="about" className="mt-0 space-y-6">
                  <AnimatePresence mode="wait">
                    {!aboutReady ? (
                      <motion.div
                        key={`terminal-${aboutReplayKey}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="relative border border-line-strong bg-[#18181d] text-[#f3ede0] p-6 sm:p-8 shadow-lg space-y-3"
                      >
                        <LatticeCorners size={14} className="text-[#e05b4d]/60" />
                        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#e05b4d]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#d9a959]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#6eb898]" />
                          <span className="ml-2 font-mono text-[11px] text-white/50 flex items-center gap-1.5">
                            <Terminal className="h-3 w-3" />
                            paul@hcmc:~
                          </span>
                        </div>
                        <div className="font-pixel text-2xl sm:text-3xl tracking-wide flex items-center gap-2 py-2">
                          <span className="text-[#e05b4d]">$</span>
                          <Typewriter
                            words={["cat about_paul.md"]}
                            typeSpeed={46}
                            delaySpeed={400}
                            cursor
                            cursorStyle="█"
                            cursorColor="#6eb898"
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="about-body"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        className="space-y-7"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-2">
                            <h2 className="font-display text-3xl font-bold text-ink">
                              {ABOUT.headline}
                            </h2>
                            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[65ch]">
                              {ABOUT.summary}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAboutReplayKey((k) => k + 1)}
                            title="Replay terminal intro"
                            aria-label="Replay terminal intro"
                            className="h-9 w-9 border border-line bg-surface flex items-center justify-center text-ink-subtle hover:text-seal hover:border-seal transition-colors shrink-0 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Traditional 2-column ruled ledger table (no separate cards) */}
                        <div className="border-y border-line grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0">
                          {ABOUT.facts.map((fact, idx) => {
                            const isRight = idx % 2 === 1;
                            const hasTop = idx >= 2;
                            return (
                              <motion.div
                                key={fact.label}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.24,
                                  delay: idx * 0.045,
                                  ease: EASE_OUT_EXPO,
                                }}
                                className={`group py-4 sm:px-5 first:sm:pl-2 space-y-1 hover:bg-seal-soft/25 transition-colors ${
                                  isRight ? "sm:border-l sm:border-line" : ""
                                } ${hasTop ? "sm:border-t sm:border-line" : ""}`}
                              >
                                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle group-hover:text-seal transition-colors">
                                  {fact.label}
                                </p>
                                {fact.href ? (
                                  <a
                                    href={fact.href}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-seal hover:text-seal-hover"
                                  >
                                    <span>{fact.value}</span>
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                ) : (
                                  <p className="text-sm font-semibold text-ink">
                                    {fact.value}
                                  </p>
                                )}
                              </motion.div>
                            );
                          })}
                        </div>

                        <p className="text-sm text-ink-muted pt-1">
                          Ready to collaborate?{" "}
                          <Link
                            href="/contact"
                            className="text-seal font-semibold underline underline-offset-4 hover:text-seal-hover"
                          >
                            Send a quick project brief →
                          </Link>
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
