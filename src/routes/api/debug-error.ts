import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/debug-error")({
  component: () => null,
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            message?: string;
            stack?: string;
          };
          console.error("=== CLIENT RUNTIME ERROR ===");
          console.error("Message:", body.message);
          console.error("Stack:", body.stack);
          console.error("============================");
        } catch {
          // Ignore parse errors
        }
        return new Response("ok", { status: 200 });
      },
    },
  },
});
