"use client";
import { useState } from "react";
import { useTasks } from "@/lib/queries/use-tasks";
import { dateKey } from "@/lib/dates";
import { startOfMonth,endOfMonth } from "date-fns";
import { MonthCalendar } from "@/components/month-calendar";
export default function MonthPage(){
 const [date,setDate]=useState(new Date());const tasks=useTasks(dateKey(startOfMonth(date)),dateKey(endOfMonth(date)));
 const counts=Object.fromEntries((tasks.data??[]).reduce((map,t)=>map.set(t.due_date,(map.get(t.due_date)??0)+1),new Map<string,number>()));
 return <div className="space-y-5"><h2 className="text-xl font-semibold">Ton mois</h2><MonthCalendar date={date} setDate={setDate} counts={counts}/><p className="text-xs text-muted">Les points violets indiquent les jours qui contiennent des tâches.</p></div>;
}
