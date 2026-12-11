"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/types";
export function TaskForm({ categories, userId, date, onSave, onClose }: { categories: Category[]; userId: string; date: string; onSave: (task: { title: string; description: string; due_date: string; due_time: string | null; category_id: string | null; user_id: string }) => Promise<unknown>; onClose: () => void }) {
  const [title,setTitle]=useState(""); const [description,setDescription]=useState(""); const [dueDate,setDueDate]=useState(date); const [time,setTime]=useState(""); const [category,setCategory]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); try { await onSave({title:title.trim(),description,due_date:dueDate,due_time:time || null,category_id:category || null,user_id:userId}); onClose(); } finally { setBusy(false); } }
  return <div className="fixed inset-0 z-50 grid place-items-end bg-black/70 p-3 sm:place-items-center"><form onSubmit={submit} className="w-full max-w-md space-y-3 rounded-2xl border border-line bg-elevated p-5">
    <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Nouvelle tâche</h2><button type="button" onClick={onClose} aria-label="Fermer">✕</button></div>
    <input autoFocus required maxLength={160} value={title} onChange={e=>setTitle(e.target.value)} placeholder="Que dois-tu faire ?" className="field"/>
    <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (facultatif)" className="field min-h-20"/>
    <div className="grid grid-cols-2 gap-2"><input required type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="field"/><input type="time" value={time} onChange={e=>setTime(e.target.value)} className="field"/></div>
    <select value={category} onChange={e=>setCategory(e.target.value)} className="field"><option value="">Sans catégorie</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
    <Button disabled={busy || !title.trim()} className="w-full">{busy ? "Enregistrement…" : "Ajouter la tâche"}</Button>
  </form></div>;
}
