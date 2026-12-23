"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import InkDivider from "@/components/InkDivider";
import { Button } from "@/components/ui/button";
import { SERVICES, WORKFLOW_STEPS } from "@/lib/data";

export default function ServicesPage() {
  return (
    <div className="container mx-auto py-12 lg:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
          Freelance &amp; Remote Services
        </p>
        <h1 className="section-title font-display font-bold text-ink">
          Practical engineering help —{" "}
          <span className="italic text-seal">without the agency overhead</span>.
        </h1>
        <p className="text-base sm:text-lg text-ink-muted max-w-[62ch]">
          Available for fixed-scope projects, ongoing part-time coding,
          automation scripts, or technical review. Everything ships with clear
          setup docs and clean commits.
        </p>
      </header>

      <InkDivider />

      {/* Services grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {SERVICES.map((service, idx) => (
          <motion.article
            key={service.id}
            id={service.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: (idx % 2) * 0.05 }}
            className="group editorial-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <span className="outline-num text-5xl font-bold leading-none select-none">
                  {service.num}
                </span>
                <Link
                  href={`/contact?scope=${encodeURIComponent(service.title)}`}
                  aria-label={`Inquire about ${service.title}`}
                  className="h-11 w-11 rounded-full border border-line-strong bg-canvas flex items-center justify-center text-ink group-hover:bg-seal group-hover:border-seal group-hover:text-[#fffdf7] group-hover:-rotate-12 transition-all duration-200 shrink-0"
                >
                  <ArrowUpRight className="h-5 w-5" />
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

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line">
              {service.stack.map((tech) => (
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
      </section>

      {/* How we work */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
            Workflow
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            How remote collaboration works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="editorial-card rounded-2xl p-6 space-y-3"
            >
              <span className="font-mono text-xs font-semibold text-seal">
                STEP {item.step}
              </span>
              <h3 className="font-display text-xl font-bold text-ink">
                {item.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="editorial-card rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Have a scope or quick task in mind?
          </h2>
          <p className="text-sm sm:text-base text-ink-muted">
            Tell me what you need built or fixed — I&apos;ll reply with an honest
            plan and timeline.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link href="/contact" className="inline-flex items-center gap-2">
            <span>Discuss your project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
