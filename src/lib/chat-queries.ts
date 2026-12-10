import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const conversationsQuery = () =>
  queryOptions({
    queryKey: ["conversations"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select("id, title, updated_at")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

export const messagesQuery = (conversationId: string | undefined) =>
  queryOptions({
    queryKey: ["messages", conversationId ?? "new"],
    queryFn: async () => {
      if (!conversationId) return [];
      const messages: { id: string; role: string; content: string; created_at: string }[] = [];
      for (let offset = 0; ; offset += 1000) {
        const { data, error } = await supabase.from("messages")
          .select("id, role, content, created_at").eq("conversation_id", conversationId)
          .order("created_at").order("id").range(offset, offset + 999);
        if (error) throw error;
        messages.push(...(data ?? []));
        if (!data || data.length < 1000) break;
      }
      return messages;
    },
  });

export const toolUsageQuery = () =>
  queryOptions({
    queryKey: ["tool-usage"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return 0;
      const since = new Date(); since.setUTCHours(0, 0, 0, 0);
      const { count, error } = await supabase.from("tool_usage").select("id", { count: "exact", head: true }).eq("user_id", u.user.id).gte("created_at", since.toISOString());
      if (error) throw error;
      return count ?? 0;
    },
  });

export const profileQuery = () =>
  queryOptions({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return null;
      const [{ data }, { data: adminRole }] = await Promise.all([
        supabase.from("profiles").select("display_name, plan").eq("id", u.user.id).maybeSingle(),
        supabase.from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin").maybeSingle(),
      ]);
      return { email: u.user.email ?? "", displayName: data?.display_name ?? "", plan: data?.plan ?? "free", isAdmin: adminRole?.role === "admin" };
    },
  });
