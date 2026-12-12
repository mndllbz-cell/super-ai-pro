import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-CMvTnoYC.mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { R as LogOut, S as Plus, r as WandSparkles } from "../_libs/lucide-react.mjs";
import { a as TopControls, i as SheetTitle, n as Sheet, r as SheetContent, t as Logo } from "./TopControls-CuDK6dEC.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as extractHtml, o as messageWithAttachment, r as detectChatCreationIntent } from "./studio-Br1nkbQ0.mjs";
import { i as generateClientImage } from "./image-generation-D9XyaIAi.mjs";
import { n as ChatMessage, r as ChatWelcome, t as ChatComposer } from "./ChatWelcome-DowdsH30.mjs";
import { n as guestCanSend, t as GUEST_MAX_CHARS } from "./guest-BHSTXfe2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guest-4P3JFngP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ERRORS = {
	missing_ai_key: "מנוע ה-AI עדיין לא מחובר.",
	missing_openrouter_key: "מפתח OpenRouter חסר. אנא הגדר אותו בהגדרות הסודות.",
	missing_gemini_key: "מפתח Gemini חסר. אנא הגדר אותו בהגדרות הסודות.",
	invalid_openrouter_key: "מפתח OpenRouter אינו תקף. יש לעדכן אותו בהגדרות הסודות.",
	openrouter_credits: "חיבור OpenRouter דורש טעינת קרדיטים או מודל חינמי זמין.",
	model_unavailable: "המודל החינמי אינו זמין כרגע. נסו שוב מאוחר יותר.",
	guest_limit: "הגעתם למכסת ההתנסות. הירשמו בחינם כדי להמשיך.",
	credits: "נגמרו הקרדיטים של מנוע ה-AI.",
	rate_limit: "יותר מדי בקשות כרגע. נסו שוב מאוחר יותר.",
	bad_request: "בקשה לא תקינה.",
	internal_error: "משהו השתבש. נסו שוב."
};
function GuestPage() {
	const [msgs, setMsgs] = (0, import_react.useState)([]);
	const [text, setText] = (0, import_react.useState)("");
	const [attachment, setAttachment] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("fast");
	const [enhancing, setEnhancing] = (0, import_react.useState)(false);
	const [sidebarOpen, setSidebarOpen] = (0, import_react.useState)(false);
	const abortRef = (0, import_react.useRef)(null);
	const endRef = (0, import_react.useRef)(null);
	const sent = msgs.filter((m) => m.role === "user").length;
	const left = 20 - sent;
	const { t } = useLanguage();
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView();
	}, [msgs]);
	async function enhancePrompt() {
		if (enhancing || busy || text.trim().length < 2) return;
		setEnhancing(true);
		try {
			const res = await fetch("/api/guest-chat", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					enhanceOnly: true,
					mode,
					targetKind: mode === "builder" ? "builder" : "chat",
					messages: [{
						role: "user",
						content: text.trim()
					}]
				})
			});
			const result = await res.json().catch(() => ({}));
			if (!res.ok || !result.enhanced) {
				toast.error(ERRORS[result.error ?? ""] ?? "לא ניתן לשדרג את הבקשה כרגע.");
				return;
			}
			setText(result.enhanced);
			toast.success("הבקשה שודרגה לרמה מקצועית!");
		} catch {
			toast.error("החיבור נקטע בעת שדרוג הבקשה.");
		} finally {
			setEnhancing(false);
		}
	}
	async function refineHtmlInGuest(kind, improvementPrompt, currentHtml, inspirationImage, autoFix = false) {
		try {
			const prompt = autoFix ? `בצע ביקורת עומק, תיקון באגים ושדרוג מקצועי אוטומטי ל-${kind === "game" ? "משחק" : kind === "flyer" ? "עלון" : "אתר"} הקיים: תקן בעיות JS/RTL/רספונסיביות, שפר עיצוב ואנימציות (ובמשחקים הוסף אפקטים קוליים, ניקוד ושלבים), והחזר אך ורק מסמך HTML5 מלא בתוך \`\`\`html ... \`\`\`.\n\nהקוד הקיים:\n\`\`\`html\n${currentHtml}\n\`\`\`` : `עדכן את ${kind === "game" ? "המשחק" : kind === "flyer" ? "העלון" : "האתר"} הקיים הבא והחזר אך ורק מסמך HTML5 מלא ומעודכן בתוך בלוק \`\`\`html ... \`\`\`.\n\nהקוד הקיים:\n\`\`\`html\n${currentHtml}\n\`\`\`\n\nהשיפור המבוקש:\n${improvementPrompt}`;
			const payloadMsgs = [...msgs.slice(-4), {
				role: "user",
				content: prompt.slice(0, GUEST_MAX_CHARS + 5e4)
			}];
			const res = await fetch("/api/guest-chat", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					messages: payloadMsgs,
					...inspirationImage ? { attachment: {
						kind: "image",
						name: "inspiration.png",
						mimeType: inspirationImage.startsWith("data:image/jpeg") ? "image/jpeg" : inspirationImage.startsWith("data:image/webp") ? "image/webp" : "image/png",
						data: inspirationImage
					} } : {}
				})
			});
			if (!res.ok || !res.body) {
				const err = await res.json().catch(() => ({}));
				toast.error(ERRORS[err.error ?? ""] ?? "לא ניתן לעדכן את היצירה כרגע.");
				return null;
			}
			const reader = res.body.getReader();
			const dec = new TextDecoder();
			let got = "";
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				got += dec.decode(value, { stream: true });
			}
			const extracted = extractHtml(got);
			if (!extracted) {
				toast.error("לא התקבל קוד HTML תקין בעדכון.");
				return null;
			}
			return extracted;
		} catch {
			toast.error("החיבור נקטע במהלך העדכון.");
			return null;
		}
	}
	async function send() {
		const content = text.trim();
		if (!content && !attachment || busy || !guestCanSend(sent)) return;
		if (content.length > 4e3) {
			toast.error(`הודעת התנסות מוגבלת ל-${GUEST_MAX_CHARS} תווים.`);
			return;
		}
		const currentAttachment = attachment;
		const message = messageWithAttachment(content, currentAttachment);
		const creationIntent = detectChatCreationIntent(content, Boolean(currentAttachment));
		const next = [...msgs, {
			role: "user",
			content: message
		}];
		if (creationIntent?.kind === "image") {
			setMsgs([...next, {
				role: "assistant",
				content: "🎨 יוצר תמונה אמיתית..."
			}]);
			setText("");
			setAttachment(null);
			setBusy(true);
			const ctrl = new AbortController();
			abortRef.current = ctrl;
			try {
				const result = await generateClientImage(content, {
					size: "1024x1024",
					signal: ctrl.signal
				});
				setMsgs([...next, {
					role: "assistant",
					content: `הנה התמונה שיצרתי עבורך:\n\n![${content.replace(/[\[\]()]/g, "").slice(0, 80)}](${result.remoteUrl})`
				}]);
			} catch (e) {
				if (!(e instanceof DOMException && e.name === "AbortError")) {
					toast.error("לא ניתן ליצור את התמונה כרגע.");
					setMsgs(msgs);
					setText(content);
					setAttachment(currentAttachment);
				}
			} finally {
				setBusy(false);
				abortRef.current = null;
			}
			return;
		}
		setMsgs([...next, {
			role: "assistant",
			content: ""
		}]);
		setText("");
		setAttachment(null);
		setBusy(true);
		const ctrl = new AbortController();
		abortRef.current = ctrl;
		let got = "";
		try {
			const res = await fetch("/api/guest-chat", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					messages: next,
					mode,
					...currentAttachment && currentAttachment.kind !== "text" ? { attachment: currentAttachment } : {}
				}),
				signal: ctrl.signal
			});
			if (!res.ok || !res.body) {
				const err = await res.json().catch(() => ({}));
				toast.error(ERRORS[err.error ?? ""] ?? "משהו השתבש. נסו שוב.");
				setMsgs(msgs);
				setText(content);
				setAttachment(currentAttachment);
				return;
			}
			const reader = res.body.getReader();
			const dec = new TextDecoder();
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				got += dec.decode(value, { stream: true });
				setMsgs([...next, {
					role: "assistant",
					content: got
				}]);
			}
		} catch (e) {
			if (!(e instanceof DOMException && e.name === "AbortError")) toast.error("החיבור נקטע. נסו שוב.");
			if (!got) setMsgs([...next, {
				role: "assistant",
				content: "(התשובה הופסקה)"
			}]);
		} finally {
			setBusy(false);
			abortRef.current = null;
		}
	}
	const composer = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatComposer, {
		value: text,
		onChange: setText,
		onSend: () => void send(),
		onStop: () => abortRef.current?.abort(),
		busy,
		disabled: left <= 0,
		attachment,
		onAttachment: setAttachment,
		mode,
		onModeChange: setMode,
		onEnhancePrompt: () => void enhancePrompt(),
		enhancing
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-aura",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between border-b border-border px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/guest",
					"aria-label": "SUPER AI — התנסות",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopControls, { onOpenMenu: () => setSidebarOpen(true) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						variant: "ghost",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							children: "הרשמה / התחברות"
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					backgroundColor: "#dbeafe",
					color: "#1e3a8a"
				},
				className: "px-4 py-2 text-center text-xs",
				children: [
					"מצב התנסות: השיחה לא נשמרת ותימחק ביציאה מהדף. נותרו ",
					Math.max(left, 0),
					" מתוך ",
					20,
					" הודעות."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-0 flex-1 overflow-y-auto",
				children: msgs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatWelcome, {
					composer,
					onSelect: setText
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-3xl gap-7 px-4 py-8",
					children: [
						msgs.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatMessage, {
							role: m.role,
							content: m.content,
							request: m.role === "assistant" ? msgs[i - 1]?.content ?? "" : "",
							streaming: busy && i === msgs.length - 1,
							builderMode: mode === "builder",
							defaultPlannerCollapsed: false,
							onRefineHtml: refineHtmlInGuest
						}, i)),
						left <= 0 && !busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-card p-5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "סיימתם את הודעות ההתנסות. צרו חשבון חינמי כדי להמשיך ולשמור שיחות." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "mt-3 bg-gold text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									children: "יצירת חשבון"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
					]
				})
			}),
			msgs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3 pb-4 sm:px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-3xl",
					children: composer
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-xs text-muted-foreground",
					children: "SUPER AI יכולה לטעות. כדאי לבדוק מידע חשוב."
				})]
			})
		]
	});
}
//#endregion
export { GuestPage as component };
