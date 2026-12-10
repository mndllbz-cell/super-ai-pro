import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Crown } from "lucide-react";
import { profileQuery } from "@/lib/chat-queries";
import { PLANS, planOf, type PlanId } from "@/lib/plans";
import { AppShell } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/account")({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery()),
  head: () => ({ meta: [{ title: "החשבון שלי — SUPER AI" }, { name: "description", content: "פרטי חשבון ומסלול" }, { property: "og:title", content: "החשבון שלי — SUPER AI" }, { property: "og:description", content: "פרטי חשבון ומסלול" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AccountPage,
});

function AccountPage() {
  const { data: profile } = useSuspenseQuery(profileQuery());
  const current = planOf(profile?.plan);
  const [name, setName] = useState(profile?.displayName ?? "");
  const [saving, setSaving] = useState(false);
  const qc = useQueryClient();
  async function saveName(e: React.FormEvent) {
    e.preventDefault();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update({ display_name: name.trim() }).eq("id", data.user.id);
    setSaving(false);
    if (error) { toast.error("שמירת השם נכשלה"); return; }
    await qc.invalidateQueries({ queryKey: ["profile"] });
    toast.success("שם התצוגה נשמר");
  }
  return (
    <AppShell title="החשבון שלי">
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <h1 className="font-display text-3xl font-bold">החשבון שלי</h1>
          <p className="mt-2 text-muted-foreground">{profile?.displayName} · <span dir="ltr">{profile?.email}</span></p>
          {profile?.isAdmin && <p className="mt-3 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-primary">מנהל מערכת 👑 · גישה חופשית וללא הגבלה</p>}
          <form onSubmit={saveName} className="mt-6 max-w-sm space-y-3">
            <Label htmlFor="display-name">שם תצוגה</Label>
            <Input id="display-name" maxLength={80} required value={name} onChange={e => setName(e.target.value)} />
            <Button type="submit" disabled={saving}>{saving ? "שומר…" : "שמירת שם"}</Button>
          </form>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {(Object.keys(PLANS) as PlanId[]).map((id) => {
              const p = PLANS[id];
              const active = id === current;
              return (
                <div key={id} className={`rounded-lg border p-6 ${active ? "border-primary bg-card shadow-gold" : "border-border bg-card/60"}`}>
                  <div className="flex items-center gap-2">
                    {id !== "free" && <Crown className="size-5 text-primary" />}
                    <h2 className="text-xl font-semibold" dir="ltr">{p.name}</h2>
                  </div>
                  <div className="mt-2 font-display text-3xl">{p.price}</div>
                  <ul className="mt-4 grid gap-2 text-sm">
                    {p.features.map((f) => <li key={f} className="flex gap-2"><Check className="size-4 text-primary" />{f}</li>)}
                  </ul>
                  {active ? (
                    <Button className="mt-6 w-full" variant="secondary" disabled>המסלול הנוכחי</Button>
                  ) : id === "free" ? (
                    <Button className="mt-6 w-full" variant="outline" disabled>מסלול חינם</Button>
                  ) : (
                    <Button asChild className="mt-6 w-full bg-gold text-primary-foreground"><Link to="/upgrade">השארת פרטים לרכישה</Link></Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
