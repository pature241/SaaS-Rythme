"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
export default function LoginPage(){
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const router=useRouter();
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");const {error}=await createClient().auth.signInWithPassword({email,password});if(error)setError(error.message);else router.replace("/");setBusy(false);}
 return <main className="grid min-h-screen place-items-center p-5"><form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-6"><p className="text-xs text-muted">RYTHME</p><h1 className="text-2xl font-semibold">Content de te revoir.</h1><input className="field" type="email" required placeholder="Adresse e-mail" value={email} onChange={e=>setEmail(e.target.value)}/><input className="field" type="password" required minLength={6} placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<p role="alert" className="text-sm text-red-400">{error}</p>}<Button disabled={busy} className="w-full">{busy?"Connexion…":"Se connecter"}</Button><p className="text-center text-sm text-muted">Pas encore de compte ? <Link className="text-accent" href="/signup">Créer un compte</Link></p></form></main>;
}
