import { useState } from "react";
import { Check, Code2, Copy, ExternalLink, EyeOff, Play } from "lucide-react";
import { toast } from "sonner";
import { isWebPreviewLanguage, sandboxPreview, wrapSnippetAsHtml } from "@/lib/studio";
import { Button } from "@/components/ui/button";

type CodeBlockProps = {
  code: string;
  language?: string | undefined;
};

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [showLive, setShowLive] = useState(false);

  const canPreview = isWebPreviewLanguage(language, code);
  const previewHtml = canPreview ? wrapSnippetAsHtml(code, language) : null;
  const label = (language || "code").toUpperCase();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("הקוד הועתק");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("לא ניתן להעתיק בדפדפן הזה.");
    }
  }

  function openNewWindow() {
    if (!previewHtml) return;
    const url = URL.createObjectURL(new Blob([sandboxPreview(previewHtml)], { type: "text/html" }));
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  return (
    <div
      dir="ltr"
      style={{ direction: "ltr", textAlign: "left", unicodeBidi: "isolate" }}
      className="my-3 overflow-hidden rounded-2xl border border-border/80 bg-[#0b0f17] text-slate-100 shadow-md not-prose"
    >
      <div
        dir="rtl"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#121826] px-3.5 py-2 text-xs"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => void handleCopy()}
            className="h-7 gap-1.5 rounded-lg px-2.5 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
          >
            {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
            {copied ? "הועתק" : "העתק קוד"}
          </Button>
          {previewHtml && (
            <Button
              type="button"
              variant={showLive ? "default" : "secondary"}
              size="sm"
              onClick={() => setShowLive((prev) => !prev)}
              className="h-7 gap-1.5 rounded-lg px-2.5 text-xs"
            >
              {showLive ? <EyeOff className="size-3.5" /> : <Play className="size-3.5" />}
              {showLive ? "סגור תצוגה חיה" : "תצוגה חיה"}
            </Button>
          )}
          {previewHtml && showLive && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={openNewWindow}
              className="h-7 gap-1 rounded-lg px-2 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <ExternalLink className="size-3.5" />
              חלון
            </Button>
          )}
        </div>
        <span
          dir="ltr"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-slate-400"
        >
          <Code2 className="size-3.5 text-primary" />
          {label}
        </span>
      </div>

      <pre
        dir="ltr"
        style={{ direction: "ltr", textAlign: "left", unicodeBidi: "isolate" }}
        className="max-h-[440px] overflow-x-auto overflow-y-auto p-4 font-mono text-[13px] leading-6 text-slate-100"
      >
        <code
          dir="ltr"
          style={{ direction: "ltr", textAlign: "left", unicodeBidi: "isolate" }}
          className="block whitespace-pre"
        >
          {code}
        </code>
      </pre>

      {previewHtml && showLive && (
        <div className="border-t border-white/10 bg-background">
          <iframe
            title="תצוגה חיה של הקוד"
            srcDoc={sandboxPreview(previewHtml)}
            sandbox="allow-scripts"
            className="h-[400px] w-full bg-white"
          />
        </div>
      )}
    </div>
  );
}
