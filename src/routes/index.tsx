import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => { throw redirect({ to: "/chat" }); },
  head: () => ({ meta: [
    { title: "SUPER AI — בינה מלאכותית בעברית" },
    { name: "description", content: "שיחה חכמה בעברית עם SUPER AI — כתיבה, למידה ותכנון." },
    { property: "og:title", content: "SUPER AI — בינה מלאכותית בעברית" },
    { property: "og:description", content: "שיחה חכמה בעברית עם SUPER AI — כתיבה, למידה ותכנון." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});
