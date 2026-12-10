import { useState } from "react";
import { BriefcaseBusiness, Check, Copy, Mail, Share2, ShieldCheck, WalletCards } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { checklistShareText, responseModel } from "@/lib/chat-actions";

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); toast.success("הועתק"); }
  catch { toast.error("לא ניתן להעתיק בדפדפן הזה."); }
}

function whatsapp(text: string) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

export function ResponseActions({ request, content }: { request: string; content: string }) {
  const model = responseModel(request, content);
  const [checked, setChecked] = useState<boolean[]>(() => model.checklist.map(() => false));
  const experts = [
    { view: model.experts.find((item) => item.role === "מעשי"), icon: BriefcaseBusiness, color: "border-chart-3/30 bg-chart-3/10 text-chart-3" },
    { view: model.experts.find((item) => item.role === "זהיר"), icon: ShieldCheck, color: "border-chart-4/30 bg-chart-4/10 text-chart-4" },
    { view: model.experts.find((item) => item.role === "כלכלי"), icon: WalletCards, color: "border-chart-2/30 bg-chart-2/10 text-chart-2" },
  ];

  return (
    <div className="mt-3 grid gap-3 not-prose">
      {model.checklist.length > 0 && (
        <section className="rounded-2xl border border-primary/20 bg-primary/5 p-4" aria-label="צ'ק־ליסט לסימון">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-medium">הרשימה שלי</h3>
            <span className="text-xs text-muted-foreground">{checked.filter(Boolean).length} מתוך {model.checklist.length} הושלמו</span>
          </div>
          <div className="grid gap-1.5">
            {model.checklist.map((item, index) => (
              <button key={`${index}-${item}`} type="button" onClick={() => setChecked((current) => current.map((value, i) => i === index ? !value : value))} className="flex items-start gap-3 rounded-xl px-2 py-2 text-start hover:bg-primary/5" aria-pressed={checked[index]}>
                <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border ${checked[index] ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`}>{checked[index] && <Check className="size-3.5" />}</span>
                <span className={checked[index] ? "text-muted-foreground line-through" : ""}>{item}</span>
              </button>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => whatsapp(checklistShareText(model.checklist, checked))}><Share2 className="size-4" /> שיתוף הרשימה בוואטסאפ</Button>
        </section>
      )}

      {model.experts.length === 3 && (
        <section className="grid gap-2 sm:grid-cols-3" aria-label="חדר מומחים">
          {experts.map(({ view, icon: Icon, color }) => view && (
            <article key={view.role} className={`rounded-2xl border p-4 ${color}`}>
              <h3 className="flex items-center gap-2 font-semibold"><Icon className="size-4" /> {view.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{view.text}</p>
            </article>
          ))}
        </section>
      )}

      <div className="flex flex-wrap items-center gap-1 text-muted-foreground">
        <Button type="button" variant="ghost" size="sm" onClick={() => void copyText(content)}><Copy className="size-4" /> העתקה</Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => whatsapp(content)}><Share2 className="size-4" /> שיתוף בוואטסאפ</Button>
        {model.isEmail && <Button type="button" variant="ghost" size="sm" asChild><a href={`mailto:?subject=${encodeURIComponent("טיוטה מ-SUPER AI")}&body=${encodeURIComponent(content)}`}><Mail className="size-4" /> פתיחה במייל</a></Button>}
      </div>
    </div>
  );
}
