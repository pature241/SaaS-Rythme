"use client";
import Link from "next/link";
import { CalendarDays, CalendarRange, Settings, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
const items=[{href:"/",label:"Semaine",icon:CalendarRange},{href:"/day/today",label:"Jour",icon:Sun},{href:"/month",label:"Mois",icon:CalendarDays},{href:"/settings",label:"Réglages",icon:Settings}];
export function BottomNav(){const path=usePathname();return <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto grid max-w-xl grid-cols-4 border-t border-line bg-background/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">{items.map(item=>{const Icon=item.icon;const active=item.href==="/" ? path==="/" : path.startsWith(item.href.split("/")[1] ? `/${item.href.split("/")[1]}` : item.href);return <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 py-1 text-xs ${active?"text-accent":"text-muted"}`}><Icon size={19}/>{item.label}</Link>})}</nav>}
