"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
export function useRituals(date: string) {
  const supabase = createClient(); const qc = useQueryClient();
  const query = useQuery({ queryKey: ["rituals", date], queryFn: async () => {
    const { data, error } = await supabase.from("rituals").select("*").eq("ritual_date", date);
    if (error) throw error; return data;
  }});
  const save = useMutation({ mutationFn: async (input: { user_id: string; type: "morning" | "evening"; content: string; ritual_date: string }) => {
    const { error } = await supabase.from("rituals").upsert(input, { onConflict: "user_id,type,ritual_date" });
    if (error) throw error;
  }, onSuccess: () => qc.invalidateQueries({ queryKey: ["rituals", date] }) });
  return { ...query, saveRitual: save.mutateAsync };
}
