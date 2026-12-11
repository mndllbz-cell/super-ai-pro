import { Globe, Moon, Sun, Menu, Plus, History } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LANGUAGES, useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function LanguageSelect() {
  const { t, lang, setLang } = useLanguage();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" title={t.languageLabel}>
          <Globe className="size-4" />
          <span className="hidden text-xs sm:inline">{LANGUAGES.find((l) => l.code === lang)?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem className="text-xs font-medium text-muted-foreground px-3 py-2">{t.languageLabel}</DropdownMenuItem>
        {LANGUAGES.map((item) => (
          <DropdownMenuItem
            key={item.code}
            onClick={() => setLang(item.code)}
            className={cn(item.code === lang ? "bg-accent" : "", "text-xs")}
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={theme === "dark" ? "Light mode" : "Dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

export function MenuButton({ onClick }: { onClick: () => void }) {
  const { t } = useLanguage();
  return (
    <Button variant="ghost" size="icon" onClick={onClick} aria-label={t.menu} title={t.menu}>
      <Menu className="size-4" />
    </Button>
  );
}

export function TopControls({ onOpenMenu }: { onOpenMenu?: () => void } = {}) {
  return (
    <div className="flex items-center gap-1">
      {onOpenMenu && <MenuButton onClick={onOpenMenu} />}
      <LanguageSelect />
      <ThemeToggle />
    </div>
  );
}
