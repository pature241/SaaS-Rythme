"use client";
import Link from "next/link";
import { addWeeks, subWeeks } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { dateKey, frenchDate, weekDays } from "@/lib/dates";
export function WeekGrid({ date, setDate, counts }: { date: Date; setDate: (date: Date)=>void; counts: Record<string,number> }) {
  return <section className="space-y-3"><div className="flex items-center justify-between"><button aria-label="Semaine précédente" onClick={()=>setDate(subWeeks(date,1))}><ChevronLeft/></button><h2 className="font-semibold capitalize">{frenchDate(date,"MMMM yyyy")}</h2><button aria-label="Semaine suivante" onClick={()=>setDate(addWeeks(date,1))}><ChevronRight/></button></div><div className="grid grid-cols-7 gap-1">{weekDays(date).map(day=>{const key=dateKey(day);return <Link key={key} href={`/day/${key}`} className={`rounded-xl border border-line bg-surface px-1 py-3 text-center ${key===dateKey(new Date())?"border-accent":""}`}><span className="block text-[10px] capitalize text-muted">{frenchDate(day,"EEEEE")}</span><span className="mt-1 block text-sm font-semibold">{day.getDate()}</span><span className="mx-auto mt-2 block h-1 w-1 rounded-full bg-accent" style={{opacity:counts[key]?1:0}}/></Link>})}</div></section>;
}
