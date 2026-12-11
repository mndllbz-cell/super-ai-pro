//#region node_modules/.nitro/vite/services/ssr/assets/plans-rLs6Pf4F.js
var PLANS = {
	free: {
		name: "Free",
		dailyMessages: 20,
		advancedUses: 3,
		price: "חינם",
		features: [
			"20 הודעות ביום",
			"3 שימושים בכלי היצירה המתקדמים ביום",
			"ניתוח תמונות ומסמכים"
		]
	},
	pro: {
		name: "PRO",
		dailyMessages: 1e3,
		advancedUses: 100,
		price: "49 ₪",
		features: [
			"מכסות מורחבות לצ'אט ולכלי היצירה",
			"יצירת תמונות ותצוגת אתרים ומשחקים",
			"השארת פרטים לרכישה — ללא חיוב באתר"
		]
	},
	vip: {
		name: "VIP",
		dailyMessages: 5e3,
		advancedUses: 500,
		price: "99 ₪",
		features: [
			"מכסות VIP נרחבות",
			"כל כלי היצירה המחוברים",
			"השארת פרטים לרכישה — ללא חיוב באתר"
		]
	}
};
function planOf(value) {
	if (value === "vip") return "vip";
	if (value === "pro" || value === "premium") return "pro";
	return "free";
}
/** Admins have unlimited messages; other plans use their daily allowance. */
function canSendMessage(plan, sentToday, isAdmin = false) {
	return isAdmin || sentToday < PLANS[plan].dailyMessages;
}
/** Admins have unlimited advanced generations; other plans use their daily allowance. */
function canUseAdvancedTool(plan, usedToday, isAdmin = false) {
	return isAdmin || usedToday < PLANS[plan].advancedUses;
}
//#endregion
export { planOf as i, canSendMessage as n, canUseAdvancedTool as r, PLANS as t };
