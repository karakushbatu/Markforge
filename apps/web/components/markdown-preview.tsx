"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


type MarkdownPreviewProps = {
  value: string;
};


export function MarkdownPreview({ value }: MarkdownPreviewProps) {
  return (
    <div className="prose-preview min-h-full text-sm leading-7">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
    </div>
  );
}
