import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.7";
import { z } from "https://esm.sh/zod@3.23.8";
import {
  openRouterStream,
  openRouterText,
  providerError,
  type OpenRouterMessage,
} from "../_shared/openrouter.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const Body = z.object({
  conversationId: z.string().uuid().optional(),
  message: z.string().trim().min(1).max(60000),
  mode: z.enum(["fast", "builder", "deep", "research", "image", "document"]).optional().default("fast"),
});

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

    const auth = req.headers.get("authorization");
    if (!auth?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "unauthorized" }), {
        status: 401,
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

    const { message, mode } = parsed.data;

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: auth } },
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: userData, error: userErr } = await supabase.auth.getUser(auth.slice(7));
    if (userErr || !userData.user) {
      return new Response(JSON.stringify({ error: "unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }
    const userId = userData.user.id;

    let conversationId = parsed.data.conversationId;
    if (!conversationId) {
      const title = message.split("\n")[0]?.slice(0, 60) || "שיחה חדשה";
      const { data: conv, error } = await supabase
        .from("conversations")
        .insert({ user_id: userId, title })
        .select("id")
        .single();
      if (error || !conv) {
        return new Response(JSON.stringify({ error: "db_error" }), {
          status: 500,
          headers: { ...corsHeaders, "content-type": "application/json" },
        });
      }
      conversationId = conv.id;
    }

    const { data: ownedConversation, error: ownerError } = await supabase
      .from("conversations")
      .select("id")
      .eq("id", conversationId)
      .eq("user_id", userId)
      .maybeSingle();
    if (ownerError || !ownedConversation) {
      return new Response(JSON.stringify({ error: "not_found" }), {
        status: 404,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    const history: { role: string; content: string }[] = [];
    for (let offset = 0; ; offset += 1000) {
      const { data: page, error } = await supabase
        .from("messages")
        .select("role, content")
        .eq("conversation_id", conversationId)
        .order("created_at")
        .order("id")
        .range(offset, offset + 999);
      if (error) {
        return new Response(JSON.stringify({ error: "db_error" }), {
          status: 500,
          headers: { ...corsHeaders, "content-type": "application/json" },
        });
      }
      history.push(...(page ?? []));
      if (!page || page.length < 1000) break;
    }

    const { error: insErr } = await supabase
      .from("messages")
      .insert({ conversation_id: conversationId, user_id: userId, role: "user", content: message });
    if (insErr) {
      return new Response(JSON.stringify({ error: "db_error" }), {
        status: 500,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    const systemPrompts: Record<string, string> = {
      fast: "אתה SUPER AI, עוזר בינה מלאכותית חכם. תן תשובה קצרה, עניינית ומועילה בעברית אלא אם התבקש autrement.",
      deep: "אתה SUPER AI במצב חשיבה עמוקה. תן תשובה מובנית, מפורטת ומעמיקה עם נימוקים, חלוקה לסעיפים, דוגמאות ומסקנות מעשיות. השתמש בכותרות ברורות ורשימות.",
      research: "אתה SUPER AI במצב מחקר מעמיק. חפש מידע עדכני, צרף מקורות וקישורים, סכם ממצאים במבנה מסודר עם הפניות, ציין מגמות ומסקנות, והתייחס לנקודות מבט שונות.",
      builder: "אתה SUPER AI בונה-על. צור קוד HTML5 מלא, אתרים, אפליקציות ומשחקים עם עיצוב פרימיום, RTL מושלם לעברית, ואינטראקטיביות מלאה.",
      image: "אתה SUPER AI יוצר תוכן חזותי. עזור לתכנן ולנסח הנחיות מדויקות ליצירת תמונות, מצגות ומסמכים מקצועיים.",
      document: "אתה SUPER AI יוצר מסמכים. צור מסמכים מובנים, מקצועיים ומפורטים בפורמט קריא עם כותרות, רשימות וסיכומים.",
    };

    const systemPrompt = systemPrompts[mode] ?? systemPrompts.fast;

    const messages: OpenRouterMessage[] = [
      { role: "system", content: systemPrompt },
      ...history.map((item) => ({ role: item.role as "user" | "assistant", content: item.content })),
      { role: "user", content: message },
    ];

    let aiResponse: Response;
    try {
      aiResponse = await openRouterStream(openRouterKey, messages, false, false);
    } catch (error) {
      const result = providerError(error);
      return new Response(JSON.stringify({ error: result.error }), {
        status: result.status,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    const encoder = new TextEncoder();
    const convId = conversationId;
    let connected = true;

    const body = new ReadableStream<Uint8Array>({
      cancel() { connected = false; },
      async start(controller) {
        let full = "";
        const deliver = (text: string) => {
          if (!connected) return;
          try { controller.enqueue(encoder.encode(text)); } catch { connected = false; }
        };
        try {
          for await (const delta of openRouterText(aiResponse)) {
            full += delta;
            deliver(delta);
          }
        } catch {
          deliver("\n\n⚠️ התשובה נקטעה בגלל תקלה. נסו לשלוח שוב.");
        }
        if (full.trim()) {
          await supabase.from("messages").insert({
            conversation_id: convId,
            user_id: userId,
            role: "assistant",
            content: full,
          });
        }
        await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", convId);
        if (connected) controller.close();
      },
    });

    return new Response(body, {
      headers: {
        ...corsHeaders,
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store, no-transform",
        "x-accel-buffering": "no",
        "x-conversation-id": convId,
      },
    });
  } catch (error) {
    console.error("Edge function error:", error);
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "content-type": "application/json" },
    });
  }
});
