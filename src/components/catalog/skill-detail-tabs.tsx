"use client";
import {useEffect,useState,type ReactNode} from "react";
import {BookOpen,FolderOpen,Images,Terminal,Info,ShieldCheck} from "lucide-react";
type Tab={id:string;title:string;content:ReactNode};
export function SkillDetailTabs({tabs,layout="horizontal"}:{tabs:Tab[];layout?:"horizontal"|"sidebar"}){
 const [selected,setSelected]=useState(tabs[0]?.id??"");
 const [vertical,setVertical]=useState(false);
 useEffect(()=>{if(layout!=="sidebar")return;const query=window.matchMedia("(min-width: 761px)");const sync=()=>setVertical(query.matches);sync();query.addEventListener("change",sync);return()=>query.removeEventListener("change",sync);},[layout]);
 const current=tabs.find(t=>t.id===selected)??tabs[0];
 if(!current)return null;
 const icons:Record<string,typeof BookOpen>={overview:Info,package:FolderOpen,documentation:BookOpen,references:Images,installation:Terminal,license:ShieldCheck};
 return <section className={"skill-tabs"+(layout==="sidebar"?" skill-tabs--sidebar":"")} aria-label="Materiais da Skill">
  <div className="skill-tabs-nav" role="tablist" aria-orientation={vertical?"vertical":"horizontal"} aria-label="Conteúdo da Skill">
   {tabs.map(tab=>{const Icon=icons[tab.id]??BookOpen;return <button key={tab.id} type="button" role="tab" id={"skill-tab-"+tab.id} aria-controls={"skill-panel-"+tab.id} aria-selected={current.id===tab.id} tabIndex={current.id===tab.id?0:-1} onClick={()=>setSelected(tab.id)} onKeyDown={e=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Home","End"].includes(e.key))return;e.preventDefault();const i=tabs.findIndex(t=>t.id===current.id);const next=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+((e.key==="ArrowRight"||e.key==="ArrowDown")?1:-1)+tabs.length)%tabs.length;setSelected(tabs[next].id);document.getElementById("skill-tab-"+tabs[next].id)?.focus();}}><Icon size={16}/>{tab.title}</button>;})}
  </div>
  {tabs.map(tab=><div key={tab.id} role="tabpanel" id={"skill-panel-"+tab.id} aria-labelledby={"skill-tab-"+tab.id} tabIndex={tab.id===current.id?0:-1} hidden={tab.id!==current.id} className="skill-tabs-panel">{tab.content}</div>)}
 </section>;
}
