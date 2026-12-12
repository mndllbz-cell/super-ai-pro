import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as profileQuery, t as conversationsQuery } from "./chat-queries-CkeGjrWC.mjs";
import { n as cn, t as Button } from "./button-CMvTnoYC.mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { F as Menu, P as MessageSquare, R as LogOut, S as Plus, W as History, c as User, r as WandSparkles, u as Trash2 } from "../_libs/lucide-react.mjs";
import { a as TopControls, i as SheetTitle, n as Sheet, r as SheetContent, t as Logo } from "./TopControls-CuDK6dEC.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AppShell-y0kOUwhE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SidebarBody({ activeId, onNavigate }) {
	const { t, dir } = useLanguage();
	const { data: convs = [] } = useQuery(conversationsQuery());
	const { data: profile } = useQuery(profileQuery());
	const qc = useQueryClient();
	const navigate = useNavigate();
	async function remove(id) {
		const { error } = await supabase.from("conversations").delete().eq("id", id);
		if (error) {
			toast.error("המחיקה נכשלה");
			return;
		}
		qc.invalidateQueries({ queryKey: ["conversations"] });
		if (id === activeId) navigate({
			to: "/chat",
			search: {}
		});
	}
	async function signOut() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/auth",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col gap-3 p-3 select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-2 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), profile?.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary",
					children: "מנהל מערכת 👑"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "justify-start bg-gold text-primary-foreground hover:opacity-90 transition-colors",
				onClick: onNavigate,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/chat",
					search: {},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
						" ",
						t.newChat
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "grid gap-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/create",
					onClick: onNavigate,
					className: cn("flex items-center gap-2 rounded-lg px-3 py-2 text-start hover:bg-sidebar-accent transition-colors", "active:bg-sidebar-accent"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "size-4 text-primary" }),
						" ",
						t.createStudio
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/account",
					onClick: onNavigate,
					className: cn("flex items-center gap-2 rounded-lg px-3 py-2 text-start hover:bg-sidebar-accent transition-colors", "active:bg-sidebar-accent"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-4 text-primary" }),
						" ",
						t.accountAndPlan
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 px-3 text-xs font-medium text-muted-foreground",
				children: t.chatHistory
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "-mx-1 flex-1 overflow-y-auto px-1",
				children: [convs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 py-2 text-sm text-muted-foreground",
					children: t.noChatsYet
				}), convs.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `group grid grid-cols-[minmax(0,1fr)_auto] items-center rounded-lg ${c.id === activeId ? "bg-sidebar-accent" : "hover:bg-sidebar-accent/60"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/chat",
						search: { c: c.id },
						onClick: onNavigate,
						className: "flex min-w-0 items-center gap-2 px-3 py-2 text-sm text-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: c.title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						title: t.deleteChat,
						"aria-label": t.deleteChat,
						onClick: () => remove(c.id),
						className: "p-2 text-muted-foreground opacity-60 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})]
				}, c.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto pt-3 border-t border-sidebar-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "justify-start w-full text-start text-muted-foreground transition-colors",
					onClick: signOut,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }),
						" ",
						t.signOut
					]
				})
			})
		]
	});
}
function AppShell({ children, activeId, title, clean = false }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { data: currentProfile } = useQuery(profileQuery());
	const { t } = useLanguage();
	const adminBadge = currentProfile?.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary",
		children: "מנהל מערכת 👑"
	});
	if (clean) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-aura",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					side: "right",
					className: "w-72 bg-sidebar p-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
						className: "sr-only",
						children: t.historyAndMenu
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarBody, {
						activeId,
						onNavigate: () => setOpen(false)
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between border-b border-border px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/chat",
					search: {},
					"aria-label": "SUPER AI — שיחה חדשה",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						adminBadge,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopControls, { onOpenMenu: () => setOpen(true) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							size: "icon",
							title: t.newChat,
							"aria-label": t.newChat,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/chat",
								search: {},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							title: t.historyAndMenu,
							"aria-label": t.historyAndMenu,
							onClick: () => setOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {})
						})
					]
				})]
			}),
			children
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "hidden w-72 shrink-0 border-l border-sidebar-border bg-sidebar md:block select-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarBody, { activeId })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					side: "right",
					className: "w-72 bg-sidebar p-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
						className: "sr-only",
						children: t.menu
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarBody, {
						activeId,
						onNavigate: () => setOpen(false)
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 min-w-0 flex-1 flex-col bg-aura",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between border-b border-border px-3 py-2 lg:px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "md:hidden",
							"aria-label": t.menu,
							onClick: () => setOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-sm font-medium",
							children: title ?? "SUPER AI"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [adminBadge, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopControls, { onOpenMenu: () => setOpen(true) })]
					})]
				}), children]
			})
		]
	});
}
//#endregion
export { AppShell as t };
