import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/app/Logo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { TopControls } from "@/components/app/TopControls";
import { useLanguage } from "@/lib/i18n";
import { Plus, History, LogOut, Wand2, User } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "התחברות — SUPER AI" },
      { name: "description", content: "התחברו או הירשמו ל-SUPER AI." },
      { property: "og:title", content: "התחברות — SUPER AI" },
      { property: "og:description", content: "התחברו או הירשמו ל-SUPER AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const GoogleG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [reset, setReset] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { t } = useLanguage();
  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        if (data.user) void navigate({ to: "/chat" });
      } catch {
        // Supabase not configured or no session — stay on the auth page
      }
    })();
  }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    if (reset) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/reset-password" });
      setBusy(false);
      if (error) { toast.error("לא ניתן לשלוח קישור כרגע. נסו שוב מאוחר יותר."); return; }
      toast.success("אם קיים חשבון בכתובת זו, נשלח קישור לאיפוס הסיסמה.");
      return;
    }
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) { toast.error("ההתחברות נכשלה. בדקו את האימייל והסיסמה."); return; }
      navigate({ to: "/chat" });
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin },
      });
      setBusy(false);
      if (error) { toast.error("ההרשמה נכשלה. בדקו את הפרטים ונסו שוב."); return; }
      setSent(true);
    }
  }

  async function social(provider: "google" | "lovable") {
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (result.error) { toast.error("ההתחברות נכשלה, נסו שוב."); return; }
    if (result.redirected) return;
    navigate({ to: "/chat" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-aura px-4">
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
      <div className="w-full max-w-sm rounded-3xl border border-border bg-card/80 p-7 shadow-gold backdrop-blur">
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="flex justify-center"><Logo /></Link>
          <TopControls onOpenMenu={() => setSidebarOpen(true)} />
        </div>
        {sent ? (
          <p className="text-center text-muted-foreground">
            שלחנו אליכם אימייל לאישור החשבון. לחצו על הקישור שבו כדי להתחבר.
          </p>
        ) : (
          <>
            <h1 className="mb-5 text-center font-display text-2xl font-bold">
              {reset ? "איפוס סיסמה" : mode === "in" ? "ברוכים השבים" : "יצירת חשבון"}
            </h1>
            <Button asChild size="lg" className="h-16 w-full rounded-2xl bg-gold text-lg font-bold text-primary-foreground shadow-gold hover:opacity-90">
              <Link to="/guest">התנסות ללא הרשמה <ArrowLeft className="size-5" /></Link>
            </Button>
            <p className="text-center text-sm text-muted-foreground">כניסה מיידית לצ'אט · בלי פרטים · בלי סיסמה</p>
            <div className="my-2 flex items-center gap-3 text-xs text-muted-foreground">
              <div className="h-px flex-1 bg-border" /> או באמצעות חשבון <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button type="button" variant="outline" onClick={() => social("google")}>
                <GoogleG /> המשך עם Google
              </Button>
              <Button type="button" variant="outline" onClick={() => social("lovable")}>
                <LovableMark /> המשך עם Lovable
              </Button>
            </div>
            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <div className="h-px flex-1 bg-border" /> או באימייל <div className="h-px flex-1 bg-border" />
            </div>
            <form onSubmit={submit} className="grid gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor="email">אימייל</Label>
                <Input id="email" type="email" dir="ltr" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              {!reset && <div className="grid gap-1.5">
                <Label htmlFor="password">סיסמה</Label>
                <Input id="password" type="password" dir="ltr" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>}
              <Button type="submit" disabled={busy} className="bg-gold text-primary-foreground">
                {busy ? "רגע…" : reset ? "שליחת קישור איפוס" : mode === "in" ? "התחברות" : "הרשמה"}
              </Button>
            </form>
            <Button variant="link" className="mt-2 w-full" onClick={() => setReset(!reset)}>
              {reset ? "חזרה להתחברות" : "שכחתם את הסיסמה?"}
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="mt-4 w-full text-center text-sm text-muted-foreground hover:text-foreground"
              onClick={() => { setReset(false); setMode(mode === "in" ? "up" : "in"); }}
            >
              {mode === "in" ? "אין לכם חשבון? הירשמו" : "כבר רשומים? התחברו"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
