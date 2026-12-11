import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as profileQuery } from "./chat-queries-CkeGjrWC.mjs";
import { t as PLANS } from "./plans-rLs6Pf4F.mjs";
import { Q as Crown, m as Sparkles, st as Check } from "../_libs/lucide-react.mjs";
import { t as Button } from "./TopControls-B2cbXzHd.mjs";
import { n as Label, t as Input } from "./label-D9DMtmQd.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BsyEqr-V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/upgrade-csZHqIVx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UpgradePage() {
	const { data: profile } = useSuspenseQuery(profileQuery());
	const [plan, setPlan] = (0, import_react.useState)("pro");
	const [name, setName] = (0, import_react.useState)(profile?.displayName ?? "");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	async function submit(event) {
		event.preventDefault();
		setBusy(true);
		const { data } = await supabase.auth.getUser();
		if (!data.user) {
			setBusy(false);
			return;
		}
		const { error } = await supabase.from("upgrade_requests").insert({
			user_id: data.user.id,
			plan,
			full_name: name.trim(),
			email: profile?.email ?? data.user.email ?? "",
			phone: phone.trim()
		});
		setBusy(false);
		if (error) {
			toast.error("לא ניתן לשלוח את הפרטים כרגע. נסו שוב.");
			return;
		}
		setSent(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "שדרוג מסלול",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-4xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "mx-auto size-10 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 font-display text-3xl font-bold sm:text-4xl",
								children: "ממשיכים בלי לעצור"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground",
								children: "בחרו מסלול והשאירו פרטים לתיאום הרכישה. לא מתבצע חיוב בטופס הזה."
							}),
							profile?.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3 text-primary",
								children: "מנהל מערכת 👑 — יש לך גישה חופשית וללא הגבלה, ואין צורך בשדרוג."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2",
						children: ["pro", "vip"].map((id) => {
							const item = PLANS[id];
							const selected = plan === id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPlan(id),
								"aria-pressed": selected,
								className: `rounded-3xl border p-6 text-start transition-colors ${selected ? "border-primary bg-card shadow-gold" : "border-border bg-card/60 hover:border-primary/40"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-2xl font-bold",
											dir: "ltr",
											children: item.name
										}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5 text-primary" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 font-display text-4xl",
										children: item.price
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-5 grid gap-2 text-sm",
										children: item.features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 shrink-0 text-primary" }), feature]
										}, feature))
									})
								]
							}, id);
						})
					}),
					sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-8 max-w-lg rounded-3xl border border-primary/30 bg-card p-7 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mx-auto size-8 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 text-xl font-semibold",
								children: "הפרטים נשמרו"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-muted-foreground",
								children: [
									"בקשת מסלול ",
									PLANS[plan].name,
									" נרשמה. לא בוצע חיוב."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "mt-5 bg-gold text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/chat",
									search: {},
									children: "חזרה לצ'אט"
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "mx-auto mt-8 grid max-w-lg gap-4 rounded-3xl border border-border bg-card/70 p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-xl font-semibold",
								children: ["השארת פרטים למסלול ", PLANS[plan].name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "upgrade-name",
									children: "שם מלא"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "upgrade-name",
									required: true,
									minLength: 2,
									maxLength: 80,
									value: name,
									onChange: (event) => setName(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "upgrade-email",
									children: "אימייל"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "upgrade-email",
									dir: "ltr",
									readOnly: true,
									value: profile?.email ?? ""
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "upgrade-phone",
									children: "טלפון"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "upgrade-phone",
									dir: "ltr",
									type: "tel",
									required: true,
									minLength: 8,
									maxLength: 20,
									value: phone,
									onChange: (event) => setPhone(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: busy || profile?.isAdmin,
								className: "h-12 bg-gold text-base text-primary-foreground",
								children: busy ? "שולח…" : `שליחת פרטים לרכישת ${PLANS[plan].name} · ${PLANS[plan].price}`
							})
						]
					})
				]
			})
		})
	});
}
//#endregion
export { UpgradePage as component };
