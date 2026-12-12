export type GeminiMessage = {
  role: "user" | "model";
  parts: { text: string }[];
};
