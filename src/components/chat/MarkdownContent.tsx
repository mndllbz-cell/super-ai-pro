import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { CodeBlock } from "./CodeBlock";

type Segment =
  | { kind: "prose"; text: string }
  | { kind: "code"; language: string; code: string }
  | { kind: "table"; headers: string[]; rows: string[][] };

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = trimmed.replace(/^\|/, "").replace(/\|$/, "").split("|");
  return cells.length >= 2 && cells.every((cell) => /^\s*:?-{2,}:?\s*$/.test(cell));
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function splitTablesFromProse(text: string): Segment[] {
  const lines = text.split("\n");
  const segments: Segment[] = [];
  let proseBuffer: string[] = [];

  const flushProse = () => {
    const joined = proseBuffer.join("\n").trim();
    if (joined) segments.push({ kind: "prose", text: joined });
    proseBuffer = [];
  };

  let i = 0;
  while (i < lines.length) {
    const current = lines[i] ?? "";
    const next = lines[i + 1] ?? "";
    if (current.includes("|") && isTableSeparator(next)) {
      const headers = splitTableRow(current);
      if (headers.length >= 2) {
        flushProse();
        i += 2;
        const rows: string[][] = [];
        while (i < lines.length) {
          const rowLine = lines[i] ?? "";
          if (!rowLine.trim() || !rowLine.includes("|")) break;
          rows.push(splitTableRow(rowLine));
          i += 1;
        }
        segments.push({ kind: "table", headers, rows });
        continue;
      }
    }
    proseBuffer.push(current);
    i += 1;
  }

  flushProse();
  return segments;
}

function parseMarkdownSegments(content: string): Segment[] {
  const segments: Segment[] = [];
  const fenceRegex = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const before = content.slice(lastIndex, match.index);
      segments.push(...splitTablesFromProse(before));
    }
    segments.push({
      kind: "code",
      language: (match[1] ?? "").trim(),
      code: (match[2] ?? "").replace(/\n$/, ""),
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    const tail = content.slice(lastIndex);
    // Handle an unclosed fenced code block during live streaming so raw code stays LTR
    const unclosed = tail.match(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*)$/);
    if (unclosed && typeof unclosed.index === "number") {
      const beforeUnclosed = tail.slice(0, unclosed.index);
      if (beforeUnclosed) segments.push(...splitTablesFromProse(beforeUnclosed));
      segments.push({
        kind: "code",
        language: (unclosed[1] ?? "").trim(),
        code: (unclosed[2] ?? "").replace(/\n$/, ""),
      });
    } else {
      segments.push(...splitTablesFromProse(tail));
    }
  }

  return segments;
}

async function downloadImageUrl(src: string, alt?: string) {
  try {
    const res = await fetch(src, { mode: "cors" });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(alt || "super-ai-image").replace(/[^a-zA-Z0-9\u0590-\u05FF_-]+/g, "-").slice(0, 40)}.jpg`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    window.open(src, "_blank", "noopener,noreferrer");
    toast.info("התמונה נפתחה בכרטיסייה חדשה לשמירה.");
  }
}

const PROSE_COMPONENTS = {
  code: ({ children }: { children?: ReactNode | undefined }) => (
    <code
      dir="ltr"
      style={{ direction: "ltr", unicodeBidi: "isolate" }}
      className="mx-0.5 inline-block rounded-md bg-secondary/90 px-1.5 py-0.5 font-mono text-[0.86em] text-primary"
    >
      {children}
    </code>
  ),
  a: ({ href, children }: { href?: string | undefined; children?: ReactNode | undefined }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80">
      {children}
    </a>
  ),
  img: ({ src, alt }: { src?: string | undefined; alt?: string | undefined }) => {
    if (!src) return null;
    return (
      <span className="my-3 block overflow-hidden rounded-2xl border border-border bg-card/60 p-3 not-prose">
        <img
          src={src}
          alt={alt || "תמונה שנוצרה ב-SUPER AI"}
          className="mx-auto max-h-[420px] w-auto max-w-full rounded-xl object-contain"
        />
        <span className="mt-2.5 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="truncate">{alt || "תמונה שנוצרה ב-SUPER AI"}</span>
          <button
            type="button"
            onClick={() => void downloadImageUrl(src, alt)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/80"
          >
            <Download className="size-3.5" />
            הורדת תמונה
          </button>
        </span>
      </span>
    );
  },
};

export function MarkdownContent({ content }: { content: string }) {
  const segments = parseMarkdownSegments(content);

  return (
    <div className="space-y-3">
      {segments.map((seg, idx) => {
        if (seg.kind === "code") {
          return <CodeBlock key={idx} code={seg.code} language={seg.language} />;
        }
        if (seg.kind === "table") {
          return (
            <div key={idx} className="my-3 overflow-x-auto rounded-2xl border border-border bg-card/70 shadow-sm not-prose">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/75">
                    {seg.headers.map((header, colIdx) => (
                      <th key={colIdx} dir="auto" className="px-4 py-2.5 text-start font-semibold text-foreground">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {seg.rows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="transition-colors hover:bg-secondary/30">
                      {seg.headers.map((_, colIdx) => (
                        <td key={colIdx} dir="auto" className="px-4 py-2.5 align-top leading-relaxed text-foreground/90">
                          {row[colIdx] ?? ""}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <div key={idx} dir="auto" className="prose prose-invert max-w-none leading-relaxed">
            <ReactMarkdown components={PROSE_COMPONENTS}>{seg.text}</ReactMarkdown>
          </div>
        );
      })}
    </div>
  );
}
