"use client";
import { useEffect,useState } from "react";
import { addDays, endOfMonth, endOfWeek, format, startOfMonth, startOfWeek } from "date-fns";
import { fr } from "date-fns/locale";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { dateKey, weekDays } from "@/lib/dates";
import { useTasks } from "@/lib/queries/use-tasks";
import { useCategories } from "@/lib/queries/use-categories";
import { WeekGrid } from "@/components/week-grid";
import { TaskItem } from "@/components/task-item";
import { TaskForm } from "@/components/task-form";
import { ProgressRings } from "@/components/progress-rings";
import { Button } from "@/components/ui/button";
export default function WeekPage(){
 const [date,setDate]=useState(new Date());const [open,setOpen]=useState(false);
 const start=dateKey(startOfWeek(date,{weekStartsOn:1}));const end=dateKey(endOfWeek(date,{weekStartsOn:1}));
 const tasks=useTasks(start,end);const cats=useCategories();const [userId,setUserId]=useState("");
 useEffect(()=>{createClient().auth.getUser().then(({data})=>setUserId(data.user?.id??""));},[]);
 const list=tasks.data??[];const counts=Object.fromEntries(list.reduce((map,t)=>map.set(t.due_date,(map.get(t.due_date)??0)+1),new Map<string,number>()));
 const today=dateKey(new Date());const day=list.filter(t=>t.due_date===today);const done=day.filter(t=>t.is_completed).length;
 const weekDone=list.filter(t=>t.is_completed).length;const monthStart=dateKey(startOfMonth(date));const monthEnd=dateKey(endOfMonth(date));
 const monthTasks=useTasks(monthStart,monthEnd);const monthDone=(monthTasks.data??[]).filter(t=>t.is_completed).length;
 const pct=(a:number,b:number)=>b?Math.round(a/b*100):0;
 return <div className="space-y-6"><WeekGrid date={date} setDate={setDate} counts={counts}/><ProgressRings values={[pct(done,day.length),pct(weekDone,list.length),pct(monthDone,(monthTasks.data??[]).length)]}/><section className="space-y-3"><div className="flex items-center justify-between"><div><p className="text-xs capitalize text-muted">{format(new Date(), "EEEE d MMMM", {locale:fr})}</p><h2 className="text-lg font-semibold">Aujourd'hui</h2></div><Button onClick={()=>setOpen(true)} className="flex items-center gap-2"><Plus size={16}/> Ajouter</Button></div>{tasks.isLoading?<p className="text-sm text-muted">Chargement…</p>:day.length?day.map(task=><TaskItem key={task.id} task={task} onToggle={()=>tasks.toggleTask(task)} onDelete={()=>tasks.deleteTask(task.id)}/>):<div className="rounded-2xl border border-dashed border-line p-7 text-center"><p className="font-medium">Une journée qui commence bien.</p><p className="mt-1 text-sm text-muted">Ajoute ta première tâche pour donner le rythme.</p></div>}</section>{open&&userId&&<TaskForm categories={cats.data??[]} userId={userId} date={today} onSave={tasks.addTask} onClose={()=>setOpen(false)}/>}</div>;
}
