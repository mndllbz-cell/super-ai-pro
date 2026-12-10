import { describe, expect, it } from "vitest";
import { canSendMessage, canUseAdvancedTool, planOf } from "@/lib/plans";

describe("plan limits", () => {
  it("free users can send 20 messages and stop at message 21", () => {
    expect(canSendMessage("free", 19)).toBe(true);
    expect(canSendMessage("free", 20)).toBe(false);
  });
  it("admins have unlimited messages", () => {
    expect(canSendMessage("free", 100000, true)).toBe(true);
  });
  it("free users get exactly 3 advanced tool uses", () => {
    expect(canUseAdvancedTool("free", 2)).toBe(true);
    expect(canUseAdvancedTool("free", 3)).toBe(false);
  });
  it("admins have unlimited advanced tool uses", () => {
    expect(canUseAdvancedTool("free", 100000, true)).toBe(true);
  });
  it("keeps legacy premium accounts on PRO and unknown plans on free", () => {
    expect(planOf("premium")).toBe("pro");
    expect(planOf("gold")).toBe("free");
  });
});
