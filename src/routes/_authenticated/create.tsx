import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import {
  Clapperboard,
  Download,
  FileImage,
  Gamepad2,
  Globe,
  Image as ImageIcon,
  ImagePlus,
  LoaderCircle,
  Music,
  Presentation,
  Sparkles,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { profileQuery, toolUsageQuery } from "@/lib/chat-queries";
import { PLANS, planOf } from "@/lib/plans";
import { extractHtml } from "@/lib/studio";
import { generateClientImage } from "@/lib/image-generation";
import { readChatAttachment } from "@/lib/chat-attachments";
import type { MusicScript, VideoScript } from "@/lib/creation-content";
import { AppShell } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/studio/VideoPlayer";
import { MusicPlayer } from "@/components/studio/MusicPlayer";
import { LiveCodePreview } from "@/components/studio/LiveCodePreview";
import { LiveProjectPlanner } from "@/components/studio/LiveProjectPlanner";

export const Route = createFileRoute("/_authenticated/create")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(profileQuery()),
      context.queryClient.ensureQueryData(toolUsageQuery()),
    ]);
  },
  head: () => ({
    meta: [
      { title: "אולפן יצירה מלא — SUPER AI" },
      { name: "description", content: "יצירת תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה עם SUPER AI." },
      { property: "og:title", content: "אולפן יצירה מלא — SUPER AI" },
      { property: "og:description", content: "יצירת תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה עם SUPER AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CreatePage,
});

type Kind = "image" | "flyer" | "website" | "game" | "video" | "music";
const KINDS = [
  { id: "image" as const, title: "תמונות", description: "תמונת AI אמיתית להורדה", icon: ImageIcon },
  { id: "flyer" as const, title: "עלונים", description: "פוסטר 3:4 להורדה כתמונה (PNG)", icon: FileImage },
  { id: "website" as const, title: "אתרים", description: "בנייה חיה ועריכה מתמשכת", icon: Globe },
  { id: "game" as const, title: "משחקים", description: "משחק חי בגרפיקה משודרגת", icon: Gamepad2 },
  { id: "video" as const, title: "וידאו מונפש", description: "סצנות AI, מצגת תמונות ו-WebM", icon: Clapperboard },
  { id: "music" as const, title: "מוזיקה", description: "מנגינה, אקורדים והורדת WAV", icon: Music },
];

const PLACEHOLDERS: Record<Kind, string> = {
  image: "לדוגמה: רקע יוקרתי לחנות קפה, אור חם וקפה על שולחן עץ…",
  flyer: "לדוגמה: עלון מבצע לחנות קפה עם כותרת בולטת, 20% הנחה ופרטי קשר…",
  website: "לדוגמה: אתר למשרד עורכי דין עם שירותים, יצירת קשר ווואטסאפ…",
  game: "לדוגמה: משחק חלל מהיר בעברית עם חללית, לייזרים, ניקוד ושלבים…",
  video: "לדוגמה: סרטון קצר על מסע בין כוכבים של אסטרונאוטית צעירה, או העלו תמונות משלכם למטה…",
  music: "לדוגמה: שיר מקצבי ומלא תקווה על התחלה חדשה בבוקר…",
};

function CreatePage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery());
  const { data: used = 0 } = useQuery(toolUsageQuery());

  const [kind, setKind] = useState<Kind>("image");
  const [prompt, setPrompt] = useState("");
  const [size, setSize] = useState<"1024x1024" | "1536x1024" | "1024x1536">("1024x1024");
  const [busy, setBusy] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [buildRunId, setBuildRunId] = useState(0);
  const [lastBuildPrompt, setLastBuildPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [html, setHtml] = useState("");
  const [video, setVideo] = useState<VideoScript | null>(null);
  const [userSlideImages, setUserSlideImages] = useState<string[] | undefined>(undefined);
  const [music, setMusic] = useState<MusicScript | null>(null);
  const [inspiration, setInspiration] = useState<{ name: string; data: string } | null>(null);

  const inspirationInputRef = useRef<HTMLInputElement>(null);
  const slideUploadInputRef = useRef<HTMLInputElement>(null);

  const plan = planOf(profile?.plan);
  const limit = PLANS[plan].advancedUses;

  function clearOutput() {
    setImageUrl("");
    setHtml("");
    setVideo(null);
    setUserSlideImages(undefined);
    setMusic(null);
    setLastBuildPrompt("");
  }

  function switchKind(next: Kind) {
    setKind(next);
    setPrompt("");
    setInspiration(null);
    clearOutput();
  }

  async function attachInspiration(file: File | undefined) {
    if (!file) return;
    try {
      const parsed = await readChatAttachment(file);
      if (parsed.kind !== "image") {
        toast.error("ניתן לצרף תמונת JPG, PNG או WebP בלבד.");
        return;
      }
      setInspiration({ name: parsed.name, data: parsed.data });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "לא ניתן לקרוא את התמונה.");
    }
  }

  function handleUserSlidesUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    const validFiles = Array.from(files).filter((file) => file.type.startsWith("image/"));
    if (validFiles.length === 0) {
      toast.error("נא לבחור קובצי תמונה (JPG, PNG, WebP).");
      return;
    }

    const urls = validFiles.slice(0, 12).map((file) => URL.createObjectURL(file));
    const scenes = validFiles.slice(0, 12).map((file, idx) => {
      const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
      return {
        title: `תמונה ${idx + 1}`,
        caption: cleanName && cleanName.length <= 48 ? cleanName : `רגע מיוחד #${idx + 1}`,
        narration: cleanName && cleanName.length <= 48 ? cleanName : `תמונה מספר ${idx + 1} במצגת`,
      };
    });

    clearOutput();
    setUserSlideImages(urls);
    setVideo({
      title: prompt.trim() || "מצגת התמונות שלי",
      scenes,
    });
    toast.success(`נטענו ${urls.length} תמונות למצגת וידאו קולנועית!`);
  }

  async function generate() {
    if (busy || prompt.trim().length < 3) return;
    const activePrompt = prompt.trim();
    setBusy(true);
    clearOutput();
    if (kind === "website" || kind === "game" || kind === "flyer") {
      setLastBuildPrompt(activePrompt);
      setBuildRunId((id) => id + 1);
    }

    if (kind === "image") {
      if (!profile?.isAdmin && used >= limit) {
        setBusy(false);
        navigate({ to: "/upgrade" });
        return;
      }
      try {
        const res = await generateClientImage(prompt, { size });
        setImageUrl(res.imageUrl);
        const { data: userData } = await supabase.auth.getUser();
        if (userData.user?.id) {
          await supabase.from("tool_usage").insert({ user_id: userData.user.id, tool: "image" });
          await qc.invalidateQueries({ queryKey: ["tool-usage"] });
        }
        toast.success("התמונה נוצרה בהצלחה ומוכנה להורדה!");
      } catch {
        toast.error("יצירת התמונה נכשלה כרגע. נסו לנסח מחדש או לנסות שוב בעוד רגע.");
      } finally {
        setBusy(false);
      }
      return;
    }

    try {
      const { data: session } = await supabase.auth.getSession();
      const response = await fetch("/api/studio", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${session.session?.access_token ?? ""}` },
        body: JSON.stringify({
          kind,
          prompt,
          ...(inspiration ? { imageData: inspiration.data } : {}),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        type?: string;
        imageUrl?: string;
        html?: string;
        video?: VideoScript;
        music?: MusicScript;
      };
      if (!response.ok) {
        if (result.error === "tool_limit") {
          navigate({ to: "/upgrade" });
          return;
        }
        const messages: Record<string, string> = {
          missing_openrouter_key: "חיבור OpenRouter אינו מוגדר.",
          invalid_openrouter_key: "מפתח OpenRouter אינו תקף.",
          openrouter_credits: "נדרש טיפול בקרדיטים של OpenRouter.",
          image_unavailable: "שירות התמונות אינו זמין כרגע.",
          rate_limit: "יותר מדי בקשות כרגע. נסו מאוחר יותר.",
          model_unavailable: "המודל החינמי אינו זמין כרגע.",
        };
        toast.error(messages[result.error ?? ""] ?? "היצירה לא הושלמה. לא נוצרה תוצאה.");
        return;
      }
      if (result.type === "code" && result.html) {
        const extracted = extractHtml(result.html);
        if (!extracted) {
          toast.error("לא התקבל קוד HTML תקין, ולכן אין תצוגה.");
          return;
        }
        setHtml(extracted);
        toast.success("התוצאה מוכנה לשימוש בתצוגה החיה!");
      } else if (result.type === "video" && result.video) {
        setUserSlideImages(undefined);
        setVideo(result.video);
        toast.success("התסריט מוכן — יוצר תמונות AI לסצנות!");
      } else if (result.type === "music" && result.music) {
        setMusic(result.music);
        toast.success("המנגינה מוכנה לניגון ולהורדת WAV!");
      } else {
        toast.error("לא התקבלה תוצאה תקינה.");
      }
      await qc.invalidateQueries({ queryKey: ["tool-usage"] });
    } catch {
      toast.error("החיבור נקטע. לא ניתן לאשר שהיצירה הושלמה.");
    } finally {
      setBusy(false);
    }
  }

  async function enhancePrompt() {
    if (enhancing || busy || prompt.trim().length < 2) return;
    setEnhancing(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      const response = await fetch("/api/studio", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${session.session?.access_token ?? ""}` },
        body: JSON.stringify({
          kind: "enhance",
          prompt: prompt.trim(),
          targetKind: kind,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { enhanced?: string };
      if (!response.ok || !result.enhanced) {
        toast.error("לא ניתן לשדרג את הבקשה כרגע.");
        return;
      }
      setPrompt(result.enhanced);
      toast.success("הבקשה שודרגה לרמה מקצועית!");
    } catch {
      toast.error("החיבור נקטע בעת שדרוג הבקשה.");
    } finally {
      setEnhancing(false);
    }
  }

  async function updateCodeCreation(
    improvementPrompt: string,
    currentHtml: string,
    inspirationImageData?: string | undefined,
    autoFix = false,
  ): Promise<string | null> {
    if (kind !== "website" && kind !== "game" && kind !== "flyer") return null;
    try {
      const { data: session } = await supabase.auth.getSession();
      const response = await fetch("/api/studio", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${session.session?.access_token ?? ""}` },
        body: JSON.stringify({
          kind,
          prompt: improvementPrompt,
          existingHtml: currentHtml,
          ...(autoFix ? { autoFix: true } : {}),
          ...(inspirationImageData ? { imageData: inspirationImageData } : {}),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string; html?: string };
      if (!response.ok || !result.html) {
        if (result.error === "tool_limit") {
          navigate({ to: "/upgrade" });
          return null;
        }
        toast.error("לא ניתן לעדכן את היצירה כרגע. נסו שוב.");
        return null;
      }
      const extracted = extractHtml(result.html);
      if (!extracted) {
        toast.error("לא התקבל קוד HTML תקין בעדכון.");
        return null;
      }
      await qc.invalidateQueries({ queryKey: ["tool-usage"] });
      return extracted;
    } catch {
      toast.error("החיבור נקטע במהלך העדכון.");
      return null;
    }
  }

  const generateLabel =
    kind === "image"
      ? "יצירת תמונה"
      : kind === "flyer"
        ? "עיצוב עלון"
        : kind === "game"
          ? "בניית משחק"
          : kind === "website"
            ? "בניית אתר"
            : kind === "video"
              ? "יצירת וידאו AI"
              : "כתיבת מילים ומנגינה";

  const showInspirationAttach = kind === "website" || kind === "game" || kind === "flyer";

  return (
    <AppShell title="אולפן יצירה">
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl font-bold sm:text-4xl">
                אולפן <span className="text-gold">יצירה מלא</span>
              </h1>
              <p className="mt-2 text-muted-foreground">
                יוצרים, עורכים בזמן אמת ומורידים תוצאות אמיתיות — תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה.
              </p>
            </div>
            <div className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              {profile?.isAdmin ? "מנהל מערכת 👑 · ללא הגבלה" : `נותרו ${Math.max(0, limit - used)} מתוך ${limit} שימושי יצירה היום`}
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {KINDS.map(({ id, title, description, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => switchKind(id)}
                aria-pressed={kind === id}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-start transition-colors ${
                  kind === id ? "border-primary bg-primary/10" : "border-border bg-card/60 hover:border-primary/40"
                }`}
              >
                <Icon className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="text-sm text-muted-foreground">{description}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <section className="h-fit rounded-3xl border border-border bg-card/70 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">מה ניצור?</h2>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy || enhancing || prompt.trim().length < 2}
                  onClick={() => void enhancePrompt()}
                  title="שדרג רעיון קצר להוראת עיצוב ופיתוח מקצועית"
                  className="rounded-full border-primary/35 bg-primary/10 px-3 text-xs font-medium text-primary hover:bg-primary/20"
                >
                  {enhancing ? <LoaderCircle className="size-3.5 animate-spin" /> : <Wand2 className="size-3.5" />}
                  {enhancing ? "משדרג…" : "שדרג בקשה"}
                </Button>
              </div>
              <textarea
                value={prompt}
                disabled={enhancing}
                onChange={(event) => setPrompt(event.target.value)}
                rows={7}
                maxLength={4000}
                placeholder={PLACEHOLDERS[kind]}
                className="mt-3 w-full resize-none rounded-2xl border border-input bg-background/60 p-4 outline-hidden focus:border-primary/60"
              />

              {kind === "image" && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {(
                    [
                      { id: "1024x1024", label: "מרובע" },
                      { id: "1536x1024", label: "רוחבי" },
                      { id: "1024x1536", label: "אנכי" },
                    ] as const
                  ).map((option) => (
                    <Button
                      key={option.id}
                      type="button"
                      variant={size === option.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSize(option.id)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              )}

              {showInspirationAttach && (
                <div className="mt-3">
                  <input
                    ref={inspirationInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      void attachInspiration(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                  {inspiration ? (
                    <div className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs">
                      <img src={inspiration.data} alt="השראה" className="size-6 rounded object-cover" />
                      <span className="max-w-[160px] truncate">{inspiration.name}</span>
                      <button
                        type="button"
                        onClick={() => setInspiration(null)}
                        aria-label="הסר תמונת השראה"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => inspirationInputRef.current?.click()}
                    >
                      <ImagePlus className="size-4" /> צרף תמונת השראה (אופציונלי)
                    </Button>
                  )}
                </div>
              )}

              <Button
                onClick={() => void generate()}
                disabled={busy || enhancing || prompt.trim().length < 3}
                className="mt-5 h-12 w-full bg-gold text-base text-primary-foreground"
              >
                {busy ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
                {busy ? "יוצר בפועל…" : generateLabel}
              </Button>

              {kind === "video" && (
                <div className="mt-3">
                  <input
                    ref={slideUploadInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      handleUserSlidesUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => slideUploadInputRef.current?.click()}
                    className="h-12 w-full border-primary/40 bg-primary/10 text-base font-semibold text-primary hover:bg-primary/20"
                  >
                    <Upload className="size-5" />
                    העלה תמונות מהמכשיר
                  </Button>
                  <p className="mt-2 text-xs text-muted-foreground">
                    בחרו כמה תמונות מהמכשיר להפיכה מיידית לסרטון מצגת קולנועי עם תנועה, מוזיקה והורדת WebM.
                  </p>
                </div>
              )}

              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                השימוש נספר רק כשמתקבלת תוצאה. התוצאות נשמרות בעמוד זה עד לרענון.
              </p>
            </section>

            <section className="min-h-[420px] overflow-hidden rounded-3xl border border-border bg-background/50">
              {!imageUrl && !html && !video && !music && !(busy && (kind === "website" || kind === "game" || kind === "flyer")) && (
                <div className="grid min-h-[420px] place-items-center p-8 text-center text-muted-foreground">
                  <div>
                    <Sparkles className="mx-auto size-9 text-primary" />
                    <p className="mt-3">התוצאה שנוצרה תופיע כאן.</p>
                  </div>
                </div>
              )}

              {imageUrl && (
                <div className="grid h-full place-items-center p-4">
                  <img
                    src={imageUrl}
                    alt={prompt}
                    className="max-h-[65vh] w-auto max-w-full rounded-2xl object-contain shadow-lg"
                  />
                  <a
                    href={imageUrl}
                    download="super-ai-image.jpg"
                    className="mt-4 inline-flex items-center gap-2 rounded-md border border-input px-4 py-2 text-sm hover:bg-accent"
                  >
                    <Download className="size-4" /> הורדת התמונה
                  </a>
                </div>
              )}

              {(kind === "website" || kind === "game" || kind === "flyer") && (busy || html) && (
                <div className="space-y-3 p-3 sm:p-4">
                  <LiveProjectPlanner
                    key={buildRunId}
                    prompt={lastBuildPrompt || prompt}
                    kind={kind}
                    active={busy}
                    completed={!busy && Boolean(html)}
                    streamedCode={html || undefined}
                  />
                  {html && (
                    <LiveCodePreview
                      initialHtml={html}
                      kind={kind}
                      onUpdateRequest={updateCodeCreation}
                    />
                  )}
                </div>
              )}

              {video && (
                <VideoPlayer script={video} initialImages={userSlideImages} />
              )}

              {music && <MusicPlayer script={music} />}
            </section>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/50 p-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Presentation className="size-4 text-primary" /> מצגות זמינות כרגע כתוכן ותסריט בצ'אט, לא כקובץ מצגת.
            </span>
            <Button asChild variant="outline" size="sm">
              <Link
                to="/chat"
                search={{ q: "עזור לי לבנות תוכן ותסריט למצגת. שאל אותי קודם מה המטרה ולמי היא מיועדת." }}
              >
                מעבר לצ'אט
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
