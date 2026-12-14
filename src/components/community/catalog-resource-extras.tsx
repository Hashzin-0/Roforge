"use client";
import {useCallback,useEffect,useState} from "react";
import {ResourceConnections} from "./resource-connections";
import {CommunityRoadmap} from "./community-roadmap-ui";
import {CommunityFAQ} from "./community-faq-ui";
import {CommunityShowcaseGallery} from "./community-showcase-ui";
import {communityRequest,enc,nsForKey} from "./phase4-client";
type TabId="relations"|"roadmap"|"faq"|"showcase";
const definitions:{id:TabId;title:string}[]=[
 {id:"relations",title:"Dependências e combinações"},
 {id:"roadmap",title:"Roadmap"},
 {id:"faq",title:"Perguntas frequentes"},
 {id:"showcase",title:"Showcase"}
];
/** Never render empty ecosystem modules; partial failures remain visible. */
export function CatalogResourceExtras({resourceKey,namespace}:{resourceKey:string;namespace?:"v3"|"v3.5"}){
 const ns=namespace??nsForKey(resourceKey),root="/api/"+ns+"/community";
 const [available,setAvailable]=useState<TabId[]>([]);
 const [tab,setTab]=useState<TabId>("relations"),[error,setError]=useState("");
 const load=useCallback(async()=>{
  const key=enc(resourceKey);
  const data=await Promise.allSettled([
   root+"/relations/"+key,root+"/roadmap/"+key,root+"/faq/"+key,
   root+"/showcases?resource_key="+key,root+"/collections/for/"+key
  ].map(url=>communityRequest(url)));
  const value=(index:number):Record<string,unknown>|null=>{
   const result=data[index];return result.status==="fulfilled"?result.value:null;
  };
  const rows=(v:unknown)=>Array.isArray(v)?v.length:0;
  const relations=value(0),roadmap=value(1),faq=value(2),showcase=value(3),collections=value(4);
  const active:TabId[]=[];
  if(rows(relations?.dependencies)+rows(relations?.combinations)+rows(collections?.results)>0)active.push("relations");
  if(rows(roadmap?.results)>0)active.push("roadmap");
  if(rows(faq?.results)>0)active.push("faq");
  if(rows(showcase?.results)>0)active.push("showcase");
  setAvailable(active);
  setTab(current=>active.includes(current)?current:active[0]??"relations");
  setError(data.some(x=>x.status==="rejected")?"Não foi possível carregar todos os módulos do ecossistema.":"");
 },[root,resourceKey]);
 useEffect(()=>{void load();},[load]);
 if(!available.length)return error?<p role="status" className="community-error">{error}</p>:null;
 return <section className="community-section phase4-module catalog-resource-extras">
  <h2>Comunidade e ecossistema</h2>
  {error&&<p role="status" className="community-error">{error}</p>}
  <nav className="community-tabs" aria-label="Informações relacionadas">
   {definitions.filter(x=>available.includes(x.id)).map(t=><button type="button" aria-pressed={tab===t.id} className={tab===t.id?"selected":""} key={t.id} onClick={()=>setTab(t.id)}>{t.title}</button>)}
  </nav>
  {tab==="relations"&&available.includes("relations")&&<ResourceConnections resourceKey={resourceKey} namespace={namespace} full={false}/>}
  {tab==="roadmap"&&available.includes("roadmap")&&<CommunityRoadmap resourceKey={resourceKey} namespace={namespace}/>}
  {tab==="faq"&&available.includes("faq")&&<CommunityFAQ resourceKey={resourceKey} namespace={namespace}/>}
  {tab==="showcase"&&available.includes("showcase")&&<CommunityShowcaseGallery resourceKey={resourceKey} namespace={namespace}/>}
 </section>;
}
