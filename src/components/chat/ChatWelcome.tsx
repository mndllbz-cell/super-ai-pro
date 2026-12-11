import { CalendarCheck2, PenLine, ScanLine, UsersRound } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { ReactNode } from "react";

const WELCOME_ICONS = [ScanLine, PenLine, CalendarCheck2, UsersRound];

export function ChatWelcome({ composer, onSelect }: { composer: ReactNode; onSelect: (prompt: string) => void }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 pb-8 pt-[7vh] text-center sm:pt-[10vh]">
      <div className="mb-5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
        {t.welcomeBadge}
      </div>
      <h1 className="max-w-2xl text-balance font-display text-3xl font-bold leading-tight sm:text-5xl">
        {t.welcomeHeadline}
      </h1>
      <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        {t.welcomeSubtitle}
      </p>
      <div className="mt-8 w-full">{composer}</div>
      <div className="mt-5 grid w-full gap-3 sm:grid-cols-2">
        {t.examples.map((example, index) => {
          const Icon = WELCOME_ICONS[index % WELCOME_ICONS.length] as React.ComponentType<any>;
          return (
            <button key={index} type="button" onClick={() => onSelect(example.prompt)} className="group flex items-start gap-3 rounded-2xl border border-border bg-card/55 p-4 text-start shadow-sm transition-colors hover:border-primary/40 hover:bg-card">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
              <span className="min-w-0">
                <span className="block font-medium">{example.title}</span>
                <span className="mt-1 block text-sm leading-snug text-muted-foreground">{example.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
