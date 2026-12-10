import { describe, expect, it } from "vitest";
import { checklistShareText, responseModel } from "@/lib/chat-actions";

describe("chat response action cards", () => {
  it("turns a task answer into a checklist and keeps checked items in WhatsApp text", () => {
    const model = responseModel("בנה לי רשימת משימות וקניות", "הנה הרשימה:\n- [ ] לקנות חלב\n- [ ] להתקשר למוסך");
    expect(model.checklist).toEqual(["לקנות חלב", "להתקשר למוסך"]);
    expect(model.displayContent).toBe("הנה הרשימה:");
    expect(checklistShareText(model.checklist, [true, false])).toBe("☑ לקנות חלב\n☐ להתקשר למוסך");
  });

  it("enables the ready email action for letters and emails", () => {
    expect(responseModel("כתוב מייל ללקוח", "שלום רב,").isEmail).toBe(true);
    expect(responseModel("הסבר לי מה זה אימייל", "אימייל הוא…").isEmail).toBe(true);
    expect(responseModel("מה מזג האוויר?", "לא ניתן לדעת בלי מיקום.").isEmail).toBe(false);
  });

  it("extracts exactly three short expert perspectives from a dilemma", () => {
    const content = "כדאי להשוות בין ההצעות.\n### מעשי\nבדקו את תנאי העבודה.\n### זהיר\nבדקו את היציבות.\n### כלכלי\nחשבו את השכר נטו.";
    const model = responseModel("אני מתלבט בין שתי הצעות", content);
    expect(model.experts.map((expert) => expert.role)).toEqual(["מעשי", "זהיר", "כלכלי"]);
    expect(model.experts[2]?.text).toBe("חשבו את השכר נטו.");
    expect(model.displayContent).toBe("כדאי להשוות בין ההצעות.");
  });

  it("does not invent special cards for an ordinary answer", () => {
    const model = responseModel("מה זה בינה מלאכותית?", "בינה מלאכותית היא תחום במדעי המחשב.");
    expect(model.checklist).toEqual([]);
    expect(model.experts).toEqual([]);
    expect(model.isEmail).toBe(false);
  });
});
