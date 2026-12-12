import { createFileRoute, Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";
import { BentoGrid } from "@//components/home/BentoGrid";

export const Route = createFileRoute("/home")({
  validateSearch: (s) => ({}),
  head: () => ({ meta: [
    { title: "בית — SUPER AI" },
    { name: "description", content: "דף הבית של SUPER AI — גישה מהירה לכל הכלים" },
    { property: "og:title", content: "בית — SUPER AI" },
    { property: "og:description", content: "דף הבית של SUPER AI — גישה מהירה לכל הכלים" },
    { property: "og:type", content: "website" },
  ] }),
  component: HomePage,
});

function HomePage() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BentoGrid />
    </div>
  );
}