"use client";

import { RiCheckLine, RiCodeSSlashLine, RiFileCopyLine } from "@remixicon/react";
import { FC, PropsWithChildren, useState } from "react";

const languageNames: Record<string, string> = {
  ts: "TypeScript",
  js: "JavaScript",
  tsx: "TypeScript React",
  jsx: "JavaScript React",
  prisma: "Prisma",
  py: "Python",
  html: "HTML",
  css: "CSS",
  json: "JSON",
  xml: "XML",
  markdown: "Markdown",
  md: "Markdown",
  mdx: "MDX",
  shell: "Shell",
  sh: "Shell",
  bash: "Bash",
  yaml: "YAML"
};

type CodeWindowProps = { language: string; textCode: string } & PropsWithChildren;

export const CodeWindow: FC<CodeWindowProps> = ({ language, textCode, children }) => {
  const name = languageNames[language] ?? language;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 overflow-hidden rounded-lg border border-border">
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-2">
        <div className="flex flex-row items-center gap-2">
          <RiCodeSSlashLine className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">{name}</span>
        </div>

        <button onClick={handleCopy} aria-label="Copy code" className="text-muted-foreground transition-colors hover:text-foreground">
          {copied ? <RiCheckLine className="h-4 w-4" /> : <RiFileCopyLine className="h-4 w-4" />}
        </button>
      </div>

      <div className="overflow-x-auto bg-card/40 p-4 text-sm">{children}</div>
    </div>
  );
};