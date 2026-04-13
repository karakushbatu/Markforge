import type { ReactNode } from "react";

import { cn } from "@/lib/utils";


type BadgeProps = {
  children: ReactNode;
  className?: string;
};


export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[999px] border border-border/80 bg-white/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground backdrop-blur dark:bg-white/5",
        className
      )}
    >
      {children}
    </span>
  );
}
