export type ExpertView = { role: "מעשי" | "זהיר" | "כלכלי"; text: string };

export type ResponseModel = {
  displayContent: string;
  checklist: string[];
  experts: ExpertView[];
  isEmail: boolean;
};

const TASK_INTENT = /רשימ|משימ|קניות|צ['’]?ק|צק.?ליסט|checklist|to.?do|ארגון יום|תכנון יום/i;
const EMAIL_INTENT = /מייל|אימייל|מכתב|פנייה|פניה|e.?mail/i;

function checklistItems(content: string): string[] {
  return content
    .split("\n")
    .map((line) => line.match(/^\s*[-*]\s*\[[ xX]\]\s+(.+?)\s*$/)?.[1]?.trim())
    .filter((item): item is string => Boolean(item))
    .slice(0, 30);
}

function expertViews(content: string): ExpertView[] {
  const views: ExpertView[] = [];
  const parts = content.split(/^###\s*(מעשי|זהיר|כלכלי)\s*$/m);
  for (let index = 1; index < parts.length; index += 2) {
    const role = parts[index] as ExpertView["role"] | undefined;
    const text = parts[index + 1]?.trim();
    if (role && text) views.push({ role, text });
  }
  return (["מעשי", "זהיר", "כלכלי"] as const)
    .map((role) => views.find((view) => view.role === role))
    .filter((view): view is ExpertView => Boolean(view));
}

export function responseModel(request: string, content: string): ResponseModel {
  const checklist = TASK_INTENT.test(request) ? checklistItems(content) : [];
  const experts = expertViews(content);
  let displayContent = content;
  if (checklist.length) {
    displayContent = displayContent.replace(/^\s*[-*]\s*\[[ xX]\]\s+.+$/gm, "");
  }
  if (experts.length === 3) {
    const start = displayContent.search(/^###\s*מעשי\s*$/m);
    if (start >= 0) displayContent = displayContent.slice(0, start);
  }
  return {
    displayContent: displayContent.replace(/\n{3,}/g, "\n\n").trim(),
    checklist,
    experts: experts.length === 3 ? experts : [],
    isEmail: EMAIL_INTENT.test(request),
  };
}

export function checklistShareText(items: string[], checked: boolean[]): string {
  return items.map((item, index) => `${checked[index] ? "☑" : "☐"} ${item}`).join("\n");
}
