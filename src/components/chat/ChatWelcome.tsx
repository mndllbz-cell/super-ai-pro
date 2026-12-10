import { CalendarCheck2, PenLine, ScanLine, UsersRound } from "lucide-react";
import type { ReactNode } from "react";

const EXAMPLES = [
  { title: "ניתוח תמונה, מוצר או רכב", description: "מסמכים, חשבוניות, תקלות וברקודים", prompt: "אצרף תמונה או מסמך. נתח מה מופיע בהם, זהה פרטים חשובים והסבר מה כדאי לעשות.", icon: ScanLine },
  { title: "כתיבה וניסוח מקצועי", description: "מיילים, מכתבים, תוכן ותכנות", prompt: "כתוב לי מייל מקצועי וקצר ללקוח שביקש לדחות את הפגישה שלנו.", icon: PenLine },
  { title: "ארגון יום, משימות או קניות", description: "צ’ק־ליסט ברור שאפשר לסמן ולשתף", prompt: "בנה לי צ'ק־ליסט מסודר של משימות וקניות ליום עמוס.", icon: CalendarCheck2 },
  { title: "חדר מומחים להתלבטויות", description: "מבט מעשי, זהיר וכלכלי", prompt: "אני מתלבט בין שתי הצעות עבודה. הצג שלוש נקודות מבט קצרות: מעשית, זהירה וכלכלית.", icon: UsersRound },
];

export function ChatWelcome({ composer, onSelect }: { composer: ReactNode; onSelect: (prompt: string) => void }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 pb-8 pt-[7vh] text-center sm:pt-[10vh]">
      <div className="mb-5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">העוזר החכם שלך, בעברית</div>
      <h1 className="max-w-2xl text-balance font-display text-3xl font-bold leading-tight sm:text-5xl">אני כאן לעזור לך בהכל — במה נתחיל?</h1>
      <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">כתיבה, תכנות, עסקים, לימודים, רכב, קניות ורעיונות. פשוט כתבו מה שאתם צריכים.</p>
      <div className="mt-8 w-full">{composer}</div>
      <div className="mt-5 grid w-full gap-3 sm:grid-cols-2">
        {EXAMPLES.map(({ title, description, prompt, icon: Icon }) => (
          <button key={title} type="button" onClick={() => onSelect(prompt)} className="group flex items-start gap-3 rounded-2xl border border-border bg-card/55 p-4 text-start shadow-sm transition-colors hover:border-primary/40 hover:bg-card">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
            <span className="min-w-0">
              <span className="block font-medium">{title}</span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">{description}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
