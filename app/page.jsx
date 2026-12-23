"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import Photo from "@/components/Photo";
import Social from "@/components/Social";
import InkDivider from "@/components/InkDivider";
import SealStamp from "@/components/SealStamp";
import { Button } from "@/components/ui/button";
import {
  HERO_HIGHLIGHTS,
  HERO_ROLES,
  PROJECTS,
  SERVICES,
  SITE,
} from "@/lib/data";

const featuredProjects = PROJECTS.slice(0, 3);
const featuredServices = SERVICES.slice(0, 3);

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Sumi-e blossom branch washed into the paper background */}
      <img
        src="/assets/style/tree.png"
        alt=""
        aria-hidden="true"
        className="blossom-wash absolute -top-4 -left-16 w-[300px] sm:w-[420px] lg:w-[500px] h-auto z-0"
      />

      {/* Hero */}
      <section className="relative z-10 container mx-auto pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-jade/25 bg-jade-soft px-3.5 py-1.5 text-xs font-medium text-jade">
              <span className="h-2 w-2 rounded-full bg-jade animate-pulse-soft" />
              <span>{SITE.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-subtle">
                {SITE.roleTag} · {SITE.shortLocation}
              </p>

              <h1 className="hero-title font-display font-bold text-ink">
                Code built with craft,{" "}
                <span className="italic text-seal">shipped cleanly</span> for
                remote teams.
              </h1>

              <p className="font-display text-xl sm:text-2xl text-ink-muted flex items-center justify-center lg:justify-start gap-2.5 pt-1">
                <SealStamp label="印" size="sm" className="text-xs w-6 h-6 shrink-0" />
                <span>
                  I&apos;m <strong className="text-ink font-semibold">{SITE.vietnameseName}</strong>{" "}
                  <span className="text-ink-subtle font-sans text-base font-normal">
                    (Paul)
                  </span>
                </span>
              </p>
            </div>

            <p className="text-base sm:text-lg text-ink-muted max-w-[60ch] mx-auto lg:mx-0">
              CS graduate helping founders, teams, and solo clients turn ideas
              into maintainable software — specializing in{" "}
              <span className="text-seal font-medium">
                <Typewriter
                  words={HERO_ROLES}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  cursorColor="var(--seal)"
                  typeSpeed={55}
                  deleteSpeed={32}
                  delaySpeed={2200}
                />
              </span>
              .
            </p>

            {/* Primary CTAs & socials */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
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

            {/* Key stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 mt-4 border-t border-line max-w-lg mx-auto lg:mx-0">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="text-left">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-ink leading-none">
                    {item.value}
                  </div>
                  <div className="text-xs text-ink-muted mt-1.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portrait with vermilion brush circle */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <Photo />
          </div>
        </div>
      </section>

      <div className="container mx-auto">
        <InkDivider />
      </div>

      {/* Selected freelance services snapshot */}
      <section className="relative z-10 container mx-auto py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
              What I can build
            </p>
            <h2 className="section-title font-display font-bold text-ink">
              Services for remote clients
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-seal transition-colors shrink-0"
          >
            <span>See all 6 services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group editorial-card rounded-2xl p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="outline-num text-4xl font-bold leading-none select-none">
                    {service.num}
                  </span>
                  <Code2 className="h-5 w-5 text-ink-subtle group-hover:text-seal transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink group-hover:text-seal transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line">
                {service.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-canvas border border-line text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Selected projects preview */}
      <section className="relative z-10 container mx-auto pb-16 lg:pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
              Recent builds
            </p>
            <h2 className="section-title font-display font-bold text-ink">
              Selected projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-seal transition-colors shrink-0"
          >
            <span>Explore all {PROJECTS.length} projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group editorial-card rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-canvas border-b border-line overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover ${project.imagePosition || "object-top"} group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-between p-5 bg-[radial-gradient(circle_at_top_right,var(--seal-soft),transparent_65%)]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-seal">
                      {project.visualTag}
                    </span>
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
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-subtle">
                    <span>{project.num} · {project.categoryLabel}</span>
                    <span>{project.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink group-hover:text-seal transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-line text-xs font-medium">
                  <span className="text-jade font-mono">{project.highlight}</span>
                  <Link
                    href="/projects"
                    className="text-ink hover:text-seal transition-colors inline-flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Quiet callout connecting to MLE single-page profile + hiring */}
      <section className="relative z-10 container mx-auto pb-20">
        <div className="editorial-card rounded-3xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[62ch]">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-jade">
              <CheckCircle2 className="h-4 w-4" />
              <span>Async-friendly · Clear English · Fixed or hourly</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Need someone dependable to build, automate, or debug?
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Send a short brief with your goal and timeline — I respond within
              24 hours. Looking specifically for my ML research &amp; full-time
              engineer profile? Visit my dedicated single-page site below.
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
      </section>
    </div>
  );
}
