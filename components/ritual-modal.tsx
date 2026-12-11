"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
export function RitualModal({type,onSave,onClose}:{type:"morning"|"evening";onSave:(content:string)=>Promise<void>;onClose:()=>void}) {
 const [content,setContent]=useState("");
 return <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"><div className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-elevated p-5"><h2 className="text-lg font-semibold">{type==="morning"?"Ta priorité du jour ?":"Qu'est-ce que tu as accompli ?"}</h2><textarea autoFocus value={content} onChange={e=>setContent(e.target.value)} className="field min-h-28" placeholder="Écris quelques mots…"/><Button className="w-full" onClick={()=>onSave(content)}>Enregistrer</Button><button onClick={onClose} className="w-full text-sm text-muted">Plus tard</button></div></div>;
}
