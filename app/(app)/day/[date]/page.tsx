"use client";
import { useEffect,useState } from "react";
import { useParams } from "next/navigation";
import { parseISO,format } from "date-fns";
import { fr } from "date-fns/locale";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useTasks } from "@/lib/queries/use-tasks";
import { useCategories } from "@/lib/queries/use-categories";
import { TaskItem } from "@/components/task-item";
import { TaskForm } from "@/components/task-form";
import { Button } from "@/components/ui/button";
export default function DayPage(){
 const params=useParams<{date:string}>();const date=params.date==="today"?format(new Date(),"yyyy-MM-dd"):params.date;
 const tasks=useTasks(date,date);const cats=useCategories();const [open,setOpen]=useState(false);const [uid,setUid]=useState("");
 useEffect(()=>{createClient().auth.getUser().then(({data})=>setUid(data.user?.id??""));},[]);
 const day=tasks.data??[];
 return <section className="space-y-4"><div className="flex items-center justify-between"><div><p className="text-xs text-muted">Vue jour</p><h2 className="text-xl font-semibold capitalize">{format(parseISO(date),"EEEE d MMMM",{locale:fr})}</h2></div><Button onClick={()=>setOpen(true)}><Plus size={16}/></Button></div>{day.length?day.map(t=><TaskItem key={t.id} task={t} onToggle={()=>tasks.toggleTask(t)} onDelete={()=>tasks.deleteTask(t.id)}/>):<p className="rounded-2xl border border-dashed border-line p-7 text-center text-muted">Aucune tâche prévue pour cette journée.</p>}{open&&uid&&<TaskForm categories={cats.data??[]} userId={uid} date={date} onSave={tasks.addTask} onClose={()=>setOpen(false)}/>}</section>;
}
