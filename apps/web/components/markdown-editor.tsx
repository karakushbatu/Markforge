"use client";

import dynamic from "next/dynamic";


const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false
});


type MarkdownEditorProps = {
  value: string;
  onChange: (value: string) => void;
};


export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return (
    <MonacoEditor
      height="100%"
      defaultLanguage="markdown"
      value={value}
      onChange={(nextValue) => onChange(nextValue ?? "")}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        wordWrap: "on",
        scrollBeyondLastLine: false,
        overviewRulerBorder: false,
        padding: { top: 18, bottom: 18 },
        smoothScrolling: true
      }}
      theme="vs-dark"
    />
  );
}
