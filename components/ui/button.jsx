import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-medium tracking-wide transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-seal text-[#fffdf7] border border-seal hover:bg-seal-hover hover:border-seal-hover shadow-[3px_3px_0px_var(--line-strong)] hover:shadow-[4px_4px_0px_var(--ink)] hover:-translate-y-0.5",
        ink:
          "bg-ink text-canvas border border-ink hover:bg-seal hover:border-seal hover:text-[#fffdf7]",
        outline:
          "border border-line-strong bg-surface/75 text-ink hover:border-seal hover:text-seal hover:bg-seal-soft/45 shadow-[3px_3px_0px_var(--line)] hover:shadow-[4px_4px_0px_var(--seal-soft)] hover:-translate-y-0.5",
        ghost:
          "text-ink-muted hover:text-seal hover:bg-seal-soft/35",
      },
      size: {
        default: "min-h-10 px-5 py-2",
        sm: "min-h-8 px-4 py-1.5 text-xs",
        lg: "min-h-12 px-7 py-3 text-sm font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
