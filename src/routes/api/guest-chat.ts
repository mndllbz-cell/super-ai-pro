import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { GUEST_MAX_CHARS, GUEST_MESSAGE_LIMIT, guestCanSend } from "@/lib/guest";
import { chatAttachmentSchema, MAX_TEXT_FILE_CHARS } from "@/lib/chat-attachments";
import { realtimeContext } from "@/lib/realtime-context";
import { createClient } from "@/integrations/supabase/client";
import { openRouterStream, openRouterText, providerError, type OpenRouterMessage } from "@/lib/openrouter";
import { promptEnhancerInstructions, superAiSystemPrompt } from "@/lib/super-ai-prompt";

const Body = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(GUEST_MAX_CHARS + MAX_TEXT_FILE_CHARS + 500) })).min(1).max(GUEST_MESSAGE_LIMIT * 2),
  attachment: chatAttachmentSchema.optional(),
  mode: z.enum(["fast", "builder"]).optional(),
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

const json = (status: number, error: string) => Response.json({ error }, { status, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/guest-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const openRouterKey = process.env["OPENROUTER_API_KEY"];
        if (!openRouterKey) return json(503, "missing_openrouter_key");
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return json(400, "bad_request");
        const msgs = parsed.data.messages;
        const last = msgs[msgs.length - 1];
        if (last?.role !== "user" || last.content.length > GUEST_MAX_CHARS + MAX_TEXT_FILE_CHARS + 500) return json(400, "bad_request");
        const userCount = msgs.filter((message) => message.role === "user").length;
        if (!parsed.data.enhanceOnly && !guestCanSend(userCount - 1)) return json(429, "guest_limit");
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        if (throttled(ip)) return json(429, "rate_limit");

        // Determine if user is admin for model override
        let modelOverride: typeof OPENROUTER_TEXT_MODELS | undefined = undefined;
        const authHeader = request.headers.get("authorization");
        if (authHeader?.startsWith("Bearer ")) {
          try {
            const userData = await supabase.auth.getUser(authHeader.slice(7));
            if (!userData.error && userData.data.user) {
              const { data: adminRole } = await supabase
                .from("user_roles")
                .select("role")
                .eq("user_id", userData.data.user.id)
                .eq("role", "admin")
                .maybeSingle();
              if (adminRole?.role === "admin") {
                // Admin can use any model, but we still use the free tier list
                modelOverride = OPENROUTER_TEXT_MODELS;
              }
            }
          } catch {}
        }

        if (parsed.data.enhanceOnly) {
          try {
            const target = parsed.data.targetKind ?? (parsed.data.mode === "builder" ? "builder" : "chat");
            const aiRes = await openRouterStream(
              openRouterKey,
              [
                { role: "system", content: promptEnhancerInstructions(target) },
                { role: "user", content: last.content.slice(0, 3000) },
              ],
              false,
              request.signal,
              modelOverride,
            );
            let enhanced = "";
            for await (const delta of openRouterText(aiRes)) enhanced += delta;
            return Response.json({ enhanced: enhanced.trim() || last.content }, { headers: { "cache-control": "no-store" } });
          } catch (error) {
            const result = providerError(error);
            return json(result.status, result.error);
          }
        }

        const attachment = parsed.data.attachment;
        let latest: OpenRouterMessage["content"] = last.content;
        if (attachment?.kind === "image") latest = [
          { type: "text", text: last.content },
          { type: "image_url", image_url: { url: attachment.data } },
        ];
        if (attachment?.kind === "file") latest = [
          { type: "text", text: last.content },
          { type: "file", file: { filename: attachment.name, file_data: `data:application/pdf;base64,${attachment.data}` } },
        ];
        const systemPrompt = superAiSystemPrompt(true, parsed.data.mode === "builder");
        const instructions = `${systemPrompt}\n\n${await realtimeContext(last.content, process.env["TAVILY_API_KEY"])}`;
        const messages: OpenRouterMessage[] = [
          { role: "system", content: instructions },
          ...msgs.slice(0, -1),
          { role: "user", content: latest },
        ];

        let aiResponse: Response;
        try { aiResponse = await openRouterStream(openRouterKey, messages, Boolean(attachment), request.signal); }
        catch (error) { const result = providerError(error); return json(result.status, result.error); }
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
        return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no" } });
      },
    },
  },
});
