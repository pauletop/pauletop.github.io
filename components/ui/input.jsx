import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "form-field flex min-h-12 w-full rounded-lg border border-line-strong bg-surface-elevated px-4 py-2.5 text-base text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:border-seal focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-seal/40 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };
