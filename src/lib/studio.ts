export function extractHtml(answer: string): string | null {
  const fenced = answer.match(/```(?:html|htm)?\s*([\s\S]*?)```/i)?.[1]?.trim();
  const raw = answer.trim();
  const html = fenced || raw;
  return /<(?:!doctype\s+html|html[\s>])/i.test(html) ? html : null;
}

/** Keep generated previews interactive but isolated from the app, its storage and private data. */
export function sandboxPreview(html: string): string {
  const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none';">`;
  if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, (head) => `${head}${csp}`);
  return `<!doctype html><html lang="he" dir="rtl"><head>${csp}<meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${html}</body></html>`;
}

export function isWebPreviewLanguage(language: string | undefined, code: string): boolean {
  const lang = (language ?? "").toLowerCase().trim();
  if (["html", "htm", "css", "javascript", "js", "svg"].includes(lang)) return true;
  return /<(?:!doctype\s+html|html[\s>]|body[\s>]|div[\s>]|section[\s>]|canvas[\s>]|svg[\s>]|style[\s>]|script[\s>])/i.test(code);
}

export function wrapSnippetAsHtml(code: string, language?: string | undefined): string | null {
  const full = extractHtml(code);
  if (full) return full;
  const lang = (language ?? "").toLowerCase().trim();
  const trimmed = code.trim();
  if (!trimmed) return null;
  if (lang === "css") {
    return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${trimmed}</style></head><body><div class="container card box"><h1>תצוגת CSS חיה</h1><p>דוגמה להצגת העיצוב שנוצר.</p><button>כפתור לדוגמה</button></div></body></html>`;
  }
  if (lang === "javascript" || lang === "js") {
    return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:16px;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;}#output{margin-top:12px;padding:12px;border-radius:10px;background:#1e293b;white-space:pre-wrap;direction:ltr;text-align:left;font-family:monospace;}</style></head><body><div id="app"></div><pre id="output"></pre><script>const out=document.getElementById('output');const log=console.log.bind(console);console.log=(...a)=>{out.textContent+=a.map(x=>typeof x==='object'?JSON.stringify(x,null,2):String(x)).join(' ')+'\\n';log(...a);};try{${trimmed}}catch(e){out.textContent+='Error: '+e.message;}</script></body></html>`;
  }
  if (lang === "html" || lang === "htm" || lang === "svg" || /<(?:div|section|main|header|button|canvas|svg|style|script|h1|p|form|table)[\s>]/i.test(trimmed)) {
    return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:16px;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;">${trimmed}</body></html>`;
  }
  return null;
}

export type ChatCreationIntent = {
  kind: "image" | "website" | "game" | "flyer";
  prompt: string;
};

export function detectChatCreationIntent(message: string, hasAttachment = false): ChatCreationIntent | null {
  const text = message.trim();
  if (!text) return null;
  const firstLine = text.split("\n")[0]?.trim() ?? text;

  const isAnalysis = /^(?:מה רואים|נתח|תנתח|בדוק|תבדוק|סכם|תסכם|הסבר|תסביר|איך|למה|מתי|מה זה)\b/i.test(firstLine);

  if (!hasAttachment && !isAnalysis) {
    if (/(?:^|\s)(?:צור|תיצור|תייצר|צייר|תצייר|הכן|תכין|ג'נרט|תג'נרט|עשה|תעשה|הפק|תפיק)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:תמונה|תמונת|איור|ציור)(?:\s|$)|^(?:תמונה|איור|ציור)\s+של\s+/i.test(firstLine)) {
      return { kind: "image", prompt: text };
    }
  }

  if (!isAnalysis && /(?:^|\s)(?:בנה|תבנה|צור|תיצור|הכן|תכין|כתוב|תכתוב|פתח|תפתח)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:משחק|מיני[- ]?משחק)/i.test(firstLine)) {
    return { kind: "game", prompt: text };
  }

  if (!isAnalysis && /(?:^|\s)(?:עצב|תעצב|בנה|תבנה|צור|תיצור|הכן|תכין)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:עלון|פלייר|כרזה|מודעת פרסום)/i.test(firstLine)) {
    return { kind: "flyer", prompt: text };
  }

  if (!isAnalysis && /(?:^|\s)(?:בנה|תבנה|צור|תיצור|הכן|תכין|כתוב|תכתוב|פתח|תפתח)(?:\s+לי)?\s+(?:בבקשה\s+)?(?:אתר|דף נחיתה|דף אינטרנט|אפליקציה|אפליקציית|מערכת ווב|לוח בקרה|מחשבון אינטראקטיבי)/i.test(firstLine)) {
    return { kind: "website", prompt: text };
  }

  return null;
}
