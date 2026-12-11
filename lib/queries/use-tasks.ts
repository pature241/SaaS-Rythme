"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import type { Task } from "@/lib/types";
import { vibrate } from "@/lib/haptics";
export function useTasks(start: string, end: string) {
  const supabase = createClient();
  const qc = useQueryClient();
  const key = ["tasks", start, end];
  const query = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await supabase.from("tasks").select("*").gte("due_date", start).lte("due_date", end).order("due_time", { ascending: true, nullsFirst: true });
      if (error) throw error;
      return data as Task[];
    }
  });
  const save = useMutation({
    mutationFn: async (task: Partial<Task> & Pick<Task, "title" | "due_date" | "user_id">) => {
      const { data, error } = await supabase.from("tasks").insert(task).select().single();
      if (error) throw error; return data as Task;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] })
  });
  const toggle = useMutation({
    mutationFn: async (task: Task) => {
      const { error } = await supabase.from("tasks").update({ is_completed: !task.is_completed }).eq("id", task.id);
      if (error) throw error;
    },
    onMutate: async (task) => {
      await qc.cancelQueries({ queryKey: key });
      const previous = qc.getQueryData<Task[]>(key);
      qc.setQueryData<Task[]>(key, (old) => old?.map((item) => item.id === task.id ? { ...item, is_completed: !item.is_completed } : item));
      if (!task.is_completed) vibrate();
      return { previous };
    },
    onError: (_error, _task, context) => { if (context?.previous) qc.setQueryData(key, context.previous); },
    onSettled: () => qc.invalidateQueries({ queryKey: ["tasks"] })
  });
  const remove = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("tasks").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] })
  });
  return { ...query, addTask: save.mutateAsync, toggleTask: toggle.mutate, deleteTask: remove.mutate };
}
