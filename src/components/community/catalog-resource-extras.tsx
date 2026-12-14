"use client";
import {CatalogInteractions} from "./catalog-interactions";
import {useState} from "react";
import {ResourceConnections} from "./resource-connections";
import {CommunityRoadmap} from "./community-roadmap-ui";
import {CommunityFAQ} from "./community-faq-ui";
import {CommunityShowcaseGallery} from "./community-showcase-ui";
type TabId="relations"|"roadmap"|"faq"|"showcase";
const definitions:{id:TabId;title:string}[]=[
 {id:"relations",title:"Dependências e combinações"},
 {id:"roadmap",title:"Roadmap"},
 {id:"faq",title:"Perguntas frequentes"},
 {id:"showcase",title:"Showcase"}
];

export function CatalogResourceExtras({resourceKey,namespace}:{resourceKey:string;namespace?:"v3"|"v3.5"}){
 const [tab,setTab]=useState<TabId>("relations");
 return <section className="community-section phase4-module catalog-resource-extras">
  <h2>Comunidade e ecossistema</h2>
  <CatalogInteractions key={resourceKey} resourceKey={resourceKey}/>

  <nav className="community-tabs" aria-label="Informações relacionadas">
   {definitions.map(t=><button type="button" aria-pressed={tab===t.id} className={tab===t.id?"selected":""} key={t.id} onClick={()=>setTab(t.id)}>{t.title}</button>)}
  </nav>
  {tab==="relations"&&<ResourceConnections resourceKey={resourceKey} namespace={namespace} full={false}/>}
  {tab==="roadmap"&&<CommunityRoadmap resourceKey={resourceKey} namespace={namespace}/>}
  {tab==="faq"&&<CommunityFAQ resourceKey={resourceKey} namespace={namespace}/>}
  {tab==="showcase"&&<CommunityShowcaseGallery resourceKey={resourceKey} namespace={namespace}/>}
 </section>;
}
