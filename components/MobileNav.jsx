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
import { ScrollDivider } from "./EastAsianOrnaments";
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
        className="h-10 w-10 border border-line-strong bg-surface/80 flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal transition-colors cursor-pointer"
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
            className="h-10 w-10 border border-line-strong bg-surface/80 flex items-center justify-center text-ink hover:border-seal hover:text-seal transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="bg-surface border-l border-line text-ink w-[82vw] max-w-xs flex flex-col p-6"
        >
          <SheetTitle className="flex items-center gap-3 pt-2">
            <SealStamp label={SITE.sealChar} size="sm" className="font-mincho" />
            <span className="font-display text-2xl font-bold tracking-tight">
              {SITE.brand}
              <span className="text-seal">.</span>
            </span>
          </SheetTitle>

          <ScrollDivider className="my-6" />

          <nav aria-label="Mobile" className="flex flex-col divide-y divide-line border-y border-line">
            <SheetClose asChild>
              <Link
                href="/"
                className={`px-3 py-3.5 text-base font-medium transition-colors flex items-center justify-between ${
                  pathname === "/"
                    ? "bg-seal-soft text-seal"
                    : "text-ink-muted hover:text-ink hover:bg-canvas"
                }`}
              >
                <span>Home</span>
                <span className="font-mincho text-xs opacity-60">序</span>
              </Link>
            </SheetClose>
            {links.map((link, idx) => {
              const isActive = pathname === link.path;
              const kanjis = ["壱", "弐", "参", "肆"];
              return (
                <SheetClose key={link.path} asChild>
                  <Link
                    href={link.path}
                    className={`px-3 py-3.5 text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-seal-soft text-seal"
                        : "text-ink-muted hover:text-ink hover:bg-canvas"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="font-mincho text-xs opacity-60">
                      {kanjis[idx] || ""}
                    </span>
                  </Link>
                </SheetClose>
              );
            })}
          </nav>

          <div className="mt-6 space-y-3 text-xs text-ink-muted">
            <p className="font-mono uppercase tracking-[0.16em] text-ink-subtle">
              {SITE.shortLocation}
            </p>
            <a
              href={SITE.mlePortfolioUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="block font-mono text-seal hover:text-seal-hover transition-colors"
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
