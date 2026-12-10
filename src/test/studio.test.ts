import { describe, expect, it } from "vitest";
import { detectChatCreationIntent, extractHtml, sandboxPreview, wrapSnippetAsHtml } from "@/lib/studio";
import { isCurrentInfoRequest } from "@/lib/realtime-context";

describe("live studio previews", () => {
  it("opens only actual HTML answers as previews", () => {
    expect(extractHtml("```html\n<!doctype html><html><body>משחק</body></html>\n```")).toContain("<body>משחק</body>");
    expect(extractHtml("הנה תוכנית לאתר, אך לא נכתב קוד")).toBeNull();
  });
  it("isolates preview code from app storage and network connections", () => {
    const preview = sandboxPreview("<!doctype html><html><head><title>game</title></head><body>game</body></html>");
    expect(preview).toContain("connect-src 'none'");
    expect(preview).toContain("default-src 'none'");
    expect(preview).toContain("<title>game</title>");
  });
  it("wraps HTML/CSS/JS snippets for live preview", () => {
    expect(wrapSnippetAsHtml("<div>שלום</div>", "html")).toContain("<div>שלום</div>");
    expect(wrapSnippetAsHtml("body { color: red; }", "css")).toContain("<style>body { color: red; }</style>");
  });
});

describe("chat creation intent detection", () => {
  it("detects image, website, game, and flyer prompts without misfiring on analysis", () => {
    expect(detectChatCreationIntent("צור לי תמונה של חתול בחלל")?.kind).toBe("image");
    expect(detectChatCreationIntent("בנה לי אתר לחנות פרחים")?.kind).toBe("website");
    expect(detectChatCreationIntent("בנה לי משחק סנייק")?.kind).toBe("game");
    expect(detectChatCreationIntent("עצב לי עלון למבצע קפה")?.kind).toBe("flyer");
    expect(detectChatCreationIntent("נתח את התמונה המצורפת", true)).toBeNull();
  });
});

describe("current information requests", () => {
  it("fetches current sources for news and internet requests", () => {
    expect(isCurrentInfoRequest("מה החדשות היום?")).toBe(true);
    expect(isCurrentInfoRequest("חפש באינטרנט מידע עדכני")).toBe(true);
    expect(isCurrentInfoRequest("כתוב שיר קצר")).toBe(false);
    expect(isCurrentInfoRequest("בנה לי אתר עכשיו")).toBe(false);
  });
});
