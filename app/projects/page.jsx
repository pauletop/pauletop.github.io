"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Github,
  LayoutGrid,
  List,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  LatticeCorners,
  ScrollDivider,
  SumiMountains,
  VerticalStamp,
} from "@/components/EastAsianOrnaments";
import { PROJECT_CATEGORIES, PROJECTS } from "@/lib/data";

const KANJI_NUMS = ["壱", "弐", "参", "肆", "伍", "陸", "漆", "捌", "玖"];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState("plates"); // "plates" | "ledger"
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="relative overflow-x-clip">
      <div className="container mx-auto py-12 lg:py-16 space-y-12 relative z-10">
        {/* Header */}
        <header className="relative flex items-start gap-5 max-w-3xl">
          <VerticalStamp
            kanji="弐・作品"
            className="hidden sm:flex pt-1.5 opacity-80 shrink-0"
          />
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
              Case Studies &amp; Builds
            </p>
            <h1 className="section-title font-display font-bold text-ink">
              Selected{" "}
              <span className="italic text-seal hover:text-jade transition-colors duration-300 cursor-default">
                work
              </span>
            </h1>
            <p className="text-base sm:text-lg text-ink-muted max-w-[62ch]">
              Production-minded web apps, Python automation tools, Dockerized
              APIs, and applied AI prototypes. Click any entry for architecture
              notes and links.
            </p>
          </div>
        </header>

        {/* Filter bar + Interactive View Mode Switcher (Plates vs. Ledger) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 border cursor-pointer overflow-hidden ${
                    isActive
                      ? "border-seal text-[#fffdf7]"
                      : "bg-surface/70 border-line text-ink-muted hover:border-seal/50 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-seal"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Classical Gallery Plates vs. Scroll Ledger toggle */}
          <div
            role="group"
            aria-label="Switch layout view"
            className="inline-flex border border-line-strong bg-surface/70 self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode("plates")}
              aria-pressed={viewMode === "plates"}
              className={`inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs transition-colors cursor-pointer ${
                viewMode === "plates"
                  ? "bg-seal text-[#fffdf7]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>画廊 Plates</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("ledger")}
              aria-pressed={viewMode === "ledger"}
              className={`inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs border-l border-line transition-colors cursor-pointer ${
                viewMode === "ledger"
                  ? "bg-seal text-[#fffdf7]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>目録 Ledger</span>
            </button>
          </div>
        </div>

        <ScrollDivider
          label={viewMode === "plates" ? "作品集 · Plates" : "作品目録 · Ledger"}
        />

        {viewMode === "plates" ? (
          /* Kakejiku / Hanging Scroll Plate Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open details for ${project.title}`}
                  className="group shoji-panel flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal"
                >
                  <LatticeCorners size={16} />

                  {/* Visual plate */}
                  <div className="relative h-48 bg-canvas border-b border-line overflow-hidden m-2 mb-0">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full object-cover ${
                          project.imagePosition || "object-top"
                        } group-hover:scale-[1.04] transition-transform duration-500`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between p-5 bg-[radial-gradient(circle_at_top_right,var(--seal-soft),transparent_65%)]">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-seal font-semibold">
                            {project.visualTag}
                          </span>
                          <span className="outline-num text-3xl font-bold leading-none">
                            {project.num}
                          </span>
                        </div>
                        <div>
                          <p className="font-display text-2xl font-bold text-ink">
                            {project.visualStat}
                          </p>
                          <p className="text-xs text-ink-muted mt-1">
                            {project.visualSub}
                          </p>
                        </div>
                      </div>
                    )}

                    {project.image && (
                      <span className="absolute top-2.5 left-2.5 font-mono text-[11px] font-semibold bg-surface/92 backdrop-blur-sm text-ink px-2.5 py-0.5 border border-line">
                        {KANJI_NUMS[idx % KANJI_NUMS.length]} · {project.num}
                      </span>
                    )}
                  </div>

                  {/* Open plate metadata */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-subtle">
                        <span>{project.categoryLabel}</span>
                        <span>{project.duration}</span>
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink group-hover:text-seal transition-colors leading-snug">
                        {project.title}
                      </h2>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {project.shortDesc}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-line">
                      <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[11px] text-ink-subtle">
                        {project.stack.slice(0, 4).map((tech, tIdx) => (
                          <span
                            key={tech}
                            className="group-hover:text-ink transition-colors"
                          >
                            {tIdx > 0 && (
                              <span className="mr-2.5 text-line-strong">/</span>
                            )}
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span>+{project.stack.length - 4}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-jade font-mono">
                          {project.highlight}
                        </span>
                        <div
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer noopener"
                              aria-label={`${project.title} on GitHub`}
                              className="h-8 w-8 border border-line flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal transition-colors"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer noopener"
                              aria-label={`Open ${project.title}`}
                              className="h-8 w-8 border border-line flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal transition-colors"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          /* Open Classical Scroll Index Ledger View */
          <div className="border-b border-line">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${project.title}`}
                className="group ledger-row py-6 px-3 sm:px-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer"
              >
                <div className="md:col-span-2 font-mono text-xs text-seal font-semibold">
                  {KANJI_NUMS[idx % KANJI_NUMS.length]} · {project.num}
                  <span className="block text-[11px] text-ink-subtle font-normal mt-0.5">
                    {project.duration}
                  </span>
                </div>

                <div className="md:col-span-5 space-y-1">
                  <h2 className="font-display text-2xl font-bold text-ink group-hover:text-seal transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="md:col-span-3 font-mono text-[11px] text-ink-subtle">
                  {project.stack.slice(0, 4).join(" / ")}
                </div>

                <div className="md:col-span-2 flex items-center md:justify-end gap-3 text-xs">
                  <span className="font-mono text-jade">
                    {project.highlight}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-seal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Case-study detail modal */}
        <Dialog
          open={Boolean(selectedProject)}
          onOpenChange={(open) => {
            if (!open) setSelectedProject(null);
          }}
        >
          <DialogContent className="rounded-none">
            {selectedProject && (
              <div className="space-y-6">
                <div className="space-y-2 pr-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal">
                    {selectedProject.num} · {selectedProject.categoryLabel} ·{" "}
                    {selectedProject.duration}
                  </p>
                  <DialogTitle>{selectedProject.title}</DialogTitle>
                  <DialogDescription>{selectedProject.role}</DialogDescription>
                </div>

                {selectedProject.image && (
                  <div className="relative overflow-hidden border border-line bg-canvas max-h-72 p-1.5">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="grid grid-cols-3 divide-x divide-line border-y border-line py-3">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label} className="px-3 text-center">
                      <p className="font-display text-lg font-bold text-ink">
                        {m.value}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-2.5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Check className="h-4 w-4 text-jade shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-ink-muted pt-2 border-t border-line">
                  {selectedProject.stack.map((tech, tIdx) => (
                    <span key={tech}>
                      {tIdx > 0 && (
                        <span className="mr-3 text-line-strong">/</span>
                      )}
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {selectedProject.github && (
                    <Button asChild>
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2"
                      >
                        <Github className="h-4 w-4" />
                        <span>View Source</span>
                      </a>
                    </Button>
                  )}
                  {selectedProject.live && (
                    <Button
                      asChild
                      variant={selectedProject.github ? "outline" : "default"}
                    >
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2"
                      >
                        <span>
                          {selectedProject.liveLabel || "Open Live Link"}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Subtle Sumi-e mountain horizon along page bottom */}
      <SumiMountains className="w-full h-24 sm:h-32 text-ink opacity-80" />
    </div>
  );
}
