import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.7";
import { z } from "https://esm.sh/zod@3.23.8";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const Body = z.object({
  kind: z.enum(["image"]),
  prompt: z.string().trim().min(2).max(4000),
  size: z.enum(["1024x1024"]).optional(),
});

function base64(bytes: Uint8Array): string {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 32768) binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
  return btoa(binary);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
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

    const { prompt, size } = parsed.data;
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

    const [width, height] = (size ?? "1024x1024").split("x");
    const imageResponse = await fetch(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&nologo=true&model=flux`, { signal: req.signal as any });
    if (!imageResponse.ok || !imageResponse.headers.get("content-type")?.startsWith("image/")) return new Response(JSON.stringify({ error: "image_unavailable" }), { status: 502, headers: { ...corsHeaders, "content-type": "application/json" } });
    const bytes = new Uint8Array(await imageResponse.arrayBuffer());
    if (!bytes.length) return new Response(JSON.stringify({ error: "image_unavailable" }), { status: 502, headers: { ...corsHeaders, "content-type": "application/json" } });
    await supabase.from("tool_usage").insert({ user_id: userId, tool: "image" });
    return new Response(JSON.stringify({ type: "image", imageUrl: `data:image/jpeg;base64,${base64(bytes)}` }), { headers: { ...corsHeaders, "content-type": "application/json", "cache-control": "no-store" } });
  } catch (error) {
    console.error("Studio edge function error:", error);
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "content-type": "application/json" },
    });
  }
});