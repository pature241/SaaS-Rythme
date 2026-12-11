"use client";
import { motion } from "framer-motion";
import { Check, Clock3, Trash2 } from "lucide-react";
import type { Task } from "@/lib/types";
export function TaskItem({ task, onToggle, onDelete }: { task: Task; onToggle: () => void; onDelete: () => void }) {
  return <motion.article layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
    <button aria-label={task.is_completed ? "Marquer à faire" : "Valider la tâche"} onClick={onToggle} className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${task.is_completed ? "border-success bg-success text-background" : "border-muted"}`}><Check size={15}/></button>
    <div className="min-w-0 flex-1"><p className={task.is_completed ? "truncate text-sm text-muted line-through" : "truncate text-sm font-medium"}>{task.title}</p>{task.due_time && <p className="mt-1 flex items-center gap-1 text-xs text-muted"><Clock3 size={12}/>{task.due_time.slice(0,5)}</p>}</div>
    <button aria-label="Supprimer la tâche" onClick={onDelete} className="p-2 text-muted hover:text-red-400"><Trash2 size={16}/></button>
  </motion.article>;
}
