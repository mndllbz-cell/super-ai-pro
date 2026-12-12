import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/app/Logo";
import { ChatComposer, type ChatMode } from "@/components/chat/ChatComposer";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatWelcome } from "@/components/chat/ChatWelcome";
import { GUEST_MAX_CHARS, GUEST_MESSAGE_LIMIT, guestCanSend } from "@/lib/guest";
import { messageWithAttachment, type ChatAttachment } from "@/lib/chat-attachments";
import { generateClientImage } from "@/lib/image-generation";
import { detectChatCreationIntent, extractHtml } from "@/lib/studio";
import type { LiveBuilderKind } from "@/components/studio/LiveCodePreview";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { TopControls } from "@/components/app/TopControls";
import { useLanguage } from "@/lib/i18n";
import { Plus, History, LogOut, Wand2, User } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/guest")({
  head: () => ({ meta: [
    { title: "התנסות ללא הרשמה — SUPER AI" },
    { name: "description", content: "נסו את SUPER AI בלי חשבון: שאלות, כתיבה, ניתוח תמונות ומסמכים ומשימות." },
    { property: "og:title", content: "התנסות ללא הרשמה — SUPER AI" },
    { property: "og:description", content: "נסו את SUPER AI בלי חשבון: שאלות, כתיבה, ניתוח תמונות ומסמכים ומשימות." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: GuestPage,
});

const ERRORS: Record<string, string> = {
  missing_ai_key: "מנוע ה-AI עדיין לא מחובר.",
  missing_openrouter_key: "מפתח OpenRouter חסר. אנא הגדר אותו בהגדרות הסודות.",
  missing_gemini_key: "מפתח Gemini חסר. אנא הגדר אותו בהגדרות הסודות.",
  invalid_openrouter_key: "מפתח OpenRouter אינו תקף. יש לעדכן אותו בהגדרות הסודות.",
  openrouter_credits: "חיבור OpenRouter דורש טעינת קרדיטים או מודל חינמי זמין.",
  model_unavailable: "המודל החינמי אינו זמין כרגע. נסו שוב מאוחר יותר.",
  guest_limit: "הגעתם למכסת ההתנסות. הירשמו בחינם כדי להמשיך.",
  credits: "נגמרו הקרדיטים של מנוע ה-AI.",
  rate_limit: "יותר מדי בקשות כרגע. נסו שוב מאוחר יותר.",
  bad_request: "בקשה לא תקינה.",
  internal_error: "משהו השתבש. נסו שוב.",
};
type Msg = { role: "user" | "assistant"; content: string };

function GuestPage() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [attachment, setAttachment] = useState<ChatAttachment | null>(null);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<ChatMode>("fast");
  const [enhancing, setEnhancing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const sent = msgs.filter((m) => m.role === "user").length;
  const left = GUEST_MESSAGE_LIMIT - sent;
  const { t } = useLanguage();
  useEffect(() => { endRef.current?.scrollIntoView(); }, [msgs]);

  async function enhancePrompt() {
    if (enhancing || busy || text.trim().length < 2) return;
    setEnhancing(true);
    try {
      const res = await fetch("/api/guest-chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          enhanceOnly: true,
          mode,
          targetKind: mode === "builder" ? "builder" : "chat",
          messages: [{ role: "user", content: text.trim() }],
        }),
      });
      const result = (await res.json().catch(() => ({}))) as { enhanced?: string; error?: string };
      if (!res.ok || !result.enhanced) {
        toast.error(ERRORS[result.error ?? ""] ?? "לא ניתן לשדרג את הבקשה כרגע.");
        return;
      }
      setText(result.enhanced);
      toast.success("הבקשה שודרגה לרמה מקצועית!");
    } catch {
      toast.error("החיבור נקטע בעת שדרוג הבקשה.");
    } finally {
      setEnhancing(false);
    }
  }

  async function refineHtmlInGuest(
    kind: LiveBuilderKind,
    improvementPrompt: string,
    currentHtml: string,
    inspirationImage?: string | undefined,
    autoFix = false,
  ): Promise<string | null> {
    try {
      const prompt = autoFix
        ? `בצע ביקורת עומק, תיקון באגים ושדרוג מקצועי אוטומטי ל-${kind === "game" ? "משחק" : kind === "flyer" ? "עלון" : "אתר"} הקיים: תקן בעיות JS/RTL/רספונסיביות, שפר עיצוב ואנימציות (ובמשחקים הוסף אפקטים קוליים, ניקוד ושלבים), והחזר אך ורק מסמך HTML5 מלא בתוך \`\`\`html ... \`\`\`.\n\nהקוד הקיים:\n\`\`\`html\n${currentHtml}\n\`\`\``
        : `עדכן את ${kind === "game" ? "המשחק" : kind === "flyer" ? "העלון" : "האתר"} הקיים הבא והחזר אך ורק מסמך HTML5 מלא ומעודכן בתוך בלוק \`\`\`html ... \`\`\`.\n\nהקוד הקיים:\n\`\`\`html\n${currentHtml}\n\`\`\`\n\nהשיפור המבוקש:\n${improvementPrompt}`;
      const payloadMsgs: Msg[] = [...msgs.slice(-4), { role: "user", content: prompt.slice(0, GUEST_MAX_CHARS + 50000) }];
      const res = await fetch("/api/guest-chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: payloadMsgs,
          ...(inspirationImage
            ? {
                attachment: {
                  kind: "image" as const,
                  name: "inspiration.png",
                  mimeType: inspirationImage.startsWith("data:image/jpeg")
                    ? ("image/jpeg" as const)
                    : inspirationImage.startsWith("data:image/webp")
                      ? ("image/webp" as const)
                      : ("image/png" as const),
                  data: inspirationImage,
                },
              }
            : {}),
        }),
      });
      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        toast.error(ERRORS[err.error ?? ""] ?? "לא ניתן לעדכן את היצירה כרגע.");
        return null;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let got = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        got += dec.decode(value, { stream: true });
      }
      const extracted = extractHtml(got);
      if (!extracted) {
        toast.error("לא התקבל קוד HTML תקין בעדכון.");
        return null;
      }
      return extracted;
    } catch {
      toast.error("החיבור נקטע במהלך העדכון.");
      return null;
    }
  }

  async function send() {
    const content = text.trim();
    if ((!content && !attachment) || busy || !guestCanSend(sent)) return;
    if (content.length > GUEST_MAX_CHARS) { toast.error(`הודעת התנסות מוגבלת ל-${GUEST_MAX_CHARS} תווים.`); return; }
    const currentAttachment = attachment;
    const message = messageWithAttachment(content, currentAttachment);
    const creationIntent = detectChatCreationIntent(content, Boolean(currentAttachment));
    const next: Msg[] = [...msgs, { role: "user", content: message }];

    if (creationIntent?.kind === "image") {
      setMsgs([...next, { role: "assistant", content: "🎨 יוצר תמונה אמיתית..." }]);
      setText(""); setAttachment(null); setBusy(true);
      const ctrl = new AbortController(); abortRef.current = ctrl;
      try {
        const result = await generateClientImage(content, { size: "1024x1024", signal: ctrl.signal });
        setMsgs([...next, { role: "assistant", content: `הנה התמונה שיצרתי עבורך:\n\n![${content.replace(/[\[\]()]/g, "").slice(0, 80)}](${result.remoteUrl})` }]);
      } catch (e) {
        if (!(e instanceof DOMException && e.name === "AbortError")) {
          toast.error("לא ניתן ליצור את התמונה כרגע.");
          setMsgs(msgs); setText(content); setAttachment(currentAttachment);
        }
      } finally {
        setBusy(false); abortRef.current = null;
      }
      return;
    }

    setMsgs([...next, { role: "assistant", content: "" }]); setText(""); setAttachment(null); setBusy(true);
    const ctrl = new AbortController(); abortRef.current = ctrl;
    let got = "";
    try {
      const res = await fetch("/api/guest-chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next, mode, ...(currentAttachment && currentAttachment.kind !== "text" ? { attachment: currentAttachment } : {}) }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        toast.error(ERRORS[err.error ?? ""] ?? "משהו השתבש. נסו שוב.");
        setMsgs(msgs); setText(content); setAttachment(currentAttachment); return;
      }
      const reader = res.body.getReader(); const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        got += dec.decode(value, { stream: true });
        setMsgs([...next, { role: "assistant", content: got }]);
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) toast.error("החיבור נקטע. נסו שוב.");
      if (!got) setMsgs([...next, { role: "assistant", content: "(התשובה הופסקה)" }]);
    } finally { setBusy(false); abortRef.current = null; }
  }

  const composer = (
    <ChatComposer
      value={text}
      onChange={setText}
      onSend={() => void send()}
      onStop={() => abortRef.current?.abort()}
      busy={busy}
      disabled={left <= 0}
      attachment={attachment}
      onAttachment={setAttachment}
      mode={mode}
      onModeChange={setMode}
      onEnhancePrompt={() => void enhancePrompt()}
      enhancing={enhancing}
    />
  );

  return (
    <div className="flex h-dvh flex-col bg-aura">
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="right" className="w-72 bg-sidebar p-0 select-none">
          <SheetTitle className="sr-only">{t.historyAndMenu}</SheetTitle>
          <div className="flex h-full flex-col gap-3 p-3">
            <div className="flex items-center justify-between gap-2 px-2 py-2">
              <Logo />
            </div>
            <Button asChild className="justify-start bg-gold text-primary-foreground hover:opacity-90 transition-colors" onClick={() => setSidebarOpen(false)}>
              <Link to="/chat"><Plus className="size-4" /> {t.newChat}</Link>
            </Button>
            <nav className="grid gap-1 text-sm">
              <Link to="/create" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-start hover:bg-sidebar-accent transition-colors">
                <Wand2 className="size-4 text-primary" /> {t.createStudio}
              </Link>
            </nav>
            <div className="mt-2 px-3 text-xs font-medium text-muted-foreground">{t.chatHistory}</div>
            <div className="-mx-1 flex-1 overflow-y-auto px-1">
              <p className="px-3 py-2 text-sm text-muted-foreground">{t.noChatsYet}</p>
            </div>
            <div className="mt-auto pt-3 border-t border-sidebar-border">
              <Button variant="ghost" className="justify-start w-full text-start text-muted-foreground transition-colors" onClick={() => setSidebarOpen(false)}>
                <LogOut className="size-4" /> {t.signOut}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <Link to="/guest" aria-label="SUPER AI — התנסות"><Logo /></Link>
        <div className="flex items-center gap-2">
          <TopControls onOpenMenu={() => setSidebarOpen(true)} />
          <Button asChild size="sm" variant="ghost"><Link to="/auth">הרשמה / התחברות</Link></Button>
        </div>
      </header>
      <div style={{ backgroundColor: '#dbeafe', color: '#1e3a8a' }} className="px-4 py-2 text-center text-xs">
        מצב התנסות: השיחה לא נשמרת ותימחק ביציאה מהדף. נותרו {Math.max(left, 0)} מתוך {GUEST_MESSAGE_LIMIT} הודעות.
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {msgs.length === 0 ? (
          <ChatWelcome composer={composer} onSelect={setText} />
        ) : (
          <div className="mx-auto grid max-w-3xl gap-7 px-4 py-8">
            {msgs.map((m, i) => (
              <ChatMessage
                key={i}
                role={m.role}
                content={m.content}
                request={m.role === "assistant" ? msgs[i - 1]?.content ?? "" : ""}
                streaming={busy && i === msgs.length - 1}
                builderMode={mode === "builder"}
                defaultPlannerCollapsed={false}
                onRefineHtml={refineHtmlInGuest}
              />
            ))}
            {left <= 0 && !busy && (
              <div className="rounded-2xl border border-border bg-card p-5 text-center">
                <p>סיימתם את הודעות ההתנסות. צרו חשבון חינמי כדי להמשיך ולשמור שיחות.</p>
                <Button asChild className="mt-3 bg-gold text-primary-foreground"><Link to="/auth">יצירת חשבון</Link></Button>
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>
      {msgs.length > 0 && (
        <div className="px-3 pb-4 sm:px-4">
          <div className="mx-auto max-w-3xl">{composer}</div>
          <p className="mt-2 text-center text-xs text-muted-foreground">SUPER AI יכולה לטעות. כדאי לבדוק מידע חשוב.</p>
        </div>
      )}
    </div>
  );
}
