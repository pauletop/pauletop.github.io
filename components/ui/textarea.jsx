import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "form-field flex min-h-[140px] w-full rounded-lg border border-line-strong bg-surface-elevated px-4 py-3 text-base text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:border-seal focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-seal/40 disabled:cursor-not-allowed disabled:opacity-50 resize-y",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
