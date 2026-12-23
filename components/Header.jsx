"use client";

import Link from "next/link";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import SealStamp from "./SealStamp";
import { useTheme } from "./ThemeProvider";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Header({ pathname }) {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas/85 backdrop-blur-md transition-colors duration-200">
      <div className="container mx-auto h-[72px] flex items-center justify-between gap-4">
        {/* Brand mark with Hanko vermilion seal */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-offset-4"
        >
          <SealStamp
            label={SITE.sealChar}
            size="sm"
            className="group-hover:bg-seal group-hover:text-canvas group-hover:-rotate-3"
          />
          <div className="leading-none">
            <span className="font-display text-2xl font-bold tracking-tight text-ink">
              {SITE.brand}
              <span className="text-seal">.</span>
            </span>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle mt-0.5">
              {SITE.vietnameseName}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <Nav pathname={pathname} links={NAV_LINKS} />

          <span className="h-5 w-px bg-line" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark Sumi Ink" : "light Washi Paper"} theme`}
            title={theme === "light" ? "Sumi Ink (Dark)" : "Washi Paper (Light)"}
            className="h-9 w-9 rounded-full border border-line bg-surface/70 flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal/50 transition-colors cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Button asChild size="default">
            <Link href="/contact" className="inline-flex items-center gap-1.5">
              <span>Hire Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile navigation */}
        <div className="lg:hidden">
          <MobileNav pathname={pathname} links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
