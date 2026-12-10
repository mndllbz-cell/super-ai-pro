import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Crown, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useSuspenseQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { profileQuery } from "@/lib/chat-queries";
import { PLANS } from "@/lib/plans";
import { AppShell } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_authenticated/upgrade")({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery()),
  head: () => ({ meta: [
    { title: "שדרוג ל-PRO או VIP — SUPER AI" },
    { name: "description", content: "השארת פרטים לרכישת מסלול PRO ב-49 ₪ או VIP ב-99 ₪." },
    { property: "og:title", content: "שדרוג ל-PRO או VIP — SUPER AI" },
    { property: "og:description", content: "השארת פרטים לרכישת מסלול PRO ב-49 ₪ או VIP ב-99 ₪." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: UpgradePage,
});

function UpgradePage() {
  const { data: profile } = useSuspenseQuery(profileQuery());
  const [plan, setPlan] = useState<"pro" | "vip">("pro");
  const [name, setName] = useState(profile?.displayName ?? "");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    const { data } = await supabase.auth.getUser();
    if (!data.user) { setBusy(false); return; }
    const { error } = await supabase.from("upgrade_requests").insert({
      user_id: data.user.id,
      plan,
      full_name: name.trim(),
      email: profile?.email ?? data.user.email ?? "",
      phone: phone.trim(),
    });
    setBusy(false);
    if (error) { toast.error("לא ניתן לשלוח את הפרטים כרגע. נסו שוב."); return; }
    setSent(true);
  }

  return (
    <AppShell title="שדרוג מסלול">
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <div className="text-center">
            <Crown className="mx-auto size-10 text-primary" />
            <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">ממשיכים בלי לעצור</h1>
            <p className="mt-3 text-muted-foreground">בחרו מסלול והשאירו פרטים לתיאום הרכישה. לא מתבצע חיוב בטופס הזה.</p>
            {profile?.isAdmin && <p className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3 text-primary">מנהל מערכת 👑 — יש לך גישה חופשית וללא הגבלה, ואין צורך בשדרוג.</p>}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {(["pro", "vip"] as const).map((id) => {
              const item = PLANS[id];
              const selected = plan === id;
              return (
                <button key={id} type="button" onClick={() => setPlan(id)} aria-pressed={selected} className={`rounded-3xl border p-6 text-start transition-colors ${selected ? "border-primary bg-card shadow-gold" : "border-border bg-card/60 hover:border-primary/40"}`}>
                  <div className="flex items-center justify-between"><h2 className="text-2xl font-bold" dir="ltr">{item.name}</h2>{selected && <Check className="size-5 text-primary" />}</div>
                  <div className="mt-2 font-display text-4xl">{item.price}</div>
                  <ul className="mt-5 grid gap-2 text-sm">{item.features.map((feature) => <li key={feature} className="flex gap-2"><Check className="size-4 shrink-0 text-primary" />{feature}</li>)}</ul>
                </button>
              );
            })}
          </div>
          {sent ? (
            <div className="mx-auto mt-8 max-w-lg rounded-3xl border border-primary/30 bg-card p-7 text-center">
              <Sparkles className="mx-auto size-8 text-primary" />
              <h2 className="mt-3 text-xl font-semibold">הפרטים נשמרו</h2>
              <p className="mt-2 text-muted-foreground">בקשת מסלול {PLANS[plan].name} נרשמה. לא בוצע חיוב.</p>
              <Button asChild className="mt-5 bg-gold text-primary-foreground"><Link to="/chat" search={{}}>חזרה לצ'אט</Link></Button>
            </div>
          ) : (
            <form onSubmit={submit} className="mx-auto mt-8 grid max-w-lg gap-4 rounded-3xl border border-border bg-card/70 p-6">
              <h2 className="text-xl font-semibold">השארת פרטים למסלול {PLANS[plan].name}</h2>
              <div className="grid gap-1.5"><Label htmlFor="upgrade-name">שם מלא</Label><Input id="upgrade-name" required minLength={2} maxLength={80} value={name} onChange={(event) => setName(event.target.value)} /></div>
              <div className="grid gap-1.5"><Label htmlFor="upgrade-email">אימייל</Label><Input id="upgrade-email" dir="ltr" readOnly value={profile?.email ?? ""} /></div>
              <div className="grid gap-1.5"><Label htmlFor="upgrade-phone">טלפון</Label><Input id="upgrade-phone" dir="ltr" type="tel" required minLength={8} maxLength={20} value={phone} onChange={(event) => setPhone(event.target.value)} /></div>
              <Button type="submit" disabled={busy || profile?.isAdmin} className="h-12 bg-gold text-base text-primary-foreground">{busy ? "שולח…" : `שליחת פרטים לרכישת ${PLANS[plan].name} · ${PLANS[plan].price}`}</Button>
            </form>
          )}
        </div>
      </div>
    </AppShell>
  );
}
