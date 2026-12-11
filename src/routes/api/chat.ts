import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { canSendMessage, planOf } from "@/lib/plans";
import { chatAttachmentSchema } from "@/lib/chat-attachments";
import { realtimeContext } from "@/lib/realtime-context";
import { openRouterStream, openRouterText, providerError, type OpenRouterMessage } from "@/lib/openrouter";
import { superAiSystemPrompt } from "@/lib/super-ai-prompt";

const Body = z.object({ conversationId: z.string().uuid().optional(), message: z.string().trim().min(1).max(60000), attachment: chatAttachmentSchema.optional(), mode: z.enum(["fast", "builder"]).optional() });
const json = (status: number, error: string) => Response.json({ error }, { status, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        const openRouterKey = process.env["OPENROUTER_API_KEY"];
        if (!url || !key) return json(500, "missing_backend");
        if (!openRouterKey) return json(503, "missing_openrouter_key");
        const auth = request.headers.get("authorization");
        if (!auth?.startsWith("Bearer ")) return json(401, "unauthorized");
        const supabase = createClient<Database>(url, key, { global: { headers: { Authorization: auth } }, auth: { persistSession: false, autoRefreshToken: false } });
        const { data: userData, error: userErr } = await supabase.auth.getUser(auth.slice(7));
        if (userErr || !userData.user) return json(401, "unauthorized");
        const userId = userData.user.id;
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return json(400, "bad_request");
        const { message, attachment, mode } = parsed.data;

        const [{ data: profile }, { data: adminRole }] = await Promise.all([
          supabase.from("profiles").select("plan").eq("id", userId).maybeSingle(),
          supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle(),
        ]);
        const plan = planOf(profile?.plan);
        const isAdmin = adminRole?.role === "admin";
        if (!isAdmin) {
          const since = new Date(); since.setUTCHours(0, 0, 0, 0);
          const { count, error: countError } = await supabase.from("messages").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("role", "user").gte("created_at", since.toISOString());
          if (countError) return json(500, "db_error");
          if (!canSendMessage(plan, count ?? 0)) return json(429, "daily_limit");
        }

        let conversationId = parsed.data.conversationId;
        if (!conversationId) {
          const title = message.split("\n")[0]?.slice(0, 60) || "שיחה חדשה";
          const { data: conv, error } = await supabase.from("conversations").insert({ user_id: userId, title }).select("id").single();
          if (error || !conv) return json(500, "db_error");
          conversationId = conv.id;
        }
        const { data: ownedConversation, error: ownerError } = await supabase.from("conversations").select("id").eq("id", conversationId).eq("user_id", userId).maybeSingle();
        if (ownerError || !ownedConversation) return json(404, "not_found");
        const history: { role: string; content: string }[] = [];
        for (let offset = 0; ; offset += 1000) {
          const { data: page, error } = await supabase.from("messages").select("role, content").eq("conversation_id", conversationId).order("created_at").order("id").range(offset, offset + 999);
          if (error) return json(500, "db_error");
          history.push(...(page ?? []));
          if (!page || page.length < 1000) break;
        }
        const { error: insErr } = await supabase.from("messages").insert({ conversation_id: conversationId, user_id: userId, role: "user", content: message });
        if (insErr) return json(500, "db_error");

        let latest: OpenRouterMessage["content"] = message;
        if (attachment?.kind === "image") latest = [{ type: "text", text: message }, { type: "image_url", image_url: { url: attachment.data } }];
        if (attachment?.kind === "file") latest = [{ type: "text", text: message }, { type: "file", file: { filename: attachment.name, file_data: `data:application/pdf;base64,${attachment.data}` } }];
        const systemPrompt = superAiSystemPrompt(false, mode === "builder");
        const instructions = `${systemPrompt}\n\n${await realtimeContext(message, process.env["TAVILY_API_KEY"])}`;
        const messages: OpenRouterMessage[] = [
          { role: "system", content: instructions },
          ...history.map((item) => ({ role: item.role as "user" | "assistant", content: item.content })),
          { role: "user", content: latest },
        ];

        // Determine if user is admin for model override
        let modelOverride: typeof OPENROUTER_TEXT_MODELS | undefined = undefined;
        const authHeader = request.headers.get("authorization");
        if (authHeader?.startsWith("Bearer ")) {
          try {
            const supa = createClient<Database>(url, key, {
              global: { headers: { Authorization: auth } },
              auth: { persistSession: false, autoRefreshToken: false },
            });
            const { data: userData } = await supa.auth.getUser(auth.slice(7));
            if (!userData.error && userData.data.user) {
              const { data: adminRole } = await supabase
                .from("user_roles")
                .select("role")
                .eq("user_id", userData.data.user.id)
                .eq("role", "admin")
                .maybeSingle();
              if (adminRole?.role === "admin") {
                modelOverride = OPENROUTER_TEXT_MODELS;
              }
            }
          } catch {}
        }

        let aiResponse: Response;
        try { aiResponse = await openRouterStream(openRouterKey, messages, Boolean(attachment), request.signal, modelOverride); }
        catch (error) { const result = providerError(error); return json(result.status, result.error); }
        const encoder = new TextEncoder();
        const convId = conversationId;
        let connected = true;
        const body = new ReadableStream<Uint8Array>({
          cancel() { connected = false; },
          async start(controller) {
            let full = "";
            const deliver = (text: string) => { if (!connected) return; try { controller.enqueue(encoder.encode(text)); } catch { connected = false; } };
            try { for await (const delta of openRouterText(aiResponse)) { full += delta; deliver(delta); } }
            catch { deliver("\n\n⚠️ התשובה נקטעה בגלל תקלה. נסו לשלוח שוב."); }
            if (full.trim()) {
              const { error: saveError } = await supabase.from("messages").insert({ conversation_id: convId, user_id: userId, role: "assistant", content: full });
              if (saveError) deliver("\n\nהתשובה התקבלה אך לא נשמרה בהיסטוריה.");
            }
            await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", convId);
            if (connected) controller.close();
          },
        });
        return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no", "x-conversation-id": convId } });
      },
    },
  },
});
