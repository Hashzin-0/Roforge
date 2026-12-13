import "server-only";
import {cookies} from "next/headers";
import {createServerClient} from "@supabase/ssr";
import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY} from "@/lib/supabase/config";
import {adminClient} from "@/lib/server/community-phase4-core";
import type {SupabaseClient} from "@supabase/supabase-js";

export const ROLES=["reviewer","moderator","admin","owner"] as const;
export type StaffRole=typeof ROLES[number];
export const roleRank=(role:string|null|undefined)=>role==="owner"?4:role==="admin"?3:role==="moderator"?2:role==="reviewer"?1:0;
export const canManageRole=(actor:StaffRole,target:string)=>roleRank(actor)>=3&&roleRank(actor)>roleRank(target)&&target!=="owner";
export async function staffRole(db:SupabaseClient,id:string):Promise<StaffRole|null>{
 const {data,error}=await db.from("team_members").select("role").eq("user_id",id).maybeSingle();
 if(error)throw error;
 return (data?.role as StaffRole|undefined)??null;
}
export async function canActOnAccount(db:SupabaseClient,actorId:string,role:StaffRole,targetId:string){
 return actorId!==targetId&&roleRank(role)>roleRank(await staffRole(db,targetId));
}
export async function serverTeamSession():Promise<{id:string;role:StaffRole}|null>{
 const store=await cookies();
 const client=createServerClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{
  cookies:{getAll(){return store.getAll();},setAll(){ /* Server Components cannot mutate cookies. */ }}
 });
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user)return null;
 const db=adminClient();
 if(!db)return null;
 const role=await staffRole(db,user.id).catch(()=>null);
 return role?{id:user.id,role}:null;
}
