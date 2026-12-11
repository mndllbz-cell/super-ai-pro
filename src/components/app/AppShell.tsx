import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Menu, Plus, MessageSquare, Wand2, User, LogOut, Trash2, History } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { conversationsQuery, profileQuery } from "@/lib/chat-queries";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { TopControls } from "./TopControls";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function SidebarBody({ activeId, onNavigate }: { activeId?: string | undefined; onNavigate?: () => void }) {
  const { t, dir } = useLanguage();
  const { data: convs = [] } = useQuery(conversationsQuery());
  const { data: profile } = useQuery(profileQuery());
  const qc = useQueryClient();
  const navigate = useNavigate();

  async function remove(id: string) {
    const { error } = await supabase.from("conversations").delete().eq("id", id);
    if (error) { toast.error("המחיקה נכשלה"); return; }
    qc.invalidateQueries({ queryKey: ["conversations"] });
    if (id === activeId) navigate({ to: "/chat", search: {} });
  }

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="flex h-full flex-col gap-3 p-3 select-none">
      <div className="flex items-center justify-between gap-2 px-2 py-2">
        <Logo />
        {profile?.isAdmin && <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary">מנהל מערכת 👑</span>}
      </div>
      <Button asChild className="justify-start bg-gold text-primary-foreground hover:opacity-90 transition-colors" onClick={onNavigate}>
        <Link to="/chat" search={{}}>
          <Plus className="size-4" /> {t.newChat}
        </Link>
      </Button>
      <nav className="grid gap-1 text-sm">
        <Link
          to="/create"
          onClick={onNavigate}
          className={cn("flex items-center gap-2 rounded-lg px-3 py-2 text-start hover:bg-sidebar-accent transition-colors", "active:bg-sidebar-accent")}
        >
          <Wand2 className="size-4 text-primary" /> {t.createStudio}
        </Link>
        <Link
          to="/account"
          onClick={onNavigate}
          className={cn("flex items-center gap-2 rounded-lg px-3 py-2 text-start hover:bg-sidebar-accent transition-colors", "active:bg-sidebar-accent")}
        >
          <User className="size-4 text-primary" /> {t.accountAndPlan}
        </Link>
      </nav>
      <div className="mt-2 px-3 text-xs font-medium text-muted-foreground">{t.chatHistory}</div>
      <div className="-mx-1 flex-1 overflow-y-auto px-1">
        {convs.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">{t.noChatsYet}</p>}
        {convs.map((c) => (
          <div
            key={c.id}
            className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center rounded-lg ${c.id === activeId ? "bg-sidebar-accent" : "hover:bg-sidebar-accent/60"}`}
          >
            <Link
              to="/chat"
              search={{ c: c.id }}
              onClick={onNavigate}
              className="flex min-w-0 items-center gap-2 px-3 py-2 text-sm text-start"
            >
              <MessageSquare className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">{c.title}</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              title={t.deleteChat}
              aria-label={t.deleteChat}
              onClick={() => remove(c.id)}
              className="p-2 text-muted-foreground opacity-60 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-3 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="justify-start w-full text-start text-muted-foreground transition-colors"
          onClick={signOut}
        >
          <LogOut className="size-4" /> {t.signOut}
        </Button>
      </div>
    </div>
  );
}

export function AppShell({ children, activeId, title, clean = false }: { children: ReactNode; activeId?: string | undefined; title?: string; clean?: boolean }) {
  const [open, setOpen] = useState(false);
  const { data: currentProfile } = useQuery(profileQuery());
  const { t } = useLanguage();

  const adminBadge = currentProfile?.isAdmin && (
    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary">
      מנהל מערכת 👑
    </span>
  );

  if (clean) {
    return (
      <div className="flex h-dvh flex-col bg-aura">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="right" className="w-72 bg-sidebar p-0">
            <SheetTitle className="sr-only">{t.historyAndMenu}</SheetTitle>
            <SidebarBody activeId={activeId} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <Link to="/chat" search={{}} aria-label="SUPER AI — שיחה חדשה">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            {adminBadge}
            <TopControls onOpenMenu={() => setOpen(true)} />
            <Button asChild variant="ghost" size="icon" title={t.newChat} aria-label={t.newChat}>
              <Link to="/chat" search={{}}>
                <Plus />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" title={t.historyAndMenu} aria-label={t.historyAndMenu} onClick={() => setOpen(true)}>
              <History />
            </Button>
          </div>
        </header>
        {children}
      </div>
    );
  }

  return (
    <div className="flex h-dvh bg-background">
      <aside className="hidden w-72 shrink-0 border-l border-sidebar-border bg-sidebar md:block select-none">
        <SidebarBody activeId={activeId} />
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72 bg-sidebar p-0">
          <SheetTitle className="sr-only">{t.menu}</SheetTitle>
          <SidebarBody activeId={activeId} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-aura">
        <header className="flex items-center justify-between border-b border-border px-3 py-2 lg:px-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="md:hidden" aria-label={t.menu} onClick={() => setOpen(true)}>
              <Menu />
            </Button>
            <span className="truncate text-sm font-medium">{title ?? "SUPER AI"}</span>
          </div>
          <div className="flex items-center gap-2">
            {adminBadge}
            <TopControls onOpenMenu={() => setOpen(true)} />
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
