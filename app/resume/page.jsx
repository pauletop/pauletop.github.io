"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InkDivider from "@/components/InkDivider";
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
  { value: "experience", label: "Experience", icon: Briefcase },
  { value: "skills", label: "Skills & Stack", icon: Code2 },
  { value: "education", label: "Education", icon: GraduationCap },
  { value: "about", label: "About & Info", icon: Search },
];

export default function ResumePage() {
  const [activeTab, setActiveTab] = useState("experience");

  return (
    <div className="container mx-auto py-12 lg:py-16 space-y-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
            Background &amp; Capabilities
          </p>
          <h1 className="section-title font-display font-bold text-ink">
            Resume &amp; <span className="italic text-seal">track record</span>
          </h1>
          <p className="text-base text-ink-muted max-w-[60ch]">
            Remote engineering, code evaluation, internal tools, and full-stack
            builds. For my ML research &amp; full-time MLE single-page CV, visit{" "}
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

        <div className="flex items-center gap-3 shrink-0">
          <SealStamp label={SITE.initials} size="md" className="text-sm font-mono" />
          <div className="text-xs leading-snug">
            <p className="font-semibold text-ink">{SITE.fullName}</p>
            <p className="text-ink-muted font-mono">{SITE.shortLocation}</p>
          </div>
        </div>
      </header>

      <InkDivider />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex flex-col lg:flex-row gap-8 lg:gap-12"
      >
        {/* Sidebar tabs */}
        <TabsList
          aria-label="Resume sections"
          className="flex flex-row lg:flex-col w-full lg:w-[240px] shrink-0 gap-2"
        >
          {TAB_ITEMS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className="gap-2.5">
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Animated content area */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <TabsContent value="experience" className="mt-0 space-y-6">
                <div className="space-y-1.5">
                  <h2 className="font-display text-3xl font-bold text-ink">
                    Experience
                  </h2>
                  <p className="text-sm sm:text-base text-ink-muted max-w-[65ch]">
                    Hands-on remote roles spanning code evaluation, GenAI
                    prototyping, internal tool engineering, and mentoring.
                  </p>
                </div>

                <div className="space-y-4">
                  {EXPERIENCE.map((item) => (
                    <article
                      key={`${item.company}-${item.position}`}
                      className="editorial-card rounded-2xl p-6 sm:p-7 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-seal">
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-bold text-ink">
                          {item.position}
                        </h3>
                        <p className="text-sm font-medium text-jade mt-0.5">
                          {item.company}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-canvas border border-line text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="skills" className="mt-0 space-y-6">
                <div className="space-y-1.5">
                  <h2 className="font-display text-3xl font-bold text-ink">
                    Technical Stack
                  </h2>
                  <p className="text-sm sm:text-base text-ink-muted max-w-[65ch]">
                    Grouped by how I deliver client and remote engineering work —
                    clean, readable, and easy to hand over.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.category}
                      className="editorial-card rounded-2xl p-6 space-y-4"
                    >
                      <h3 className="font-display text-xl font-bold text-ink">
                        {group.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="font-mono text-xs px-3 py-1.5 rounded-lg bg-canvas border border-line text-ink hover:border-seal hover:text-seal transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="education" className="mt-0 space-y-6">
                <div className="space-y-1.5">
                  <h2 className="font-display text-3xl font-bold text-ink">
                    Education &amp; Recognition
                  </h2>
                  <p className="text-sm sm:text-base text-ink-muted max-w-[65ch]">
                    Strong CS fundamentals from Ton Duc Thang University paired
                    with algorithmic competitions and applied engineering courses.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {EDUCATION.map((edu) => (
                    <article
                      key={edu.degree}
                      className="editorial-card rounded-2xl p-6 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-seal">{edu.duration}</span>
                        <span className="text-jade font-semibold">
                          {edu.detail}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-ink">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium text-ink-muted mt-0.5">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                      <ul className="space-y-1.5 pt-2 border-t border-line text-xs text-ink-muted">
                        {edu.courseHighlights.map((course) => (
                          <li key={course}>• {course}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="editorial-card rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">
                    <Award className="h-4 w-4" />
                    <span>Recognition &amp; Competitions</span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink">
                    {RECOGNITION.map((rec) => (
                      <li key={rec} className="flex items-start gap-2">
                        <span className="text-seal mt-0.5">▪</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="about" className="mt-0 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-bold text-ink">
                    {ABOUT.headline}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[65ch]">
                    {ABOUT.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ABOUT.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="editorial-card rounded-xl p-5 space-y-1"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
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
                    </div>
                  ))}
                </div>

                <p className="text-sm text-ink-muted pt-2">
                  Ready to collaborate?{" "}
                  <Link
                    href="/contact"
                    className="text-seal font-semibold underline underline-offset-4 hover:text-seal-hover"
                  >
                    Send a quick project brief →
                  </Link>
                </p>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </div>
      </Tabs>
    </div>
  );
}
