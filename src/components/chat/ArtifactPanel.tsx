import { useState } from "react";
import { Code2, Copy, Download, Eye, FileText } from "lucide-react";
import { toast } from "sonner";
import { extractHtml, sandboxPreview } from "@/lib/studio";
import { Button } from "@/components/ui/button";
import { MarkdownContent } from "./MarkdownContent";

export function hasArtifact(request: string, content: string): boolean {
  const hasCode = /```(?:html|css|javascript|js|typescript|ts|tsx|jsx|python|py|json|sql)?/i.test(content);
  const isDoc = /מייל|אימייל|מכתב|מסמך|פנייה|פניה/i.test(request);
  return !hasCode && isDoc;
}

export function ArtifactPanel({ request: _request, content }: { request: string; content: string }) {
  const [preview, setPreview] = useState(false);
  const html = extractHtml(content);
  const isCode = /```/.test(content);

  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("התוכן הועתק");
    } catch {
      toast.error("לא ניתן להעתיק בדפדפן הזה.");
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = html ? "super-ai.html" : "super-ai.txt";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-primary/20 bg-card/60">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-medium">
          {isCode ? <Code2 className="size-4 text-primary" /> : <FileText className="size-4 text-primary" />}
          {isCode ? "קוד ותצוגה מקדימה" : "מסמך מוכן"}
        </span>
        <div className="flex gap-1">
          {html && (
            <Button variant="ghost" size="sm" onClick={() => setPreview(!preview)}>
              <Eye className="size-4" /> {preview ? "הסתרת תצוגה" : "תצוגה מקדימה"}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => void copy()}>
            <Copy className="size-4" /> העתקה
          </Button>
          <Button variant="ghost" size="sm" onClick={download}>
            <Download className="size-4" /> הורדה
          </Button>
        </div>
      </header>
      <div className="p-4">
        <MarkdownContent content={content} />
      </div>
      {html && preview && (
        <iframe
          title="תצוגה מקדימה שנוצרה"
          srcDoc={sandboxPreview(html)}
          sandbox="allow-scripts"
          className="h-[480px] w-full border-t border-border bg-background"
        />
      )}
    </section>
  );
}
