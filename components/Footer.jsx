import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SeigaihaWave } from "./EastAsianOrnaments";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-canvas/75 relative overflow-hidden">
      {/* Subtle Japanese Seigaiha wave band along the footer top */}
      <SeigaihaWave className="h-5 w-full text-line-strong/35" />

      <div className="container mx-auto py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="flex items-center gap-3 text-center md:text-left">
          <span className="font-mono text-ink font-medium">
            © {new Date().getFullYear()} {SITE.fullName}
          </span>
          <span className="text-line-strong" aria-hidden="true">
            ·
          </span>
          <span>{SITE.shortLocation}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={SITE.mlePortfolioUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 hover:text-seal transition-colors font-medium"
          >
            <span>MLE / Research Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={SITE.socials[0].href}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-seal transition-colors"
          >
            GitHub
          </a>
          <a
            href={SITE.socials[1].href}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-seal transition-colors"
          >
            LinkedIn
          </a>
          <Link href="/contact" className="hover:text-seal transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
