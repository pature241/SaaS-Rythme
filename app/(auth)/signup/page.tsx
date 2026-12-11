"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
export default function SignupPage(){
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [info,setInfo]=useState("");const [busy,setBusy]=useState(false);const router=useRouter();
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");const {data,error}=await createClient().auth.signUp({email,password,options:{data:{display_name:name}}});if(error)setError(error.message);else if(data.session)router.replace("/");else setInfo("Compte créé. Consulte tes e-mails pour confirmer ton adresse avant de te connecter.");setBusy(false);}
 return <main className="grid min-h-screen place-items-center p-5"><form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-6"><p className="text-xs text-muted">RYTHME</p><h1 className="text-2xl font-semibold">Commence simplement.</h1><input className="field" required maxLength={80} placeholder="Ton prénom" value={name} onChange={e=>setName(e.target.value)}/><input className="field" type="email" required placeholder="Adresse e-mail" value={email} onChange={e=>setEmail(e.target.value)}/><input className="field" type="password" required minLength={8} placeholder="Mot de passe (8 caractères minimum)" value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<p role="alert" className="text-sm text-red-400">{error}</p>}{info&&<p role="status" className="text-sm text-success">{info}</p>}<Button disabled={busy} className="w-full">{busy?"Création…":"Créer mon compte"}</Button><p className="text-center text-sm text-muted">Déjà inscrit ? <Link className="text-accent" href="/login">Se connecter</Link></p></form></main>;
}
