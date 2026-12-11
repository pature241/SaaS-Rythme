"use client";
import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/lib/types";
export function useCategories() {
  const supabase = createClient();
  return useQuery({ queryKey: ["categories"], queryFn: async () => {
    const { data, error } = await supabase.from("categories").select("*").order("position");
    if (error) throw error; return data as Category[];
  }});
}
