import { Sparkles } from "lucide-react";
import { responseModel } from "@/lib/chat-actions";
import { detectChatCreationIntent, extractHtml } from "@/lib/studio";
import { LiveCodePreview, type LiveBuilderKind } from "@/components/studio/LiveCodePreview";
import { LiveProjectPlanner } from "@/components/studio/LiveProjectPlanner";
import { ResponseActions } from "./ResponseActions";
import { ArtifactPanel, hasArtifact } from "./ArtifactPanel";
import { MarkdownContent } from "./MarkdownContent";

type ChatMessageProps = {
  role: string;
  content: string;
  request: string;
  streaming?: boolean | undefined;
  builderMode?: boolean | undefined;
  defaultPlannerCollapsed?: boolean | undefined;
  onRefineHtml?:
    | ((
        kind: LiveBuilderKind,
        improvementPrompt: string,
        currentHtml: string,
        inspirationImage?: string | undefined,
        autoFix?: boolean | undefined,
      ) => Promise<string | null>)
    | undefined;
};

function stripHtmlBlock(content: string): string {
  return content
    .replace(/```(?:html|htm)?\s*[\s\S]*?```/gi, "")
    .replace(/<!doctype\s+html[\s\S]*<\/html>/gi, "")
    .replace(/<html[\s\S]*<\/html>/gi, "")
    .trim();
}

export function ChatMessage({
  role,
  content,
  request,
  streaming = false,
  builderMode = false,
  defaultPlannerCollapsed = false,
  onRefineHtml,
}: ChatMessageProps) {
  if (role === "user") {
    return (
      <div className="flex justify-start">
        <div className="min-w-0 max-w-[88%] whitespace-pre-wrap break-words rounded-3xl rounded-tr-md bg-secondary px-4 py-3 leading-relaxed sm:max-w-[80%]">
          {content}
        </div>
      </div>
    );
  }

  const model = responseModel(request, content);
  const fullHtml = !streaming ? extractHtml(content) : null;
  const intent = detectChatCreationIntent(request);
  const isCodeFix = /תקן לי את הקוד|שגיאה בקוד|באג בקוד|תיקון קוד|מה הבעיה בקוד|fix this code|debug/i.test(request);

  const isBuildRequest =
    !isCodeFix &&
    (builderMode ||
      intent?.kind === "website" ||
      intent?.kind === "game" ||
      intent?.kind === "flyer" ||
      /(?:בנה|תבנה|צור|תיצור|עצב|תעצב|הכן|תכין|כתוב|פתח).*(?:אתר|משחק|אפליקציה|כלי|מחשבון|עלון|דף נחיתה)/i.test(request) ||
      /```html|<!doctype\s+html|<html[\s>]/i.test(content));

  const isBuildOutput = Boolean(fullHtml && !isCodeFix);

  const buildKind: LiveBuilderKind =
    intent?.kind === "game" || /משחק/i.test(request)
      ? "game"
      : intent?.kind === "flyer" || /עלון|פלייר|כרזה/i.test(request)
        ? "flyer"
        : "website";

  const introText = isBuildOutput ? stripHtmlBlock(model.displayContent) : "";

  return (
    <div className="flex gap-3">
      <div className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-[#1d4ed8]">
        <Sparkles className="size-4 text-primary-foreground" />
      </div>
      <div className="min-w-0 max-w-none flex-1 break-words">
        {streaming && isBuildRequest ? (
          <LiveProjectPlanner
            prompt={request}
            kind={buildKind}
            active={true}
            completed={false}
            streamedCode={content}
          />
        ) : isBuildOutput && fullHtml ? (
          <div className="space-y-3">
            <LiveProjectPlanner
              prompt={request}
              kind={buildKind}
              active={false}
              completed={true}
              streamedCode={fullHtml}
              defaultCollapsed={defaultPlannerCollapsed}
            />
            {introText && <MarkdownContent content={introText} />}
            <LiveCodePreview
              initialHtml={fullHtml}
              kind={buildKind}
              onUpdateRequest={
                onRefineHtml
                  ? (imp, cur, img, autoFix) => onRefineHtml(buildKind, imp, cur, img, autoFix)
                  : undefined
              }
              compact
            />
          </div>
        ) : hasArtifact(request, content) && !streaming ? (
          <ArtifactPanel request={request} content={model.displayContent} />
        ) : model.displayContent ? (
          <div className="relative">
            <MarkdownContent content={model.displayContent} />
            {streaming && (
              <span className="mr-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-primary align-middle" />
            )}
          </div>
        ) : content ? null : (
          <span className="animate-pulse text-muted-foreground">חושב…</span>
        )}
        {content && !streaming && <ResponseActions request={request} content={content} />}
      </div>
    </div>
  );
}
