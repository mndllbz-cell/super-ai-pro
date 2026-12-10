import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Code2,
  LayoutTemplate,
  LoaderCircle,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

export type PlannerKind = "website" | "game" | "flyer" | "app";

type LiveProjectPlannerProps = {
  prompt: string;
  kind?: PlannerKind | undefined;
  active: boolean;
  completed: boolean;
  streamedCode?: string | undefined;
  defaultCollapsed?: boolean | undefined;
};

const STEPS = [
  {
    id: 1,
    title: "שלב 1 — אפיון ומבנה העמוד",
    detail: "מסדר את מבנה המסכים, התפריטים וחוויית המשתמש...",
    icon: LayoutTemplate,
  },
  {
    id: 2,
    title: "שלב 2 — עיצוב חזותי ואנימציות",
    detail: "מתאים צבעים, טיפוגרפיה, כפתורים ואפקטים מיוחדים...",
    icon: Palette,
  },
  {
    id: 3,
    title: "שלב 3 — פיתוח הלוגיקה והאינטראקציות",
    detail: "כותב את הקוד החי, התגובות והפיצ'רים המרכזיים...",
    icon: Code2,
  },
  {
    id: 4,
    title: "שלב 4 — בדיקת איכות וליטוש",
    detail: "בודק תצוגה במחשב ובנייד ומכין להפעלה...",
    icon: ShieldCheck,
  },
] as const;

function buildHumanIntro(prompt: string, kind?: PlannerKind): string {
  const firstLine = prompt.split("\n")[0]?.trim() ?? "";
  const clean = firstLine
    .replace(/^(?:בנה|תבנה|צור|תיצור|עצב|תעצב|הכן|תכין|כתוב|תכתוב)\s+(?:לי\s+)?(?:בבקשה\s+)?/i, "")
    .trim();
  const topic = clean.length > 52 ? `${clean.slice(0, 49)}…` : clean;

  if (kind === "game") {
    return topic
      ? `סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך את המשחק (${topic}) ברמה הכי גבוהה:`
      : "סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך משחק חי, חלק ומהנה:";
  }
  if (kind === "flyer") {
    return topic
      ? `מעולה! הכנתי תוכנית עיצוב מדויקת כדי לבנות עבורך את העלון (${topic}) בצורה חדה ומקצועית:`
      : "מעולה! הכנתי תוכנית עיצוב מסודרת כדי לעצב עבורך עלון מרשים ומוכן להורדה:";
  }
  return topic
    ? `סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך את "${topic}" בצורה מושלמת:`
    : "סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך את זה בצורה מושלמת:";
}

function fallbackPreviewCode(kind?: PlannerKind): string[] {
  if (kind === "game") {
    return [
      "<!doctype html>",
      '<html lang="he" dir="rtl">',
      "<head>",
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      "  <style>",
      "    body { margin: 0; background: radial-gradient(circle at top, #131b35, #070b14); color: #f8fafc; }",
      "    .hud { display: flex; justify-content: space-between; padding: 14px 20px; backdrop-filter: blur(12px); }",
      "    canvas { border-radius: 20px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); }",
      "  </style>",
      "</head>",
      "<body>",
      "  <script>",
      "    const audio = new AudioContext();",
      "    function playSfx(freq, duration = 0.12) { /* Web Audio synthesizer */ }",
      "    let score = 0, level = 1, particles = [];",
      "    function gameLoop(timestamp) {",
      "      updateEntities(timestamp); renderParticles(); requestAnimationFrame(gameLoop);",
      "    }",
      "    requestAnimationFrame(gameLoop);",
      "  </script>",
      "</body>",
      "</html>",
    ];
  }
  return [
    "<!doctype html>",
    '<html lang="he" dir="rtl">',
    "<head>",
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    "  <style>",
    "    :root { --accent: #eab308; --surface: rgba(17, 24, 39, 0.78); }",
    "    body { margin: 0; font-family: system-ui, sans-serif; background: #090d16; color: #f8fafc; }",
    "    .hero { display: grid; gap: 24px; padding: clamp(24px, 5vw, 64px); animation: fadeUp 0.6s ease; }",
    "    .card { background: var(--surface); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; }",
    "  </style>",
    "</head>",
    "<body>",
    '  <main class="container" id="app">',
    '    <header class="navbar">...</header>',
    '    <section class="hero">...</section>',
    "  </main>",
    "  <script>",
    "    const state = { activeTab: 'overview', items: [] };",
    "    function renderUI() { /* Dynamic responsive interactions */ }",
    "    document.addEventListener('DOMContentLoaded', renderUI);",
    "  </script>",
    "</body>",
    "</html>",
  ];
}

function highlightCodeLine(line: string) {
  const trimmed = line;
  if (/^\s*<\/?[a-zA-Z!]/.test(trimmed)) {
    return <span className="text-sky-400">{trimmed}</span>;
  }
  if (/^\s*(?:const|let|var|function|return|if|else|for|async|await)\b/.test(trimmed)) {
    return <span className="text-violet-300">{trimmed}</span>;
  }
  if (/^\s*[a-z-]+\s*:[^;]+;?/.test(trimmed) || /^\s*[.#@a-zA-Z-]+\s*\{/.test(trimmed)) {
    return <span className="text-amber-300">{trimmed}</span>;
  }
  if (/\/\/|\/\*|<!--/.test(trimmed)) {
    return <span className="text-emerald-400/80">{trimmed}</span>;
  }
  return <span className="text-slate-200">{trimmed}</span>;
}

export function LiveProjectPlanner({
  prompt,
  kind,
  active,
  completed,
  streamedCode,
  defaultCollapsed = false,
}: LiveProjectPlannerProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [simulatedStep, setSimulatedStep] = useState(1);
  const [simulatedProgress, setSimulatedProgress] = useState(defaultCollapsed ? 100 : 8);
  const [typedLinesCount, setTypedLinesCount] = useState(defaultCollapsed ? 999 : 2);
  const workbenchRef = useRef<HTMLDivElement>(null);

  const introText = useMemo(() => buildHumanIntro(prompt, kind), [prompt, kind]);
  const sampleLines = useMemo(() => fallbackPreviewCode(kind), [kind]);

  // If streaming real code in chat, extract the HTML portion for the live workbench
  const realCodeLines = useMemo(() => {
    if (!streamedCode) return [];
    const fencedMatch = streamedCode.match(/```(?:html|htm)?\s*([\s\S]*?)(?:```|$)/i);
    const raw = (fencedMatch?.[1] ?? streamedCode).trim();
    if (!raw) return [];
    return raw.split("\n");
  }, [streamedCode]);

  const hasRealHtmlStream = realCodeLines.length > 0 && /<[!a-z]/i.test(realCodeLines.join("\n"));

  // Compute live step + progress
  const { currentStep, progressPercent } = useMemo(() => {
    if (completed) {
      return { currentStep: 5, progressPercent: 100 };
    }
    if (hasRealHtmlStream) {
      const joined = realCodeLines.join("\n").toLowerCase();
      let stepFromCode = 1;
      if (joined.includes("<style") || joined.includes("class=")) stepFromCode = 2;
      if (joined.includes("<script") || joined.includes("function ") || joined.includes("const ")) stepFromCode = 3;
      if (joined.includes("</html>") || joined.includes("</script>")) stepFromCode = 4;
      const step = Math.max(stepFromCode, Math.min(4, simulatedStep));
      const pct = Math.min(96, Math.max(simulatedProgress, Math.round((realCodeLines.length / 85) * 88) + 8));
      return { currentStep: step, progressPercent: pct };
    }
    return { currentStep: Math.min(4, simulatedStep), progressPercent: simulatedProgress };
  }, [completed, hasRealHtmlStream, realCodeLines, simulatedStep, simulatedProgress]);

  // Smooth progression timer while active
  useEffect(() => {
    if (!active || completed) return;

    const timer = window.setInterval(() => {
      setSimulatedProgress((prev) => (prev < 92 ? prev + 2 : prev));
      setTypedLinesCount((prev) => prev + 1);
    }, 320);

    const stepTimers = [
      window.setTimeout(() => setSimulatedStep((s) => Math.max(s, 2)), 1400),
      window.setTimeout(() => setSimulatedStep((s) => Math.max(s, 3)), 3200),
      window.setTimeout(() => setSimulatedStep((s) => Math.max(s, 4)), 5400),
    ];

    return () => {
      window.clearInterval(timer);
      stepTimers.forEach((t) => window.clearTimeout(t));
    };
  }, [active, completed]);

  // Auto-collapse smoothly once all 4 steps complete
  useEffect(() => {
    if (!completed || defaultCollapsed) return;
    const collapseTimer = window.setTimeout(() => {
      setCollapsed(true);
    }, 550);
    return () => window.clearTimeout(collapseTimer);
  }, [completed, defaultCollapsed]);

  const visibleCodeLines = useMemo(() => {
    if (hasRealHtmlStream) {
      return realCodeLines.slice(-14);
    }
    return sampleLines.slice(0, Math.max(2, Math.min(sampleLines.length, typedLinesCount))).slice(-14);
  }, [hasRealHtmlStream, realCodeLines, sampleLines, typedLinesCount]);

  useEffect(() => {
    if (workbenchRef.current) {
      workbenchRef.current.scrollTop = workbenchRef.current.scrollHeight;
    }
  }, [visibleCodeLines.length]);

  if (collapsed && completed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        className="mb-3 flex w-full items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-start text-sm font-medium text-emerald-300 shadow-sm backdrop-blur-md transition-all hover:border-emerald-400/50 hover:bg-emerald-500/15 not-prose"
      >
        <span className="flex items-center gap-2">
          <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
          <span>הושלמו 4/4 שלבי עבודה בהצלחה ✓ — לחץ לצפייה בשלבים</span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-emerald-400/80" />
      </button>
    );
  }

  return (
    <section
      aria-live="polite"
      className="relative mb-3 overflow-hidden rounded-2xl border border-primary/35 bg-[#0b101b]/90 p-4 shadow-[0_0_32px_-8px_rgba(234,179,8,0.28)] backdrop-blur-xl transition-all duration-300 not-prose"
    >
      {/* Subtle top glowing accent line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />

      {/* Header + Human Intro */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
            {completed ? <CheckCircle2 className="size-4 text-emerald-400" /> : <Sparkles className="size-4 animate-pulse" />}
          </div>
          <div>
            <p className="text-sm font-semibold leading-relaxed text-slate-100">{introText}</p>
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
              <span>{completed ? "4/4 שלבים הושלמו" : `שלב ${Math.min(4, currentStep)} מתוך 4`}</span>
              <span>•</span>
              <span className={completed ? "text-emerald-400 font-medium" : "text-primary font-medium"}>
                {progressPercent}%
              </span>
            </div>
          </div>
        </div>

        {completed && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="כווץ רשימת שלבים"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-white/10"
          >
            <span>כווץ</span>
            <ChevronUp className="size-3.5" />
          </button>
        )}
      </div>

      {/* Smooth Progress Bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            completed ? "bg-emerald-400" : "bg-gradient-to-r from-amber-400 via-primary to-amber-300"
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Live 4-Step To-Do List + Compact Code Workbench */}
      <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* To-Do Steps */}
        <ul className="space-y-2">
          {STEPS.map((step) => {
            const StepIcon = step.icon;
            const isDone = completed || currentStep > step.id;
            const isActive = !completed && currentStep === step.id;

            return (
              <li
                key={step.id}
                className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 transition-all duration-300 ${
                  isDone
                    ? "border-emerald-500/25 bg-emerald-500/10"
                    : isActive
                      ? "border-primary/40 bg-primary/10 shadow-[0_0_16px_-6px_rgba(234,179,8,0.45)]"
                      : "border-white/5 bg-white/[0.03] opacity-65"
                }`}
              >
                <span className="mt-0.5 shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="size-4 text-emerald-400" />
                  ) : isActive ? (
                    <LoaderCircle className="size-4 animate-spin text-primary" />
                  ) : (
                    <Circle className="size-4 text-slate-500" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
                      <StepIcon className="size-3.5 text-primary/80" />
                      {step.title}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        isDone
                          ? "bg-emerald-500/20 text-emerald-300"
                          : isActive
                            ? "bg-primary/20 text-primary"
                            : "bg-white/5 text-slate-400"
                      }`}
                    >
                      {isDone ? "הושלם ✓" : isActive ? "עובד על זה כרגע..." : "ממתין"}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{step.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Live Flowing Code Workbench */}
        <div
          dir="ltr"
          style={{ direction: "ltr", textAlign: "left", unicodeBidi: "isolate" }}
          className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#060911] shadow-inner"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0e1422] px-3 py-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
              <Terminal className="size-3.5 text-primary" />
              index.html — Live Workbench
            </span>
            <div className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-rose-400/70" />
              <span className="size-2 rounded-full bg-amber-400/70" />
              <span className="size-2 rounded-full bg-emerald-400/70" />
            </div>
          </div>

          <div
            ref={workbenchRef}
            className="h-44 overflow-y-auto p-3 font-mono text-[11.5px] leading-5"
          >
            {visibleCodeLines.map((line, i) => (
              <div key={i} className="flex gap-2.5 whitespace-pre">
                <span className="w-5 shrink-0 select-none text-right text-slate-600">
                  {i + 1}
                </span>
                <span className="min-w-0">{highlightCodeLine(line || " ")}</span>
              </div>
            ))}
            {!completed && (
              <div className="mt-0.5 flex items-center gap-2 text-primary">
                <span className="w-5 shrink-0" />
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-primary" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
