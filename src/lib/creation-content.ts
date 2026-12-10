export type VideoScene = { title: string; caption: string; narration: string; imagePrompt?: string | undefined };
export type VideoScript = { title: string; scenes: VideoScene[] };
export type MusicScript = { title: string; lyrics: string; chords: string[]; tempo: number };

export function generatedJson(text: string): unknown {
  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  return JSON.parse(cleaned);
}

export function videoScript(value: unknown): VideoScript | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as { title?: unknown; scenes?: unknown };
  if (typeof candidate.title !== "string" || !Array.isArray(candidate.scenes)) return null;
  const scenes = candidate.scenes.slice(0, 6).flatMap((scene) => {
    if (!scene || typeof scene !== "object") return [];
    const item = scene as Record<string, unknown>;
    if (typeof item["title"] !== "string" || typeof item["caption"] !== "string" || typeof item["narration"] !== "string") return [];
    const imagePrompt = typeof item["imagePrompt"] === "string" ? item["imagePrompt"] : undefined;
    return [{ title: item["title"], caption: item["caption"], narration: item["narration"], ...(imagePrompt ? { imagePrompt } : {}) }];
  });
  return scenes.length ? { title: candidate.title, scenes } : null;
}

export function musicScript(value: unknown): MusicScript | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  if (typeof item["title"] !== "string" || typeof item["lyrics"] !== "string" || !Array.isArray(item["chords"])) return null;
  const chords = item["chords"].filter((chord): chord is string => typeof chord === "string").slice(0, 12);
  const tempo = typeof item["tempo"] === "number" ? Math.min(180, Math.max(60, Math.round(item["tempo"]))) : 96;
  return chords.length ? { title: item["title"], lyrics: item["lyrics"], chords, tempo } : null;
}
