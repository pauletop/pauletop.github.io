"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import InkDivider from "@/components/InkDivider";
import { PROJECT_CATEGORIES, PROJECTS } from "@/lib/data";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="container mx-auto py-12 lg:py-16 space-y-12">
      {/* Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
          Case Studies &amp; Builds
        </p>
        <h1 className="section-title font-display font-bold text-ink">
          Selected <span className="italic text-seal">work</span>
        </h1>
        <p className="text-base sm:text-lg text-ink-muted max-w-[62ch]">
          Production-minded web apps, Python automation tools, Dockerized APIs,
          and applied AI prototypes. Click any card for architecture notes and
          links.
        </p>
      </header>

      {/* Filter pills */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2.5"
      >
        {PROJECT_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={isActive}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 border cursor-pointer ${
                isActive
                  ? "bg-seal border-seal text-[#fffdf7]"
                  : "bg-surface border-line text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <InkDivider />

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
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
              className="group editorial-card rounded-2xl overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal"
            >
              {/* Visual header */}
              <div className="relative h-48 bg-canvas border-b border-line overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover ${project.imagePosition || "object-top"} group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-between p-6 bg-[radial-gradient(circle_at_top_right,var(--seal-soft),transparent_65%)]">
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
                  <span className="absolute top-3 left-3 font-mono text-[11px] font-semibold bg-surface/90 backdrop-blur-sm text-ink px-2.5 py-1 rounded-full border border-line">
                    {project.num}
                  </span>
                )}
              </div>

              {/* Card body */}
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
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-canvas border border-line text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono text-[11px] px-2 py-0.5 text-ink-subtle">
                        +{project.stack.length - 4}
                      </span>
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
                          className="h-8 w-8 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal transition-colors"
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
                          className="h-8 w-8 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal transition-colors"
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

      {/* Case-study detail modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent>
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
                <div className="relative rounded-xl overflow-hidden border border-line bg-canvas max-h-72">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-line bg-canvas p-3 text-center"
                  >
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

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-full bg-canvas border border-line text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-line">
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
                  <Button asChild variant={selectedProject.github ? "outline" : "default"}>
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2"
                    >
                      <span>{selectedProject.liveLabel || "Open Live Link"}</span>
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
  );
}
