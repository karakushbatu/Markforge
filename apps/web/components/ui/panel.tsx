import type { ReactNode } from "react";

import { cn } from "@/lib/utils";


type PanelProps = {
  children: ReactNode;
  className?: string;
};


export function Panel({ children, className }: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-border/80 bg-surface/90 shadow-[0_18px_50px_-36px_rgba(15,23,42,0.22)] backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}
