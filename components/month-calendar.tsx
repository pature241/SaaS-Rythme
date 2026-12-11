"use client";
import Link from "next/link";
import { addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { dateKey, frenchDate, monthGrid } from "@/lib/dates";
export function MonthCalendar({date,setDate,counts}:{date:Date;setDate:(date:Date)=>void;counts:Record<string,number>}) {
 return <section className="space-y-4"><div className="flex items-center justify-between"><button aria-label="Mois précédent" onClick={()=>setDate(subMonths(date,1))}><ChevronLeft/></button><h2 className="font-semibold capitalize">{frenchDate(date,"MMMM yyyy")}</h2><button aria-label="Mois suivant" onClick={()=>setDate(addMonths(date,1))}><ChevronRight/></button></div><div className="grid grid-cols-7 gap-1 text-center text-xs text-muted">{["L","M","M","J","V","S","D"].map((d,i)=><span key={i}>{d}</span>)}</div><div className="grid grid-cols-7 gap-1">{monthGrid(date).map(day=>{const key=dateKey(day);return <Link key={key} href={`/day/${key}`} className={`flex min-h-12 flex-col items-center justify-center rounded-xl ${day.getMonth()!==date.getMonth()?"text-muted/40":"bg-surface"}`}><span className="text-sm">{day.getDate()}</span><span className={`mt-1 h-1 w-1 rounded-full ${counts[key]?"bg-accent":"bg-transparent"}`}/></Link>})}</div></section>;
}
