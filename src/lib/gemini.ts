import type { GeminiMessage } from "./types/gemini";

export async function generateGeminiStream(
  apiKey: string,
  messages: GeminiMessage[],
  signal?: AbortSignal
): Promise<Response> {
  const cleanedMessages = messages.map((msg) => {
    if (msg.role === "system") {
      return { role: "user", parts: [{ text: `System: ${msg.parts?.[0]?.text || ""}` }] };
    }
    return msg;
  });

  const payload = {
    messages: cleanedMessages as any,
    stream: true,
  };

  const response = fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
  }

  return response;
}
