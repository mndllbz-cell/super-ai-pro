import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { $ as Copy, A as Minimize2, F as Maximize2, R as LoaderCircle, S as Play, T as Palette, V as ImagePlus, X as ExternalLink, Y as EyeOff, Z as Download, d as Terminal, et as CodeXml, ft as ArrowRight, g as ShieldCheck, h as Smartphone, it as ChevronUp, k as Monitor, m as Sparkles, n as X, nt as Circle, ot as ChevronDown, pt as ArrowLeft, r as WandSparkles, rt as CircleCheck, st as Check, z as LayoutTemplate } from "../_libs/lucide-react.mjs";
import { t as Button } from "./TopControls-B2cbXzHd.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as isWebPreviewLanguage, c as sandboxPreview, l as wrapSnippetAsHtml, s as readChatAttachment } from "./studio-Br1nkbQ0.mjs";
import { t as html2canvas } from "../_libs/html2canvas.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/image-generation-BOmeZgRK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CodeBlock({ code, language }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [showLive, setShowLive] = (0, import_react.useState)(false);
	const previewHtml = isWebPreviewLanguage(language, code) ? wrapSnippetAsHtml(code, language) : null;
	const label = (language || "code").toUpperCase();
	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			toast.success("הקוד הועתק");
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			toast.error("לא ניתן להעתיק בדפדפן הזה.");
		}
	}
	function openNewWindow() {
		if (!previewHtml) return;
		const url = URL.createObjectURL(new Blob([sandboxPreview(previewHtml)], { type: "text/html" }));
		window.open(url, "_blank", "noopener,noreferrer");
		window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		dir: "ltr",
		style: {
			direction: "ltr",
			textAlign: "left",
			unicodeBidi: "isolate"
		},
		className: "my-3 overflow-hidden rounded-2xl border border-border/80 bg-[#0b0f17] text-slate-100 shadow-md not-prose",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "rtl",
				className: "flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#121826] px-3.5 py-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: () => void handleCopy(),
							className: "h-7 gap-1.5 rounded-lg px-2.5 text-xs text-slate-200 hover:bg-white/10 hover:text-white",
							children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), copied ? "הועתק" : "העתק קוד"]
						}),
						previewHtml && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: showLive ? "default" : "secondary",
							size: "sm",
							onClick: () => setShowLive((prev) => !prev),
							className: "h-7 gap-1.5 rounded-lg px-2.5 text-xs",
							children: [showLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3.5" }), showLive ? "סגור תצוגה חיה" : "תצוגה חיה"]
						}),
						previewHtml && showLive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: openNewWindow,
							className: "h-7 gap-1 rounded-lg px-2 text-xs text-slate-300 hover:bg-white/10 hover:text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" }), "חלון"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					dir: "ltr",
					className: "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "size-3.5 text-primary" }), label]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				dir: "ltr",
				style: {
					direction: "ltr",
					textAlign: "left",
					unicodeBidi: "isolate"
				},
				className: "max-h-[440px] overflow-x-auto overflow-y-auto p-4 font-mono text-[13px] leading-6 text-slate-100",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					dir: "ltr",
					style: {
						direction: "ltr",
						textAlign: "left",
						unicodeBidi: "isolate"
					},
					className: "block whitespace-pre",
					children: code
				})
			}),
			previewHtml && showLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-white/10 bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: "תצוגה חיה של הקוד",
					srcDoc: sandboxPreview(previewHtml),
					sandbox: "allow-scripts",
					className: "h-[400px] w-full bg-white"
				})
			})
		]
	});
}
function LiveCodePreview({ initialHtml, kind, onUpdateRequest, compact = false }) {
	const [versions, setVersions] = (0, import_react.useState)([initialHtml]);
	const [versionIndex, setVersionIndex] = (0, import_react.useState)(0);
	const [viewport, setViewport] = (0, import_react.useState)("desktop");
	const [fullscreen, setFullscreen] = (0, import_react.useState)(false);
	const [improvement, setImprovement] = (0, import_react.useState)("");
	const [inspiration, setInspiration] = (0, import_react.useState)(null);
	const [updating, setUpdating] = (0, import_react.useState)(false);
	const [autoFixing, setAutoFixing] = (0, import_react.useState)(false);
	const [exportingPng, setExportingPng] = (0, import_react.useState)(false);
	const [showCode, setShowCode] = (0, import_react.useState)(false);
	const iframeRef = (0, import_react.useRef)(null);
	const imageInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setVersions([initialHtml]);
		setVersionIndex(0);
	}, [initialHtml]);
	(0, import_react.useEffect)(() => {
		if (!fullscreen) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setFullscreen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [fullscreen]);
	const currentHtml = versions[versionIndex] ?? initialHtml;
	const canGoBack = versionIndex > 0;
	const canGoForward = versionIndex < versions.length - 1;
	const busy = updating || autoFixing;
	function goBackVersion() {
		if (!canGoBack || busy) return;
		setVersionIndex((idx) => Math.max(0, idx - 1));
	}
	function goForwardVersion() {
		if (!canGoForward || busy) return;
		setVersionIndex((idx) => Math.min(versions.length - 1, idx + 1));
	}
	async function copyCode() {
		try {
			await navigator.clipboard.writeText(currentHtml);
			toast.success("הקוד הועתק");
		} catch {
			toast.error("לא ניתן להעתיק בדפדפן הזה.");
		}
	}
	function openPreviewWindow() {
		const url = URL.createObjectURL(new Blob([sandboxPreview(currentHtml)], { type: "text/html" }));
		window.open(url, "_blank", "noopener,noreferrer");
		window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
	}
	function downloadHtml() {
		const url = URL.createObjectURL(new Blob([currentHtml], { type: "text/html;charset=utf-8" }));
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = `super-ai-${kind}-v${versionIndex + 1}.html`;
		anchor.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
		toast.success("הקובץ נשמר למחשב!");
	}
	async function downloadFlyerPng() {
		if (exportingPng) return;
		setExportingPng(true);
		try {
			const doc = iframeRef.current?.contentDocument;
			if (!doc || !doc.body) {
				toast.error("לא ניתן לקרוא את העלון לייצוא. נסה שוב בעוד רגע.");
				return;
			}
			const target = doc.body;
			const width = Math.max(doc.documentElement.scrollWidth || 0, target.scrollWidth || 0, 420);
			const height = Math.max(doc.documentElement.scrollHeight || 0, target.scrollHeight || 0, 560);
			const canvas = await html2canvas(target, {
				scale: 2,
				useCORS: true,
				allowTaint: true,
				backgroundColor: "#ffffff",
				width,
				height,
				windowWidth: width,
				windowHeight: height,
				logging: false
			});
			const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
			if (!blob) {
				toast.error("יצירת קובץ ה-PNG נכשלה.");
				return;
			}
			const url = URL.createObjectURL(blob);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = `super-ai-flyer-v${versionIndex + 1}.png`;
			anchor.click();
			window.setTimeout(() => URL.revokeObjectURL(url), 2e3);
			toast.success("העלון נשמר כתמונת PNG למחשב!");
		} catch {
			toast.error("שמירת העלון כתמונה נכשלה בדפדפן זה.");
		} finally {
			setExportingPng(false);
		}
	}
	async function attachInspiration(file) {
		if (!file) return;
		try {
			const parsed = await readChatAttachment(file);
			if (parsed.kind !== "image") {
				toast.error("ניתן לצרף רק תמונת השראה (JPG, PNG או WebP).");
				return;
			}
			setInspiration({
				name: parsed.name,
				data: parsed.data
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "לא ניתן לקרוא את התמונה.");
		}
	}
	async function submitImprovement() {
		if (!onUpdateRequest || busy) return;
		const trimmed = improvement.trim();
		if (trimmed.length < 2 && !inspiration) {
			toast.info("כתבו מה תרצו לשנות, לתקן או להוסיף.");
			return;
		}
		const promptToSend = trimmed || "שפר את העיצוב והסגנון בהתאם לתמונת ההשראה המצורפת.";
		setUpdating(true);
		try {
			const nextHtml = await onUpdateRequest(promptToSend, currentHtml, inspiration?.data, false);
			if (nextHtml) {
				const updated = [...versions.slice(0, versionIndex + 1), nextHtml];
				setVersions(updated);
				setVersionIndex(updated.length - 1);
				setImprovement("");
				setInspiration(null);
				toast.success(`עודכן בהצלחה לגרסה ${updated.length}!`);
			}
		} finally {
			setUpdating(false);
		}
	}
	async function triggerAutoFix() {
		if (!onUpdateRequest || busy) return;
		setAutoFixing(true);
		try {
			const nextHtml = await onUpdateRequest("בצע ביקורת עומק, תיקון באגים ושדרוג מקצועי אוטומטי של העיצוב, האנימציות, הרספונסיביות והקוד.", currentHtml, inspiration?.data, true);
			if (nextHtml) {
				const updated = [...versions.slice(0, versionIndex + 1), nextHtml];
				setVersions(updated);
				setVersionIndex(updated.length - 1);
				toast.success(`הקוד והעיצוב תוקנו ושודרגו לגרסה ${updated.length}!`);
			}
		} finally {
			setAutoFixing(false);
		}
	}
	const label = kind === "game" ? "משחק חי" : kind === "flyer" ? "תצוגת עלון (3:4)" : "תצוגה חיה";
	const downloadLabel = kind === "game" ? "הורד משחק (HTML)" : "הורד אתר מוכן (HTML)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: fullscreen ? "fixed inset-0 z-50 flex flex-col bg-background not-prose" : "flex flex-col overflow-hidden rounded-2xl border border-primary/25 bg-card/80 shadow-sm not-prose",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-medium",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block size-2 rounded-full bg-emerald-400" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground",
							children: [
								"גרסה ",
								versionIndex + 1,
								" מתוך ",
								versions.length
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						kind !== "flyer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center rounded-lg border border-border bg-background/60 p-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: viewport === "desktop" ? "secondary" : "ghost",
								size: "sm",
								onClick: () => setViewport("desktop"),
								title: "תצוגת מחשב (Desktop)",
								className: "h-7 gap-1 px-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "size-3.5" }), "מחשב"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: viewport === "mobile" ? "secondary" : "ghost",
								size: "sm",
								onClick: () => setViewport("mobile"),
								title: "תצוגת נייד (Mobile)",
								className: "h-7 gap-1 px-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-3.5" }), "נייד"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: () => setFullscreen((f) => !f),
							title: fullscreen ? "יציאה ממסך מלא" : "מסך מלא",
							children: [fullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "size-4" }), fullscreen ? "יציאה ממסך מלא" : "מסך מלא"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: () => setShowCode((v) => !v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "size-4" }), showCode ? "הסתר קוד" : "קוד"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: () => void copyCode(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "העתק קוד"]
						}),
						kind === "flyer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "default",
							size: "sm",
							disabled: exportingPng,
							onClick: () => void downloadFlyerPng(),
							className: "bg-gold text-primary-foreground",
							children: [exportingPng ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "הורדת עלון כתמונה (PNG)"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "default",
							size: "sm",
							onClick: downloadHtml,
							className: "bg-gold text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), downloadLabel]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: openPreviewWindow,
							title: "פתיחה בחלון חדש",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-4" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: fullscreen ? "min-h-0 flex-1 overflow-auto bg-muted/25" : "bg-muted/25",
				children: kind === "flyer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full items-center justify-center p-4 sm:p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							ref: iframeRef,
							title: "עלון שנוצר",
							srcDoc: sandboxPreview(currentHtml),
							sandbox: "allow-scripts allow-same-origin",
							className: "size-full bg-white"
						})
					})
				}) : viewport === "mobile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `${fullscreen ? "h-[calc(100vh-190px)]" : "h-[600px]"} w-[375px] max-w-full overflow-hidden rounded-[2rem] border-[6px] border-zinc-800 bg-background shadow-2xl`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							ref: iframeRef,
							title: kind === "game" ? "משחק שנוצר (נייד)" : "אתר שנוצר (נייד)",
							srcDoc: sandboxPreview(currentHtml),
							sandbox: "allow-scripts",
							className: "size-full bg-background"
						})
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					ref: iframeRef,
					title: kind === "game" ? "משחק שנוצר" : "אתר שנוצר",
					srcDoc: sandboxPreview(currentHtml),
					sandbox: "allow-scripts",
					className: `${fullscreen ? "h-full min-h-[480px]" : compact ? "h-[460px]" : "min-h-[520px]"} w-full bg-background`
				})
			}),
			showCode && !fullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-border bg-background/70 p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
					code: currentHtml,
					language: "html"
				})
			}),
			onUpdateRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border bg-card/95 p-3.5",
				children: [inspiration && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: inspiration.data,
							alt: "השראה",
							className: "size-6 rounded object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "max-w-[180px] truncate",
							children: inspiration.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "הסר תמונת השראה",
							onClick: () => setInspiration(null),
							className: "text-muted-foreground hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 lg:flex-row lg:items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: imageInputRef,
							type: "file",
							accept: "image/jpeg,image/png,image/webp",
							className: "hidden",
							onChange: (e) => {
								attachInspiration(e.target.files?.[0]);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 items-center gap-2 rounded-xl border border-input bg-background/70 px-3 py-2 focus-within:border-primary/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: improvement,
								disabled: busy,
								onChange: (e) => setImprovement(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										submitImprovement();
									}
								},
								placeholder: "מה תרצה לשנות, לתקן או להוסיף?",
								className: "w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								disabled: busy,
								onClick: () => imageInputRef.current?.click(),
								title: "צרף תמונת השראה",
								"aria-label": "צרף תמונת השראה",
								className: "size-8 shrink-0 rounded-lg text-muted-foreground hover:text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									disabled: busy || improvement.trim().length < 2 && !inspiration,
									onClick: () => void submitImprovement(),
									className: "bg-gold text-primary-foreground",
									children: [updating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), updating ? "מעדכן…" : "עדכן יצירה"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "secondary",
									disabled: busy,
									onClick: () => void triggerAutoFix(),
									title: "בדוק ותקן באגים, עיצוב ורספונסיביות אוטומטית",
									children: [autoFixing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "size-4 text-primary" }), autoFixing ? "משפר…" : "תקן ושפר אוטומטית"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										disabled: !canGoBack || busy,
										onClick: goBackVersion,
										title: "גרסה קודמת",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" }), "גרסה קודמת"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										disabled: !canGoForward || busy,
										onClick: goForwardVersion,
										title: "גרסה הבאה",
										children: ["גרסה הבאה", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" })]
									})]
								})
							]
						})
					]
				})]
			})
		]
	});
}
var STEPS = [
	{
		id: 1,
		title: "שלב 1 — אפיון ומבנה העמוד",
		detail: "מסדר את מבנה המסכים, התפריטים וחוויית המשתמש...",
		icon: LayoutTemplate
	},
	{
		id: 2,
		title: "שלב 2 — עיצוב חזותי ואנימציות",
		detail: "מתאים צבעים, טיפוגרפיה, כפתורים ואפקטים מיוחדים...",
		icon: Palette
	},
	{
		id: 3,
		title: "שלב 3 — פיתוח הלוגיקה והאינטראקציות",
		detail: "כותב את הקוד החי, התגובות והפיצ'רים המרכזיים...",
		icon: CodeXml
	},
	{
		id: 4,
		title: "שלב 4 — בדיקת איכות וליטוש",
		detail: "בודק תצוגה במחשב ובנייד ומכין להפעלה...",
		icon: ShieldCheck
	}
];
function buildHumanIntro(prompt, kind) {
	const clean = (prompt.split("\n")[0]?.trim() ?? "").replace(/^(?:בנה|תבנה|צור|תיצור|עצב|תעצב|הכן|תכין|כתוב|תכתוב)\s+(?:לי\s+)?(?:בבקשה\s+)?/i, "").trim();
	const topic = clean.length > 52 ? `${clean.slice(0, 49)}…` : clean;
	if (kind === "game") return topic ? `סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך את המשחק (${topic}) ברמה הכי גבוהה:` : "סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך משחק חי, חלק ומהנה:";
	if (kind === "flyer") return topic ? `מעולה! הכנתי תוכנית עיצוב מדויקת כדי לבנות עבורך את העלון (${topic}) בצורה חדה ומקצועית:` : "מעולה! הכנתי תוכנית עיצוב מסודרת כדי לעצב עבורך עלון מרשים ומוכן להורדה:";
	return topic ? `סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך את "${topic}" בצורה מושלמת:` : "סגור! סידרתי לעצמי תוכנית עבודה מסודרת כדי לבנות עבורך את זה בצורה מושלמת:";
}
function fallbackPreviewCode(kind) {
	if (kind === "game") return [
		"<!doctype html>",
		"<html lang=\"he\" dir=\"rtl\">",
		"<head>",
		"  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
		"  <style>",
		"    body { margin: 0; background: radial-gradient(circle at top, #131b35, #070b14); color: #f8fafc; }",
		"    .hud { display: flex; justify-content: space-between; padding: 14px 20px; backdrop-filter: blur(12px); }",
		"    canvas { border-radius: 20px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); }",
		"  </style>",
		"</head>",
		"<body>",
		"  <script>",
		"    const audio = new AudioContext();",
		"    function playSfx(freq, duration = 0.12) { /* Web Audio synthesizer */ }",
		"    let score = 0, level = 1, particles = [];",
		"    function gameLoop(timestamp) {",
		"      updateEntities(timestamp); renderParticles(); requestAnimationFrame(gameLoop);",
		"    }",
		"    requestAnimationFrame(gameLoop);",
		"  <\/script>",
		"</body>",
		"</html>"
	];
	return [
		"<!doctype html>",
		"<html lang=\"he\" dir=\"rtl\">",
		"<head>",
		"  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
		"  <style>",
		"    :root { --accent: #eab308; --surface: rgba(17, 24, 39, 0.78); }",
		"    body { margin: 0; font-family: system-ui, sans-serif; background: #090d16; color: #f8fafc; }",
		"    .hero { display: grid; gap: 24px; padding: clamp(24px, 5vw, 64px); animation: fadeUp 0.6s ease; }",
		"    .card { background: var(--surface); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; }",
		"  </style>",
		"</head>",
		"<body>",
		"  <main class=\"container\" id=\"app\">",
		"    <header class=\"navbar\">...</header>",
		"    <section class=\"hero\">...</section>",
		"  </main>",
		"  <script>",
		"    const state = { activeTab: 'overview', items: [] };",
		"    function renderUI() { /* Dynamic responsive interactions */ }",
		"    document.addEventListener('DOMContentLoaded', renderUI);",
		"  <\/script>",
		"</body>",
		"</html>"
	];
}
function highlightCodeLine(line) {
	const trimmed = line;
	if (/^\s*<\/?[a-zA-Z!]/.test(trimmed)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-sky-400",
		children: trimmed
	});
	if (/^\s*(?:const|let|var|function|return|if|else|for|async|await)\b/.test(trimmed)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-violet-300",
		children: trimmed
	});
	if (/^\s*[a-z-]+\s*:[^;]+;?/.test(trimmed) || /^\s*[.#@a-zA-Z-]+\s*\{/.test(trimmed)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-amber-300",
		children: trimmed
	});
	if (/\/\/|\/\*|<!--/.test(trimmed)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-emerald-400/80",
		children: trimmed
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-slate-200",
		children: trimmed
	});
}
function LiveProjectPlanner({ prompt, kind, active, completed, streamedCode, defaultCollapsed = false }) {
	const [collapsed, setCollapsed] = (0, import_react.useState)(defaultCollapsed);
	const [simulatedStep, setSimulatedStep] = (0, import_react.useState)(1);
	const [simulatedProgress, setSimulatedProgress] = (0, import_react.useState)(defaultCollapsed ? 100 : 8);
	const [typedLinesCount, setTypedLinesCount] = (0, import_react.useState)(defaultCollapsed ? 999 : 2);
	const workbenchRef = (0, import_react.useRef)(null);
	const introText = (0, import_react.useMemo)(() => buildHumanIntro(prompt, kind), [prompt, kind]);
	const sampleLines = (0, import_react.useMemo)(() => fallbackPreviewCode(kind), [kind]);
	const realCodeLines = (0, import_react.useMemo)(() => {
		if (!streamedCode) return [];
		const raw = (streamedCode.match(/```(?:html|htm)?\s*([\s\S]*?)(?:```|$)/i)?.[1] ?? streamedCode).trim();
		if (!raw) return [];
		return raw.split("\n");
	}, [streamedCode]);
	const hasRealHtmlStream = realCodeLines.length > 0 && /<[!a-z]/i.test(realCodeLines.join("\n"));
	const { currentStep, progressPercent } = (0, import_react.useMemo)(() => {
		if (completed) return {
			currentStep: 5,
			progressPercent: 100
		};
		if (hasRealHtmlStream) {
			const joined = realCodeLines.join("\n").toLowerCase();
			let stepFromCode = 1;
			if (joined.includes("<style") || joined.includes("class=")) stepFromCode = 2;
			if (joined.includes("<script") || joined.includes("function ") || joined.includes("const ")) stepFromCode = 3;
			if (joined.includes("</html>") || joined.includes("<\/script>")) stepFromCode = 4;
			return {
				currentStep: Math.max(stepFromCode, Math.min(4, simulatedStep)),
				progressPercent: Math.min(96, Math.max(simulatedProgress, Math.round(realCodeLines.length / 85 * 88) + 8))
			};
		}
		return {
			currentStep: Math.min(4, simulatedStep),
			progressPercent: simulatedProgress
		};
	}, [
		completed,
		hasRealHtmlStream,
		realCodeLines,
		simulatedStep,
		simulatedProgress
	]);
	(0, import_react.useEffect)(() => {
		if (!active || completed) return;
		const timer = window.setInterval(() => {
			setSimulatedProgress((prev) => prev < 92 ? prev + 2 : prev);
			setTypedLinesCount((prev) => prev + 1);
		}, 320);
		const stepTimers = [
			window.setTimeout(() => setSimulatedStep((s) => Math.max(s, 2)), 1400),
			window.setTimeout(() => setSimulatedStep((s) => Math.max(s, 3)), 3200),
			window.setTimeout(() => setSimulatedStep((s) => Math.max(s, 4)), 5400)
		];
		return () => {
			window.clearInterval(timer);
			stepTimers.forEach((t) => window.clearTimeout(t));
		};
	}, [active, completed]);
	(0, import_react.useEffect)(() => {
		if (!completed || defaultCollapsed) return;
		const collapseTimer = window.setTimeout(() => {
			setCollapsed(true);
		}, 550);
		return () => window.clearTimeout(collapseTimer);
	}, [completed, defaultCollapsed]);
	const visibleCodeLines = (0, import_react.useMemo)(() => {
		if (hasRealHtmlStream) return realCodeLines.slice(-14);
		return sampleLines.slice(0, Math.max(2, Math.min(sampleLines.length, typedLinesCount))).slice(-14);
	}, [
		hasRealHtmlStream,
		realCodeLines,
		sampleLines,
		typedLinesCount
	]);
	(0, import_react.useEffect)(() => {
		if (workbenchRef.current) workbenchRef.current.scrollTop = workbenchRef.current.scrollHeight;
	}, [visibleCodeLines.length]);
	if (collapsed && completed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setCollapsed(false),
		className: "mb-3 flex w-full items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-start text-sm font-medium text-emerald-300 shadow-sm backdrop-blur-md transition-all hover:border-emerald-400/50 hover:bg-emerald-500/15 not-prose",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "הושלמו 4/4 שלבי עבודה בהצלחה ✓ — לחץ לצפייה בשלבים" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 shrink-0 text-emerald-400/80" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-live": "polite",
		className: "relative mb-3 overflow-hidden rounded-2xl border border-primary/35 bg-[#0b101b]/90 p-4 shadow-[0_0_32px_-8px_rgba(234,179,8,0.28)] backdrop-blur-xl transition-all duration-300 not-prose",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30",
						children: completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 animate-pulse" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold leading-relaxed text-slate-100",
						children: introText
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex items-center gap-2 text-xs text-slate-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: completed ? "4/4 שלבים הושלמו" : `שלב ${Math.min(4, currentStep)} מתוך 4` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: completed ? "text-emerald-400 font-medium" : "text-primary font-medium",
								children: [progressPercent, "%"]
							})
						]
					})] })]
				}), completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setCollapsed(true),
					"aria-label": "כווץ רשימת שלבים",
					className: "inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "כווץ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "size-3.5" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `h-full rounded-full transition-all duration-500 ease-out ${completed ? "bg-emerald-400" : "bg-gradient-to-r from-amber-400 via-primary to-amber-300"}`,
					style: { width: `${progressPercent}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: STEPS.map((step) => {
						const StepIcon = step.icon;
						const isDone = completed || currentStep > step.id;
						const isActive = !completed && currentStep === step.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `flex items-start gap-2.5 rounded-xl border px-3 py-2 transition-all duration-300 ${isDone ? "border-emerald-500/25 bg-emerald-500/10" : isActive ? "border-primary/40 bg-primary/10 shadow-[0_0_16px_-6px_rgba(234,179,8,0.45)]" : "border-white/5 bg-white/[0.03] opacity-65"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 shrink-0",
								children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-emerald-400" }) : isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4 text-slate-500" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 text-xs font-semibold text-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { className: "size-3.5 text-primary/80" }), step.title]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-full px-2 py-0.5 text-[10px] font-medium ${isDone ? "bg-emerald-500/20 text-emerald-300" : isActive ? "bg-primary/20 text-primary" : "bg-white/5 text-slate-400"}`,
										children: isDone ? "הושלם ✓" : isActive ? "עובד על זה כרגע..." : "ממתין"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[11px] leading-snug text-slate-400",
									children: step.detail
								})]
							})]
						}, step.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					dir: "ltr",
					style: {
						direction: "ltr",
						textAlign: "left",
						unicodeBidi: "isolate"
					},
					className: "flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#060911] shadow-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-white/10 bg-[#0e1422] px-3 py-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "size-3.5 text-primary" }), "index.html — Live Workbench"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-rose-400/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-amber-400/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-emerald-400/70" })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: workbenchRef,
						className: "h-44 overflow-y-auto p-3 font-mono text-[11.5px] leading-5",
						children: [visibleCodeLines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2.5 whitespace-pre",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-5 shrink-0 select-none text-right text-slate-600",
								children: i + 1
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0",
								children: highlightCodeLine(line || " ")
							})]
						}, i)), !completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-0.5 flex items-center gap-2 text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-3.5 w-1.5 animate-pulse bg-primary" })]
						})]
					})]
				})]
			})
		]
	});
}
var NON_ASCII = /[^\x00-\x7F]/;
async function translateToEnglish(text) {
	const clean = text.trim();
	if (!clean || !NON_ASCII.test(clean)) return clean;
	try {
		const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(clean.slice(0, 900))}`, { signal: AbortSignal.timeout(3e3) });
		if (res.ok) {
			const data = await res.json();
			if (Array.isArray(data) && Array.isArray(data[0])) {
				const translated = data[0].map((seg) => Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : "").join("").trim();
				if (translated) return translated;
			}
		}
	} catch {}
	try {
		const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean.slice(0, 450))}&langpair=he|en`, { signal: AbortSignal.timeout(3e3) });
		if (res.ok) {
			const translated = (await res.json()).responseData?.translatedText?.trim();
			if (translated) return translated;
		}
	} catch {}
	return clean;
}
function buildPollinationsUrl(englishPrompt, options) {
	const width = options?.width ?? 1024;
	const height = options?.height ?? 1024;
	const seed = options?.seed ?? Math.floor(Math.random() * 999999) + 1;
	return `https://image.pollinations.ai/prompt/${encodeURIComponent(englishPrompt)}?width=${width}&height=${height}&model=flux&nologo=true&seed=${seed}`;
}
function loadImageElement(url, withCors) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		if (withCors) img.crossOrigin = "anonymous";
		const timeout = window.setTimeout(() => reject(/* @__PURE__ */ new Error("image_timeout")), 35e3);
		img.onload = () => {
			window.clearTimeout(timeout);
			resolve(img);
		};
		img.onerror = () => {
			window.clearTimeout(timeout);
			reject(/* @__PURE__ */ new Error("image_load_failed"));
		};
		img.src = url;
	});
}
async function generateClientImage(prompt, options) {
	const [wStr, hStr] = (options?.size ?? "1024x1024").split("x");
	const width = Number(wStr) || 1024;
	const height = Number(hStr) || 1024;
	let englishPrompt = await translateToEnglish(prompt);
	if (options?.enhanceForVideo && englishPrompt.length < 320) englishPrompt = `${englishPrompt}, cinematic film still, vivid detailed characters and environment, dramatic natural lighting, ultra detailed, no text, no watermark`;
	for (let attempt = 0; attempt < 2; attempt += 1) {
		const seed = Math.floor(Math.random() * 999999) + 1;
		const remoteUrl = buildPollinationsUrl(englishPrompt, {
			width,
			height,
			seed
		});
		try {
			const controller = new AbortController();
			const timeoutId = window.setTimeout(() => controller.abort(), 35e3);
			const onExternalAbort = () => controller.abort();
			options?.signal?.addEventListener("abort", onExternalAbort, { once: true });
			try {
				const res = await fetch(remoteUrl, {
					mode: "cors",
					signal: controller.signal
				});
				if (res.ok && res.headers.get("content-type")?.startsWith("image/")) {
					const blob = await res.blob();
					if (blob.size > 0) return {
						imageUrl: URL.createObjectURL(blob),
						remoteUrl,
						englishPrompt
					};
				}
			} finally {
				window.clearTimeout(timeoutId);
				options?.signal?.removeEventListener("abort", onExternalAbort);
			}
		} catch (error) {
			if (options?.signal?.aborted) throw error;
		}
		if (attempt === 1) try {
			await loadImageElement(remoteUrl, true);
			return {
				imageUrl: remoteUrl,
				remoteUrl,
				englishPrompt
			};
		} catch {
			try {
				await loadImageElement(remoteUrl, false);
				return {
					imageUrl: remoteUrl,
					remoteUrl,
					englishPrompt
				};
			} catch {}
		}
	}
	throw new Error("image_unavailable");
}
//#endregion
export { generateClientImage as i, LiveCodePreview as n, LiveProjectPlanner as r, CodeBlock as t };
