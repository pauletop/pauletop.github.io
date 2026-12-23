import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-seal text-[#fffdf7] hover:bg-seal-hover shadow-sm",
        ink:
          "bg-ink text-canvas hover:opacity-90",
        outline:
          "border border-line-strong bg-surface/70 text-ink hover:border-seal hover:text-seal",
        ghost:
          "text-ink-muted hover:text-ink hover:bg-surface",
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
