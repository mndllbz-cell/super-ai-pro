import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-CMvTnoYC.mjs";
import { n as Label, t as Input } from "./label-DEpmJ9f5.mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { R as LogOut, S as Plus } from "../_libs/lucide-react.mjs";
import { a as TopControls, i as SheetTitle, n as Sheet, r as SheetContent, t as Logo } from "./TopControls-CuDK6dEC.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-BJDNPUYq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPassword() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [sidebarOpen, setSidebarOpen] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const { t } = useLanguage();
	(0, import_react.useEffect)(() => {
		const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event === "PASSWORD_RECOVERY") setReady(true);
		});
		if (recovery) supabase.auth.getUser().then(({ data: user }) => setReady(Boolean(user.user)));
		return () => data.subscription.unsubscribe();
	}, []);
	async function submit(e) {
		e.preventDefault();
		if (!ready) return;
		setBusy(true);
		const { error } = await supabase.auth.updateUser({ password });
		setBusy(false);
		if (error) {
			toast.error("לא ניתן לעדכן את הסיסמה. בקשו קישור חדש ונסו שוב.");
			return;
		}
		toast.success("הסיסמה עודכנה");
		await navigate({ to: "/chat" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-dvh place-items-center px-5 bg-aura",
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
			className: "w-full max-w-sm space-y-5 rounded-lg border border-border bg-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopControls, { onOpenMenu: () => setSidebarOpen(true) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "סיסמה חדשה"
				}),
				ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "new-password",
							children: "סיסמה חדשה"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "new-password",
							type: "password",
							autoComplete: "new-password",
							minLength: 6,
							required: true,
							value: password,
							onChange: (e) => setPassword(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							children: busy ? "שומר…" : "שמירת סיסמה"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "יש לפתוח את הקישור שקיבלתם באימייל. אם פג תוקפו, בקשו קישור חדש."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "link",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						children: "חזרה להתחברות"
					})
				})
			]
		})]
	});
}
//#endregion
export { ResetPassword as component };
