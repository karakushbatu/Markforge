"use client";

import { FileUp, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";


type UploadZoneProps = {
  disabled?: boolean;
  onFileSelected: (file: File) => void;
};


export function UploadZone({ disabled = false, onFileSelected }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    function preventWindowDrop(event: DragEvent) {
      event.preventDefault();
    }

    window.addEventListener("dragover", preventWindowDrop);
    window.addEventListener("drop", preventWindowDrop);

    return () => {
      window.removeEventListener("dragover", preventWindowDrop);
      window.removeEventListener("drop", preventWindowDrop);
    };
  }, []);

  function handleFiles(fileList: FileList | null) {
    const file = fileList?.[0];
    if (!file || disabled) {
      return;
    }

    onFileSelected(file);
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border px-6 py-8 transition-all duration-300 sm:px-10 sm:py-12",
        isDragging
          ? "border-[#00d1ff] bg-[radial-gradient(circle_at_top,rgba(0,209,255,0.18),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.96),rgba(240,251,255,0.98))] dark:bg-[radial-gradient(circle_at_top,rgba(0,209,255,0.22),transparent_55%),linear-gradient(180deg,rgba(14,24,37,0.96),rgba(12,20,30,0.98))]"
          : "border-border/70 bg-[radial-gradient(circle_at_top_right,rgba(255,138,76,0.10),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(0,209,255,0.10),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.94),rgba(250,245,239,0.94))] dark:bg-[radial-gradient(circle_at_top_right,rgba(255,138,76,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(0,209,255,0.14),transparent_30%),linear-gradient(180deg,rgba(16,24,35,0.96),rgba(11,18,28,0.96))]",
        disabled && "cursor-not-allowed opacity-75"
      )}
      onClick={() => {
        if (!disabled) {
          inputRef.current?.click();
        }
      }}
      onDragEnter={(event) => {
        event.preventDefault();
        if (!disabled) {
          setIsDragging(true);
        }
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
          return;
        }
        setIsDragging(false);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        disabled={disabled}
        onChange={(event) => handleFiles(event.target.files)}
      />

      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00c7ff] to-transparent opacity-70" />
        <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-[22px] border border-black/8 bg-white/78 p-5 shadow-[0_18px_40px_-28px_rgba(0,163,255,0.45)] dark:border-white/10 dark:bg-white/8">
          {disabled ? (
            <LoaderCircle className="h-7 w-7 animate-spin text-[#00a9e8]" />
          ) : (
            <FileUp className="h-7 w-7 text-[#00a9e8]" />
          )}
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-semibold tracking-[-0.05em] text-foreground sm:text-[2.5rem]">
            Drop a document.
          </h3>
          <p className="mx-auto max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Convert it, edit the Markdown, and export from one clean workspace.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            className="min-w-[180px]"
            onClick={(event) => {
              event.stopPropagation();
              inputRef.current?.click();
            }}
            disabled={disabled}
          >
            Choose file
          </Button>
          <span className="rounded-[999px] border border-black/8 bg-white/55 px-4 py-2 text-sm text-muted-foreground dark:border-white/10 dark:bg-white/5">
            PDF, DOCX, PPTX, XLSX, TXT, MD
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-sm text-muted-foreground">
          <span>Drag-and-drop</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/35" />
          <span>Live preview</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/35" />
          <span>Download .md</span>
        </div>
      </div>
    </div>
  );
}
