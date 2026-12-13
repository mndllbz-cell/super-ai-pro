import { z } from "https://esm.sh/zod@3.23.8";

const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_ANON_KEY") ?? "";
const supabase = createClient(supabaseUrl, supabaseKey, {
  global: { headers: { Authorization: "" } },
  auth: { persistSession: false, autoRefreshToken: false },
});

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const GUEST_MESSAGE_LIMIT = 20;
const GUEST_MAX_CHARS = 4000;

const Body = z.object({
  messages: z.array(
    z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(GUEST_MAX_CHARS + 500) })
  ).min(1).max(GUEST_MESSAGE_LIMIT * 2),
  mode: z.enum(["fast", "builder", "deep", "research", "image", "document"]).optional().default("fast"),
  enhanceOnly: z.boolean().optional(),
  targetKind: z.string().max(32).optional(),
});

const hits = new Map();
function throttled(ip) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 20;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const ai = Deno.env.get("AI");
    if (!ai) {
      return new Response(JSON.stringify({ error: "missing_ai_binding" }), {
        status: 503,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: "bad_request" }), {
        status: 400,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }
    const { messages, mode, enhanceOnly, targetKind } = parsed.data;
    const systemPrompts = {
      fast: "אתה SUPER AI, עוזר בינה מלאכותית חכם. תן תשובה קצרה, עניינית ומועילה בעברית אלא אם התבקש autrement.",
      deep: "אתה SUPER AI במצב חשיבה עמוקה. תן תשובה מובנית, מפורטת ומעמיקה עם נימוקים, חלוקה לסעיפים, דוגמאות ומסקנות מעשיות. השתמש בכותרות ברורות ורשימות.",
      research: "אתה SUPER AI במצב מחקר מעמיק. חפש מידע עדכני, צרף מקורות וקישורים, סכם ממצאים במבנה מסודר עם הפניות, ציין מגמות ומסקנות, והתייחס לנקודות מבט שונות.",
      builder: "אתה SUPER AI בונה-על. צור קוד HTML5 מלא, אתרים, אפליקציות ומשחקים עם עיצוב פרימיום, RTL מושלם לעברית, ואינטראקטיביות מלאה.",
      image: "אתה SUPER AI יוצר תוכן חזותי. עזור לתכנן ולנסח הנחיות מדויקות ליצירת תמונות, מצגות ומסמכים מקצועיים.",
      document: "אתה SUPER AI יוצר מסמכים. צור מסמכים מובנים, מקצועיים ומפורטים בפורמט קריא עם כותרות, רשימות וסיכומים.",
    };
    const systemPrompt = systemPrompts[mode] ?? systemPrompts.fast;
    const allMessages = [
      { role: "system", content: systemPrompt },
      ...messages,
    ];
    // Call Cloudflare Workers AI using the built-in AI binding - replaces OpenRouter fetch
    let assistantResponse = "";
    try {
      });
      assistantResponse = aiResponse?.text || "";
    } catch (error) {
      console.error("Workers AI error:", error);
      return new Response(JSON.stringify({ error: "ai_error" }), {
        status: 500,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }
    if (enhanceOnly) {
      const last = messages[messages.length - 1];
      return new Response(JSON.stringify({ enhanced: assistantResponse.trim() || last.content }), {
        headers: { ...corsHeaders, "content-type": "application/json", "cache-control": "no-store" },
      });
    }
    const encoder = new TextEncoder();
    let open = true;
    const body = new ReadableStream({ async start(controller) { const out = (text) => { if (open) controller.enqueue(encoder.encode(text)); }; out(assistantResponse); if (open) controller.close(); }, cancel() { open = false; } });
    return new Response(body, {
      headers: { ...corsHeaders, "content-type": "text/plain; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no" },
    });
  } catch (error) {
    console.error("Guest edge function error:", error);
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "content-type": "application/json" },
    });
  }
});
