import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { canUseAdvancedTool, planOf } from "@/lib/plans";
import { openRouterStream, openRouterText, providerError, type OpenRouterMessage } from "@/lib/openrouter";
import { generatedJson, musicScript, videoScript } from "@/lib/creation-content";
import { extractHtml } from "@/lib/studio";
import { promptEnhancerInstructions } from "@/lib/super-ai-prompt";

const Body = z.object({
  kind: z.enum(["image", "website", "game", "flyer", "video", "music", "enhance"]),
  prompt: z.string().trim().min(2).max(4000),
  size: z.enum(["1024x1024", "1536x1024", "1024x1536"]).optional(),
  existingHtml: z.string().max(250_000).optional(),
  targetKind: z.enum(["chat", "builder", "image", "flyer", "website", "game", "video", "music"]).optional(),
  autoFix: z.boolean().optional(),
  imageData: z
    .string()
    .max(8_200_000)
    .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/)
    .optional(),
});
const json = (status: number, error: string) => Response.json({ error }, { status, headers: { "cache-control": "no-store" } });

function base64(bytes: Uint8Array): string {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 32768) binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
  return btoa(binary);
}

export const Route = createFileRoute("/api/studio")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        const openRouterKey = process.env["OPENROUTER_API_KEY"];
        if (!url || !key) return json(500, "missing_backend");
        const auth = request.headers.get("authorization");
        if (!auth?.startsWith("Bearer ")) return json(401, "unauthorized");
        const supabase = createClient<Database>(url, key, { global: { headers: { Authorization: auth } }, auth: { persistSession: false, autoRefreshToken: false } });
        const { data: userData, error: userError } = await supabase.auth.getUser(auth.slice(7));
        if (userError || !userData.user) return json(401, "unauthorized");
        const userId = userData.user.id;
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return json(400, "bad_request");
        const { kind, prompt, size, existingHtml, imageData, targetKind, autoFix } = parsed.data;
        if (kind !== "image" && !openRouterKey) return json(503, "missing_openrouter_key");

        if (kind === "enhance") {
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

          try {
            const aiRes = await openRouterStream(
              openRouterKey!,
              [
                { role: "system", content: promptEnhancerInstructions(targetKind ?? "builder") },
                { role: "user", content: prompt },
              ],
              false,
              request.signal,
              modelOverride,
            );
            let enhanced = "";
            for await (const delta of openRouterText(aiRes)) enhanced += delta;
            return Response.json({ type: "enhanced", enhanced: enhanced.trim() || prompt }, { headers: { "cache-control": "no-store" } });
          } catch (error) {
            const result = providerError(error);
            return json(result.status, result.error);
          }
        }

        const [{ data: profile }, { data: adminRole }] = await Promise.all([
          supabase.from("profiles").select("plan").eq("id", userId).maybeSingle(),
          supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle(),
        ]);
        const plan = planOf(profile?.plan);
        const isAdmin = adminRole?.role === "admin";
        if (!isAdmin) {
          const since = new Date(); since.setUTCHours(0, 0, 0, 0);
          const { count, error } = await supabase.from("tool_usage").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", since.toISOString());
          if (error) return json(500, "db_error");
          if (!canUseAdvancedTool(plan, count ?? 0)) return json(429, "tool_limit");
        }

        try {
          if (kind === "image") {
            const [width, height] = (size ?? "1024x1024").split("x");
            const imageResponse = await fetch(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&nologo=true&model=flux`, { signal: request.signal });
            if (!imageResponse.ok || !imageResponse.headers.get("content-type")?.startsWith("image/")) return json(502, "image_unavailable");
            const bytes = new Uint8Array(await imageResponse.arrayBuffer());
            if (!bytes.length) return json(502, "image_unavailable");
            await supabase.from("tool_usage").insert({ user_id: userId, tool: "image" });
            return Response.json({ type: "image", imageUrl: `data:image/jpeg;base64,${base64(bytes)}` }, { headers: { "cache-control": "no-store" } });
          }

          async function generateText(instructions: string, userText: string, attachedImage?: string): Promise<string> {
            const userContent: OpenRouterMessage["content"] = attachedImage
              ? [
                  { type: "text", text: userText },
                  { type: "image_url", image_url: { url: attachedImage } },
                ]
              : userText;
            const response = await openRouterStream(
              openRouterKey!,
              [
                { role: "system", content: instructions },
                { role: "user", content: userContent },
              ],
              Boolean(attachedImage),
              request.signal,
            );
            let full = "";
            for await (const delta of openRouterText(response)) full += delta;
            if (!full.trim()) throw new Error("empty_generation");
            return full;
          }

          if (kind === "video") {
            const full = await generateText(
              `צור תסריט וידאו קולנועי ומפורט בעברית. החזר JSON תקני בלבד ללא Markdown במבנה:
{"title":"כותרת קצרה","scenes":[{"title":"כותרת סצנה","caption":"כתובית קצרה וברורה בעברית","narration":"קריינות טבעית ומרתקת בעברית (משפט אחד או שניים)","imagePrompt":"Detailed cinematic English image prompt describing the exact scene, characters, people, clothing, facial expressions, lighting, camera angle, and background setting, photorealistic film still, no text, no watermark"}]}
כלול 4-5 סצנות מגוונות ומתפתחות.`,
              prompt,
            );
            const script = videoScript(generatedJson(full));
            if (!script) return json(502, "invalid_generation");
            await supabase.from("tool_usage").insert({ user_id: userId, tool: "image" });
            return Response.json({ type: "video", video: script }, { headers: { "cache-control": "no-store" } });
          }

          if (kind === "music") {
            const full = await generateText(
              `צור מנגינה ושיר מקוריים בעברית. החזר JSON תקני בלבד ללא Markdown במבנה: {"title":"...","lyrics":"...","chords":["Am","F","C","G"],"tempo":96}. האקורדים חייבים להיות מתוך C,D,E,F,G,A,B,Am,Dm,Em,Gm,Fmaj7. כלול מילים מסודרות לשורות ו-4 עד 8 אקורדים.`,
              prompt,
            );
            const script = musicScript(generatedJson(full));
            if (!script) return json(502, "invalid_generation");
            await supabase.from("tool_usage").insert({ user_id: userId, tool: "image" });
            return Response.json({ type: "music", music: script }, { headers: { "cache-control": "no-store" } });
          }

          const kindRules =
            kind === "game"
              ? `המשחק חייב להיות משחק מלא וברמת גרפיקה גבוהה ומלוטשת ללא קיצורי דרך: השתמש ב-HTML5 Canvas או SVG עשיר עם גרדיאנטים, הצללות, אנימציות חלקות ואפקטי חלקיקים/נצנוצים ב-60fps עם requestAnimationFrame, אפקטים קוליים אמיתיים ב-Web Audio API (עם כפתור השתקה), מערכת שלבים מתקדמים, ניקוד ושיא, מסך פתיחה, מסך סיום וכפתור התחלה מחדש, ממשק עברי RTL רספונסיבי מלא לדסקטופ ולמובייל, ותמיכה מלאה במקלדת וגם בעכבר/מגע. לעולם אל תחזיר קוד Python.`
              : kind === "flyer"
                ? `העלון חייב להיות מעוצב כפוסטר גרפי אנכי קומפקטי ויוקרתי (יחס 3:4 / A4 אנכי שמתאים בול לגובה המסגרת בלי גלילה ובלי מתיחה לרוחב: html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}). כלול רקעים בגרדיאנטים עשירים, צורות גיאומטריות/SVG דקורטיביות, תגית מבצע בולטת, כותרת ראשית דרמטית, 3-4 נקודות ערך מסודרות בכרטיסים, ופס יצירת קשר בתחתית. השתמש אך ורק בצבעי HEX, RGB או RGBA (אסור להשתמש ב-oklch/oklab!).`
                : `האתר/אפליקציה חייב להיות שלם, עשיר ויזואלית ומודרני (גרדיאנטים, כרטיסים, אנימציות CSS חלקות), רספונסיבי מלא לטלפון ולמחשב (Desktop + Mobile), עם פעולות אינטראקטיביות אמיתיות ב-JavaScript ללא קיצורי דרך או placeholders. לעולם אל תחזיר קוד Python.`;

          const baseInstructions = `אתה מחולל ${kind === "game" ? "משחקים" : kind === "flyer" ? "עלונים" : "אתרים ואפליקציות"} ברמת על (Lovable + Google Antigravity) של SUPER AI. החזר אך ורק מסמך HTML5 מלא אחד (מתחיל ב-<!doctype html> ומסתיים ב-</html>), בלי Markdown ובלי הסברים. כלול CSS ו-JavaScript מוטמעים בתוך הקובץ, עיצוב עברית RTL מודרני ומוקפד, ללא תלות בספריות, גופנים, תמונות או משאבים חיצוניים. ${kindRules} אל תכלול מעקב, איסוף מידע או גישה ל-localStorage.`;

          const instructions = existingHtml
            ? autoFix
              ? `${baseInstructions}\nבצע ביקורת עומק, תיקון באגים ושדרוג מקצועי אוטומטי ליצירה הקיימת: תקן כל בעיית JavaScript, לוגיקה, גלישה/חיתוך, RTL או רספונסיביות לדסקטופ ומובייל, שפר דרמטית את העיצוב, האנימציות החלקות והשמישות (ובמשחקים ודא אפקטים קוליים, ניקוד ושלבים), והחזר את מסמך ה-HTML5 המלא והמשודרג.`
              : `${baseInstructions}\nאתה מעדכן יצירה קיימת לפי בקשת המשתמש. שמור על המבנה והחלקים התקינים של הקוד הקיים, שלב את השיפורים והתוספות המבוקשות (ואת הסגנון של תמונת ההשראה אם צורפה), והחזר את מסמך ה-HTML5 המלא והמעודכן.`
            : baseInstructions;

          const userMessage = existingHtml
            ? `הקוד הקיים:\n\`\`\`html\n${existingHtml}\n\`\`\`\n\nבקשת השיפור / התוספת:\n${prompt}`
            : prompt;

          const full = await generateText(instructions, userMessage, imageData);
          const html = extractHtml(full);
          if (!html) return json(502, "invalid_generation");
          await supabase.from("tool_usage").insert({ user_id: userId, tool: kind === "game" ? "game" : "website" });
          return Response.json({ type: "code", html }, { headers: { "cache-control": "no-store" } });
        } catch (error) {
          const result = providerError(error); return json(result.status, result.error);
        }
      },
    },
  },
});
