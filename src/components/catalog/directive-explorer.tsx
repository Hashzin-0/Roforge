"use client";
import {useMemo,useState} from "react";
import {CommunityExplorer} from "@/components/community/community-ui";
import {UsageIndicator} from "@/components/security/usage-indicator";
import Link from "next/link";
import {ArrowUpRight,FileText,Search} from "lucide-react";
import type {DirectiveItem,DirectiveOrigin,DirectiveScope} from "@/lib/directives";
const origins:{id:"all"|DirectiveOrigin;label:string}[]=[{id:"all",label:"Todas"},{id:"own",label:"Próprias"},{id:"external",label:"Externas"},{id:"partner",label:"Parceiros"}];
const scopes:{id:"all"|DirectiveScope;label:string}[]=[{id:"all",label:"Todas"},{id:"geral",label:"Geral"},{id:"projeto",label:"Projeto"}];
const limit={geral:4999,projeto:7999};
export function DirectiveExplorer({items}:{items:DirectiveItem[]}){
  const [query,setQuery]=useState(""),[origin,setOrigin]=useState<"all"|"community"|DirectiveOrigin>("all"),[scope,setScope]=useState<"all"|DirectiveScope>("all");
  const filtered=useMemo(()=>{const q=query.trim().toLocaleLowerCase("pt-BR");return items.filter(item=>(origin==="all"||item.origin===origin)&&(scope==="all"||item.scope===scope)&&(!q||[item.title,item.description,item.author,...item.tags].join(" ").toLocaleLowerCase("pt-BR").includes(q)));},[items,origin,scope,query]);
  return <section className="catalog-browser" aria-label="Explorar diretrizes">
    <div className="catalog-controls"><label className="catalog-search"><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Buscar diretrizes por nome, autor ou assunto..." aria-label="Buscar diretrizes"/>{query&&<button type="button" aria-label="Limpar busca" onClick={()=>setQuery("")}>×</button>}</label><div className="catalog-origin-tabs" aria-label="Origem das diretrizes">{origins.map(item=><button type="button" aria-pressed={origin===item.id} className={origin===item.id?"active":""} key={item.id} onClick={()=>setOrigin(item.id)}>{item.label}</button>)}<button type="button" aria-pressed={origin==="community"} className={origin==="community"?"active":""} onClick={()=>setOrigin("community")}>Comunidade</button></div></div>
 {origin==="community"?<CommunityExplorer initialKind={"diretriz"}/>:<>
    <div className="catalog-sidebar directive-scope-tabs" aria-label="Tipo de diretriz"><strong>Tipo</strong>{scopes.map(item=><button key={item.id} type="button" aria-pressed={scope===item.id} className={scope===item.id?"active":""} onClick={()=>setScope(item.id)}>{item.label}{item.id!=="all"&&<small>até {limit[item.id]}</small>}</button>)}</div>
    <div className="catalog-results"><div className="catalog-results-heading"><div><span className="eyebrow">DIRETRIZES VERSIONADAS</span><h2>{filtered.length} {filtered.length===1?"diretriz":"diretrizes"}</h2></div><span>Geral: menos de 5.000 · Projeto: menos de 8.000 caracteres</span></div>
      {filtered.length?<div className="catalog-grid">{filtered.map(item=><Link className="catalog-card" key={item.slug} href={"/catalogo/diretriz/"+item.slug}><div className="catalog-card-top"><span className="catalog-card-kind"><FileText size={14}/>{item.scope==="geral"?"Geral":"Projeto"}</span><span className={"origin-pill origin-"+item.origin}>{item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="directive-card-count">{item.characters.toLocaleString("pt-BR")} / {limit[item.scope].toLocaleString("pt-BR")} caracteres</div><div className="catalog-card-footer"><UsageIndicator resourceKey={"catalog:diretriz:"+item.slug}/><span>{item.author}</span><small>{item.license??"Licença não informada"}</small></div><ArrowUpRight size={16} className="catalog-card-arrow"/></Link>)}</div>:<div className="catalog-empty"><Search size={23}/><strong>Nenhuma diretriz encontrada</strong><p>Não existem diretrizes cadastradas com estes filtros. Altere a origem, o tipo ou a busca.</p><button type="button" onClick={()=>{setQuery("");setOrigin("all");setScope("all");}}>Limpar filtros</button></div>}
    </div>
  </>}</section>;
}
