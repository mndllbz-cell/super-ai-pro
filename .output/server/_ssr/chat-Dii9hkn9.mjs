import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as messagesQuery, t as conversationsQuery } from "./chat-queries-CkeGjrWC.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-7WwZeedi.mjs";
import { t as Route } from "./chat-rAcI_stT.mjs";
import { i as extractHtml, o as messageWithAttachment, r as detectChatCreationIntent } from "./studio-Br1nkbQ0.mjs";
import { i as generateClientImage } from "./image-generation-BZZLKzKv.mjs";
import { n as ChatMessage, r as ChatWelcome, t as ChatComposer } from "./ChatWelcome-BmeJtRx5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-Dii9hkn9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ERRORS = {
	missing_ai_key: "מנוע ה-AI עדיין לא מחובר.",
	missing_openrouter_key: "חיבור OpenRouter עדיין לא הוגדר בהגדרות הסודות.",
	invalid_openrouter_key: "מפתח OpenRouter אינו תקף. יש לעדכן אותו בהגדרות הסודות.",
	openrouter_credits: "חיבור OpenRouter דורש טעינת קרדיטים או מודל חינמי זמין.",
	model_unavailable: "המודל החינמי אינו זמין כרגע. נסו שוב מאוחר יותר.",
	daily_limit: "הגעתם למכסת ההודעות היומית של המסלול שלכם. נסו שוב מחר או שדרגו ל-Premium.",
	credits: "נגמרו הקרדיטים של מנוע ה-AI. יש להוסיף קרדיטים בהגדרות סביבת העבודה.",
	rate_limit: "יותר מדי בקשות כרגע. המתינו רגע ונסו שוב.",
	unauthorized: "פג תוקף ההתחברות. התחברו מחדש."
};
function ChatPage() {
	const { c, q } = Route.useSearch();
	const navigate = useNavigate();
	const qc = useQueryClient();
	const { data: saved } = useSuspenseQuery(messagesQuery(c));
	const { data: convs } = useSuspenseQuery(conversationsQuery());
	const [text, setText] = (0, import_react.useState)(q ?? "");
	const [attachment, setAttachment] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("fast");
	const [enhancing, setEnhancing] = (0, import_react.useState)(false);
	const abortRef = (0, import_react.useRef)(null);
	const endRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
	}, [saved.length, pending?.assistant]);
	(0, import_react.useEffect)(() => {
		if (q) setText(q);
	}, [q]);
	async function enhancePrompt() {
		if (enhancing || busy || text.trim().length < 2) return;
		setEnhancing(true);
		try {
			const { data: s } = await supabase.auth.getSession();
			const response = await fetch("/api/studio", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${s.session?.access_token ?? ""}`
				},
				body: JSON.stringify({
					kind: "enhance",
					prompt: text.trim(),
					targetKind: mode === "builder" ? "builder" : "chat"
				})
			});
			const result = await response.json().catch(() => ({}));
			if (!response.ok || !result.enhanced) {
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
	async function refineHtmlInChat(kind, improvementPrompt, currentHtml, inspirationImage, autoFix = false) {
		try {
			const { data: s } = await supabase.auth.getSession();
			const response = await fetch("/api/studio", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${s.session?.access_token ?? ""}`
				},
				body: JSON.stringify({
					kind,
					prompt: improvementPrompt,
					existingHtml: currentHtml,
					...autoFix ? { autoFix: true } : {},
					...inspirationImage ? { imageData: inspirationImage } : {}
				})
			});
			const result = await response.json().catch(() => ({}));
			if (!response.ok || !result.html) {
				if (result.error === "tool_limit") {
					navigate({ to: "/upgrade" });
					return null;
				}
				toast.error(ERRORS[result.error ?? ""] ?? "העדכון לא הושלם. נסו שוב.");
				return null;
			}
			return extractHtml(result.html) ?? result.html;
		} catch {
			toast.error("החיבור נקטע במהלך העדכון.");
			return null;
		}
	}
	async function send() {
		if (!text.trim() && !attachment || busy) return;
		const base = text;
		const currentAttachment = attachment;
		const message = messageWithAttachment(base, currentAttachment);
		const creationIntent = detectChatCreationIntent(base, Boolean(currentAttachment));
		setText("");
		setAttachment(null);
		setBusy(true);
		if (creationIntent?.kind === "image") {
			setPending({
				user: message,
				assistant: "🎨 יוצר תמונה אמיתית..."
			});
			const ctrl = new AbortController();
			abortRef.current = ctrl;
			try {
				const result = await generateClientImage(base, {
					size: "1024x1024",
					signal: ctrl.signal
				});
				const assistantContent = `הנה התמונה שיצרתי עבורך:\n\n![${base.replace(/[\[\]()]/g, "").slice(0, 80)}](${result.remoteUrl})`;
				setPending({
					user: message,
					assistant: assistantContent
				});
				const { data: userData } = await supabase.auth.getUser();
				const userId = userData.user?.id;
				let convId = c;
				if (userId) {
					if (!convId) {
						const title = base.split("\n")[0]?.slice(0, 60) || "יצירת תמונה";
						const { data: conv } = await supabase.from("conversations").insert({
							user_id: userId,
							title
						}).select("id").single();
						if (conv?.id) convId = conv.id;
					}
					if (convId) {
						await supabase.from("messages").insert([{
							conversation_id: convId,
							user_id: userId,
							role: "user",
							content: message
						}, {
							conversation_id: convId,
							user_id: userId,
							role: "assistant",
							content: assistantContent
						}]);
						await supabase.from("conversations").update({ updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", convId);
						await qc.invalidateQueries({ queryKey: ["conversations"] });
						if (convId !== c) {
							await qc.fetchQuery(messagesQuery(convId));
							navigate({
								to: "/chat",
								search: { c: convId },
								replace: true
							});
						} else await qc.invalidateQueries({ queryKey: ["messages", c ?? "new"] });
					}
				}
			} catch (e) {
				if (!(e instanceof DOMException && e.name === "AbortError")) {
					toast.error("לא ניתן ליצור את התמונה כרגע. נסו שוב.");
					setText(base);
					setAttachment(currentAttachment);
				}
			} finally {
				setBusy(false);
				abortRef.current = null;
				setPending(null);
			}
			return;
		}
		setPending({
			user: message,
			assistant: ""
		});
		const ctrl = new AbortController();
		abortRef.current = ctrl;
		let newId = null;
		try {
			const { data: s } = await supabase.auth.getSession();
			const res = await fetch("/api/chat", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${s.session?.access_token ?? ""}`
				},
				body: JSON.stringify({
					message,
					mode,
					...c ? { conversationId: c } : {},
					...currentAttachment && currentAttachment.kind !== "text" ? { attachment: currentAttachment } : {}
				}),
				signal: ctrl.signal
			});
			if (!res.ok || !res.body) {
				const err = await res.json().catch(() => ({}));
				if (err.error === "daily_limit") {
					setPending(null);
					navigate({ to: "/upgrade" });
					return;
				}
				toast.error(ERRORS[err.error ?? ""] ?? "משהו השתבש. נסו שוב.");
				setText(base);
				setAttachment(currentAttachment);
				setPending(null);
				return;
			}
			newId = res.headers.get("x-conversation-id");
			const reader = res.body.getReader();
			const dec = new TextDecoder();
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				const chunk = dec.decode(value, { stream: true });
				setPending((p) => p ? {
					...p,
					assistant: p.assistant + chunk
				} : p);
			}
		} catch (e) {
			if (!(e instanceof DOMException && e.name === "AbortError")) toast.error("החיבור נקטע. נסו שוב.");
		} finally {
			setBusy(false);
			abortRef.current = null;
			await qc.invalidateQueries({ queryKey: ["conversations"] });
			if (newId && newId !== c) {
				await qc.fetchQuery(messagesQuery(newId));
				navigate({
					to: "/chat",
					search: { c: newId },
					replace: true
				});
			} else await qc.invalidateQueries({ queryKey: ["messages", c ?? "new"] });
			setPending(null);
		}
	}
	const shown = [...saved.map((m) => ({
		id: m.id,
		role: m.role,
		content: m.content
	}))];
	if (pending) {
		shown.push({
			id: "p-u",
			role: "user",
			content: pending.user
		});
		shown.push({
			id: "p-a",
			role: "assistant",
			content: pending.assistant
		});
	}
	const title = convs.find((x) => x.id === c)?.title;
	const composer = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatComposer, {
		value: text,
		onChange: setText,
		onSend: () => void send(),
		onStop: () => abortRef.current?.abort(),
		busy,
		attachment,
		onAttachment: setAttachment,
		mode,
		onModeChange: setMode,
		onEnhancePrompt: () => void enhancePrompt(),
		enhancing
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		activeId: c,
		title: title ?? "שיחה חדשה",
		clean: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-0 flex-1 overflow-y-auto",
			children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatWelcome, {
				composer,
				onSelect: setText
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-3xl gap-7 px-4 py-8",
				children: [shown.map((m, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatMessage, {
					role: m.role,
					content: m.content,
					request: m.role === "assistant" ? shown[index - 1]?.content ?? "" : "",
					streaming: busy && m.id === "p-a",
					builderMode: mode === "builder",
					defaultPlannerCollapsed: m.id !== "p-a",
					onRefineHtml: refineHtmlInChat
				}, m.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })]
			})
		}), shown.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-3 pb-4 sm:px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-3xl",
				children: composer
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-xs text-muted-foreground",
				children: "SUPER AI יכולה לטעות. כדאי לבדוק מידע חשוב."
			})]
		})]
	});
}
//#endregion
export { ChatPage as component };
