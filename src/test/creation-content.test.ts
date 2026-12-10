import { describe, expect, it } from "vitest";
import { generatedJson, musicScript, videoScript } from "@/lib/creation-content";

describe("video and music generation contracts", () => {
  it("accepts a real multi-scene video script from JSON or a JSON code fence", () => {
    const script = videoScript(generatedJson("```json\n{\"title\":\"בדיקה\",\"scenes\":[{\"title\":\"פתיח\",\"caption\":\"שלום\",\"narration\":\"שלום לכולם\"}]}\n```"));
    expect(script?.scenes).toHaveLength(1);
    expect(script?.scenes[0]?.narration).toBe("שלום לכולם");
  });
  it("rejects an incomplete video rather than pretending it exists", () => {
    expect(videoScript({ title: "חסר" })).toBeNull();
  });
  it("limits music tempo and requires playable chords", () => {
    const script = musicScript({ title: "שיר", lyrics: "שורה", chords: ["Am", "C"], tempo: 900 });
    expect(script?.tempo).toBe(180);
    expect(musicScript({ title: "שיר", lyrics: "שורה", chords: [] })).toBeNull();
  });
});
