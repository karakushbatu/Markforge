"use client";

import { Check, Copy, Download, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { MarkdownEditor } from "@/components/markdown-editor";
import { MarkdownPreview } from "@/components/markdown-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import type { ConversionResult } from "@/lib/types";


type WorkspaceShellProps = {
  currentFileName: string | null;
  conversionResult: ConversionResult | null;
  markdown: string;
  onMarkdownChange: (value: string) => void;
  onReset: () => void;
};


export function WorkspaceShell({
  currentFileName,
  conversionResult,
  markdown,
  onMarkdownChange,
  onReset
}: WorkspaceShellProps) {
  const [didCopy, setDidCopy] = useState(false);

  useEffect(() => {
    if (!didCopy) {
      return;
    }

    const timeout = window.setTimeout(() => setDidCopy(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [didCopy]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setDidCopy(true);
    } catch {
      setDidCopy(false);
    }
  }

  function handleDownload() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${(currentFileName ?? "markforge-output").replace(/\.[^.]+$/, "")}.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const lineCount = markdown.split(/\r?\n/).length;
  const wordCount = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Workspace</Badge>
            {conversionResult?.extension ? <Badge>{conversionResult.extension}</Badge> : null}
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground">
              {currentFileName ?? "Untitled conversion"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {lineCount} lines, {wordCount} words, live preview enabled
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={handleCopy}>
            {didCopy ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {didCopy ? "Copied" : "Copy Markdown"}
          </Button>
          <Button variant="secondary" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download .md
          </Button>
          <Button variant="ghost" onClick={onReset}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Panel className="min-h-[560px] overflow-hidden">
          <div className="border-b border-border/70 bg-[linear-gradient(180deg,rgba(0,209,255,0.06),transparent)] px-5 py-4 text-sm font-medium text-muted-foreground">
            Editor
          </div>
          <div className="h-[520px]">
            <MarkdownEditor value={markdown} onChange={onMarkdownChange} />
          </div>
        </Panel>

        <Panel className="min-h-[560px] overflow-hidden">
          <div className="border-b border-border/70 bg-[linear-gradient(180deg,rgba(255,138,76,0.08),transparent)] px-5 py-4 text-sm font-medium text-muted-foreground">
            Preview
          </div>
          <div className="h-[520px] overflow-y-auto px-6 py-5">
            <MarkdownPreview value={markdown} />
          </div>
        </Panel>
      </div>
    </div>
  );
}
