import { describe, it, expect } from "vitest";
import { guestCanSend, GUEST_MESSAGE_LIMIT } from "@/lib/guest";
describe("guest limit", () => {
  it("allows up to the limit and blocks after", () => {
    expect(guestCanSend(GUEST_MESSAGE_LIMIT - 1)).toBe(true);
    expect(guestCanSend(GUEST_MESSAGE_LIMIT)).toBe(false);
  });
});
