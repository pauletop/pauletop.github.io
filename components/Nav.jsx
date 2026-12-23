"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Nav({ pathname, links }) {
  return (
    <nav aria-label="Primary" className="flex items-center gap-7">
      {links.map((link) => {
        const isActive = pathname === link.path;
        return (
          <Link
            key={link.path}
            href={link.path}
            className={`relative py-1.5 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "text-seal"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {link.name}
            {isActive && (
              <motion.span
                layoutId="nav-active-underline"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-seal rounded-full"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
