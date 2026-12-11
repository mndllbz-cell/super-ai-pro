import { z } from "https://esm.sh/zod@3.23.8";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.5";
import {
  openRouterStream,
  openRouterText,
  providerError,
  type OpenRouterMessage,
} from "../_shared/openrouter.ts";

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

const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 20;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const openRouterKey = Deno.env.get("OPENROUTER_API_KEY");
    if (!openRouterKey) {
      return new Response(JSON.stringify({ error: "missing_openrouter_key" }), {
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

    const msgs = parsed.data.messages;
    const last = msgs[msgs.length - 1];
    if (last?.role !== "user") {
      return new Response(JSON.stringify({ error: "bad_request" }), {
        status: 400,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    // Check if user is admin - admins have unlimited access
    const authHeader = req.headers.get("authorization");
    let isAdmin = false;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const userData = await supabase.auth.getUser(authHeader.slice(7));
      if (!userData.error && userData.data.user) {
        const { data: adminRole } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", userData.data.user.id)
          .eq("role", "admin")
          .maybeSingle();
        isAdmin = adminRole?.role === "admin";
      }
    }
    // If admin, bypass the guest message limit
    const effectiveLimit = isAdmin ? Infinity : GUEST_MESSAGE_LIMIT;

    const userCount = msgs.filter((m) => m.role === "user").length;
    if (!parsed.data.enhanceOnly && userCount > effectiveLimit) {
      return new Response(JSON.stringify({ error: "guest_limit" }), {
        status: 429,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (throttled(ip)) {
      return new Response(JSON.stringify({ error: "rate_limit" }), {
        status: 429,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    if (parsed.data.enhanceOnly) {
      try {
        const target = parsed.data.targetKind ?? (parsed.data.mode === "builder" ? "builder" : "chat");
        const aiRes = await openRouterStream(
          openRouterKey,
          [
            { role: "system", content: "אתה משפר בקשות AI. קבל בקשה קצרה והחזר גרסה משודרגת, מקצועית ומפורטת יותר בעברית." },
            { role: "user", content: last.content.slice(0, 3000) },
          ],
          false,
          req.signal as any,
        );
        let enhanced = "";
        for await (const delta of openRouterText(aiRes)) enhanced += delta;
        return new Response(JSON.stringify({ enhanced: enhanced.trim() || last.content }), {
          headers: { ...corsHeaders, "content-type": "application/json", "cache-control": "no-store" },
        });
      } catch (error) {
        const result = providerError(error);
        return new Response(JSON.stringify({ error: result.error }), {
          status: result.status,
          headers: { ...corsHeaders, "content-type": "application/json" },
        });
      }
    }

    const systemPrompts: Record<string, string> = {
      fast: "אתה SUPER AI, עוזר בינה מלאכותית חכם. תן תשובה קצרה, עניינית ומועילה בעברית אלא אם התבקש autrement.",
      deep: "אתה SUPER AI במצב חשיבה עמוקה. תן תשובה מובנית, מפורטת ומעמיקה עם נימוקים, חלוקה לסעיפים, דוגמאות ומסקנות מעשיות. השתמש בכותרות ברורות ורשימות.",
      research: "אתה SUPER AI במצב מחקר מעמיק. חפש מידע עדכני, צרף מקורות וקישורים, סכם ממצאים במבנה מסודר עם הפניות, ציין מגמות ומסקנות, והתייחס לנקודות מבט שונות.",
      builder: "אתה SUPER AI בונה-על. צור קוד HTML5 מלא, אתרים, אפליקציות ומשחקים עם עיצוב פרימיום, RTL מושלם לעברית, ואינטראקטיביות מלאה.",
      image: "אתה SUPER AI יוצר תוכן חזותי. עזור לתכנן ולנסח הנחיות מדויקות ליצירת תמונות, מצגות ומסמכים מקצועיים.",
      document: "אתה SUPER AI יוצר מסמכים. צור מסמכים מובנים, מקצועיים ומפורטים בפורמט קריא עם כותרות, רשימות וסיכומים.",
    };

    const systemPrompt = systemPrompts[parsed.data.mode] ?? systemPrompts.fast;

    const messages: OpenRouterMessage[] = [
      { role: "system", content: systemPrompt },
      ...msgs.slice(0, -1),
      { role: "user", content: last.content },
    ];

    let aiResponse: Response;
    try {
      aiResponse = await openRouterStream(openRouterKey, messages, false, req.signal as any);
    } catch (error) {
      const result = providerError(error);
      return new Response(JSON.stringify({ error: result.error }), {
        status: result.status,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    const encoder = new TextEncoder();
    let open = true;
    const body = new ReadableStream<Uint8Array>({
      cancel() { open = false; },
      async start(controller) {
        const out = (text: string) => { if (open) try { controller.enqueue(encoder.encode(text)); } catch { open = false; } };
        try {
          for await (const delta of openRouterText(aiResponse)) out(delta);
        } catch { out("\n\n⚠️ התשובה נקטעה. נסו שוב."); }
        if (open) controller.close();
      },
    });
    return new Response(body, {
      headers: {
        ...corsHeaders,
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store, no-transform",
        "x-accel-buffering": "no",
      },
    });
  } catch (error) {
    console.error("Guest edge function error:", error);
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "content-type": "application/json" },
    });
  }
});
