import { createFileRoute } from "@tanstack/react-router";
import { BentoGrid } from "@//components/home/BentoGrid";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "SUPER AI — בינה מלאכותית בעברית" },
    { name: "description", content: "פלטפורמת בינה מלאכותית בעברית לשיחה, כתיבה ויצירה." },
    { property: "og:title", content: "SUPER AI — בינה מלאכותית בעברית" },
    { property: "og:description", content: "פלטפורמת בינה מלאכותית בעברית לשיחה, כתיבה ויצירה." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <BentoGrid />,
});
