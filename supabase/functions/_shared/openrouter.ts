export type OpenRouterMessage = {
  role: "system" | "user" | "assistant";
  content: string | Array<Record<string, unknown>>;
};

export const OPENROUTER_TEXT_MODELS = [
  "google/gemma-4-31b-it:free",
  "google/gemma-3-27b-it:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "nvidia/nemotron-3-ultra-550b-a55b-a55b:free",
];
export const OPENROUTER_MULTIMODAL_MODEL = "meta/muse-ember-1.1:free";

export class ProviderError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

export async function openRouterStream(
  apiKey: string,
  messages: OpenRouterMessage[],
  multimodal = false,
  signal?: AbortSignal
): Promise<Response> {
  const payload: Record<string, unknown> = { messages, stream: true };
  if (multimodal) {
    payload["model"] = OPENROUTER_MULTIMODAL_MODEL;
    payload["plugins"] = [{ id: "file-parser", pdf: { engine: "pdf-text" } }];
  } else payload["models"] = OPENROUTER_TEXT_MODELS;
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
    ...(signal ? { signal } : {}),
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("OpenRouter request rejected", response.status, detail.slice(0, 500));
    throw new ProviderError("openrouter_error", response.status);
  }
  if (!response.body) throw new ProviderError("empty_stream");
  return response;
}

export async function* openRouterText(response: Response): AsyncGenerator<string> {
  if (!response.body) return;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let done = false;
  try {
    while (!done) {
      const { done: finished, value } = await reader.read();
      if (finished) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (data === "[DONE]") { done = true; break; }
        if (!data) continue;
        try {
          const event = JSON.parse(data) as {
            error?: { message?: string };
            choices?: Array<{ delta?: { content?: unknown } }>;
          };
          if (event.error) throw new ProviderError(event.error.message || "stream_error");
          const content = event.choices?.[0]?.delta?.content;
          if (typeof content === "string") yield content;
          else if (Array.isArray(content)) {
            for (const part of content) {
              if (part && typeof part === "object" && "text" in part && typeof part.text === "string") yield part.text;
            }
          }
        } catch (error) {
          if (error instanceof ProviderError) throw error;
          throw new ProviderError("invalid_stream");
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}

export function providerError(error: unknown): { status: number; error: string } {
  if (error instanceof ProviderError) {
    if (error.status === 401 || error.status === 403) return { status: 503, error: "invalid_openrouter_key" };
    if (error.status === 402) return { status: 402, error: "openrouter_credits" };
    if (error.status === 429) return { status: 429, error: "rate_limit" };
    if (error.status === 400) return { status: 502, error: "model_unavailable" };
  }
  return { status: 502, error: "ai_error" };
}