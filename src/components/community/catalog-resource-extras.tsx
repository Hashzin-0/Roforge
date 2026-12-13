"use client";
import {useState} from "react";
import {ResourceConnections} from "./resource-connections";
import {CommunityRoadmap} from "./community-roadmap-ui";
import {CommunityFAQ} from "./community-faq-ui";
import {CommunityShowcaseGallery} from "./community-showcase-ui";
export function CatalogResourceExtras({resourceKey,namespace}:{resourceKey:string;namespace?:"v3"|"v3.5"}){
 const [tab,setTab]=useState("relations");
 const tabs=[{id:"relations",title:"Dependências e combinações"},{id:"roadmap",title:"Roadmap"},{id:"faq",title:"Perguntas frequentes"},{id:"showcase",title:"Showcase"}];
 return <section className="community-section phase4-module catalog-resource-extras"><h2>Comunidade e ecossistema</h2>
 <nav className="community-tabs" aria-label="Informações relacionadas">{tabs.map(t=><button type="button" aria-pressed={tab===t.id} className={tab===t.id?"selected":""} key={t.id} onClick={()=>setTab(t.id)}>{t.title}</button>)}</nav>
 {tab==="relations"&&<ResourceConnections resourceKey={resourceKey} namespace={namespace}/>}
 {tab==="roadmap"&&<CommunityRoadmap resourceKey={resourceKey} namespace={namespace}/>}
 {tab==="faq"&&<CommunityFAQ resourceKey={resourceKey} namespace={namespace}/>}
 {tab==="showcase"&&<CommunityShowcaseGallery resourceKey={resourceKey} namespace={namespace}/>}
 </section>;
}
