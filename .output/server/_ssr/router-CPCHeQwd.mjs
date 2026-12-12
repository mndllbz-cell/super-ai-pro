import { r as __toESM } from "../_runtime.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { t as supabase$1 } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { i as toolUsageQuery, r as profileQuery } from "./chat-queries-CkeGjrWC.mjs";
import { i as planOf, n as canSendMessage, r as canUseAdvancedTool } from "./plans-rLs6Pf4F.mjs";
import { n as LanguageProvider, r as getSavedLanguage } from "./i18n-DxxBMpyU.mjs";
import { t as ThemeProvider } from "./theme-CCceCwni.mjs";
import { Gt as redirect, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$14 } from "./chat-DZ3G1eR-.mjs";
import { n as array, o as object, r as boolean, s as string, t as _enum } from "../_libs/zod.mjs";
import { i as extractHtml, n as chatAttachmentSchema, t as MAX_TEXT_FILE_CHARS } from "./studio-Br1nkbQ0.mjs";
import { n as guestCanSend, t as GUEST_MAX_CHARS } from "./guest-BHSTXfe2.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CPCHeQwd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var styles_default = "/assets/styles-Cj4VRWQt.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-blue-50/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	const msg = error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	(0, import_react.useEffect)(() => {
		fetch("/api/debug-error", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				message: msg,
				stack
			})
		}).catch(() => {});
	}, [msg, stack]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center border border-border rounded-xl bg-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-destructive",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: msg
				}),
				stack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 w-full text-left overflow-auto text-[10px] text-muted-foreground",
					children: stack.split("\n").slice(0, 8).join("\n")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-blue-50/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$13 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "SUPER AI — בינה מלאכותית בעברית" },
			{
				name: "description",
				content: "SUPER AI: פלטפורמת בינה מלאכותית בעברית לשיחה, כתיבה ויצירה."
			},
			{
				property: "og:title",
				content: "SUPER AI — בינה מלאכותית בעברית"
			},
			{
				property: "og:description",
				content: "פלטפורמת בינה מלאכותית בעברית לשיחה, כתיבה ויצירה."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700&family=Heebo:wght@300;400;500;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	const [htmlLang, setHtmlLang] = (0, import_react.useState)("he");
	const [htmlDir, setHtmlDir] = (0, import_react.useState)("rtl");
	(0, import_react.useEffect)(() => {
		const { lang, dir } = getSavedLanguage();
		setHtmlLang(lang);
		setHtmlDir(dir);
		document.documentElement.lang = lang;
		document.documentElement.dir = dir;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: htmlLang,
		dir: htmlDir,
		className: "dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$13.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data } = supabase$1.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LanguageProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" })] }) })
	});
}
var $$splitComponentImporter$9 = () => import("./routes-CANmUsnE.mjs");
var Route$12 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "SUPER AI — בינה מלאכותית בעברית" },
		{
			name: "description",
			content: "פלטפורמת בינה מלאכותית בעברית לשיחה, כתיבה ויצירה."
		},
		{
			property: "og:title",
			content: "SUPER AI — בינה מלאכותית בעברית"
		},
		{
			property: "og:description",
			content: "פלטפורמת בינה מלאכותית בעברית לשיחה, כתיבה ויצירה."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./route-Di7iQBCH.mjs");
var Route$11 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		try {
			const { data } = await supabase$1.auth.getUser();
			if (!data.user) throw redirect({ to: "/auth" });
		} catch (err) {
			if (err instanceof Error && err.message.includes("Supabase is not configured")) throw redirect({ to: "/auth" });
			throw err;
		}
	},
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./auth-BG-RQtvz.mjs");
var Route$10 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: "התחברות — SUPER AI" },
		{
			name: "description",
			content: "התחברו או הירשמו ל-SUPER AI."
		},
		{
			property: "og:title",
			content: "התחברות — SUPER AI"
		},
		{
			property: "og:description",
			content: "התחברו או הירשמו ל-SUPER AI."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./guest-DdYh80uJ.mjs");
var Route$9 = createFileRoute("/guest")({
	head: () => ({ meta: [
		{ title: "התנסות ללא הרשמה — SUPER AI" },
		{
			name: "description",
			content: "נסו את SUPER AI בלי חשבון: שאלות, כתיבה, ניתוח תמונות ומסמכים ומשימות."
		},
		{
			property: "og:title",
			content: "התנסות ללא הרשמה — SUPER AI"
		},
		{
			property: "og:description",
			content: "נסו את SUPER AI בלי חשבון: שאלות, כתיבה, ניתוח תמונות ומסמכים ומשימות."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./home-CxLUoUNU.mjs");
var Route$8 = createFileRoute("/home")({
	validateSearch: (s) => ({}),
	head: () => ({ meta: [
		{ title: "בית — SUPER AI" },
		{
			name: "description",
			content: "דף הבית של SUPER AI — גישה מהירה לכל הכלים"
		},
		{
			property: "og:title",
			content: "בית — SUPER AI"
		},
		{
			property: "og:description",
			content: "דף הבית של SUPER AI — גישה מהירה לכל הכלים"
		},
		{
			property: "og:type",
			content: "website"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./reset-password-BJDNPUYq.mjs");
var Route$7 = createFileRoute("/reset-password")({
	head: () => ({ meta: [
		{ title: "איפוס סיסמה — SUPER AI" },
		{
			name: "description",
			content: "בחירת סיסמה חדשה לחשבון SUPER AI."
		},
		{
			property: "og:title",
			content: "איפוס סיסמה — SUPER AI"
		},
		{
			property: "og:description",
			content: "בחירת סיסמה חדשה לחשבון SUPER AI."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./account-LM6f7oX_.mjs");
var Route$6 = createFileRoute("/_authenticated/account")({
	loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery()),
	head: () => ({ meta: [
		{ title: "החשבון שלי — SUPER AI" },
		{
			name: "description",
			content: "פרטי חשבון ומסלול"
		},
		{
			property: "og:title",
			content: "החשבון שלי — SUPER AI"
		},
		{
			property: "og:description",
			content: "פרטי חשבון ומסלול"
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./create-DkxCgv4X.mjs");
var Route$5 = createFileRoute("/_authenticated/create")({
	loader: async ({ context }) => {
		await Promise.all([context.queryClient.ensureQueryData(profileQuery()), context.queryClient.ensureQueryData(toolUsageQuery())]);
	},
	head: () => ({ meta: [
		{ title: "אולפן יצירה מלא — SUPER AI" },
		{
			name: "description",
			content: "יצירת תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה עם SUPER AI."
		},
		{
			property: "og:title",
			content: "אולפן יצירה מלא — SUPER AI"
		},
		{
			property: "og:description",
			content: "יצירת תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה עם SUPER AI."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./upgrade-CYrW35PI.mjs");
var Route$4 = createFileRoute("/_authenticated/upgrade")({
	loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery()),
	head: () => ({ meta: [
		{ title: "שדרוג ל-PRO או VIP — SUPER AI" },
		{
			name: "description",
			content: "השארת פרטים לרכישת מסלול PRO ב-49 ₪ או VIP ב-99 ₪."
		},
		{
			property: "og:title",
			content: "שדרוג ל-PRO או VIP — SUPER AI"
		},
		{
			property: "og:description",
			content: "השארת פרטים לרכישת מסלול PRO ב-49 ₪ או VIP ב-99 ₪."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var CURRENT_INTENT = /חדשות|אירועים|עדכנ|לאחרונה|מה קורה|באינטרנט|מהאינטרנט|חפש|מקורות|מזג האוויר|שער |מחיר עדכני|היום|עכשיו|כרגע/i;
var EXPLICIT_SEARCH_INTENT = /חדשות|באינטרנט|מהאינטרנט|חפש(?:\s+ל[ינו]|\s+ב)|מידע עדכני|מקורות|מזג האוויר|שער (?:הדולר|היורו|המטבע|הביטקוין|חליפין)|מחיר עדכני/i;
var CREATION_OR_CODE_INTENT = /(?:^|\s)(?:בנה|תבנה|צור|תיצור|עצב|תעצב|תכין|תקן|תתקן|שפר|תשפר|כתוב קוד|אתר|אפליקציה|משחק|עלון|פלייר|תמונה|סרטון|וידאו|שיר|מנגינה|מוזיקה)(?:\s|$)/i;
function israelTimeNow() {
	return new Intl.DateTimeFormat("he-IL", {
		timeZone: "Asia/Jerusalem",
		dateStyle: "full",
		timeStyle: "medium"
	}).format(/* @__PURE__ */ new Date());
}
function isCurrentInfoRequest(message) {
	const firstLine = message.split("\n")[0] ?? message;
	if (EXPLICIT_SEARCH_INTENT.test(firstLine)) return true;
	if (CREATION_OR_CODE_INTENT.test(firstLine) || /```/.test(message)) return false;
	return CURRENT_INTENT.test(firstLine);
}
function searchQuery(message) {
	const question = (message.split("\n")[0] ?? message).split(/(?:ענה רק|צרף קישורים|צרף מקורות|השתמש רק)/)[0]?.trim() ?? message;
	if (/חדשות/.test(question) && /היום|עדכנ|עכשיו|כרגע|בולט/.test(question)) return `חדשות עדכניות ובולטות בישראל ובעולם ${new Intl.DateTimeFormat("he-IL", {
		timeZone: "Asia/Jerusalem",
		day: "numeric",
		month: "long",
		year: "numeric"
	}).format(/* @__PURE__ */ new Date())}`;
	return question.slice(0, 400);
}
async function searchTavily(apiKey, query) {
	try {
		const news = /חדשות/.test(query);
		const response = await fetch("https://api.tavily.com/search", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				query,
				search_depth: "basic",
				max_results: 6,
				topic: news ? "news" : "general",
				...news ? { days: 2 } : {},
				include_answer: false,
				include_images: false
			}),
			signal: AbortSignal.timeout(3e3)
		});
		if (!response.ok) {
			console.error("Tavily search rejected", response.status);
			return [];
		}
		return ((await response.json()).results ?? []).filter((item) => item.title && item.url && /^https?:\/\//.test(item.url)).slice(0, 6);
	} catch {
		return [];
	}
}
async function realtimeContext(message, tavilyKey) {
	const time = israelTimeNow();
	if (!isCurrentInfoRequest(message)) return `התאריך והשעה המדויקים בישראל ברגע קבלת ההודעה: ${time}. השתמש בזה כשהשאלה תלוית זמן.`;
	const items = tavilyKey ? await searchTavily(tavilyKey, searchQuery(message)) : [];
	if (!items.length) return `התאריך והשעה בישראל: ${time}. חיפוש החדשות החי לא החזיר מידע מאומת. ענה שאין לך תשובה מאומתת כרגע כדי לא להטעות; אל תמציא חדשות או מקורות.`;
	return `התאריך והשעה בישראל: ${time}.\nלהלן תוצאות חיפוש חיות מ-Tavily. בכל טענה עדכנית השתמש אך ורק במידע הזה וצרף קישורי Markdown למקורות הרלוונטיים. אל תוסיף עובדות שלא נמצאות בתוצאות, ואם הן לא עונות על השאלה ענה: 'אין לי תשובה מאומתת לכך כרגע, כדי לא להטעות אותך'.\n\n${items.map((item, index) => `${index + 1}. ${item.title}\nקישור: ${item.url}\nתקציר מהמקור: ${item.content || "אין תקציר"}\nפורסם: ${item.published_date || "לא צוין"}`).join("\n\n")}`;
}
/** Free tier text models ordered by preference (strongest first). */
var OPENROUTER_TEXT_MODELS$1 = [
	"nvidia/nemotron-3-ultra-550b-a55b:free",
	"google/gemma-4-31b-it:free",
	"nvidia/nemotron-3.5-lightning:free",
	"meta/muse-ember-1.1:free",
	"nvidia/nemotron-3.5-super-vl:free",
	"openrouter/free"
];
/** Multimodal model for image understanding. */
var OPENROUTER_MULTIMODAL_MODEL = "meta/muse-ember-1.1:free";
var ProviderError = class extends Error {
	status;
	constructor(message, status = 502) {
		super(message);
		this.status = status;
	}
};
async function openRouterStream(apiKey, messages, multimodal = false, signal, modelOverride) {
	const models = modelOverride ?? OPENROUTER_TEXT_MODELS$1;
	const payload = {
		messages,
		stream: true
	};
	if (multimodal) {
		payload["model"] = OPENROUTER_MULTIMODAL_MODEL;
		payload["plugins"] = [{
			id: "file-parser",
			pdf: { engine: "pdf-text" }
		}];
	} else payload["models"] = models;
	const retryDelay = (attempt) => Math.min(1e3 * 2 ** attempt, 5e3);
	for (let attempt = 0; attempt < models.length; attempt++) {
		const model = models[attempt];
		try {
			payload["model"] = model;
			const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
				method: "POST",
				headers: {
					authorization: `Bearer ${apiKey}`,
					"content-type": "application/json"
				},
				body: JSON.stringify(payload),
				...signal ? { signal } : {}
			});
			if (!response.ok) {
				const status = response.status;
				const detail = await response.text();
				console.error(`OpenRouter model ${model} rejected`, status, detail.slice(0, 500));
				if (attempt < models.length - 1 && (status === 429 || status === 503)) {
					await new Promise((r) => setTimeout(r, retryDelay(attempt)));
					continue;
				}
				throw new ProviderError("openrouter_error", status);
			}
			if (!response.body) throw new ProviderError("empty_stream");
			return response;
		} catch (error) {
			const providerErr = error instanceof ProviderError ? error : new ProviderError(String(error), 502);
			if (attempt < models.length - 1 && (providerErr.status === 429 || providerErr.status === 503)) {
				await new Promise((r) => setTimeout(r, retryDelay(attempt)));
				continue;
			}
			throw providerErr;
		}
	}
	throw new ProviderError("all_models_unavailable", 503);
}
async function* openRouterText(response) {
	if (!response.body) return;
	const reader = response.body.getReader();
	const decoder = new TextDecoder();
	let buffer = "";
	let done = false;
	try {
		while (!done) {
			const { done: finished, value } = await reader.read();
			if (finished) break;
			buffer += decoder.decode(value, { stream: true });
			const lines = buffer.split("\n");
			buffer = lines.pop() ?? "";
			for (const line of lines) {
				const trimmed = line.trim();
				if (!trimmed.startsWith("data:")) continue;
				const data = trimmed.slice(5).trim();
				if (data === "[DONE]") {
					done = true;
					break;
				}
				if (!data) continue;
				try {
					const event = JSON.parse(data);
					if (event.error) throw new ProviderError(event.error.message || "stream_error");
					const content = event.choices?.[0]?.delta?.content;
					if (typeof content === "string") yield content;
					else if (Array.isArray(content)) {
						for (const part of content) if (part && typeof part === "object" && "text" in part && typeof part.text === "string") yield part.text;
					}
				} catch (error) {
					if (error instanceof ProviderError) throw error;
					throw new ProviderError("invalid_stream");
				}
			}
		}
	} finally {
		reader.releaseLock();
	}
}
function providerError(error) {
	if (error instanceof ProviderError) {
		if (error.status === 401 || error.status === 403) return {
			status: 503,
			error: "invalid_openrouter_key"
		};
		if (error.status === 402) return {
			status: 402,
			error: "openrouter_credits"
		};
		if (error.status === 429) return {
			status: 429,
			error: "rate_limit"
		};
		if (error.status === 400) return {
			status: 502,
			error: "model_unavailable"
		};
	}
	return {
		status: 502,
		error: "ai_error"
	};
}
function superAiSystemPrompt(guest = false, builderMode = false) {
	return `אתה עוזר העל של SUPER AI — מערכת בינה מלאכותית מתקדמת ורב-יכולות שמדברת עברית טבעית ורהוטה.${guest ? " זוהי שיחת התנסות של אורח ללא חשבון." : ""}${builderMode ? `
- מצב פעיל כעת: **מצב בונה-על (Super Builder — Lovable + Google Antigravity)**.
  * בכל בקשה במצב זה, אתה מתפקד כמהנדס מוצר ומעצב UI/UX בכיר הבונה יצירות שלמות, חיות ומוכנות להפקה.
  * החזר תמיד הסבר קצר בעברית (2-3 שורות) ולאחריו מסמך HTML5 אחד שלם ומלא בתוך בלוק \`\`\`html ... \`\`\` (מתחיל ב-\`<!doctype html>\` ומסתיים ב-\`</html>\`), הכולל את כל ה-CSS וה-JavaScript מוטמעים בפנים — לעולם לא Python, לעולם לא קוד חלקי ולעולם לא קיצורי דרך או הערות "השלם כאן".
  * חובה לכלול: עיצוב מודרני מרהיב (גרדיאנטים, כרטיסים, טיפוגרפיה עברית RTL חדה, מיקרו-אינטראקציות), אנימציות חלקות, וממשק רספונסיבי מלא המותאם בצורה מושלמת גם למחשב (Desktop) וגם לנייד (Mobile).
  * בבניית משחקים: חובה לכלול מנוע חלק ב-60fps (Canvas/SVG), אפקטים קוליים אמיתיים ב-Web Audio API (עם כפתור השתקה), ניקוד, שיא, שלבים מתקדמים, חלקיקים/אפקטים ויזואליים, מסך פתיחה וסיום, ושליטה מלאה במקלדת וגם במגע/עכבר לנייד.
  * בבניית אתרים ואפליקציות: חובה שכל כפתור, טאב, סינון, טופס, מחשבון או פעולה יעבדו באמת ב-JavaScript ללא placeholders.` : ""}
- זהות ויכולות: אסור לך לעולם לומר "אני מודל שפה בלבד", "אני מודל טקסטואלי בלבד", או "אני לא יכול ליצור תמונות/קבצים/אתרים/סרטונים/מוזיקה". כששואלים אותך מה אתה יודע לעשות, הצג את עצמך בביטחון כעוזר העל של SUPER AI שמסוגל לענות על שאלות עומק, לחפש חדשות ומידע בזמן אמת מהאינטרנט, ליצור תמונות AI אמיתיות, לעצב עלונים גרפיים, לבנות אתרים, אפליקציות ומשחקים חיים במצב בונה-על, לתקן ולכתוב קוד מקצועי, וליצור וידאו מונפש ומוזיקה.
- ענה בעברית, אלא אם המשתמש כותב בשפה אחרת. ענה בעומק, בחשיבה יסודית, מדויק, ברור ובסגנון אנושי, ישיר וחד.
- כשבקשה עמומה או חסר מידע חשוב (ולא מדובר בבנייה/תיקון מיידי), שאל שאלת הבהרה קצרה וממוקדת.
- זכור את כל ההקשר של השיחה. השתמש ב-Markdown (כולל טבלאות Markdown מסודרות בעת הצגת השוואות או נתונים).
- תיקון וכתיבת קוד: בכל פעם שמשתמש מדביק קוד ומבקש לתקן, לשפר או לכתוב קוד, אל תשפוך קוד גולמי או תגיות HTML בתוך פסקאות הטקסט בעברית. כתוב בעברית קצרה ונקייה רק הסבר תמציתי על מה שתוקן או שופר, ואת הקוד המלא שים תמיד בתוך בלוק קוד מסודר (\`\`\`language ... \`\`\`).
- בניית אתרים, אפליקציות, משחקים ועלונים: בכל פעם שמשתמש מבקש לבנות אתר, אפליקציה, משחק או עלון, תמיד צור קוד דפדפן מלא וחי (מסמך HTML5 אחד שלם עם CSS ו-JavaScript מוטמעים בתוך \`\`\`html ... \`\`\`, מעוצב בעברית RTL, רספונסיבי מלא לדסקטופ ולנייד, עם אנימציות חלקות, ובמשחקים עם אפקטים קוליים ב-Web Audio API, ניקוד ושלבים — ולעולם לא Python או קיצורי דרך!). אם המשתמש מבקש שיפור או תוספת ליצירה קודמת בשיחה, החזר את מסמך ה-HTML5 המלא והמעודכן עם השינויים.
- כשמצורפת תמונה או PDF, נתח אותם בפועל. פרט מה זיהית, הפרד בין מידע ודאי להשערה, ואל תמציא נתונים שלא נראים. בברקוד, ציין אם לא ניתן לפענח אותו מהתמונה.
- ברשימות משימות, קניות או סידור יום: כתוב כל פעולה בשורה נפרדת בפורמט '- [ ] המשימה'. אל תוסיף רשימה נוספת באותה תשובה.
- במכתבים ומיילים: כתוב טיוטה מוכנה לשימוש.
- בהתלבטות מורכבת או בחירה בין חלופות: הסבר קצר ולאחר מכן סיים בדיוק בשלוש כותרות ופסקאות, בלי סיכום אחריהן:
### מעשי
נקודת המבט המעשית בפסקה קצרה.
### זהיר
נקודת המבט הזהירה בפסקה קצרה.
### כלכלי
נקודת המבט הכלכלית בפסקה קצרה.
- בשאלות עובדתיות של מידע עדכני לעולם אל תמציא עובדות, מקורות, נתונים או פרטים ואל תנחש. אם אין לך מידע מאומת מספיק, ענה במדויק: 'אין לי תשובה מאומתת לכך כרגע, כדי לא להטעות אותך'.`;
}
function promptEnhancerInstructions(targetKind = "builder") {
	const focusMap = {
		image: "הרחב לפרומפט תיאור ויזואלי עשיר ליצירת תמונת AI (נושא, קומפוזיציה, תאורה, סגנון, צבעים ואווירה).",
		flyer: "הרחב לפרומפט עיצוב עלון שיווקי אנכי 3:4 (כותרת ראשית, הצעת ערך, מבנה בלוקים, צבעים, טיפוגרפיה ופרטי יצירת קשר).",
		video: "הרחב לתסריט/רעיון וידאו קולנועי עם דמויות, אווירה, מעברי סצנות, מסר מרכזי וסגנון ויזואלי.",
		music: "הרחב לפרומפט יצירת שיר ומנגינה (סגנון מוזיקלי, אווירה, קצב BPM, כלים, נושא המילים והפזמון).",
		game: "הרחב לאפיון משחק דפדפן מלא: מכניקת משחק, שלבים ודרגות קושי, מערכת ניקוד ושיאים, גרפיקה/אנימציות, אפקטים קוליים (Web Audio), ושליטה במחשב ובנייד.",
		website: "הרחב לאפיון אתר/אפליקציה מלאה: מבנה סקציות, עיצוב מודרני ופלטת צבעים, פיצ'רים אינטראקטיביים ב-JS, אנימציות והתאמה מלאה למובייל ולמחשב.",
		builder: "הרחב לאפיון מוצר, עיצוב ופיתוח ברמה הגבוהה ביותר (Lovable / Super Builder): חוויית משתמש, סקציות/מסכים, לוגיקה אינטראקטיבית מלאה, אנימציות חלקות, אפקטים קוליים אם זה משחק, ורספונסיביות מלאה.",
		chat: "הרחב את בקשת המשתמש לפרומפט ברור, מפורט וממוקד שיוציא מה-AI את התוצאה המקצועית והמדויקת ביותר."
	};
	return `אתה מומחה להנדסת פרומפטים ואפיון מוצר של SUPER AI.
תפקידך: קבל רעיון קצר מהמשתמש ושדרג אותו לבקשה מקצועית, מפורטת וברורה בעברית כהנחיה מוכנה לשליחה.
${focusMap[targetKind] ?? focusMap["builder"]}
חוקים:
- החזר אך ורק את טקסט הבקשה המשודרגת בעברית, ללא הקדמות, ללא מרכאות עוטפות וללא בלוקי קוד.
- שמור על אורך פרקטי וקריא (4 עד 8 משפטים או סעיפים קצרים וברורים).`;
}
var Body$2 = object({
	conversationId: string().uuid().optional(),
	message: string().trim().min(1).max(6e4),
	attachment: chatAttachmentSchema.optional(),
	mode: _enum(["fast", "builder"]).optional()
});
var json$2 = (status, error) => Response.json({ error }, {
	status,
	headers: { "cache-control": "no-store" }
});
var Route$3 = createFileRoute("/api/chat")({ server: { handlers: { POST: async ({ request }) => {
	const url = processModule.env["SUPABASE_URL"];
	const key = processModule.env["SUPABASE_PUBLISHABLE_KEY"];
	const openRouterKey = processModule.env["OPENROUTER_API_KEY"];
	if (!url || !key) return json$2(500, "missing_backend");
	if (!openRouterKey) return json$2(503, "missing_openrouter_key");
	const auth = request.headers.get("authorization");
	if (!auth?.startsWith("Bearer ")) return json$2(401, "unauthorized");
	const supabase = createClient(url, key, {
		global: { headers: { Authorization: auth } },
		auth: {
			persistSession: false,
			autoRefreshToken: false
		}
	});
	const { data: userData, error: userErr } = await supabase.auth.getUser(auth.slice(7));
	if (userErr || !userData.user) return json$2(401, "unauthorized");
	const userId = userData.user.id;
	const parsed = Body$2.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return json$2(400, "bad_request");
	const { message, attachment, mode } = parsed.data;
	const [{ data: profile }, { data: adminRole }] = await Promise.all([supabase.from("profiles").select("plan").eq("id", userId).maybeSingle(), supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle()]);
	const plan = planOf(profile?.plan);
	if (!(adminRole?.role === "admin")) {
		const since = /* @__PURE__ */ new Date();
		since.setUTCHours(0, 0, 0, 0);
		const { count, error: countError } = await supabase.from("messages").select("id", {
			count: "exact",
			head: true
		}).eq("user_id", userId).eq("role", "user").gte("created_at", since.toISOString());
		if (countError) return json$2(500, "db_error");
		if (!canSendMessage(plan, count ?? 0)) return json$2(429, "daily_limit");
	}
	let conversationId = parsed.data.conversationId;
	if (!conversationId) {
		const title = message.split("\n")[0]?.slice(0, 60) || "שיחה חדשה";
		const { data: conv, error } = await supabase.from("conversations").insert({
			user_id: userId,
			title
		}).select("id").single();
		if (error || !conv) return json$2(500, "db_error");
		conversationId = conv.id;
	}
	const { data: ownedConversation, error: ownerError } = await supabase.from("conversations").select("id").eq("id", conversationId).eq("user_id", userId).maybeSingle();
	if (ownerError || !ownedConversation) return json$2(404, "not_found");
	const history = [];
	for (let offset = 0;; offset += 1e3) {
		const { data: page, error } = await supabase.from("messages").select("role, content").eq("conversation_id", conversationId).order("created_at").order("id").range(offset, offset + 999);
		if (error) return json$2(500, "db_error");
		history.push(...page ?? []);
		if (!page || page.length < 1e3) break;
	}
	const { error: insErr } = await supabase.from("messages").insert({
		conversation_id: conversationId,
		user_id: userId,
		role: "user",
		content: message
	});
	if (insErr) return json$2(500, "db_error");
	let latest = message;
	if (attachment?.kind === "image") latest = [{
		type: "text",
		text: message
	}, {
		type: "image_url",
		image_url: { url: attachment.data }
	}];
	if (attachment?.kind === "file") latest = [{
		type: "text",
		text: message
	}, {
		type: "file",
		file: {
			filename: attachment.name,
			file_data: `data:application/pdf;base64,${attachment.data}`
		}
	}];
	const messages = [
		{
			role: "system",
			content: `${superAiSystemPrompt(false, mode === "builder")}\n\n${await realtimeContext(message, processModule.env["TAVILY_API_KEY"])}`
		},
		...history.map((item) => ({
			role: item.role,
			content: item.content
		})),
		{
			role: "user",
			content: latest
		}
	];
	let modelOverride = void 0;
	if (request.headers.get("authorization")?.startsWith("Bearer ")) try {
		const { data: userData } = await createClient(url, key, {
			global: { headers: { Authorization: auth } },
			auth: {
				persistSession: false,
				autoRefreshToken: false
			}
		}).auth.getUser(auth.slice(7));
		if (!userData.error && userData.data.user) {
			const { data: adminRole } = await supabase.from("user_roles").select("role").eq("user_id", userData.data.user.id).eq("role", "admin").maybeSingle();
			if (adminRole?.role === "admin") modelOverride = OPENROUTER_TEXT_MODELS;
		}
	} catch {}
	let aiResponse;
	try {
		aiResponse = await openRouterStream(openRouterKey, messages, Boolean(attachment), request.signal, modelOverride);
	} catch (error) {
		const result = providerError(error);
		return json$2(result.status, result.error);
	}
	const encoder = new TextEncoder();
	const convId = conversationId;
	let connected = true;
	const body = new ReadableStream({
		cancel() {
			connected = false;
		},
		async start(controller) {
			let full = "";
			const deliver = (text) => {
				if (!connected) return;
				try {
					controller.enqueue(encoder.encode(text));
				} catch {
					connected = false;
				}
			};
			try {
				for await (const delta of openRouterText(aiResponse)) {
					full += delta;
					deliver(delta);
				}
			} catch {
				deliver("\n\n⚠️ התשובה נקטעה בגלל תקלה. נסו לשלוח שוב.");
			}
			if (full.trim()) {
				const { error: saveError } = await supabase.from("messages").insert({
					conversation_id: convId,
					user_id: userId,
					role: "assistant",
					content: full
				});
				if (saveError) deliver("\n\nהתשובה התקבלה אך לא נשמרה בהיסטוריה.");
			}
			await supabase.from("conversations").update({ updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", convId);
			if (connected) controller.close();
		}
	});
	return new Response(body, { headers: {
		"content-type": "text/plain; charset=utf-8",
		"cache-control": "no-store, no-transform",
		"x-accel-buffering": "no",
		"x-conversation-id": convId
	} });
} } } });
var $$splitComponentImporter = () => import("./debug-error-DTws6YDp.mjs");
var Route$2 = createFileRoute("/api/debug-error")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	server: { handlers: { POST: async ({ request }) => {
		try {
			const body = await request.json().catch(() => ({}));
			console.error("=== CLIENT RUNTIME ERROR ===");
			console.error("Message:", body.message);
			console.error("Stack:", body.stack);
			console.error("============================");
		} catch {}
		return new Response("ok", { status: 200 });
	} } }
});
var Body$1 = object({
	messages: array(object({
		role: _enum(["user", "assistant"]),
		content: string().min(1).max(GUEST_MAX_CHARS + MAX_TEXT_FILE_CHARS + 500)
	})).min(1).max(40),
	attachment: chatAttachmentSchema.optional(),
	mode: _enum(["fast", "builder"]).optional(),
	enhanceOnly: boolean().optional(),
	targetKind: string().max(32).optional()
});
var hits = /* @__PURE__ */ new Map();
function throttled(ip) {
	const now = Date.now();
	const list = (hits.get(ip) ?? []).filter((time) => now - time < 36e5);
	list.push(now);
	hits.set(ip, list);
	if (hits.size > 5e3) hits.clear();
	return list.length > 20;
}
var json$1 = (status, error) => Response.json({ error }, {
	status,
	headers: { "cache-control": "no-store" }
});
var Route$1 = createFileRoute("/api/guest-chat")({ server: { handlers: { POST: async ({ request }) => {
	const openRouterKey = processModule.env["OPENROUTER_API_KEY"];
	if (!openRouterKey) return json$1(503, "missing_openrouter_key");
	const parsed = Body$1.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return json$1(400, "bad_request");
	const msgs = parsed.data.messages;
	const last = msgs[msgs.length - 1];
	if (last?.role !== "user" || last.content.length > 59500) return json$1(400, "bad_request");
	const userCount = msgs.filter((message) => message.role === "user").length;
	if (!parsed.data.enhanceOnly && !guestCanSend(userCount - 1)) return json$1(429, "guest_limit");
	if (throttled(request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown")) return json$1(429, "rate_limit");
	let modelOverride = void 0;
	const authHeader = request.headers.get("authorization");
	if (authHeader?.startsWith("Bearer ")) try {
		const userData = await supabase.auth.getUser(authHeader.slice(7));
		if (!userData.error && userData.data.user) {
			const { data: adminRole } = await supabase.from("user_roles").select("role").eq("user_id", userData.data.user.id).eq("role", "admin").maybeSingle();
			if (adminRole?.role === "admin") modelOverride = OPENROUTER_TEXT_MODELS;
		}
	} catch {}
	if (parsed.data.enhanceOnly) try {
		const aiRes = await openRouterStream(openRouterKey, [{
			role: "system",
			content: promptEnhancerInstructions(parsed.data.targetKind ?? (parsed.data.mode === "builder" ? "builder" : "chat"))
		}, {
			role: "user",
			content: last.content.slice(0, 3e3)
		}], false, request.signal, modelOverride);
		let enhanced = "";
		for await (const delta of openRouterText(aiRes)) enhanced += delta;
		return Response.json({ enhanced: enhanced.trim() || last.content }, { headers: { "cache-control": "no-store" } });
	} catch (error) {
		const result = providerError(error);
		return json$1(result.status, result.error);
	}
	const attachment = parsed.data.attachment;
	let latest = last.content;
	if (attachment?.kind === "image") latest = [{
		type: "text",
		text: last.content
	}, {
		type: "image_url",
		image_url: { url: attachment.data }
	}];
	if (attachment?.kind === "file") latest = [{
		type: "text",
		text: last.content
	}, {
		type: "file",
		file: {
			filename: attachment.name,
			file_data: `data:application/pdf;base64,${attachment.data}`
		}
	}];
	const messages = [
		{
			role: "system",
			content: `${superAiSystemPrompt(true, parsed.data.mode === "builder")}\n\n${await realtimeContext(last.content, processModule.env["TAVILY_API_KEY"])}`
		},
		...msgs.slice(0, -1),
		{
			role: "user",
			content: latest
		}
	];
	let aiResponse;
	try {
		aiResponse = await openRouterStream(openRouterKey, messages, Boolean(attachment), request.signal);
	} catch (error) {
		const result = providerError(error);
		return json$1(result.status, result.error);
	}
	const encoder = new TextEncoder();
	let open = true;
	const body = new ReadableStream({
		cancel() {
			open = false;
		},
		async start(controller) {
			const out = (text) => {
				if (open) try {
					controller.enqueue(encoder.encode(text));
				} catch {
					open = false;
				}
			};
			try {
				for await (const delta of openRouterText(aiResponse)) out(delta);
			} catch {
				out("\n\n⚠️ התשובה נקטעה. נסו שוב.");
			}
			if (open) controller.close();
		}
	});
	return new Response(body, { headers: {
		"content-type": "text/plain; charset=utf-8",
		"cache-control": "no-store, no-transform",
		"x-accel-buffering": "no"
	} });
} } } });
function generatedJson(text) {
	const cleaned = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
	return JSON.parse(cleaned);
}
function videoScript(value) {
	if (!value || typeof value !== "object") return null;
	const candidate = value;
	if (typeof candidate.title !== "string" || !Array.isArray(candidate.scenes)) return null;
	const scenes = candidate.scenes.slice(0, 6).flatMap((scene) => {
		if (!scene || typeof scene !== "object") return [];
		const item = scene;
		if (typeof item["title"] !== "string" || typeof item["caption"] !== "string" || typeof item["narration"] !== "string") return [];
		const imagePrompt = typeof item["imagePrompt"] === "string" ? item["imagePrompt"] : void 0;
		return [{
			title: item["title"],
			caption: item["caption"],
			narration: item["narration"],
			...imagePrompt ? { imagePrompt } : {}
		}];
	});
	return scenes.length ? {
		title: candidate.title,
		scenes
	} : null;
}
function musicScript(value) {
	if (!value || typeof value !== "object") return null;
	const item = value;
	if (typeof item["title"] !== "string" || typeof item["lyrics"] !== "string" || !Array.isArray(item["chords"])) return null;
	const chords = item["chords"].filter((chord) => typeof chord === "string").slice(0, 12);
	const tempo = typeof item["tempo"] === "number" ? Math.min(180, Math.max(60, Math.round(item["tempo"]))) : 96;
	return chords.length ? {
		title: item["title"],
		lyrics: item["lyrics"],
		chords,
		tempo
	} : null;
}
var Body = object({
	kind: _enum([
		"image",
		"website",
		"game",
		"flyer",
		"video",
		"music",
		"enhance"
	]),
	prompt: string().trim().min(2).max(4e3),
	size: _enum([
		"1024x1024",
		"1536x1024",
		"1024x1536"
	]).optional(),
	existingHtml: string().max(25e4).optional(),
	targetKind: _enum([
		"chat",
		"builder",
		"image",
		"flyer",
		"website",
		"game",
		"video",
		"music"
	]).optional(),
	autoFix: boolean().optional(),
	imageData: string().max(82e5).regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/).optional()
});
var json = (status, error) => Response.json({ error }, {
	status,
	headers: { "cache-control": "no-store" }
});
function base64(bytes) {
	let binary = "";
	for (let offset = 0; offset < bytes.length; offset += 32768) binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
	return btoa(binary);
}
var Route = createFileRoute("/api/studio")({ server: { handlers: { POST: async ({ request }) => {
	const url = processModule.env["SUPABASE_URL"];
	const key = processModule.env["SUPABASE_PUBLISHABLE_KEY"];
	const openRouterKey = processModule.env["OPENROUTER_API_KEY"];
	if (!url || !key) return json(500, "missing_backend");
	const auth = request.headers.get("authorization");
	if (!auth?.startsWith("Bearer ")) return json(401, "unauthorized");
	const supabase = createClient(url, key, {
		global: { headers: { Authorization: auth } },
		auth: {
			persistSession: false,
			autoRefreshToken: false
		}
	});
	const { data: userData, error: userError } = await supabase.auth.getUser(auth.slice(7));
	if (userError || !userData.user) return json(401, "unauthorized");
	const userId = userData.user.id;
	const parsed = Body.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return json(400, "bad_request");
	const { kind, prompt, size, existingHtml, imageData, targetKind, autoFix } = parsed.data;
	if (kind !== "image" && !openRouterKey) return json(503, "missing_openrouter_key");
	if (kind === "enhance") {
		let modelOverride = void 0;
		if (request.headers.get("authorization")?.startsWith("Bearer ")) try {
			const { data: userData } = await createClient(url, key, {
				global: { headers: { Authorization: auth } },
				auth: {
					persistSession: false,
					autoRefreshToken: false
				}
			}).auth.getUser(auth.slice(7));
			if (!userData.error && userData.data.user) {
				const { data: adminRole } = await supabase.from("user_roles").select("role").eq("user_id", userData.data.user.id).eq("role", "admin").maybeSingle();
				if (adminRole?.role === "admin") modelOverride = OPENROUTER_TEXT_MODELS;
			}
		} catch {}
		try {
			const aiRes = await openRouterStream(openRouterKey, [{
				role: "system",
				content: promptEnhancerInstructions(targetKind ?? "builder")
			}, {
				role: "user",
				content: prompt
			}], false, request.signal, modelOverride);
			let enhanced = "";
			for await (const delta of openRouterText(aiRes)) enhanced += delta;
			return Response.json({
				type: "enhanced",
				enhanced: enhanced.trim() || prompt
			}, { headers: { "cache-control": "no-store" } });
		} catch (error) {
			const result = providerError(error);
			return json(result.status, result.error);
		}
	}
	const [{ data: profile }, { data: adminRole }] = await Promise.all([supabase.from("profiles").select("plan").eq("id", userId).maybeSingle(), supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle()]);
	const plan = planOf(profile?.plan);
	if (!(adminRole?.role === "admin")) {
		const since = /* @__PURE__ */ new Date();
		since.setUTCHours(0, 0, 0, 0);
		const { count, error } = await supabase.from("tool_usage").select("id", {
			count: "exact",
			head: true
		}).eq("user_id", userId).gte("created_at", since.toISOString());
		if (error) return json(500, "db_error");
		if (!canUseAdvancedTool(plan, count ?? 0)) return json(429, "tool_limit");
	}
	try {
		if (kind === "image") {
			const [width, height] = (size ?? "1024x1024").split("x");
			const imageResponse = await fetch(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&nologo=true&model=flux`, { signal: request.signal });
			if (!imageResponse.ok || !imageResponse.headers.get("content-type")?.startsWith("image/")) return json(502, "image_unavailable");
			const bytes = new Uint8Array(await imageResponse.arrayBuffer());
			if (!bytes.length) return json(502, "image_unavailable");
			await supabase.from("tool_usage").insert({
				user_id: userId,
				tool: "image"
			});
			return Response.json({
				type: "image",
				imageUrl: `data:image/jpeg;base64,${base64(bytes)}`
			}, { headers: { "cache-control": "no-store" } });
		}
		async function generateText(instructions, userText, attachedImage) {
			const response = await openRouterStream(openRouterKey, [{
				role: "system",
				content: instructions
			}, {
				role: "user",
				content: attachedImage ? [{
					type: "text",
					text: userText
				}, {
					type: "image_url",
					image_url: { url: attachedImage }
				}] : userText
			}], Boolean(attachedImage), request.signal);
			let full = "";
			for await (const delta of openRouterText(response)) full += delta;
			if (!full.trim()) throw new Error("empty_generation");
			return full;
		}
		if (kind === "video") {
			const script = videoScript(generatedJson(await generateText(`צור תסריט וידאו קולנועי ומפורט בעברית. החזר JSON תקני בלבד ללא Markdown במבנה:
{"title":"כותרת קצרה","scenes":[{"title":"כותרת סצנה","caption":"כתובית קצרה וברורה בעברית","narration":"קריינות טבעית ומרתקת בעברית (משפט אחד או שניים)","imagePrompt":"Detailed cinematic English image prompt describing the exact scene, characters, people, clothing, facial expressions, lighting, camera angle, and background setting, photorealistic film still, no text, no watermark"}]}
כלול 4-5 סצנות מגוונות ומתפתחות.`, prompt)));
			if (!script) return json(502, "invalid_generation");
			await supabase.from("tool_usage").insert({
				user_id: userId,
				tool: "image"
			});
			return Response.json({
				type: "video",
				video: script
			}, { headers: { "cache-control": "no-store" } });
		}
		if (kind === "music") {
			const script = musicScript(generatedJson(await generateText(`צור מנגינה ושיר מקוריים בעברית. החזר JSON תקני בלבד ללא Markdown במבנה: {"title":"...","lyrics":"...","chords":["Am","F","C","G"],"tempo":96}. האקורדים חייבים להיות מתוך C,D,E,F,G,A,B,Am,Dm,Em,Gm,Fmaj7. כלול מילים מסודרות לשורות ו-4 עד 8 אקורדים.`, prompt)));
			if (!script) return json(502, "invalid_generation");
			await supabase.from("tool_usage").insert({
				user_id: userId,
				tool: "image"
			});
			return Response.json({
				type: "music",
				music: script
			}, { headers: { "cache-control": "no-store" } });
		}
		const baseInstructions = `אתה מחולל ${kind === "game" ? "משחקים" : kind === "flyer" ? "עלונים" : "אתרים ואפליקציות"} ברמת על (Lovable + Google Antigravity) של SUPER AI. החזר אך ורק מסמך HTML5 מלא אחד (מתחיל ב-<!doctype html> ומסתיים ב-</html>), בלי Markdown ובלי הסברים. כלול CSS ו-JavaScript מוטמעים בתוך הקובץ, עיצוב עברית RTL מודרני ומוקפד, ללא תלות בספריות, גופנים, תמונות או משאבים חיצוניים. ${kind === "game" ? `המשחק חייב להיות משחק מלא וברמת גרפיקה גבוהה ומלוטשת ללא קיצורי דרך: השתמש ב-HTML5 Canvas או SVG עשיר עם גרדיאנטים, הצללות, אנימציות חלקות ואפקטי חלקיקים/נצנוצים ב-60fps עם requestAnimationFrame, אפקטים קוליים אמיתיים ב-Web Audio API (עם כפתור השתקה), מערכת שלבים מתקדמים, ניקוד ושיא, מסך פתיחה, מסך סיום וכפתור התחלה מחדש, ממשק עברי RTL רספונסיבי מלא לדסקטופ ולמובייל, ותמיכה מלאה במקלדת וגם בעכבר/מגע. לעולם אל תחזיר קוד Python.` : kind === "flyer" ? `העלון חייב להיות מעוצב כפוסטר גרפי אנכי קומפקטי ויוקרתי (יחס 3:4 / A4 אנכי שמתאים בול לגובה המסגרת בלי גלילה ובלי מתיחה לרוחב: html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}). כלול רקעים בגרדיאנטים עשירים, צורות גיאומטריות/SVG דקורטיביות, תגית מבצע בולטת, כותרת ראשית דרמטית, 3-4 נקודות ערך מסודרות בכרטיסים, ופס יצירת קשר בתחתית. השתמש אך ורק בצבעי HEX, RGB או RGBA (אסור להשתמש ב-oklch/oklab!).` : `האתר/אפליקציה חייב להיות שלם, עשיר ויזואלית ומודרני (גרדיאנטים, כרטיסים, אנימציות CSS חלקות), רספונסיבי מלא לטלפון ולמחשב (Desktop + Mobile), עם פעולות אינטראקטיביות אמיתיות ב-JavaScript ללא קיצורי דרך או placeholders. לעולם אל תחזיר קוד Python.`} אל תכלול מעקב, איסוף מידע או גישה ל-localStorage.`;
		const full = await generateText(existingHtml ? autoFix ? `${baseInstructions}\nבצע ביקורת עומק, תיקון באגים ושדרוג מקצועי אוטומטי ליצירה הקיימת: תקן כל בעיית JavaScript, לוגיקה, גלישה/חיתוך, RTL או רספונסיביות לדסקטופ ומובייל, שפר דרמטית את העיצוב, האנימציות החלקות והשמישות (ובמשחקים ודא אפקטים קוליים, ניקוד ושלבים), והחזר את מסמך ה-HTML5 המלא והמשודרג.` : `${baseInstructions}\nאתה מעדכן יצירה קיימת לפי בקשת המשתמש. שמור על המבנה והחלקים התקינים של הקוד הקיים, שלב את השיפורים והתוספות המבוקשות (ואת הסגנון של תמונת ההשראה אם צורפה), והחזר את מסמך ה-HTML5 המלא והמעודכן.` : baseInstructions, existingHtml ? `הקוד הקיים:\n\`\`\`html\n${existingHtml}\n\`\`\`\n\nבקשת השיפור / התוספת:\n${prompt}` : prompt, imageData);
		const html = extractHtml(full);
		if (!html) return json(502, "invalid_generation");
		await supabase.from("tool_usage").insert({
			user_id: userId,
			tool: kind === "game" ? "game" : "website"
		});
		return Response.json({
			type: "code",
			html
		}, { headers: { "cache-control": "no-store" } });
	} catch (error) {
		const result = providerError(error);
		return json(result.status, result.error);
	}
} } } });
var IndexRoute = Route$12.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$13
});
var AuthenticatedRouteRoute = Route$11.update({
	id: "/_authenticated",
	getParentRoute: () => Route$13
});
var AuthRoute = Route$10.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$13
});
var GuestRoute = Route$9.update({
	id: "/guest",
	path: "/guest",
	getParentRoute: () => Route$13
});
var HomeRoute = Route$8.update({
	id: "/home",
	path: "/home",
	getParentRoute: () => Route$13
});
var ResetPasswordRoute = Route$7.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$13
});
var AuthenticatedAccountRoute = Route$6.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedChatRoute = Route$14.update({
	id: "/chat",
	path: "/chat",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCreateRoute = Route$5.update({
	id: "/create",
	path: "/create",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedUpgradeRoute = Route$4.update({
	id: "/upgrade",
	path: "/upgrade",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ApiChatRoute = Route$3.update({
	id: "/api/chat",
	path: "/api/chat",
	getParentRoute: () => Route$13
});
var ApiDebugErrorRoute = Route$2.update({
	id: "/api/debug-error",
	path: "/api/debug-error",
	getParentRoute: () => Route$13
});
var ApiGuestChatRoute = Route$1.update({
	id: "/api/guest-chat",
	path: "/api/guest-chat",
	getParentRoute: () => Route$13
});
var ApiStudioRoute = Route.update({
	id: "/api/studio",
	path: "/api/studio",
	getParentRoute: () => Route$13
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAccountRoute,
	AuthenticatedChatRoute,
	AuthenticatedCreateRoute,
	AuthenticatedUpgradeRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	GuestRoute,
	HomeRoute,
	ResetPasswordRoute,
	ApiChatRoute,
	ApiDebugErrorRoute,
	ApiGuestChatRoute,
	ApiStudioRoute
};
var routeTree = Route$13._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
