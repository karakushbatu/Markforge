"use client";

import { ArrowDown, Wand2 } from "lucide-react";
import { useEffect, useState } from "react";

import { RecentConversions } from "@/components/recent-conversions";
import { ThemeToggle } from "@/components/theme-toggle";
import { UploadZone } from "@/components/upload-zone";
import { WorkspaceShell } from "@/components/workspace-shell";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { convertFile } from "@/lib/api";
import { APP_NAME, APP_TAGLINE, MAX_RECENT_ITEMS } from "@/lib/constants";
import type { ConversionResult, RecentConversion } from "@/lib/types";


const AUTOSAVE_KEY = "markforge-autosave";
const RECENT_KEY = "markforge-recent";


export function MarkforgeApp() {
  const [isPending, setIsPending] = useState(false);
  const [conversionResult, setConversionResult] = useState<ConversionResult | null>(null);
  const [markdown, setMarkdown, isMarkdownHydrated] = useLocalStorage<string>(
    AUTOSAVE_KEY,
    ""
  );
  const [recentConversions, setRecentConversions, isRecentHydrated] =
    useLocalStorage<RecentConversion[]>(RECENT_KEY, []);
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isMarkdownHydrated || markdown.trim().length === 0) {
      return;
    }

    if (!currentFileName) {
      setCurrentFileName("Recovered draft.md");
    }
  }, [currentFileName, isMarkdownHydrated, markdown]);

  function pushRecentItem(result: ConversionResult) {
    const item: RecentConversion = {
      id: `${result.filename}-${Date.now()}`,
      filename: result.filename,
      extension: result.extension,
      markdown: result.markdown,
      createdAt: new Date().toISOString()
    };

    setRecentConversions((current) => [item, ...current].slice(0, MAX_RECENT_ITEMS));
  }

  function handleFileSelected(file: File) {
    setErrorMessage(null);
    setIsPending(true);

    void convertFile(file)
      .then((result) => {
        setConversionResult(result);
        setMarkdown(result.markdown);
        setCurrentFileName(result.filename);
        pushRecentItem(result);
      })
      .catch((error: unknown) => {
        setErrorMessage(
          error instanceof Error ? error.message : "The conversion request failed."
        );
      })
      .finally(() => {
        setIsPending(false);
      });
  }

  function handleReset() {
    setConversionResult(null);
    setMarkdown("");
    setCurrentFileName(null);
    setErrorMessage(null);
  }

  function handleRecentSelect(item: RecentConversion) {
    setConversionResult({
      filename: item.filename,
      extension: item.extension,
      markdown: item.markdown,
      warnings: [],
      content_type: null
    });
    setMarkdown(item.markdown);
    setCurrentFileName(item.filename);
    setErrorMessage(null);
  }

  const hasWorkspace = markdown.trim().length > 0;

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden px-6 pb-12 pt-8 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8%] top-[6%] h-64 w-64 rounded-full bg-[#00d1ff]/12 blur-3xl" />
          <div className="absolute right-[-8%] top-[0] h-64 w-64 rounded-full bg-[#ffb07f]/14 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_top,rgba(22,31,48,0.9),rgba(22,31,48,0.84)_30%,rgba(248,243,236,0)_76%)] dark:bg-[radial-gradient(circle_at_top,rgba(7,21,39,0.96),rgba(7,18,32,0.94)_40%,rgba(10,16,27,0)_76%)]" />
        </div>
        <div className="relative mx-auto max-w-[1480px]">
          <header className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-white/10 bg-white/10 backdrop-blur">
                <Wand2 className="h-5 w-5 text-[#5ee7ff]" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-[0.24em] text-white">
                  {APP_NAME}
                </div>
                <div className="text-sm text-white/70">{APP_TAGLINE}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="border-white/10 bg-white/10 text-white/70">
                Powered by MarkItDown
              </Badge>
              <ThemeToggle />
            </div>
          </header>

          <div className="grid gap-8 pb-6 pt-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <div className="max-w-lg space-y-6 pt-2">
              <Badge className="border-white/10 bg-white/10 text-white/70">
                Upload-first Markdown studio
              </Badge>
              <div className="space-y-4">
                <h1 className="text-5xl font-semibold leading-[0.92] tracking-[-0.06em] text-white sm:text-6xl xl:text-[4.5rem]">
                  Drop in.
                  <span className="mt-2 block text-white/68">Get Markdown out.</span>
                </h1>
                <p className="max-w-md text-base leading-7 text-white/72 sm:text-lg">
                  Upload, convert, edit, preview, and download in one soft workspace.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/65">
                <span>Real MarkItDown</span>
                <span className="h-1 w-1 rounded-full bg-white/35" />
                <span>Live preview</span>
                <span className="h-1 w-1 rounded-full bg-white/35" />
                <span>Download .md</span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 top-[-18px] z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/70 backdrop-blur">
                <ArrowDown className="h-3.5 w-3.5" />
                Drop a document here
              </div>
              <UploadZone disabled={isPending} onFileSelected={handleFileSelected} />
            </div>
          </div>
        </div>
      </section>

      <section id="workspace" className="px-6 pb-20 pt-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] space-y-6">
          {errorMessage ? (
            <Panel className="border-red-200/80 bg-red-50/90 p-5">
              <p className="text-sm leading-6 text-red-700">{errorMessage}</p>
            </Panel>
          ) : null}

          {isRecentHydrated ? (
            <RecentConversions items={recentConversions} onSelect={handleRecentSelect} />
          ) : null}

          {hasWorkspace ? (
            <WorkspaceShell
              currentFileName={currentFileName}
              conversionResult={conversionResult}
              markdown={markdown}
              onMarkdownChange={setMarkdown}
              onReset={handleReset}
            />
          ) : (
            <Panel className="p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Badge className="mb-3">Workspace</Badge>
                  <h2 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">
                    Upload a file to open the editor and preview.
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>Drag and drop</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground/35" />
                  <span>Edit live</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground/35" />
                  <span>Export fast</span>
                </div>
              </div>
            </Panel>
          )}
        </div>
      </section>
    </main>
  );
}
