import { createFileRoute, Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";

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
    <div>
      <h1>דף הבית של SUPER AI</h1>
      <p>ברוכים הבאים לבינה המלאכותית בעברית</p>
      <Link to="/chat" className="btn btn-primary">פתח צ'אט</Link>
    </div>
  );
}