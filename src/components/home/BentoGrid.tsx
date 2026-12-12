import React from "react";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sparkles, MessageSquare, Shield, Layers, User, ArrowLeft, Calendar } from "lucide-react";

export function BentoGrid() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 overflow-x-hidden">
      <header className="bg-white/95 backdrop-blur border-b border-blue-200/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Sparkles className="size-5 text-blue-600" />
              <Sparkles className="absolute -top-0.5 -left-0.5 size-3.5 text-blue-400" />
            </div>
            <span className="text-xl font-display font-bold text-blue-900 tracking-tight">SUPER AI</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-blue-600 font-medium">20 הודעות נותרו היום</span>
            <Button variant="ghost" size="icon" aria-label="התחברות" className="rounded-full bg-blue-50 hover:bg-blue-100 p-1.5">
              <User className="size-4.5 text-blue-500" />
            </Button>
            <Button variant="outline" size="sm" className="px-4 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded">הרשמה בחינם</Button>
          </div>
        </div>
      </header>
      <main className="pt-7 pb-6 max-w-4xl mx-auto px-4 text-center">
        <span className="inline-block bg-blue-100 text-blue-600 text-xs font-medium uppercase tracking-wider px-3 py-1 rounded mb-4">פלטפורמת ה-AI והיצירה של 2027</span>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-tight mb-3">יוצרים, בונים ומתקדמים עם בינה מלאכותית</h1>
        <p className="text-slate-600 text-lg leading-relaxed">אתרים, משחקים, אפליקציות ועלונים - מרעיון למוצר חי תוך שניות, בלי ידע בקוד.</p>
      </main>
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="relative group border border-blue-400/30 rounded-3xl p-7 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="absolute -top-2 -right-2 flex items-center gap-2 bg-white/80 rounded-full px-2.5 py-1.5">
                <Sparkles className="size-3.5 text-blue-400" />
                <span className="text-xs font-medium text-blue-500">פעיל עכשיו</span>
              </div>
              <div className="relative z-10">
                <MessageSquare className="size-5 text-white opacity-90 mb-4 block" />
                <h2 className="text-2xl font-display font-bold text-white mb-3">צ'אט AI וסטודיו היצירה</h2>
                <p className="text-white/90 text-lg leading-relaxed mb-6">שיחה חכמה, בניית אתרים, משחקים, אפליקציות ועיצוב עלונים במקום אחד</p>
                <Button type="button" className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-6 py-3 rounded-2xl shadow-md inline-flex items-center gap-2" onClick={() => window.location.href = "/chat"}>
                  כניסה לצ'אט ולסטודיו <ArrowLeft className="size-4" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              <div className="bg-white rounded-3xl p-6 shadow-md border border-blue-100 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-cyan-50 text-cyan-600 rounded-2xl p-2">
                    <Shield className="size-4.5 text-cyan-600" />
                  </div>
                  <span className="text-xs bg-cyan-100 text-cyan-700 px-1.5 py-0.5 rounded capitalize">בקרוב</span>
                </div>
                <h3 className="text-slate-900 font-bold text-xl mb-2">מגן המשפחה</h3>
                <p className="text-slate-600 text-sm leading-relaxed">הגנה, סינון ובקרה דיגיטלית חכמה למשפחה</p>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-md border border-blue-100 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-blue-50 text-blue-600 rounded-2xl p-2">
                    <Layers className="size-4.5 text-blue-600" />
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded capitalize">בקרוב</span>
                </div>
                <h3 className="text-slate-900 font-bold text-xl mb-2">כלים חכמים נוספים</h3>
                <p className="text-slate-600 text-sm leading-relaxed">פתרונות וכלים מתקדמים נוספים בפיתוח</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white/95 rounded-3xl p-6 shadow-md border border-blue-100 flex flex-col justify-between">
              <h3 className="text-slate-700 font-medium mb-4">למה ליצור דווקא כאן?</h3>
              <div className="space-y-2">
                <span className="flex items-start gap-2 text-slate-600">
                  <Calendar className="size-4.5 shrink-0 mt-0.5" />
                  <span>פרסום בלחיצה אחת - בלי הגדרות מסובכות</span>
                </span>
                <span className="flex items-start gap-2 text-slate-600">
                  <Sparkles className="size-4.5 shrink-0 mt-0.5" />
                  <span>הכל כלול - אתרים, משחקים, עלונים ו-AI</span>
                </span>
                <span className="flex items-start gap-2 text-slate-600">
                  <User className="size-4.5 shrink-0 mt-0.5" />
                  <span>עברית מלאה ומותאמת אישית</span>
                </span>
              </div>
              <div className="mt-3 p-2 bg-green-50 rounded border border-green-200 text-center">
                <span className="text-green-600 font-medium">המערכת פעילה ומוכנה ליצירה</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}