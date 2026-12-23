import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/data";

export default function CoverLetterPage() {
  return (
    <div className="container mx-auto py-20 max-w-2xl space-y-6">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
        Introduction
      </p>
      <h1 className="section-title font-display font-bold text-ink">
        Working together
      </h1>
      <p className="text-base text-ink-muted leading-relaxed">
        I&apos;m {SITE.fullName} (Paul), a Computer Science graduate based in
        Ho Chi Minh City focused on freelance development, Python automation,
        Dockerized backends, and technical code review for remote teams.
      </p>
      <p className="text-base text-ink-muted leading-relaxed">
        Rather than a generic cover letter, the fastest way to see how I work
        is to browse recent builds or send a short note describing your project.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button asChild>
          <Link href="/projects" className="inline-flex items-center gap-2">
            <span>View projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Get in touch</Link>
        </Button>
      </div>
    </div>
  );
}
