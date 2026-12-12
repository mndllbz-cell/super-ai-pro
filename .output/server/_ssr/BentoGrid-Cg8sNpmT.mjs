import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-CMvTnoYC.mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { P as MessageSquare, V as Layers, c as User, dt as Calendar, g as Shield, gt as ArrowLeft, m as Sparkles } from "../_libs/lucide-react.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function BentoGrid() {
	const { t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 overflow-x-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "bg-white/95 backdrop-blur border-b border-blue-200/80 sticky top-0 z-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-7xl mx-auto px-4 flex items-center justify-between h-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "absolute -top-0.5 -left-0.5 size-3.5 text-blue-400" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl font-display font-bold text-blue-900 tracking-tight",
							children: "SUPER AI"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-blue-600 font-medium",
								children: "20 הודעות נותרו היום"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": "התחברות",
								className: "rounded-full bg-blue-50 hover:bg-blue-100 p-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-4.5 text-blue-500" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								className: "px-4 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded",
								children: "הרשמה בחינם"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "pt-7 pb-6 max-w-4xl mx-auto px-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block bg-blue-100 text-blue-600 text-xs font-medium uppercase tracking-wider px-3 py-1 rounded mb-4",
						children: "פלטפורמת ה-AI והיצירה של 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl md:text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-tight mb-3",
						children: "יוצרים, בונים ומתקדמים עם בינה מלאכותית"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-slate-600 text-lg leading-relaxed",
						children: "אתרים, משחקים, אפליקציות ועלונים - מרעיון למוצר חי תוך שניות, בלי ידע בקוד."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-6xl mx-auto px-4 pb-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-8 space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative group border border-blue-400/30 rounded-3xl p-7 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute -top-2 -right-2 flex items-center gap-2 bg-white/80 rounded-full px-2.5 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-blue-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-blue-500",
									children: "פעיל עכשיו"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-5 text-white opacity-90 mb-4 block" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-2xl font-display font-bold text-white mb-3",
										children: "צ'אט AI וסטודיו היצירה"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-white/90 text-lg leading-relaxed mb-6",
										children: "שיחה חכמה, בניית אתרים, משחקים, אפליקציות ועיצוב עלונים במקום אחד"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										className: "bg-white text-blue-700 hover:bg-blue-50 font-bold px-6 py-3 rounded-2xl shadow-md inline-flex items-center gap-2",
										onClick: () => window.location.href = "/chat",
										children: ["כניסה לצ'אט ולסטודיו ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" })]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-3xl p-6 shadow-md border border-blue-100 flex flex-col justify-between",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-cyan-50 text-cyan-600 rounded-2xl p-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4.5 text-cyan-600" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs bg-cyan-100 text-cyan-700 px-1.5 py-0.5 rounded capitalize",
											children: "בקרוב"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-slate-900 font-bold text-xl mb-2",
										children: "מגן המשפחה"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-600 text-sm leading-relaxed",
										children: "הגנה, סינון ובקרה דיגיטלית חכמה למשפחה"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-3xl p-6 shadow-md border border-blue-100 flex flex-col justify-between",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-blue-50 text-blue-600 rounded-2xl p-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-4.5 text-blue-600" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded capitalize",
											children: "בקרוב"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-slate-900 font-bold text-xl mb-2",
										children: "כלים חכמים נוספים"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-600 text-sm leading-relaxed",
										children: "פתרונות וכלים מתקדמים נוספים בפיתוח"
									})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-4 space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/95 rounded-3xl p-6 shadow-md border border-blue-100 flex flex-col justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-slate-700 font-medium mb-4",
									children: "למה ליצור דווקא כאן?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-start gap-2 text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-4.5 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "פרסום בלחיצה אחת - בלי הגדרות מסובכות" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-start gap-2 text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4.5 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "הכל כלול - אתרים, משחקים, עלונים ו-AI" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-start gap-2 text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-4.5 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "עברית מלאה ומותאמת אישית" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 p-2 bg-green-50 rounded border border-green-200 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-green-600 font-medium",
										children: "המערכת פעילה ומוכנה ליצירה"
									})
								})
							]
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { BentoGrid as t };
