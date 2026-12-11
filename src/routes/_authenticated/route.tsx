import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    try {
      const { data } = await supabase.auth.getUser();
      if (!data.user) throw redirect({ to: "/auth" });
    } catch (err) {
      // If Supabase is not configured (missing env vars), send the user to
      // the auth page instead of crashing with an unhandled error.
      if (err instanceof Error && err.message.includes("Supabase is not configured")) {
        throw redirect({ to: "/auth" });
      }
      throw err;
    }
  },
  component: () => <Outlet />,
});
