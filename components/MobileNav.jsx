"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import SealStamp from "./SealStamp";
import InkDivider from "./InkDivider";
import { useTheme } from "./ThemeProvider";
import { SITE } from "@/lib/data";

export default function MobileNav({ pathname, links }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark Sumi Ink" : "light Washi Paper"} theme`}
        className="h-10 w-10 rounded-full border border-line bg-surface/80 flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal/50 transition-colors cursor-pointer"
      >
        {mounted && theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label="Open navigation menu"
            className="h-10 w-10 rounded-full border border-line bg-surface/80 flex items-center justify-center text-ink hover:border-seal/50 transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="bg-surface border-l border-line text-ink w-[82vw] max-w-xs flex flex-col p-6"
        >
          <SheetTitle className="flex items-center gap-3 pt-2">
            <SealStamp label={SITE.sealChar} size="sm" />
            <span className="font-display text-2xl font-bold tracking-tight">
              {SITE.brand}
              <span className="text-seal">.</span>
            </span>
          </SheetTitle>

          <InkDivider className="my-6" />

          <nav aria-label="Mobile" className="flex flex-col gap-2">
            <SheetClose asChild>
              <Link
                href="/"
                className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  pathname === "/"
                    ? "bg-seal-soft text-seal"
                    : "text-ink-muted hover:text-ink hover:bg-canvas"
                }`}
              >
                Home
              </Link>
            </SheetClose>
            {links.map((link) => {
              const isActive = pathname === link.path;
              return (
                <SheetClose key={link.path} asChild>
                  <Link
                    href={link.path}
                    className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "bg-seal-soft text-seal"
                        : "text-ink-muted hover:text-ink hover:bg-canvas"
                    }`}
                  >
                    {link.name}
                  </Link>
                </SheetClose>
              );
            })}
          </nav>

          <InkDivider className="my-6" />

          <div className="space-y-3 text-xs text-ink-muted">
            <div className="flex items-center gap-2 text-jade font-medium">
              <span className="h-2 w-2 rounded-full bg-jade animate-pulse-soft" />
              <span>{SITE.availability}</span>
            </div>
            <a
              href={SITE.mlePortfolioUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="block font-mono text-ink-muted hover:text-seal transition-colors"
            >
              MLE / Research Profile →
            </a>
          </div>

          <p className="mt-auto pt-6 text-xs text-ink-subtle font-mono">
            © {new Date().getFullYear()} {SITE.fullName}
          </p>
        </SheetContent>
      </Sheet>
    </div>
  );
}
