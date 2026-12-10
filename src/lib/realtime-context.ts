type TavilyResult = { title?: string; url?: string; content?: string; published_date?: string };

const CURRENT_INTENT = /חדשות|אירועים|עדכנ|לאחרונה|מה קורה|באינטרנט|מהאינטרנט|חפש|מקורות|מזג האוויר|שער |מחיר עדכני|היום|עכשיו|כרגע/i;
const EXPLICIT_SEARCH_INTENT = /חדשות|באינטרנט|מהאינטרנט|חפש(?:\s+ל[ינו]|\s+ב)|מידע עדכני|מקורות|מזג האוויר|שער (?:הדולר|היורו|המטבע|הביטקוין|חליפין)|מחיר עדכני/i;
const CREATION_OR_CODE_INTENT = /(?:^|\s)(?:בנה|תבנה|צור|תיצור|עצב|תעצב|תכין|תקן|תתקן|שפר|תשפר|כתוב קוד|אתר|אפליקציה|משחק|עלון|פלייר|תמונה|סרטון|וידאו|שיר|מנגינה|מוזיקה)(?:\s|$)/i;

export function israelTimeNow(): string {
  return new Intl.DateTimeFormat("he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "full", timeStyle: "medium" }).format(new Date());
}

export function isCurrentInfoRequest(message: string): boolean {
  const firstLine = message.split("\n")[0] ?? message;
  if (EXPLICIT_SEARCH_INTENT.test(firstLine)) return true;
  if (CREATION_OR_CODE_INTENT.test(firstLine) || /```/.test(message)) return false;
  return CURRENT_INTENT.test(firstLine);
}

function searchQuery(message: string): string {
  const question = (message.split("\n")[0] ?? message).split(/(?:ענה רק|צרף קישורים|צרף מקורות|השתמש רק)/)[0]?.trim() ?? message;
  if (/חדשות/.test(question) && /היום|עדכנ|עכשיו|כרגע|בולט/.test(question)) return `חדשות עדכניות ובולטות בישראל ובעולם ${new Intl.DateTimeFormat("he-IL", { timeZone: "Asia/Jerusalem", day: "numeric", month: "long", year: "numeric" }).format(new Date())}`;
  return question.slice(0, 400);
}

async function searchTavily(apiKey: string, query: string): Promise<TavilyResult[]> {
  try {
    const news = /חדשות/.test(query);
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query, search_depth: "basic", max_results: 6, topic: news ? "news" : "general", ...(news ? { days: 2 } : {}), include_answer: false, include_images: false }),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) { console.error("Tavily search rejected", response.status); return []; }
    const result = await response.json() as { results?: TavilyResult[] };
    return (result.results ?? []).filter((item) => item.title && item.url && /^https?:\/\//.test(item.url)).slice(0, 6);
  } catch { return []; }
}

export async function realtimeContext(message: string, tavilyKey?: string): Promise<string> {
  const time = israelTimeNow();
  if (!isCurrentInfoRequest(message)) return `התאריך והשעה המדויקים בישראל ברגע קבלת ההודעה: ${time}. השתמש בזה כשהשאלה תלוית זמן.`;
  const items = tavilyKey ? await searchTavily(tavilyKey, searchQuery(message)) : [];
  if (!items.length) return `התאריך והשעה בישראל: ${time}. חיפוש החדשות החי לא החזיר מידע מאומת. ענה שאין לך תשובה מאומתת כרגע כדי לא להטעות; אל תמציא חדשות או מקורות.`;
  const sources = items.map((item, index) => `${index + 1}. ${item.title}\nקישור: ${item.url}\nתקציר מהמקור: ${item.content || "אין תקציר"}\nפורסם: ${item.published_date || "לא צוין"}`).join("\n\n");
  return `התאריך והשעה בישראל: ${time}.\nלהלן תוצאות חיפוש חיות מ-Tavily. בכל טענה עדכנית השתמש אך ורק במידע הזה וצרף קישורי Markdown למקורות הרלוונטיים. אל תוסיף עובדות שלא נמצאות בתוצאות, ואם הן לא עונות על השאלה ענה: 'אין לי תשובה מאומתת לכך כרגע, כדי לא להטעות אותך'.\n\n${sources}`;
}
