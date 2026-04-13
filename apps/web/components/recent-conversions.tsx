"use client";

import { History } from "lucide-react";

import type { RecentConversion } from "@/lib/types";


type RecentConversionsProps = {
  items: RecentConversion[];
  onSelect: (item: RecentConversion) => void;
};


export function RecentConversions({ items, onSelect }: RecentConversionsProps) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <History className="h-4 w-4" />
        Recent sessions
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="rounded-[18px] border border-border/80 bg-surface/82 p-4 text-left transition-colors hover:bg-surface-elevated"
            onClick={() => onSelect(item)}
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="truncate text-sm font-medium text-foreground">
                {item.filename}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {item.extension.replace(".", "")}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {item.markdown.slice(0, 140)}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
