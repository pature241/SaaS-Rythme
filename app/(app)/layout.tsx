import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/components/app-shell";
export default async function ProtectedLayout({children}:{children:React.ReactNode}){
 const supabase=await createClient();const {data}=await supabase.auth.getClaims();if(!data?.claims)redirect("/login");
 return <AppShell>{children}</AppShell>;
}
