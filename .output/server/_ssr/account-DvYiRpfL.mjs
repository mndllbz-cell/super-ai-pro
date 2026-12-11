import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as profileQuery } from "./chat-queries-CkeGjrWC.mjs";
import { i as planOf, t as PLANS } from "./plans-rLs6Pf4F.mjs";
import { Q as Crown, st as Check } from "../_libs/lucide-react.mjs";
import { t as Button } from "./TopControls-RULN1C0C.mjs";
import { n as Label, t as Input } from "./label-BZSk2spe.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-7WwZeedi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-DvYiRpfL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
	const { data: profile } = useSuspenseQuery(profileQuery());
	const current = planOf(profile?.plan);
	const [name, setName] = (0, import_react.useState)(profile?.displayName ?? "");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const qc = useQueryClient();
	async function saveName(e) {
		e.preventDefault();
		const { data } = await supabase.auth.getUser();
		if (!data.user) return;
		setSaving(true);
		const { error } = await supabase.from("profiles").update({ display_name: name.trim() }).eq("id", data.user.id);
		setSaving(false);
		if (error) {
			toast.error("שמירת השם נכשלה");
			return;
		}
		await qc.invalidateQueries({ queryKey: ["profile"] });
		toast.success("שם התצוגה נשמר");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "החשבון שלי",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-4xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl font-bold",
						children: "החשבון שלי"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-muted-foreground",
						children: [
							profile?.displayName,
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								children: profile?.email
							})
						]
					}),
					profile?.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-primary",
						children: "מנהל מערכת 👑 · גישה חופשית וללא הגבלה"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: saveName,
						className: "mt-6 max-w-sm space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "display-name",
								children: "שם תצוגה"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "display-name",
								maxLength: 80,
								required: true,
								value: name,
								onChange: (e) => setName(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: saving,
								children: saving ? "שומר…" : "שמירת שם"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2",
						children: Object.keys(PLANS).map((id) => {
							const p = PLANS[id];
							const active = id === current;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-lg border p-6 ${active ? "border-primary bg-card shadow-gold" : "border-border bg-card/60"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [id !== "free" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-xl font-semibold",
											dir: "ltr",
											children: p.name
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 font-display text-3xl",
										children: p.price
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 grid gap-2 text-sm",
										children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-primary" }), f]
										}, f))
									}),
									active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "mt-6 w-full",
										variant: "secondary",
										disabled: true,
										children: "המסלול הנוכחי"
									}) : id === "free" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "mt-6 w-full",
										variant: "outline",
										disabled: true,
										children: "מסלול חינם"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										className: "mt-6 w-full bg-gold text-primary-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/upgrade",
											children: "השארת פרטים לרכישה"
										})
									})
								]
							}, id);
						})
					})
				]
			})
		})
	});
}
//#endregion
export { AccountPage as component };
