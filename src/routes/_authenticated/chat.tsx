import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { conversationsQuery, messagesQuery } from "@/lib/chat-queries";
import { AppShell } from "@/components/app/AppShell";
import { ChatComposer, type ChatMode } from "@/components/chat/ChatComposer";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatWelcome } from "@/components/chat/ChatWelcome";
import { messageWithAttachment, type ChatAttachment } from "@/lib/chat-attachments";
import { generateClientImage } from "@/lib/image-generation";
import { detectChatCreationIntent, extractHtml } from "@/lib/studio";
import type { LiveBuilderKind } from "@/components/studio/LiveCodePreview";

type Search = { c?: string; q?: string };

export const Route = createFileRoute("/_authenticated/chat")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(typeof s["c"] === "string" ? { c: s["c"] } : {}),
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
  }),
  loaderDeps: ({ search }) => ({ c: search.c }),
  loader: async ({ context, deps }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(conversationsQuery()),
      context.queryClient.ensureQueryData(messagesQuery(deps.c)),
    ]);
  },
  head: () => ({ meta: [
    { title: "צ'אט — SUPER AI" },
    { name: "description", content: "שיחה חכמה בעברית: כתיבה, תכנות, לימודים, ניתוח תמונות ומסמכים ומשימות." },
    { property: "og:title", content: "צ'אט — SUPER AI" },
    { property: "og:description", content: "שיחה חכמה בעברית: כתיבה, תכנות, לימודים, ניתוח תמונות ומסמכים ומשימות." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ChatPage,
});

const ERRORS: Record<string, string> = {
  missing_ai_key: "מנוע ה-AI עדיין לא מחובר.",
  missing_openrouter_key: "חיבור OpenRouter עדיין לא הוגדר בהגדרות הסודות.",
  invalid_openrouter_key: "מפתח OpenRouter אינו תקף. יש לעדכן אותו בהגדרות הסודות.",
  openrouter_credits: "חיבור OpenRouter דורש טעינת קרדיטים או מודל חינמי זמין.",
  model_unavailable: "המודל החינמי אינו זמין כרגע. נסו שוב מאוחר יותר.",
  daily_limit: "הגעתם למכסת ההודעות היומית של המסלול שלכם. נסו שוב מחר או שדרגו ל-Premium.",
  credits: "נגמרו הקרדיטים של מנוע ה-AI. יש להוסיף קרדיטים בהגדרות סביבת העבודה.",
  rate_limit: "יותר מדי בקשות כרגע. המתינו רגע ונסו שוב.",
  unauthorized: "פג תוקף ההתחברות. התחברו מחדש.",
};

function ChatPage() {
  const { c, q } = Route.useSearch();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: saved } = useSuspenseQuery(messagesQuery(c));
  const { data: convs } = useSuspenseQuery(conversationsQuery());
  const [text, setText] = useState(q ?? "");
  const [attachment, setAttachment] = useState<ChatAttachment | null>(null);
  const [pending, setPending] = useState<{ user: string; assistant: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<ChatMode>("fast");
  const [enhancing, setEnhancing] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }, [saved.length, pending?.assistant]);
  useEffect(() => { if (q) setText(q); }, [q]);

  async function enhancePrompt() {
    if (enhancing || busy || text.trim().length < 2) return;
    setEnhancing(true);
    try {
      const { data: s } = await supabase.auth.getSession();
      const response = await fetch("/api/studio", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${s.session?.access_token ?? ""}` },
        body: JSON.stringify({
          kind: "enhance",
          prompt: text.trim(),
          targetKind: mode === "builder" ? "builder" : "chat",
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { enhanced?: string; error?: string };
      if (!response.ok || !result.enhanced) {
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

  async function refineHtmlInChat(
    kind: LiveBuilderKind,
    improvementPrompt: string,
    currentHtml: string,
    inspirationImage?: string | undefined,
    autoFix = false,
  ): Promise<string | null> {
    try {
      const { data: s } = await supabase.auth.getSession();
      const response = await fetch("/api/studio", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${s.session?.access_token ?? ""}` },
        body: JSON.stringify({
          kind,
          prompt: improvementPrompt,
          existingHtml: currentHtml,
          ...(autoFix ? { autoFix: true } : {}),
          ...(inspirationImage ? { imageData: inspirationImage } : {}),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string; html?: string };
      if (!response.ok || !result.html) {
        if (result.error === "tool_limit") {
          navigate({ to: "/upgrade" });
          return null;
        }
        toast.error(ERRORS[result.error ?? ""] ?? "העדכון לא הושלם. נסו שוב.");
        return null;
      }
      return extractHtml(result.html) ?? result.html;
    } catch {
      toast.error("החיבור נקטע במהלך העדכון.");
      return null;
    }
  }

  async function send() {
    if ((!text.trim() && !attachment) || busy) return;
    const base = text;
    const currentAttachment = attachment;
    const message = messageWithAttachment(base, currentAttachment);
    const creationIntent = detectChatCreationIntent(base, Boolean(currentAttachment));
    setText(""); setAttachment(null); setBusy(true);

    if (creationIntent?.kind === "image") {
      setPending({ user: message, assistant: "🎨 יוצר תמונה אמיתית..." });
      const ctrl = new AbortController(); abortRef.current = ctrl;
      try {
        const result = await generateClientImage(base, { size: "1024x1024", signal: ctrl.signal });
        const assistantContent = `הנה התמונה שיצרתי עבורך:\n\n![${base.replace(/[\[\]()]/g, "").slice(0, 80)}](${result.remoteUrl})`;
        setPending({ user: message, assistant: assistantContent });
        const { data: userData } = await supabase.auth.getUser();
        const userId = userData.user?.id;
        let convId = c;
        if (userId) {
          if (!convId) {
            const title = base.split("\n")[0]?.slice(0, 60) || "יצירת תמונה";
            const { data: conv } = await supabase.from("conversations").insert({ user_id: userId, title }).select("id").single();
            if (conv?.id) convId = conv.id;
          }
          if (convId) {
            await supabase.from("messages").insert([
              { conversation_id: convId, user_id: userId, role: "user", content: message },
              { conversation_id: convId, user_id: userId, role: "assistant", content: assistantContent },
            ]);
            await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", convId);
            await qc.invalidateQueries({ queryKey: ["conversations"] });
            if (convId !== c) {
              await qc.fetchQuery(messagesQuery(convId));
              navigate({ to: "/chat", search: { c: convId }, replace: true });
            } else {
              await qc.invalidateQueries({ queryKey: ["messages", c ?? "new"] });
            }
          }
        }
      } catch (e) {
        if (!(e instanceof DOMException && e.name === "AbortError")) {
          toast.error("לא ניתן ליצור את התמונה כרגע. נסו שוב.");
          setText(base); setAttachment(currentAttachment);
        }
      } finally {
        setBusy(false); abortRef.current = null; setPending(null);
      }
      return;
    }

    setPending({ user: message, assistant: "" });
    const ctrl = new AbortController(); abortRef.current = ctrl;
    let newId: string | null = null;
    try {
      const { data: s } = await supabase.auth.getSession();
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${s.session?.access_token ?? ""}` },
        body: JSON.stringify({
          message,
          mode,
          ...(c ? { conversationId: c } : {}),
          ...(currentAttachment && currentAttachment.kind !== "text" ? { attachment: currentAttachment } : {}),
        }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        if (err.error === "daily_limit") {
          setPending(null);
          navigate({ to: "/upgrade" });
          return;
        }
        toast.error(ERRORS[err.error ?? ""] ?? "משהו השתבש. נסו שוב.");
        setText(base); setAttachment(currentAttachment); setPending(null);
        return;
      }
      newId = res.headers.get("x-conversation-id");
      const reader = res.body.getReader(); const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value, { stream: true });
        setPending((p) => (p ? { ...p, assistant: p.assistant + chunk } : p));
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) toast.error("החיבור נקטע. נסו שוב.");
    } finally {
      setBusy(false); abortRef.current = null;
      await qc.invalidateQueries({ queryKey: ["conversations"] });
      if (newId && newId !== c) {
        await qc.fetchQuery(messagesQuery(newId));
        navigate({ to: "/chat", search: { c: newId }, replace: true });
      } else {
        await qc.invalidateQueries({ queryKey: ["messages", c ?? "new"] });
      }
      setPending(null);
    }
  }

  const shown = [...saved.map((m) => ({ id: m.id, role: m.role, content: m.content }))];
  if (pending) {
    shown.push({ id: "p-u", role: "user", content: pending.user });
    shown.push({ id: "p-a", role: "assistant", content: pending.assistant });
  }
  const title = convs.find((x) => x.id === c)?.title;
  const composer = (
    <ChatComposer
      value={text}
      onChange={setText}
      onSend={() => void send()}
      onStop={() => abortRef.current?.abort()}
      busy={busy}
      attachment={attachment}
      onAttachment={setAttachment}
      mode={mode}
      onModeChange={setMode}
      onEnhancePrompt={() => void enhancePrompt()}
      enhancing={enhancing}
    />
  );

  return (
    <AppShell activeId={c} title={title ?? "שיחה חדשה"} clean>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {shown.length === 0 ? (
          <ChatWelcome composer={composer} onSelect={setText} />
        ) : (
          <div className="mx-auto grid max-w-3xl gap-7 px-4 py-8">
            {shown.map((m, index) => (
              <ChatMessage
                key={m.id}
                role={m.role}
                content={m.content}
                request={m.role === "assistant" ? shown[index - 1]?.content ?? "" : ""}
                streaming={busy && m.id === "p-a"}
                builderMode={mode === "builder"}
                defaultPlannerCollapsed={m.id !== "p-a"}
                onRefineHtml={refineHtmlInChat}
              />
            ))}
            <div ref={endRef} />
          </div>
        )}
      </div>
      {shown.length > 0 && (
        <div className="px-3 pb-4 sm:px-4">
          <div className="mx-auto max-w-3xl">{composer}</div>
          <p className="mt-2 text-center text-xs text-muted-foreground">SUPER AI יכולה לטעות. כדאי לבדוק מידע חשוב.</p>
        </div>
      )}
    </AppShell>
  );
}
