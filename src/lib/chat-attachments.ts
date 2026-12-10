import { z } from "zod";

export const MAX_BINARY_FILE_SIZE = 6_000_000;
export const MAX_TEXT_FILE_CHARS = 55_000;
const MAX_DATA_CHARS = 8_200_000;

const name = z.string().trim().min(1).max(160);
export const chatAttachmentSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("text"), name, content: z.string().min(1).max(MAX_TEXT_FILE_CHARS) }),
  z.object({
    kind: z.literal("image"),
    name,
    mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
    data: z.string().max(MAX_DATA_CHARS).regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/),
  }),
  z.object({
    kind: z.literal("file"),
    name,
    mimeType: z.literal("application/pdf"),
    data: z.string().max(MAX_DATA_CHARS).regex(/^[A-Za-z0-9+/]+={0,2}$/),
  }),
]);

export type ChatAttachment = z.infer<typeof chatAttachmentSchema>;

const TEXT_EXT = /\.(txt|md|csv|json|js|ts|tsx|jsx|py|html|css|xml|yml|yaml|sql)$/i;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function asDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("read_failed"));
    reader.onerror = () => reject(new Error("read_failed"));
    reader.readAsDataURL(file);
  });
}

export async function readChatAttachment(file: File): Promise<ChatAttachment> {
  if (TEXT_EXT.test(file.name) || file.type.startsWith("text/")) {
    const content = await file.text();
    if (!content.trim()) throw new Error("הקובץ ריק.");
    if (content.length > MAX_TEXT_FILE_CHARS) throw new Error("קובץ הטקסט גדול מדי (עד 55,000 תווים).");
    return { kind: "text", name: file.name, content };
  }
  if (file.size > MAX_BINARY_FILE_SIZE) throw new Error("התמונה או ה-PDF גדולים מדי (עד 6MB).");
  if (IMAGE_TYPES.has(file.type)) {
    return { kind: "image", name: file.name, mimeType: file.type as "image/jpeg" | "image/png" | "image/webp", data: await asDataUrl(file) };
  }
  if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
    const dataUrl = await asDataUrl(file);
    const data = dataUrl.split(",")[1];
    if (!data) throw new Error("לא ניתן לקרוא את הקובץ.");
    return { kind: "file", name: file.name, mimeType: "application/pdf", data };
  }
  throw new Error("ניתן לצרף תמונת JPG, PNG או WebP, מסמך PDF או קובץ טקסט.");
}

export function messageWithAttachment(base: string, attachment: ChatAttachment | null): string {
  const request = base.trim() || (attachment?.kind === "image" ? "נתח את התמונה המצורפת ופרט מה חשוב לדעת." : "נתח את הקובץ המצורף ופרט מה חשוב לדעת.");
  if (!attachment) return request;
  if (attachment.kind === "text") return `${request}\n\n📎 קובץ מצורף: ${attachment.name}\n\`\`\`\n${attachment.content}\n\`\`\``;
  return `${request}\n\n📎 קובץ מצורף: ${attachment.name}`;
}
