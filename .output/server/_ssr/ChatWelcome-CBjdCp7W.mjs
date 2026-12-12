import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-CMvTnoYC.mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { $ as Download, G as Hammer, H as Image, J as FileText, L as Mail, M as Mic, N as MicOff, X as Eye, _ as ShieldCheck, ft as CalendarCheck2, i as WalletCards, lt as Check, m as Sparkles, mt as ArrowUp, n as X, nt as CodeXml, p as Square, pt as BriefcaseBusiness, r as WandSparkles, s as UsersRound, t as Zap, tt as Copy, ut as Camera, v as Share2, w as PenLine, y as ScanLine, z as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as sandboxPreview, i as extractHtml, r as detectChatCreationIntent, s as readChatAttachment } from "./studio-Br1nkbQ0.mjs";
import { n as LiveCodePreview, r as LiveProjectPlanner, t as CodeBlock } from "./image-generation-D9XyaIAi.mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ChatWelcome-CBjdCp7W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Browser speech-to-text dictation (Hebrew). Groundwork for full voice conversation. */
function useDictation(onText) {
	const [listening, setListening] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => () => {
		ref.current?.stop();
	}, []);
	function supported() {
		const w = window;
		return Boolean(w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]);
	}
	function toggle() {
		if (listening) {
			ref.current?.stop();
			return true;
		}
		const w = window;
		const Ctor = w["SpeechRecognition"] ?? w["webkitSpeechRecognition"];
		if (!Ctor) return false;
		const r = new Ctor();
		r.lang = "he-IL";
		r.interimResults = false;
		r.continuous = false;
		r.onresult = (e) => {
			let t = "";
			for (let i = 0; i < e.results.length; i++) t += e.results[i]?.[0]?.transcript ?? "";
			if (t) onText(t);
		};
		r.onend = () => setListening(false);
		r.onerror = () => setListening(false);
		ref.current = r;
		try {
			r.start();
		} catch {
			return false;
		}
		setListening(true);
		return true;
	}
	return {
		listening,
		toggle,
		supported
	};
}
function ChatComposer({ value, onChange, onSend, onStop, busy, disabled = false, attachment, onAttachment, mode = "fast", onModeChange, onEnhancePrompt, enhancing = false }) {
	const fileRef = (0, import_react.useRef)(null);
	const dictation = useDictation((text) => onChange(value ? `${value} ${text}` : text));
	async function chooseFile(file) {
		if (!file) return;
		try {
			onAttachment(await readChatAttachment(file));
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "לא ניתן לקרוא את הקובץ.");
		}
	}
	function mic() {
		if (!dictation.toggle()) toast.info("הדפדפן שלכם לא תומך בהכתבה קולית. נסו ב-Chrome.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [onModeChange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 px-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "group",
				"aria-label": "בחירת מצב שיחה",
				className: "inline-flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: busy || disabled,
					onClick: () => onModeChange("fast"),
					"aria-pressed": mode === "fast",
					className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${mode === "fast" ? {
						backgroundColor: "#1d4ed8",
						color: "#ffffff"
					} : {
						backgroundColor: "#e2e8f0",
						color: "#0f172a"
					}}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-3.5 text-primary" }), "תשובה מהירה"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: busy || disabled,
					onClick: () => onModeChange("builder"),
					"aria-pressed": mode === "builder",
					className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${mode === "builder" ? {
						backgroundColor: "#1d4ed8",
						color: "#ffffff"
					} : {
						backgroundColor: "#e2e8f0",
						color: "#0f172a"
					}}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hammer, { className: "size-3.5" }), "מצב בונה-על (Super Builder)"]
				})]
			}), mode === "builder" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-primary/90",
				children: "בנייה מלאה של אתרים, אפליקציות ומשחקים חיים"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `rounded-[28px] border bg-white p-2.5 text-start  backdrop-blur transition-colors focus-within:border-primary/50 ${mode === "builder" ? "border-primary/40" : "border-[#0f172a]"}`,
			children: [
				attachment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "m-1 inline-flex max-w-full items-center gap-2 rounded-xl bg-secondary px-3 py-1.5 text-sm",
					children: [
						attachment.kind === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-4 shrink-0 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 shrink-0 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: attachment.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon",
							"aria-label": "הסרת קובץ",
							onClick: () => onAttachment(null),
							className: "size-7",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value,
					disabled: disabled || enhancing,
					onChange: (event) => onChange(event.target.value),
					onKeyDown: (event) => {
						if (event.key === "Enter" && !event.shiftKey) {
							event.preventDefault();
							onSend();
						}
					},
					placeholder: disabled ? "הירשמו כדי להמשיך" : mode === "builder" ? "תארו את האתר, האפליקציה או המשחק שתרצו לבנות במצב בונה-על…" : "שאלו, כתבו או צרפו כל דבר…",
					"aria-label": "הודעה ל-SUPER AI",
					rows: 2,
					style: {
						backgroundColor: "#ffffff",
						color: "#0f172a"
					},
					className: "max-h-48 min-h-20 w-full resize-none px-3 py-2 outline-hidden placeholder-text-[#64748b] sm:text-lg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 px-1 pb-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								className: "hidden",
								accept: "image/jpeg,image/png,image/webp,application/pdf,.txt,.md,.csv,.json,.js,.ts,.tsx,.jsx,.py,.html,.css,.xml,.yml,.yaml,.sql",
								onChange: (event) => {
									chooseFile(event.target.files?.[0]);
									event.target.value = "";
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								title: "מצלמה או העלאת קובץ",
								"aria-label": "מצלמה או העלאת קובץ",
								disabled,
								onClick: () => fileRef.current?.click(),
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								title: "דיבור חופשי",
								"aria-label": dictation.listening ? "עצירת הקלטה" : "הכתבה קולית",
								disabled,
								onClick: mic,
								className: `rounded-full ${dictation.listening ? "text-destructive" : ""}`,
								children: dictation.listening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden px-2 text-xs text-muted-foreground sm:inline",
								children: "תמונה, PDF או טקסט"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [onEnhancePrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							title: "שדרג רעיון קצר להנחיית עיצוב ופיתוח מקצועית",
							disabled: disabled || busy || enhancing || value.trim().length < 2,
							onClick: onEnhancePrompt,
							className: "h-10 rounded-full border-primary/35 bg-primary/10 px-3.5 text-xs font-medium text-primary hover:bg-primary/20",
							children: [enhancing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "size-3.5" }), enhancing ? "משדרג…" : "שדרג בקשה"]
						}), busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "icon",
							"aria-label": "עצירה",
							variant: "secondary",
							className: "size-11 rounded-full",
							onClick: onStop,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" })
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "icon",
							title: "שליחה",
							"aria-label": "שליחה",
							className: "size-11 rounded-full bg-gold text-primary-foreground hover:opacity-90",
							disabled: disabled || enhancing || !value.trim() && !attachment,
							onClick: onSend,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {})
						})]
					})]
				})
			]
		})]
	});
}
var TASK_INTENT = /רשימ|משימ|קניות|צ['’]?ק|צק.?ליסט|checklist|to.?do|ארגון יום|תכנון יום/i;
var EMAIL_INTENT = /מייל|אימייל|מכתב|פנייה|פניה|e.?mail/i;
function checklistItems(content) {
	return content.split("\n").map((line) => line.match(/^\s*[-*]\s*\[[ xX]\]\s+(.+?)\s*$/)?.[1]?.trim()).filter((item) => Boolean(item)).slice(0, 30);
}
function expertViews(content) {
	const views = [];
	const parts = content.split(/^###\s*(מעשי|זהיר|כלכלי)\s*$/m);
	for (let index = 1; index < parts.length; index += 2) {
		const role = parts[index];
		const text = parts[index + 1]?.trim();
		if (role && text) views.push({
			role,
			text
		});
	}
	return [
		"מעשי",
		"זהיר",
		"כלכלי"
	].map((role) => views.find((view) => view.role === role)).filter((view) => Boolean(view));
}
function responseModel(request, content) {
	const checklist = TASK_INTENT.test(request) ? checklistItems(content) : [];
	const experts = expertViews(content);
	let displayContent = content;
	if (checklist.length) displayContent = displayContent.replace(/^\s*[-*]\s*\[[ xX]\]\s+.+$/gm, "");
	if (experts.length === 3) {
		const start = displayContent.search(/^###\s*מעשי\s*$/m);
		if (start >= 0) displayContent = displayContent.slice(0, start);
	}
	return {
		displayContent: displayContent.replace(/\n{3,}/g, "\n\n").trim(),
		checklist,
		experts: experts.length === 3 ? experts : [],
		isEmail: EMAIL_INTENT.test(request)
	};
}
function checklistShareText(items, checked) {
	return items.map((item, index) => `${checked[index] ? "☑" : "☐"} ${item}`).join("\n");
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		toast.success("הועתק");
	} catch {
		toast.error("לא ניתן להעתיק בדפדפן הזה.");
	}
}
function whatsapp(text) {
	window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}
function ResponseActions({ request, content }) {
	const model = responseModel(request, content);
	const [checked, setChecked] = (0, import_react.useState)(() => model.checklist.map(() => false));
	const experts = [
		{
			view: model.experts.find((item) => item.role === "מעשי"),
			icon: BriefcaseBusiness,
			color: "border-chart-3/30 bg-chart-3/10 text-chart-3"
		},
		{
			view: model.experts.find((item) => item.role === "זהיר"),
			icon: ShieldCheck,
			color: "border-chart-4/30 bg-chart-4/10 text-chart-4"
		},
		{
			view: model.experts.find((item) => item.role === "כלכלי"),
			icon: WalletCards,
			color: "border-chart-2/30 bg-chart-2/10 text-chart-2"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 grid gap-3 not-prose",
		children: [
			model.checklist.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-primary/20 bg-primary/5 p-4",
				"aria-label": "צ'ק־ליסט לסימון",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-medium",
							children: "הרשימה שלי"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground",
							children: [
								checked.filter(Boolean).length,
								" מתוך ",
								model.checklist.length,
								" הושלמו"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-1.5",
						children: model.checklist.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setChecked((current) => current.map((value, i) => i === index ? !value : value)),
							className: "flex items-start gap-3 rounded-xl px-2 py-2 text-start hover:bg-primary/5",
							"aria-pressed": checked[index],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border ${checked[index] ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`,
								children: checked[index] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: checked[index] ? "text-muted-foreground line-through" : "",
								children: item
							})]
						}, `${index}-${item}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						className: "mt-3",
						onClick: () => whatsapp(checklistShareText(model.checklist, checked)),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }), " שיתוף הרשימה בוואטסאפ"]
					})
				]
			}),
			model.experts.length === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid gap-2 sm:grid-cols-3",
				"aria-label": "חדר מומחים",
				children: experts.map(({ view, icon: Icon, color }) => view && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `rounded-2xl border p-4 ${color}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-2 font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }),
							" ",
							view.role
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-foreground",
						children: view.text
					})]
				}, view.role))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1 text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						onClick: () => void copyText(content),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), " העתקה"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						onClick: () => whatsapp(content),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }), " שיתוף בוואטסאפ"]
					}),
					model.isEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:?subject=${encodeURIComponent("טיוטה מ-SUPER AI")}&body=${encodeURIComponent(content)}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }), " פתיחה במייל"]
						})
					})
				]
			})
		]
	});
}
function isTableSeparator(line) {
	const trimmed = line.trim();
	if (!trimmed.includes("|")) return false;
	const cells = trimmed.replace(/^\|/, "").replace(/\|$/, "").split("|");
	return cells.length >= 2 && cells.every((cell) => /^\s*:?-{2,}:?\s*$/.test(cell));
}
function splitTableRow(line) {
	return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}
function splitTablesFromProse(text) {
	const lines = text.split("\n");
	const segments = [];
	let proseBuffer = [];
	const flushProse = () => {
		const joined = proseBuffer.join("\n").trim();
		if (joined) segments.push({
			kind: "prose",
			text: joined
		});
		proseBuffer = [];
	};
	let i = 0;
	while (i < lines.length) {
		const current = lines[i] ?? "";
		const next = lines[i + 1] ?? "";
		if (current.includes("|") && isTableSeparator(next)) {
			const headers = splitTableRow(current);
			if (headers.length >= 2) {
				flushProse();
				i += 2;
				const rows = [];
				while (i < lines.length) {
					const rowLine = lines[i] ?? "";
					if (!rowLine.trim() || !rowLine.includes("|")) break;
					rows.push(splitTableRow(rowLine));
					i += 1;
				}
				segments.push({
					kind: "table",
					headers,
					rows
				});
				continue;
			}
		}
		proseBuffer.push(current);
		i += 1;
	}
	flushProse();
	return segments;
}
function parseMarkdownSegments(content) {
	const segments = [];
	const fenceRegex = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
	let lastIndex = 0;
	let match;
	while ((match = fenceRegex.exec(content)) !== null) {
		if (match.index > lastIndex) {
			const before = content.slice(lastIndex, match.index);
			segments.push(...splitTablesFromProse(before));
		}
		segments.push({
			kind: "code",
			language: (match[1] ?? "").trim(),
			code: (match[2] ?? "").replace(/\n$/, "")
		});
		lastIndex = match.index + match[0].length;
	}
	if (lastIndex < content.length) {
		const tail = content.slice(lastIndex);
		const unclosed = tail.match(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*)$/);
		if (unclosed && typeof unclosed.index === "number") {
			const beforeUnclosed = tail.slice(0, unclosed.index);
			if (beforeUnclosed) segments.push(...splitTablesFromProse(beforeUnclosed));
			segments.push({
				kind: "code",
				language: (unclosed[1] ?? "").trim(),
				code: (unclosed[2] ?? "").replace(/\n$/, "")
			});
		} else segments.push(...splitTablesFromProse(tail));
	}
	return segments;
}
async function downloadImageUrl(src, alt) {
	try {
		const blob = await (await fetch(src, { mode: "cors" })).blob();
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${(alt || "super-ai-image").replace(/[^a-zA-Z0-9\u0590-\u05FF_-]+/g, "-").slice(0, 40)}.jpg`;
		a.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
	} catch {
		window.open(src, "_blank", "noopener,noreferrer");
		toast.info("התמונה נפתחה בכרטיסייה חדשה לשמירה.");
	}
}
var PROSE_COMPONENTS = {
	code: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
		dir: "ltr",
		style: {
			direction: "ltr",
			unicodeBidi: "isolate"
		},
		className: "mx-0.5 inline-block rounded-md bg-secondary/90 px-1.5 py-0.5 font-mono text-[0.86em] text-primary",
		children
	}),
	a: ({ href, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "text-primary underline underline-offset-4 hover:opacity-80",
		children
	}),
	img: ({ src, alt }) => {
		if (!src) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "my-3 block overflow-hidden rounded-2xl border border-border bg-card/60 p-3 not-prose",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: alt || "תמונה שנוצרה ב-SUPER AI",
				className: "mx-auto max-h-[420px] w-auto max-w-full rounded-xl object-contain"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mt-2.5 flex items-center justify-between gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: alt || "תמונה שנוצרה ב-SUPER AI"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => void downloadImageUrl(src, alt),
					className: "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), "הורדת תמונה"]
				})]
			})]
		});
	}
};
function MarkdownContent({ content }) {
	const segments = parseMarkdownSegments(content);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: segments.map((seg, idx) => {
			if (seg.kind === "code") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
				code: seg.code,
				language: seg.language
			}, idx);
			if (seg.kind === "table") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "my-3 overflow-x-auto rounded-2xl border border-border bg-card/70 shadow-sm not-prose",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full border-collapse text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "border-b border-border bg-secondary/75",
						children: seg.headers.map((header, colIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							dir: "auto",
							className: "px-4 py-2.5 text-start font-semibold text-foreground",
							children: header
						}, colIdx))
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-border/60",
						children: seg.rows.map((row, rowIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "transition-colors hover:bg-secondary/30",
							children: seg.headers.map((_, colIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								dir: "auto",
								className: "px-4 py-2.5 align-top leading-relaxed text-foreground/90",
								children: row[colIdx] ?? ""
							}, colIdx))
						}, rowIdx))
					})]
				})
			}, idx);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				dir: "auto",
				className: "prose prose-invert max-w-none leading-relaxed",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
					components: PROSE_COMPONENTS,
					children: seg.text
				})
			}, idx);
		})
	});
}
function hasArtifact(request, content) {
	const hasCode = /```(?:html|css|javascript|js|typescript|ts|tsx|jsx|python|py|json|sql)?/i.test(content);
	const isDoc = /מייל|אימייל|מכתב|מסמך|פנייה|פניה/i.test(request);
	return !hasCode && isDoc;
}
function ArtifactPanel({ request: _request, content }) {
	const [preview, setPreview] = (0, import_react.useState)(false);
	const html = extractHtml(content);
	const isCode = /```/.test(content);
	async function copy() {
		try {
			await navigator.clipboard.writeText(content);
			toast.success("התוכן הועתק");
		} catch {
			toast.error("לא ניתן להעתיק בדפדפן הזה.");
		}
	}
	function download() {
		const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = html ? "super-ai.html" : "super-ai.txt";
		anchor.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "overflow-hidden rounded-2xl border border-primary/20 bg-card/60",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2 text-sm font-medium",
					children: [isCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "size-4 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" }), isCode ? "קוד ותצוגה מקדימה" : "מסמך מוכן"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					children: [
						html && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setPreview(!preview),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }),
								" ",
								preview ? "הסתרת תצוגה" : "תצוגה מקדימה"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => void copy(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), " העתקה"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: download,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " הורדה"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownContent, { content })
			}),
			html && preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "תצוגה מקדימה שנוצרה",
				srcDoc: sandboxPreview(html),
				sandbox: "allow-scripts",
				className: "h-[480px] w-full border-t border-border bg-background"
			})
		]
	});
}
function stripHtmlBlock(content) {
	return content.replace(/```(?:html|htm)?\s*[\s\S]*?```/gi, "").replace(/<!doctype\s+html[\s\S]*<\/html>/gi, "").replace(/<html[\s\S]*<\/html>/gi, "").trim();
}
function ChatMessage({ role, content, request, streaming = false, builderMode = false, defaultPlannerCollapsed = false, onRefineHtml }) {
	if (role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-start",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-0 max-w-[88%] whitespace-pre-wrap break-words rounded-3xl rounded-tr-md bg-secondary px-4 py-3 leading-relaxed sm:max-w-[80%]",
			children: content
		})
	});
	const model = responseModel(request, content);
	const fullHtml = !streaming ? extractHtml(content) : null;
	const intent = detectChatCreationIntent(request);
	const isCodeFix = /תקן לי את הקוד|שגיאה בקוד|באג בקוד|תיקון קוד|מה הבעיה בקוד|fix this code|debug/i.test(request);
	const isBuildRequest = !isCodeFix && (builderMode || intent?.kind === "website" || intent?.kind === "game" || intent?.kind === "flyer" || /(?:בנה|תבנה|צור|תיצור|עצב|תעצב|הכן|תכין|כתוב|פתח).*(?:אתר|משחק|אפליקציה|כלי|מחשבון|עלון|דף נחיתה)/i.test(request) || /```html|<!doctype\s+html|<html[\s>]/i.test(content));
	const isBuildOutput = Boolean(fullHtml && !isCodeFix);
	const buildKind = intent?.kind === "game" || /משחק/i.test(request) ? "game" : intent?.kind === "flyer" || /עלון|פלייר|כרזה/i.test(request) ? "flyer" : "website";
	const introText = isBuildOutput ? stripHtmlBlock(model.displayContent) : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-gold",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-primary-foreground" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 max-w-none flex-1 break-words",
			children: [streaming && isBuildRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveProjectPlanner, {
				prompt: request,
				kind: buildKind,
				active: true,
				completed: false,
				streamedCode: content
			}) : isBuildOutput && fullHtml ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveProjectPlanner, {
						prompt: request,
						kind: buildKind,
						active: false,
						completed: true,
						streamedCode: fullHtml,
						defaultCollapsed: defaultPlannerCollapsed
					}),
					introText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownContent, { content: introText }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveCodePreview, {
						initialHtml: fullHtml,
						kind: buildKind,
						onUpdateRequest: onRefineHtml ? (imp, cur, img, autoFix) => onRefineHtml(buildKind, imp, cur, img, autoFix) : void 0,
						compact: true
					})
				]
			}) : hasArtifact(request, content) && !streaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArtifactPanel, {
				request,
				content: model.displayContent
			}) : model.displayContent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownContent, { content: model.displayContent }), streaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mr-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-primary align-middle" })]
			}) : content ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "animate-pulse text-muted-foreground",
				children: "חושב…"
			}), content && !streaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponseActions, {
				request,
				content
			})]
		})]
	});
}
var WELCOME_ICONS = [
	ScanLine,
	PenLine,
	CalendarCheck2,
	UsersRound
];
function ChatWelcome({ composer, onSelect }) {
	const { t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-3xl flex-col items-center px-4 pb-8 pt-[7vh] text-center sm:pt-[10vh]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary",
				children: t.welcomeBadge
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "max-w-2xl text-balance font-display text-3xl font-bold leading-tight sm:text-5xl",
				children: t.welcomeHeadline
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg",
				children: t.welcomeSubtitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 w-full",
				children: composer
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid w-full gap-3 sm:grid-cols-2",
				children: t.examples.map((example, index) => {
					const Icon = WELCOME_ICONS[index % WELCOME_ICONS.length];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelect(example.prompt),
						className: "group flex items-start gap-3 rounded-2xl border border-border bg-card/55 p-4 text-start shadow-sm transition-colors hover:border-primary/40 hover:bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-medium",
								children: example.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm leading-snug text-muted-foreground",
								children: example.description
							})]
						})]
					}, index);
				})
			})
		]
	});
}
//#endregion
export { ChatMessage as n, ChatWelcome as r, ChatComposer as t };
