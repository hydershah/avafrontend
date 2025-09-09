"use client";

import { } from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { } from "lexical";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";

function Placeholder() {
  return <div className="absolute top-2 left-3 opacity-70 text-[color:var(--muted)]">Start drafting…</div>;
}

export default function Editor() {
  const initialConfig = {
    namespace: "compliance-editor",
    onError(error: Error) {
      console.error(error);
    },
    nodes: [],
    theme: {
      paragraph: "mb-2",
    },
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="relative border border-[color:var(--glass-border)] rounded-md p-2 min-h-[240px]">
        <RichTextPlugin
          contentEditable={<ContentEditable className="min-h-[200px] outline-none" />}
          placeholder={<Placeholder />}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <HistoryPlugin />
        <MarkdownShortcutPlugin />
      </div>
    </LexicalComposer>
  );
}


