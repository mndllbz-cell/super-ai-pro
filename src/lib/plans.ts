export type PlanId = "free" | "pro" | "vip";

export const PLANS: Record<PlanId, { name: string; dailyMessages: number; advancedUses: number; price: string; features: string[] }> = {
  free: {
    name: "Free",
    dailyMessages: 20,
    advancedUses: 3,
    price: "חינם",
    features: ["20 הודעות ביום", "3 שימושים בכלי היצירה המתקדמים ביום", "ניתוח תמונות ומסמכים"],
  },
  pro: {
    name: "PRO",
    dailyMessages: 1000,
    advancedUses: 100,
    price: "49 ₪",
    features: ["מכסות מורחבות לצ'אט ולכלי היצירה", "יצירת תמונות ותצוגת אתרים ומשחקים", "השארת פרטים לרכישה — ללא חיוב באתר"],
  },
  vip: {
    name: "VIP",
    dailyMessages: 5000,
    advancedUses: 500,
    price: "99 ₪",
    features: ["מכסות VIP נרחבות", "כל כלי היצירה המחוברים", "השארת פרטים לרכישה — ללא חיוב באתר"],
  },
};

export function planOf(value: string | null | undefined): PlanId {
  if (value === "vip") return "vip";
  if (value === "pro" || value === "premium") return "pro";
  return "free";
}

/** Admins have unlimited messages; other plans use their daily allowance. */
export function canSendMessage(plan: PlanId, sentToday: number, isAdmin = false): boolean {
  return isAdmin || sentToday < PLANS[plan].dailyMessages;
}

/** Admins have unlimited advanced generations; other plans use their daily allowance. */
export function canUseAdvancedTool(plan: PlanId, usedToday: number, isAdmin = false): boolean {
  return isAdmin || usedToday < PLANS[plan].advancedUses;
}
