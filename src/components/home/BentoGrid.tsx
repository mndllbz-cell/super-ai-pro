import React from "react";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CalendarCheck2, Folder, ImageIcon, Zap } from "lucide-react";

export function BentoGrid() {
  const { t } = useLanguage();

  const cubes = [
    {
      id: "chat",
      title: t.chatCubes,
      description: t.chatCubesDesc,
      icon: Zap,
      color: "primary",
      onClick: () => window.location.href = "/chat",
    },
    {
      id: "studio",
      title: t.studioCubes,
      description: t.studioCubesDesc,
      icon: Folder,
      color: "secondary",
      onClick: () => window.location.href = "/studio",
    },
    {
      id: "image",
      title: t.imageCubes,
      description: t.imageCubesDesc,
      icon: ImageIcon,
      color: "accent",
      onClick: () => window.location.href = "/image",
    },
    {
      id: "quick",
      title: t.quickCubes,
      description: t.quickCubesDesc,
      icon: Zap,
      color: "primary",
      onClick: () => window.location.href = "/quick-actions",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/80 backdrop-blur px-4 py-6 flex items-center justify-center rtl:pr-6">
        <h1 className="text-3xl font-display font-bold tracking-tight rtl:text-right">{t.homeTitle}</h1>
      </header>

      <main className="p-4 rtl:pr-6 rtl:pl-0">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cubes.map((cube) => (
            <div
              key={cube.id}
              className="group rounded-2xl bg-card/95 border border-border p-5 shadow-sm transition-all hover:border-primary/40 hover:bg-card/98 cursor-pointer rtl:text-right"
              onClick={cube.onClick}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors group-hover:bg-primary/10" style={{ color: cube.color }}>
                <cube.icon className="size-5" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-1">{cube.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cube.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}