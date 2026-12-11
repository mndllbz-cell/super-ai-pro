import { a as literal, i as discriminatedUnion, o as object, s as string, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-Br1nkbQ0.js
var MAX_TEXT_FILE_CHARS = 55e3;
var MAX_DATA_CHARS = 82e5;
var name = string().trim().min(1).max(160);
var chatAttachmentSchema = discriminatedUnion("kind", [
	object({
		kind: literal("text"),
		name,
		content: string().min(1).max(MAX_TEXT_FILE_CHARS)
	}),
	object({
		kind: literal("image"),
		name,
		mimeType: _enum([
			"image/jpeg",
			"image/png",
			"image/webp"
		]),
		data: string().max(MAX_DATA_CHARS).regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/)
	}),
	object({
		kind: literal("file"),
		name,
		mimeType: literal("application/pdf"),
		data: string().max(MAX_DATA_CHARS).regex(/^[A-Za-z0-9+/]+={0,2}$/)
	})
]);
var TEXT_EXT = /\.(txt|md|csv|json|js|ts|tsx|jsx|py|html|css|xml|yml|yaml|sql)$/i;
var IMAGE_TYPES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/png",
	"image/webp"
]);
function asDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(/* @__PURE__ */ new Error("read_failed"));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("read_failed"));
		reader.readAsDataURL(file);
	});
}
async function readChatAttachment(file) {
	if (TEXT_EXT.test(file.name) || file.type.startsWith("text/")) {
		const content = await file.text();
		if (!content.trim()) throw new Error("הקובץ ריק.");
		if (content.length > 55e3) throw new Error("קובץ הטקסט גדול מדי (עד 55,000 תווים).");
		return {
			kind: "text",
			name: file.name,
			content
		};
	}
	if (file.size > 6e6) throw new Error("התמונה או ה-PDF גדולים מדי (עד 6MB).");
	if (IMAGE_TYPES.has(file.type)) return {
		kind: "image",
		name: file.name,
		mimeType: file.type,
		data: await asDataUrl(file)
	};
	if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
		const data = (await asDataUrl(file)).split(",")[1];
		if (!data) throw new Error("לא ניתן לקרוא את הקובץ.");
		return {
			kind: "file",
			name: file.name,
			mimeType: "application/pdf",
			data
		};
	}
	throw new Error("ניתן לצרף תמונת JPG, PNG או WebP, מסמך PDF או קובץ טקסט.");
}
function messageWithAttachment(base, attachment) {
	const request = base.trim() || (attachment?.kind === "image" ? "נתח את התמונה המצורפת ופרט מה חשוב לדעת." : "נתח את הקובץ המצורף ופרט מה חשוב לדעת.");
	if (!attachment) return request;
	if (attachment.kind === "text") return `${request}\n\n📎 קובץ מצורף: ${attachment.name}\n\`\`\`\n${attachment.content}\n\`\`\``;
	return `${request}\n\n📎 קובץ מצורף: ${attachment.name}`;
}
function extractHtml(answer) {
	const fenced = answer.match(/```(?:html|htm)?\s*([\s\S]*?)```/i)?.[1]?.trim();
	const raw = answer.trim();
	const html = fenced || raw;
	return /<(?:!doctype\s+html|html[\s>])/i.test(html) ? html : null;
}
/** Keep generated previews interactive but isolated from the app, its storage and private data. */
function sandboxPreview(html) {
	const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none';">`;
	if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, (head) => `${head}${csp}`);
	return `<!doctype html><html lang="he" dir="rtl"><head>${csp}<meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${html}</body></html>`;
}
function isWebPreviewLanguage(language, code) {
	const lang = (language ?? "").toLowerCase().trim();
	if ([
		"html",
		"htm",
		"css",
		"javascript",
		"js",
		"svg"
	].includes(lang)) return true;
	return /<(?:!doctype\s+html|html[\s>]|body[\s>]|div[\s>]|section[\s>]|canvas[\s>]|svg[\s>]|style[\s>]|script[\s>])/i.test(code);
}
function wrapSnippetAsHtml(code, language) {
	const full = extractHtml(code);
	if (full) return full;
	const lang = (language ?? "").toLowerCase().trim();
	const trimmed = code.trim();
	if (!trimmed) return null;
	if (lang === "css") return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${trimmed}</style></head><body><div class="container card box"><h1>תצוגת CSS חיה</h1><p>דוגמה להצגת העיצוב שנוצר.</p><button>כפתור לדוגמה</button></div></body></html>`;
	if (lang === "javascript" || lang === "js") return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:16px;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;}#output{margin-top:12px;padding:12px;border-radius:10px;background:#1e293b;white-space:pre-wrap;direction:ltr;text-align:left;font-family:monospace;}</style></head><body><div id="app"></div><pre id="output"></pre><script>const out=document.getElementById('output');const log=console.log.bind(console);console.log=(...a)=>{out.textContent+=a.map(x=>typeof x==='object'?JSON.stringify(x,null,2):String(x)).join(' ')+'\\n';log(...a);};try{${trimmed}}catch(e){out.textContent+='Error: '+e.message;}<\/script></body></html>`;
	if (lang === "html" || lang === "htm" || lang === "svg" || /<(?:div|section|main|header|button|canvas|svg|style|script|h1|p|form|table)[\s>]/i.test(trimmed)) return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:16px;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;">${trimmed}</body></html>`;
	return null;
}
function detectChatCreationIntent(message, hasAttachment = false) {
	const text = message.trim();
	if (!text) return null;
	const firstLine = text.split("\n")[0]?.trim() ?? text;
	const isAnalysis = /^(?:מה רואים|נתח|תנתח|בדוק|תבדוק|סכם|תסכם|הסבר|תסביר|איך|למה|מתי|מה זה)\b/i.test(firstLine);
	if (!hasAttachment && !isAnalysis) {
		if (/(?:^|\s)(?:צור|תיצור|תייצר|צייר|תצייר|הכן|תכין|ג'נרט|תג'נרט|עשה|תעשה|הפק|תפיק)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:תמונה|תמונת|איור|ציור)(?:\s|$)|^(?:תמונה|איור|ציור)\s+של\s+/i.test(firstLine)) return {
			kind: "image",
			prompt: text
		};
	}
	if (!isAnalysis && /(?:^|\s)(?:בנה|תבנה|צור|תיצור|הכן|תכין|כתוב|תכתוב|פתח|תפתח)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:משחק|מיני[- ]?משחק)/i.test(firstLine)) return {
		kind: "game",
		prompt: text
	};
	if (!isAnalysis && /(?:^|\s)(?:עצב|תעצב|בנה|תבנה|צור|תיצור|הכן|תכין)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:עלון|פלייר|כרזה|מודעת פרסום)/i.test(firstLine)) return {
		kind: "flyer",
		prompt: text
	};
	if (!isAnalysis && /(?:^|\s)(?:בנה|תבנה|צור|תיצור|הכן|תכין|כתוב|תכתוב|פתח|תפתח)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:אתר|דף נחיתה|דף אינטרנט|אפליקציה|אפליקציית|מערכת ווב|לוח בקרה|מחשבון אינטראקטיבי)/i.test(firstLine)) return {
		kind: "website",
		prompt: text
	};
	return null;
}
//#endregion
export { isWebPreviewLanguage as a, sandboxPreview as c, extractHtml as i, wrapSnippetAsHtml as l, chatAttachmentSchema as n, messageWithAttachment as o, detectChatCreationIntent as r, readChatAttachment as s, MAX_TEXT_FILE_CHARS as t };
