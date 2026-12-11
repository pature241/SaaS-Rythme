"use client";
import { useEffect, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { BottomNav } from "@/components/bottom-nav";
export function AppShell({ children }: { children: ReactNode }) {
  const [email,setEmail]=useState("");
  useEffect(()=>{const supabase=createClient();supabase.auth.getUser().then(({data})=>setEmail(data.user?.email ?? ""));},[]);
  return <main className="mx-auto min-h-screen max-w-xl px-4 pb-28 pt-7"><header className="mb-7 flex items-center justify-between"><div><p className="text-xs text-muted">Rythme · Organise ta journée.</p><h1 className="text-2xl font-semibold tracking-tight">Ton espace</h1></div><span className="max-w-36 truncate text-xs text-muted">{email}</span></header>{children}<BottomNav/></main>;
}
