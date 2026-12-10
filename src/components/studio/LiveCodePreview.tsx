import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Copy,
  Download,
  ExternalLink,
  ImagePlus,
  LoaderCircle,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { sandboxPreview } from "@/lib/studio";
import { readChatAttachment } from "@/lib/chat-attachments";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/chat/CodeBlock";

export type LiveBuilderKind = "website" | "game" | "flyer";

type LiveCodePreviewProps = {
  initialHtml: string;
  kind: LiveBuilderKind;
  onUpdateRequest?:
    | ((
        improvementPrompt: string,
        currentHtml: string,
        inspirationImageData?: string | undefined,
        autoFix?: boolean | undefined,
      ) => Promise<string | null>)
    | undefined;
  compact?: boolean | undefined;
};

export function LiveCodePreview({
  initialHtml,
  kind,
  onUpdateRequest,
  compact = false,
}: LiveCodePreviewProps) {
  const [versions, setVersions] = useState<string[]>([initialHtml]);
  const [versionIndex, setVersionIndex] = useState(0);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [fullscreen, setFullscreen] = useState(false);
  const [improvement, setImprovement] = useState("");
  const [inspiration, setInspiration] = useState<{ name: string; data: string } | null>(null);
  const [updating, setUpdating] = useState(false);
  const [autoFixing, setAutoFixing] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVersions([initialHtml]);
    setVersionIndex(0);
  }, [initialHtml]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen]);

  const currentHtml = versions[versionIndex] ?? initialHtml;
  const canGoBack = versionIndex > 0;
  const canGoForward = versionIndex < versions.length - 1;
  const busy = updating || autoFixing;

  function goBackVersion() {
    if (!canGoBack || busy) return;
    setVersionIndex((idx) => Math.max(0, idx - 1));
  }

  function goForwardVersion() {
    if (!canGoForward || busy) return;
    setVersionIndex((idx) => Math.min(versions.length - 1, idx + 1));
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(currentHtml);
      toast.success("הקוד הועתק");
    } catch {
      toast.error("לא ניתן להעתיק בדפדפן הזה.");
    }
  }

  function openPreviewWindow() {
    const url = URL.createObjectURL(new Blob([sandboxPreview(currentHtml)], { type: "text/html" }));
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  function downloadHtml() {
    const url = URL.createObjectURL(new Blob([currentHtml], { type: "text/html;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `super-ai-${kind}-v${versionIndex + 1}.html`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("הקובץ נשמר למחשב!");
  }

  async function downloadFlyerPng() {
    if (exportingPng) return;
    setExportingPng(true);
    try {
      const doc = iframeRef.current?.contentDocument;
      if (!doc || !doc.body) {
        toast.error("לא ניתן לקרוא את העלון לייצוא. נסה שוב בעוד רגע.");
        return;
      }
      const target = doc.body;
      const width = Math.max(doc.documentElement.scrollWidth || 0, target.scrollWidth || 0, 420);
      const height = Math.max(doc.documentElement.scrollHeight || 0, target.scrollHeight || 0, 560);

      const canvas = await html2canvas(target, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width,
        height,
        windowWidth: width,
        windowHeight: height,
        logging: false,
      });

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) {
        toast.error("יצירת קובץ ה-PNG נכשלה.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `super-ai-flyer-v${versionIndex + 1}.png`;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast.success("העלון נשמר כתמונת PNG למחשב!");
    } catch {
      toast.error("שמירת העלון כתמונה נכשלה בדפדפן זה.");
    } finally {
      setExportingPng(false);
    }
  }

  async function attachInspiration(file: File | undefined) {
    if (!file) return;
    try {
      const parsed = await readChatAttachment(file);
      if (parsed.kind !== "image") {
        toast.error("ניתן לצרף רק תמונת השראה (JPG, PNG או WebP).");
        return;
      }
      setInspiration({ name: parsed.name, data: parsed.data });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "לא ניתן לקרוא את התמונה.");
    }
  }

  async function submitImprovement() {
    if (!onUpdateRequest || busy) return;
    const trimmed = improvement.trim();
    if (trimmed.length < 2 && !inspiration) {
      toast.info("כתבו מה תרצו לשנות, לתקן או להוסיף.");
      return;
    }
    const promptToSend = trimmed || "שפר את העיצוב והסגנון בהתאם לתמונת ההשראה המצורפת.";
    setUpdating(true);
    try {
      const nextHtml = await onUpdateRequest(promptToSend, currentHtml, inspiration?.data, false);
      if (nextHtml) {
        const sliced = versions.slice(0, versionIndex + 1);
        const updated = [...sliced, nextHtml];
        setVersions(updated);
        setVersionIndex(updated.length - 1);
        setImprovement("");
        setInspiration(null);
        toast.success(`עודכן בהצלחה לגרסה ${updated.length}!`);
      }
    } finally {
      setUpdating(false);
    }
  }

  async function triggerAutoFix() {
    if (!onUpdateRequest || busy) return;
    setAutoFixing(true);
    try {
      const nextHtml = await onUpdateRequest(
        "בצע ביקורת עומק, תיקון באגים ושדרוג מקצועי אוטומטי של העיצוב, האנימציות, הרספונסיביות והקוד.",
        currentHtml,
        inspiration?.data,
        true,
      );
      if (nextHtml) {
        const sliced = versions.slice(0, versionIndex + 1);
        const updated = [...sliced, nextHtml];
        setVersions(updated);
        setVersionIndex(updated.length - 1);
        toast.success(`הקוד והעיצוב תוקנו ושודרגו לגרסה ${updated.length}!`);
      }
    } finally {
      setAutoFixing(false);
    }
  }

  const label =
    kind === "game" ? "משחק חי" : kind === "flyer" ? "תצוגת עלון (3:4)" : "תצוגה חיה";
  const downloadLabel = kind === "game" ? "הורד משחק (HTML)" : "הורד אתר מוכן (HTML)";

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-background not-prose"
          : "flex flex-col overflow-hidden rounded-2xl border border-primary/25 bg-card/80 shadow-sm not-prose"
      }
    >
      {/* Professional Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-2.5">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="inline-block size-2 rounded-full bg-emerald-400" />
          <span>{label}</span>
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground">
            גרסה {versionIndex + 1} מתוך {versions.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {kind !== "flyer" && (
            <div className="inline-flex items-center rounded-lg border border-border bg-background/60 p-0.5">
              <Button
                type="button"
                variant={viewport === "desktop" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewport("desktop")}
                title="תצוגת מחשב (Desktop)"
                className="h-7 gap-1 px-2 text-xs"
              >
                <Monitor className="size-3.5" />
                מחשב
              </Button>
              <Button
                type="button"
                variant={viewport === "mobile" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewport("mobile")}
                title="תצוגת נייד (Mobile)"
                className="h-7 gap-1 px-2 text-xs"
              >
                <Smartphone className="size-3.5" />
                נייד
              </Button>
            </div>
          )}

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setFullscreen((f) => !f)}
            title={fullscreen ? "יציאה ממסך מלא" : "מסך מלא"}
          >
            {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            {fullscreen ? "יציאה ממסך מלא" : "מסך מלא"}
          </Button>

          <Button type="button" variant="ghost" size="sm" onClick={() => setShowCode((v) => !v)}>
            <Code2 className="size-4" />
            {showCode ? "הסתר קוד" : "קוד"}
          </Button>

          <Button type="button" variant="ghost" size="sm" onClick={() => void copyCode()}>
            <Copy className="size-4" />
            העתק קוד
          </Button>

          {kind === "flyer" ? (
            <Button
              type="button"
              variant="default"
              size="sm"
              disabled={exportingPng}
              onClick={() => void downloadFlyerPng()}
              className="bg-gold text-primary-foreground"
            >
              {exportingPng ? <LoaderCircle className="size-4 animate-spin" /> : <Download className="size-4" />}
              הורדת עלון כתמונה (PNG)
            </Button>
          ) : (
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={downloadHtml}
              className="bg-gold text-primary-foreground"
            >
              <Download className="size-4" />
              {downloadLabel}
            </Button>
          )}

          <Button type="button" variant="ghost" size="sm" onClick={openPreviewWindow} title="פתיחה בחלון חדש">
            <ExternalLink className="size-4" />
          </Button>
        </div>
      </div>

      {/* Live Viewport Area */}
      <div className={fullscreen ? "min-h-0 flex-1 overflow-auto bg-muted/25" : "bg-muted/25"}>
        {kind === "flyer" ? (
          <div className="flex h-full items-center justify-center p-4 sm:p-6">
            <div className="aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
              <iframe
                ref={iframeRef}
                title="עלון שנוצר"
                srcDoc={sandboxPreview(currentHtml)}
                sandbox="allow-scripts allow-same-origin"
                className="size-full bg-white"
              />
            </div>
          </div>
        ) : viewport === "mobile" ? (
          <div className="flex justify-center p-4">
            <div
              className={`${
                fullscreen ? "h-[calc(100vh-190px)]" : "h-[600px]"
              } w-[375px] max-w-full overflow-hidden rounded-[2rem] border-[6px] border-zinc-800 bg-background shadow-2xl`}
            >
              <iframe
                ref={iframeRef}
                title={kind === "game" ? "משחק שנוצר (נייד)" : "אתר שנוצר (נייד)"}
                srcDoc={sandboxPreview(currentHtml)}
                sandbox="allow-scripts"
                className="size-full bg-background"
              />
            </div>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            title={kind === "game" ? "משחק שנוצר" : "אתר שנוצר"}
            srcDoc={sandboxPreview(currentHtml)}
            sandbox="allow-scripts"
            className={`${
              fullscreen ? "h-full min-h-[480px]" : compact ? "h-[460px]" : "min-h-[520px]"
            } w-full bg-background`}
          />
        )}
      </div>

      {showCode && !fullscreen && (
        <div className="border-t border-border bg-background/70 p-3">
          <CodeBlock code={currentHtml} language="html" />
        </div>
      )}

      {/* Iterative Editor + Auto-Fix + Version Navigation */}
      {onUpdateRequest && (
        <div className="border-t border-border bg-card/95 p-3.5">
          {inspiration && (
            <div className="mb-2 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1 text-xs">
              <img src={inspiration.data} alt="השראה" className="size-6 rounded object-cover" />
              <span className="max-w-[180px] truncate">{inspiration.name}</span>
              <button
                type="button"
                aria-label="הסר תמונת השראה"
                onClick={() => setInspiration(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                void attachInspiration(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-input bg-background/70 px-3 py-2 focus-within:border-primary/60">
              <input
                type="text"
                value={improvement}
                disabled={busy}
                onChange={(e) => setImprovement(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    void submitImprovement();
                  }
                }}
                placeholder="מה תרצה לשנות, לתקן או להוסיף?"
                className="w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={busy}
                onClick={() => imageInputRef.current?.click()}
                title="צרף תמונת השראה"
                aria-label="צרף תמונת השראה"
                className="size-8 shrink-0 rounded-lg text-muted-foreground hover:text-primary"
              >
                <ImagePlus className="size-4" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                disabled={busy || (improvement.trim().length < 2 && !inspiration)}
                onClick={() => void submitImprovement()}
                className="bg-gold text-primary-foreground"
              >
                {updating ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                {updating ? "מעדכן…" : "עדכן יצירה"}
              </Button>

              <Button
                type="button"
                variant="secondary"
                disabled={busy}
                onClick={() => void triggerAutoFix()}
                title="בדוק ותקן באגים, עיצוב ורספונסיביות אוטומטית"
              >
                {autoFixing ? <LoaderCircle className="size-4 animate-spin" /> : <Wand2 className="size-4 text-primary" />}
                {autoFixing ? "משפר…" : "תקן ושפר אוטומטית"}
              </Button>

              <div className="inline-flex items-center gap-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!canGoBack || busy}
                  onClick={goBackVersion}
                  title="גרסה קודמת"
                >
                  <ArrowRight className="size-4" />
                  גרסה קודמת
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!canGoForward || busy}
                  onClick={goForwardVersion}
                  title="גרסה הבאה"
                >
                  גרסה הבאה
                  <ArrowLeft className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
