const NON_ASCII = /[^\x00-\x7F]/;

export type ImageSize = "1024x1024" | "1536x1024" | "1024x1536" | "1280x720";

export async function translateToEnglish(text: string): Promise<string> {
  const clean = text.trim();
  if (!clean || !NON_ASCII.test(clean)) return clean;

  // Tier 1: Fast Google Translate GTX endpoint (CORS-friendly, ~150ms)
  try {
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(clean.slice(0, 900))}`,
      { signal: AbortSignal.timeout(3000) },
    );
    if (res.ok) {
      const data = (await res.json()) as unknown;
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = (data[0] as unknown[])
          .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
          .join("")
          .trim();
        if (translated) return translated;
      }
    }
  } catch {
    // Fall through to tier 2
  }

  // Tier 2: MyMemory free translation fallback
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean.slice(0, 450))}&langpair=he|en`,
      { signal: AbortSignal.timeout(3000) },
    );
    if (res.ok) {
      const data = (await res.json()) as { responseData?: { translatedText?: string } };
      const translated = data.responseData?.translatedText?.trim();
      if (translated) return translated;
    }
  } catch {
    // Fall through to original prompt
  }

  return clean;
}

export function buildPollinationsUrl(
  englishPrompt: string,
  options?: { width?: number | undefined; height?: number | undefined; seed?: number | undefined },
): string {
  const width = options?.width ?? 1024;
  const height = options?.height ?? 1024;
  const seed = options?.seed ?? Math.floor(Math.random() * 999_999) + 1;
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(englishPrompt)}?width=${width}&height=${height}&model=flux&nologo=true&seed=${seed}`;
}

function loadImageElement(url: string, withCors: boolean): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (withCors) img.crossOrigin = "anonymous";
    const timeout = window.setTimeout(() => reject(new Error("image_timeout")), 35000);
    img.onload = () => {
      window.clearTimeout(timeout);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("image_load_failed"));
    };
    img.src = url;
  });
}

export async function generateClientImage(
  prompt: string,
  options?: { size?: ImageSize | undefined; enhanceForVideo?: boolean | undefined; signal?: AbortSignal | undefined },
): Promise<{ imageUrl: string; remoteUrl: string; englishPrompt: string }> {
  const [wStr, hStr] = (options?.size ?? "1024x1024").split("x");
  const width = Number(wStr) || 1024;
  const height = Number(hStr) || 1024;

  let englishPrompt = await translateToEnglish(prompt);
  if (options?.enhanceForVideo && englishPrompt.length < 320) {
    englishPrompt = `${englishPrompt}, cinematic film still, vivid detailed characters and environment, dramatic natural lighting, ultra detailed, no text, no watermark`;
  }

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const seed = Math.floor(Math.random() * 999_999) + 1;
    const remoteUrl = buildPollinationsUrl(englishPrompt, { width, height, seed });
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 35000);
      const onExternalAbort = () => controller.abort();
      options?.signal?.addEventListener("abort", onExternalAbort, { once: true });

      try {
        const res = await fetch(remoteUrl, { mode: "cors", signal: controller.signal });
        if (res.ok && res.headers.get("content-type")?.startsWith("image/")) {
          const blob = await res.blob();
          if (blob.size > 0) {
            const imageUrl = URL.createObjectURL(blob);
            return { imageUrl, remoteUrl, englishPrompt };
          }
        }
      } finally {
        window.clearTimeout(timeoutId);
        options?.signal?.removeEventListener("abort", onExternalAbort);
      }
    } catch (error) {
      if (options?.signal?.aborted) throw error;
    }

    // Fallback to direct <img> load with CORS for the last attempt
    if (attempt === 1) {
      try {
        await loadImageElement(remoteUrl, true);
        return { imageUrl: remoteUrl, remoteUrl, englishPrompt };
      } catch {
        try {
          await loadImageElement(remoteUrl, false);
          return { imageUrl: remoteUrl, remoteUrl, englishPrompt };
        } catch {
          // Both attempts failed
        }
      }
    }
  }

  throw new Error("image_unavailable");
}
