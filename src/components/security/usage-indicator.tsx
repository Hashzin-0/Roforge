"use client";
import {useCallback,useEffect,useState} from "react";
import {Users} from "lucide-react";
import {useAuthUser} from "@/lib/supabase/use-auth";
import {communityRequest,errorText} from "@/components/community/phase4-client";
const endpoint=(key:string)=>"/api/"+(key.startsWith("catalog:asset:")?"v3.5":"v3")+"/community/usage/";
type Stats={active:number;total:number;coverage?:string};
export function UsageIndicator({resourceKey}:{resourceKey:string}){
 const [mode,setMode]=useState<"active"|"total">("active");
 const [stats,setStats]=useState<Stats>({active:0,total:0});
 const load=useCallback(async()=>{
  const data=await communityRequest(endpoint(resourceKey)+encodeURIComponent(resourceKey));
  setStats({active:Number(data.active??0),total:Number(data.total??0),coverage:String(data.coverage??"")});
 },[resourceKey]);
 useEffect(()=>{
  void load().catch(()=>{});
  const poll=setInterval(()=>void load().catch(()=>{}),60_000);
  const swap=setInterval(()=>setMode(m=>m==="active"?"total":"active"),7000);
  return()=>{clearInterval(poll);clearInterval(swap);};
 },[load]);
 const amount=mode==="active"?stats.active:stats.total;
 return <span className={"community-usage-indicator "+(mode==="active"?"is-active":"is-total")}
  title={mode==="active"?"Usuários/agentes com sessão de utilização ativa registrada nos últimos 2 minutos":"Usuários distintos que registraram utilização via Roforge"}
  aria-label={(mode==="active"?"Utilizando agora: ":"Usaram historicamente: ")+amount}>
  <Users size={14} aria-hidden="true"/><span key={mode} className="usage-switch">{amount.toLocaleString("pt-BR")}</span>
 </span>;
}
export function UsageActivityControl({resourceKey}:{resourceKey:string}){
 const {user}=useAuthUser(),[active,setActive]=useState(false),[error,setError]=useState("");
 useEffect(()=>{
  if(!active||!user)return;
  const beat=()=>{void communityRequest(endpoint(resourceKey)+"heartbeat","POST",{resource_key:resourceKey}).catch(e=>{setError(errorText(e));setActive(false);});};
  beat();
  const interval=setInterval(()=>{if(document.visibilityState==="visible")beat();},45_000);
  const visibility=()=>{if(document.visibilityState==="visible")beat();else setActive(false);};
  document.addEventListener("visibilitychange",visibility);
  return()=>{clearInterval(interval);document.removeEventListener("visibilitychange",visibility);};
 },[active,user,resourceKey]);
 return <div className="community-usage-control"><UsageIndicator resourceKey={resourceKey}/>
 <button type="button" disabled={!user} aria-pressed={active} onClick={()=>setActive(v=>!v)}>
 {active?"Encerrar sessão de utilização":"Estou utilizando este recurso"}
 </button>
 {error&&<small role="alert">{error}</small>}
 <small>Contagem baseada em utilização declarada e sessões autenticadas. Não mede execução offline.</small>
 </div>;
}
