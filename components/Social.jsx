import { FaGithub, FaLinkedinIn, FaFeatherAlt } from "react-icons/fa";
import { SITE } from "@/lib/data";

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  blog: FaFeatherAlt,
};

export default function Social({ className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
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
            className="group relative h-10 w-10 border border-line-strong bg-surface/75 flex items-center justify-center text-ink-muted overflow-hidden hover:border-seal hover:text-[#fffdf7] hover:-translate-y-0.5 transition-all duration-250"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-seal translate-y-full group-hover:translate-y-0 transition-transform duration-250 ease-out"
            />
            <Icon className="relative z-10 h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}
