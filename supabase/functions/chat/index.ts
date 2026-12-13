import { z } from "https://esm.sh/zod@3.23.8";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.5";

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

    const { message, mode, conversationId } = parsed.data;

    const systemPrompts = {
      fast: "אתה SUPER AI, עוזר בינה מלאכותית חכם. תן תשובה קצרה, עניינית ומועילה בעברית אלא אם התבקש autrement.",
      deep: "אתה SUPER AI במצב חשיבה עמוקה. תן תשובה מובנית, מפורטת ומעמיקה עם נימוקים, חלוקה לסעיפים, דוגמאות ומסקנות מעשיות. השתמש בכותרות ברורות ורשימות.",
      research: "אתה SUPER AI במצב מחקר מעמיק. חפש מידע עדכני, צרף מקורות וקישורים, סכם ממצאים במבנה מסודר עם הפניות, ציין מגמות ומסקנות, והתייחס לנקודות מבט שונות.",
      builder: "אתה SUPER AI בונה-על. צור קוד HTML5 מלא, אתרים, אפליקציות ומשחקים עם עיצוב פרימיום, RTL מושלם לעברית, ואינטראקטיביות מלאה.",
      image: "אתה SUPER AI יוצר תוכן חזותי. עזור לתכנן ולנסח הנחיות מדויקות ליצירת תמונות, מצגות ומסמכים מקצועיים.",
      document: "אתה SUPER AI יוצר מסמכים. צור מסמכים מובנים, מקצועיים ומפורטים בפורמט קריא עם כותרות, רשימות וסיכומים.",
    };

    const systemPrompt = systemPrompts[mode] ?? systemPrompts.fast;

    // Get conversation history from Supabase
    let conversationId = conversationId;
    const userAuth = req.headers.get("authorization");
    if (userAuth && userAuth.startsWith("Bearer ")) {
      const userData = await supabase.auth.getUser(userAuth.slice(7));
      if (userData.error || !userData.data.user) {
        return new Response(JSON.stringify({ error: "unauthorized" }), {
          status: 401,
          headers: { ...corsHeaders, "content-type": "application/json" },
        });
      }
      const userId = userData.data.user.id;

      if (!conversationId) {
        const { data: conv, error } = await supabase
          .from("conversations")
          .insert({ user_id: userId, title: message.split("
")[0]?.slice(0, 60) || "שיחה חדשה" })
          .select("id")
          .single();
        if (error || !conv) {
          return new Response(JSON.stringify({ error: "db_error" }), {
            status: 500,
            headers: { ...corsHeaders, "content-type": "application/json" },
          });
        }
        conversationId = conv.id;
      } else {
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
      }

      // Load history
      const history: Array<{ role: string; content: string }> = [];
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

      // Add user message to DB
      const { error: insErr } = await supabase
        .from("messages")
        .insert({ conversation_id: conversationId, user_id: userId, role: "user", content: message });
      if (insErr) {
        return new Response(JSON.stringify({ error: "db_error" }), {
          status: 500,
          headers: { ...corsHeaders, "content-type": "application/json" },
        });
      }
    } else {
      // Anonymous user - just use the message directly
      conversationId = crypto.randomUUID();
      const { error: insErr } = await supabase
        .from("messages")
        .insert({ conversation_id: conversationId, user_id: "anonymous", role: "user", content: message });
      if (insErr) {
        return new Response(JSON.stringify({ error: "db_error" }), {
          status: 500,
          headers: { ...corsHeaders, "content-type": "application/json" },
        });
      }
    }

    // Build messages for AI
    const allMessages = [
      { role: "system", content: systemPrompt },
      ...history.map((item) => ({ role: item.role as "user" | "assistant", content: item.content })),
      { role: "user", content: message },
    ];

    // Call Cloudflare Workers AI using the built-in AI binding - replaces OpenRouter fetch
    let assistantResponse = "";
    try {
      const aiResponse = await ai.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: allMessages,
        temperature: 0.7,
        max_tokens: 1000,
      });
      assistantResponse = aiResponse?.text || "";
    } catch (error) {
      console.error("Workers AI error:", error);
      return new Response(JSON.stringify({ error: "ai_error" }), {
        status: 500,
        headers: { ...corsHeaders, "content-type": "application/json" },
      });
    }

    // Stream the response back
    const encoder = new TextEncoder();
    let connected = true;
    const body = new ReadableStream({
      async start(controller) {
        const out = (text) => { if (connected) controller.enqueue(encoder.encode(text)); };
        try {
          // Send the full response
          out(assistantResponse);
        } catch { connected = false; }
        if (connected) controller.close();
      },
      async cancel() { connected = false; },
    });

    // Save assistant message to DB
    if (userAuth && userAuth.startsWith("Bearer ")) {
      await supabase.from("messages").insert({ conversation_id: conversationId, user_id: (await supabase.auth.getUser(userAuth.slice(7))).data.user.id, role: "assistant", content: assistantResponse });
    }

    return new Response(body, {
      headers: {
        ...corsHeaders,
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store, no-transform",
        "x-accel-buffering": "no",
        "x-conversation-id": conversationId,
      },
    });
  } catch (error) {
    console.error("Chat edge function error:", error);
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "content-type": "application/json" },
    });
  }
});
