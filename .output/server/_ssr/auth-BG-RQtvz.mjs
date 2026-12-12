import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-CMvTnoYC.mjs";
import { n as Label, t as Input } from "./label-DEpmJ9f5.mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { R as LogOut, S as Plus, gt as ArrowLeft, r as WandSparkles } from "../_libs/lucide-react.mjs";
import { a as TopControls, i as SheetTitle, n as Sheet, r as SheetContent, t as Logo } from "./TopControls-CuDK6dEC.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as LovableMark, t as createLovableAuth } from "../_libs/lovable.dev__cloud-auth-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-BG-RQtvz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lovableAuth = createLovableAuth();
var lovable = { auth: { signInWithOAuth: async (provider, opts) => {
	const result = await lovableAuth.signInWithOAuth(provider, {
		...opts,
		extraParams: { ...opts?.extraParams }
	});
	if (result.redirected) return result;
	if (result.error) return result;
	try {
		await supabase.auth.setSession(result.tokens);
	} catch (e) {
		return { error: e instanceof Error ? e : new Error(String(e)) };
	}
	return result;
} } };
var GoogleG = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	width: "18",
	height: "18",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#4285F4",
			d: "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#34A853",
			d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#FBBC05",
			d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#EA4335",
			d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
		})
	]
});
function AuthPage() {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("in");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [reset, setReset] = (0, import_react.useState)(false);
	const [sidebarOpen, setSidebarOpen] = (0, import_react.useState)(false);
	const { t } = useLanguage();
	(0, import_react.useEffect)(() => {
		(async () => {
			try {
				const { data } = await supabase.auth.getUser();
				if (data.user) navigate({ to: "/chat" });
			} catch {}
		})();
	}, [navigate]);
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		if (reset) {
			const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/reset-password" });
			setBusy(false);
			if (error) {
				toast.error("לא ניתן לשלוח קישור כרגע. נסו שוב מאוחר יותר.");
				return;
			}
			toast.success("אם קיים חשבון בכתובת זו, נשלח קישור לאיפוס הסיסמה.");
			return;
		}
		if (mode === "in") {
			const { error } = await supabase.auth.signInWithPassword({
				email,
				password
			});
			setBusy(false);
			if (error) {
				toast.error("ההתחברות נכשלה. בדקו את האימייל והסיסמה.");
				return;
			}
			navigate({ to: "/chat" });
		} else {
			const { error } = await supabase.auth.signUp({
				email,
				password,
				options: { emailRedirectTo: window.location.origin }
			});
			setBusy(false);
			if (error) {
				toast.error("ההרשמה נכשלה. בדקו את הפרטים ונסו שוב.");
				return;
			}
			setSent(true);
		}
	}
	async function social(provider) {
		const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
		if (result.error) {
			toast.error("ההתחברות נכשלה, נסו שוב.");
			return;
		}
		if (result.redirected) return;
		navigate({ to: "/chat" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen items-center justify-center bg-aura px-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: sidebarOpen,
			onOpenChange: setSidebarOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
				side: "right",
				className: "w-72 bg-sidebar p-0 select-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "sr-only",
					children: t.historyAndMenu
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-full flex-col gap-3 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-2 px-2 py-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "justify-start bg-gold text-primary-foreground hover:opacity-90 transition-colors",
							onClick: () => setSidebarOpen(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/chat",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
									" ",
									t.newChat
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "grid gap-1 text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/create",
								onClick: () => setSidebarOpen(false),
								className: "flex items-center gap-2 rounded-lg px-3 py-2 text-start hover:bg-sidebar-accent transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "size-4 text-primary" }),
									" ",
									t.createStudio
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 px-3 text-xs font-medium text-muted-foreground",
							children: t.chatHistory
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "-mx-1 flex-1 overflow-y-auto px-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-3 py-2 text-sm text-muted-foreground",
								children: t.noChatsYet
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-auto pt-3 border-t border-sidebar-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								className: "justify-start w-full text-start text-muted-foreground transition-colors",
								onClick: () => setSidebarOpen(false),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }),
									" ",
									t.signOut
								]
							})
						})
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl border border-border bg-card/80 p-7 shadow-gold backdrop-blur",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopControls, { onOpenMenu: () => setSidebarOpen(true) })]
			}), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-muted-foreground",
				children: "שלחנו אליכם אימייל לאישור החשבון. לחצו על הקישור שבו כדי להתחבר."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mb-5 text-center font-display text-2xl font-bold",
					children: reset ? "איפוס סיסמה" : mode === "in" ? "ברוכים השבים" : "יצירת חשבון"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					className: "h-16 w-full rounded-2xl bg-gold text-lg font-bold text-primary-foreground shadow-gold hover:opacity-90",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/guest",
						children: ["התנסות ללא הרשמה ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground",
					children: "כניסה מיידית לצ'אט · בלי פרטים · בלי סיסמה"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "my-2 flex items-center gap-3 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
						" או באמצעות חשבון ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => social("google"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleG, {}), " המשך עם Google"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => social("lovable"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LovableMark, {}), " המשך עם Lovable"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "my-5 flex items-center gap-3 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
						" או באימייל ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "אימייל"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								dir: "ltr",
								required: true,
								value: email,
								onChange: (e) => setEmail(e.target.value)
							})]
						}),
						!reset && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "סיסמה"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "password",
								type: "password",
								dir: "ltr",
								required: true,
								minLength: 6,
								value: password,
								onChange: (e) => setPassword(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							className: "bg-gold text-primary-foreground",
							children: busy ? "רגע…" : reset ? "שליחת קישור איפוס" : mode === "in" ? "התחברות" : "הרשמה"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "link",
					className: "mt-2 w-full",
					onClick: () => setReset(!reset),
					children: reset ? "חזרה להתחברות" : "שכחתם את הסיסמה?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					type: "button",
					className: "mt-4 w-full text-center text-sm text-muted-foreground hover:text-foreground",
					onClick: () => {
						setReset(false);
						setMode(mode === "in" ? "up" : "in");
					},
					children: mode === "in" ? "אין לכם חשבון? הירשמו" : "כבר רשומים? התחברו"
				})
			] })]
		})]
	});
}
//#endregion
export { AuthPage as component };
