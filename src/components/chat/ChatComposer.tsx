import {
  ArrowUp,
  Camera,
  FileText,
  Hammer,
  Image as ImageIcon,
  LoaderCircle,
  Mic,
  MicOff,
  Square,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useDictation } from "@/hooks/use-dictation";
import { readChatAttachment, type ChatAttachment } from "@/lib/chat-attachments";

export type ChatMode = "fast" | "builder";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  busy: boolean;
  disabled?: boolean | undefined;
  attachment: ChatAttachment | null;
  onAttachment: (attachment: ChatAttachment | null) => void;
  mode?: ChatMode | undefined;
  onModeChange?: ((mode: ChatMode) => void) | undefined;
  onEnhancePrompt?: (() => void) | undefined;
  enhancing?: boolean | undefined;
};

export function ChatComposer({
  value,
  onChange,
  onSend,
  onStop,
  busy,
  disabled = false,
  attachment,
  onAttachment,
  mode = "fast",
  onModeChange,
  onEnhancePrompt,
  enhancing = false,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const dictation = useDictation((text) => onChange(value ? `${value} ${text}` : text));

  async function chooseFile(file: File | undefined) {
    if (!file) return;
    try {
      onAttachment(await readChatAttachment(file));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "לא ניתן לקרוא את הקובץ.");
    }
  }

  function mic() {
    if (!dictation.toggle()) toast.info("הדפדפן שלכם לא תומך בהכתבה קולית. נסו ב-Chrome.");
  }

  return (
    <div className="space-y-2">
      {onModeChange && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div
            role="group"
            aria-label="בחירת מצב שיחה"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 shadow-sm"
          >
            <button
              type="button"
              disabled={busy || disabled}
              onClick={() => onModeChange("fast")}
              aria-pressed={mode === "fast"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                mode === "fast"
                  ? { backgroundColor: "#1d4ed8", color: "#ffffff" }
                  : { backgroundColor: "#e2e8f0", color: "#0f172a" }
              }`}
            >
              <Zap className="size-3.5 text-primary" />
              תשובה מהירה
            </button>
            <button
              type="button"
              disabled={busy || disabled}
              onClick={() => onModeChange("builder")}
              aria-pressed={mode === "builder"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                mode === "builder"
                  ? { backgroundColor: "#1d4ed8", color: "#ffffff" }
                  : { backgroundColor: "#e2e8f0", color: "#0f172a" }
              }`}
            >
              <Hammer className="size-3.5" />
              מצב בונה-על (Super Builder)
            </button>
          </div>
          {mode === "builder" && (
            <span className="text-xs text-primary/90">
              בנייה מלאה של אתרים, אפליקציות ומשחקים חיים
            </span>
          )}
        </div>
      )}

      <div
        className={`rounded-[28px] border bg-white p-2.5 text-start  backdrop-blur transition-colors focus-within:border-primary/50 ${
          mode === "builder" ? "border-primary/40" : "border-[#0f172a]"
        }`}
      >
        {attachment && (
          <div className="m-1 inline-flex max-w-full items-center gap-2 rounded-xl bg-secondary px-3 py-1.5 text-sm">
            {attachment.kind === "image" ? (
              <ImageIcon className="size-4 shrink-0 text-primary" />
            ) : (
              <FileText className="size-4 shrink-0 text-primary" />
            )}
            <span className="truncate">{attachment.name}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="הסרת קובץ"
              onClick={() => onAttachment(null)}
              className="size-7"
            >
              <X className="size-4" />
            </Button>
          </div>
        )}
        <textarea
          value={value}
          disabled={disabled || enhancing}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSend();
            }
          }}
          placeholder={
            disabled
              ? "הירשמו כדי להמשיך"
              : mode === "builder"
                ? "תארו את האתר, האפליקציה או המשחק שתרצו לבנות במצב בונה-על…"
                : "שאלו, כתבו או צרפו כל דבר…"
          }
          aria-label="הודעה ל-SUPER AI"
          rows={2}
          style={{ backgroundColor: "#ffffff", color: "#0f172a" }} className="max-h-48 min-h-20 w-full resize-none px-3 py-2 outline-hidden placeholder-text-[#64748b] sm:text-lg"
        />
        <div className="flex items-center justify-between gap-2 px-1 pb-0.5">
          <div className="flex items-center gap-1">
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              accept="image/jpeg,image/png,image/webp,application/pdf,.txt,.md,.csv,.json,.js,.ts,.tsx,.jsx,.py,.html,.css,.xml,.yml,.yaml,.sql"
              onChange={(event) => {
                void chooseFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title="מצלמה או העלאת קובץ"
              aria-label="מצלמה או העלאת קובץ"
              disabled={disabled}
              onClick={() => fileRef.current?.click()}
              className="rounded-full"
            >
              <Camera />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title="דיבור חופשי"
              aria-label={dictation.listening ? "עצירת הקלטה" : "הכתבה קולית"}
              disabled={disabled}
              onClick={mic}
              className={`rounded-full ${dictation.listening ? "text-destructive" : ""}`}
            >
              {dictation.listening ? <MicOff /> : <Mic />}
            </Button>
            <span className="hidden px-2 text-xs text-muted-foreground sm:inline">תמונה, PDF או טקסט</span>
          </div>

          <div className="flex items-center gap-2">
            {onEnhancePrompt && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                title="שדרג רעיון קצר להנחיית עיצוב ופיתוח מקצועית"
                disabled={disabled || busy || enhancing || value.trim().length < 2}
                onClick={onEnhancePrompt}
                className="h-10 rounded-full border-primary/35 bg-primary/10 px-3.5 text-xs font-medium text-primary hover:bg-primary/20"
              >
                {enhancing ? (
                  <LoaderCircle className="size-3.5 animate-spin" />
                ) : (
                  <Wand2 className="size-3.5" />
                )}
                {enhancing ? "משדרג…" : "שדרג בקשה"}
              </Button>
            )}

            {busy ? (
              <Button
                type="button"
                size="icon"
                aria-label="עצירה"
                variant="secondary"
                className="size-11 rounded-full"
                onClick={onStop}
              >
                <Square className="size-4" />
              </Button>
            ) : (
              <Button
                type="button"
                size="icon"
                title="שליחה"
                aria-label="שליחה"
                className="size-11 rounded-full bg-gold text-primary-foreground hover:opacity-90"
                disabled={disabled || enhancing || (!value.trim() && !attachment)}
                onClick={onSend}
              >
                <ArrowUp />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
