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
    <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas/88 backdrop-blur-md transition-colors duration-200">
      <div className="container mx-auto h-[72px] flex items-center justify-between gap-4">
        {/* Brand mark with Hanko vermilion seal */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-offset-4"
        >
          <SealStamp
            label={SITE.sealChar}
            size="sm"
            className="font-mincho group-hover:bg-seal group-hover:text-[#fffdf7] group-hover:-rotate-6"
          />
          <div className="leading-none">
            <span className="font-display text-[26px] font-bold tracking-tight text-ink">
              {SITE.brand}
              <span className="text-seal">.</span>
            </span>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle mt-0.5 group-hover:text-seal transition-colors">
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
            title={
              theme === "light"
                ? "Switch to Sumi Ink (Dark)"
                : "Switch to Washi Paper (Light)"
            }
            className="group relative h-9 w-9 border border-line-strong bg-surface/75 flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal transition-all duration-200 cursor-pointer overflow-hidden"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="h-4 w-4 group-hover:-rotate-12 transition-transform duration-300" />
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
