import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/app/Logo";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { TopControls } from "@/components/app/TopControls";
import { useLanguage } from "@/lib/i18n";
import { Plus, LogOut } from "lucide-react";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "איפוס סיסמה — SUPER AI" },
    { name: "description", content: "בחירת סיסמה חדשה לחשבון SUPER AI." },
    { property: "og:title", content: "איפוס סיסמה — SUPER AI" },
    { property: "og:description", content: "בחירת סיסמה חדשה לחשבון SUPER AI." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ResetPassword,
});

function ResetPassword() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();
  useEffect(() => {
    const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    if (recovery) void supabase.auth.getUser().then(({ data: user }) => setReady(Boolean(user.user)));
    return () => data.subscription.unsubscribe();
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { toast.error("לא ניתן לעדכן את הסיסמה. בקשו קישור חדש ונסו שוב."); return; }
    toast.success("הסיסמה עודכנה");
    await navigate({ to: "/chat" });
  }
  return (
    <div className="grid min-h-dvh place-items-center px-5 bg-aura">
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
            <div className="mt-auto pt-3 border-t border-sidebar-border">
              <Button variant="ghost" className="justify-start w-full text-start text-muted-foreground transition-colors" onClick={() => setSidebarOpen(false)}>
                <LogOut className="size-4" /> {t.signOut}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
      <div className="w-full max-w-sm space-y-5 rounded-lg border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <Logo />
          <TopControls onOpenMenu={() => setSidebarOpen(true)} />
        </div>
        <h1 className="text-2xl font-bold">סיסמה חדשה</h1>
      {ready ? <form onSubmit={submit} className="grid gap-4">
        <Label htmlFor="new-password">סיסמה חדשה</Label>
        <Input id="new-password" type="password" autoComplete="new-password" minLength={6} required value={password} onChange={e => setPassword(e.target.value)} />
        <Button disabled={busy}>{busy ? "שומר…" : "שמירת סיסמה"}</Button>
      </form> : <p className="text-muted-foreground">יש לפתוח את הקישור שקיבלתם באימייל. אם פג תוקפו, בקשו קישור חדש.</p>}
      <Button variant="link" asChild><Link to="/auth">חזרה להתחברות</Link></Button>
      </div>
    </div>
  );
}
