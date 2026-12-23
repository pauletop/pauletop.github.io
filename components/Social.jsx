import { FaGithub, FaLinkedinIn, FaFeatherAlt } from "react-icons/fa";
import { SITE } from "@/lib/data";

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  blog: FaFeatherAlt,
};

export default function Social({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SITE.socials.map((item) => {
        const Icon = ICON_MAP[item.id] ?? FaGithub;
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={item.label}
            title={item.label}
            className="h-10 w-10 rounded-full border border-line-strong bg-surface/80 flex items-center justify-center text-ink-muted hover:text-seal hover:border-seal hover:-translate-y-0.5 transition-all duration-200"
          >
            <Icon className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}
