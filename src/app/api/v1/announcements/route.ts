import {NextRequest} from "next/server";
import {adminClient,answer,denied} from "@/lib/server/community-phase4-core";
export const dynamic="force-dynamic";
export const runtime="nodejs";
export async function GET(_req:NextRequest){
 const db=adminClient();if(!db)return denied("SERVICE_UNAVAILABLE",503);
 const [news,recruitment]=await Promise.all([
  db.from("team_announcements").select("id,title,body,href,priority").eq("active",true).order("priority",{ascending:false}).limit(12),
  db.from("team_recruitment_openings").select("role").eq("is_open",true).order("role")
 ]);
 if(news.error||recruitment.error)return denied("ANNOUNCEMENTS_UNAVAILABLE",503);
 const roles=(recruitment.data??[]).map(x=>x.role==="admin"?"Administrador":x.role==="moderator"?"Moderador":"Revisor");
 const combined=roles.length?[{id:"recruitment",title:"Faça parte da equipe Roforge",body:"Inscrições abertas para "+roles.join(", ")+". Candidate-se para o cargo de sua preferência.",href:"/equipe",priority:100},...(news.data??[])]:news.data??[];
 return answer({announcements:combined});
}
