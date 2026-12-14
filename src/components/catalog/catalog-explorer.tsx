"use client";
import {useMemo,useState} from "react";
import {CommunityExplorer} from "@/components/community/community-ui";
import Link from "next/link";
import {ArrowUpRight,BookOpen,Bot,Cable,Code2,Search,Sparkles} from "lucide-react";
import type {CatalogItem,CatalogKind,CatalogOrigin} from "@/lib/catalog";
import {UsageIndicator} from "@/components/security/usage-indicator";
import {availabilityLabel} from "@/lib/resource-lifecycle";
const origins:{id:"all"|CatalogOrigin;label:string}[]=[{id:"all",label:"Todas"},{id:"own",label:"Próprias"},{id:"external",label:"Externas"},{id:"partner",label:"Parceiros"}];
const iconFor=(item:CatalogItem)=>item.kind==="agent"?Bot:item.kind==="mcp"?Cable:item.kind==="api"?Code2:item.origin==="own"?Sparkles:BookOpen;
const authorSlug=(name:string)=>name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export function CatalogExplorer({items,kind}:{items:CatalogItem[];kind:CatalogKind}){
 const [query,setQuery]=useState(""),[origin,setOrigin]=useState<"all"|"community"|CatalogOrigin>("all"),[category,setCategory]=useState("Todas");
 const categories=useMemo(()=>["Todas",...Array.from(new Set(items.map(item=>item.category))).sort((a,b)=>a.localeCompare(b,"pt-BR"))],[items]);
 const filtered=useMemo(()=>{const term=query.trim().toLocaleLowerCase("pt-BR");return items.filter(item=>(!term||[item.title,item.description,item.category,item.author,...item.tags,item.endpoint??""].join(" ").toLocaleLowerCase("pt-BR").includes(term))&&(origin==="all"||item.origin===origin)&&(category==="Todas"||item.category===category));},[items,query,origin,category]);
 const base="/catalogo/"+kind+"/";
 return <section className="catalog-browser" aria-label={"Explorar "+kind}><div className="catalog-controls">
 <label className="catalog-search"><Search size={17} aria-hidden="true"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nome, tema, autor ou tecnologia..." aria-label="Buscar no catálogo"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Limpar busca">×</button>}</label>
 <div className="catalog-origin-tabs" aria-label="Filtrar por origem">{origins.map(item=><button key={item.id} type="button" className={origin===item.id?"active":""} onClick={()=>setOrigin(item.id)}>{item.label}</button>)}<button type="button" aria-pressed={origin==="community"} className={origin==="community"?"active":""} onClick={()=>setOrigin("community")}>Comunidade</button></div></div>
 {origin==="community"?<CommunityExplorer initialKind={kind}/>:<>
 <div className="catalog-layout"><aside className="catalog-sidebar" aria-label="Filtrar por categoria"><strong>Categorias</strong>{categories.map(item=><button key={item} type="button" className={category===item?"active":""} aria-pressed={category===item} onClick={()=>setCategory(item)}><span>{item}</span><small>{item==="Todas"?items.length:items.filter(entry=>entry.category===item).length}</small></button>)}</aside>
 <div className="catalog-results"><div className="catalog-results-heading"><div><span className="eyebrow">BIBLIOTECA ROFORGE</span><h2>{filtered.length} {filtered.length===1?"recurso":"recursos"}</h2></div><span>Origem e autoria identificadas em cada entrada</span></div>
 {filtered.length?<div className="catalog-grid">{filtered.map(item=>{const Icon=iconFor(item);return <article className="catalog-card" key={item.kind+":"+item.slug}>
 <Link href={base+encodeURIComponent(item.slug)} className="catalog-card-main"><div className="catalog-card-top"><span className="catalog-card-kind"><Icon size={14}/>{item.kind==="agent"?"Agente":item.kind==="mcp"?"Servidor MCP":item.kind==="api"?(item.method??"API"):"Skill"}</span><span className={"origin-pill origin-"+item.origin}>{item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</span></div>{item.availability&&item.availability!=="available"&&<span className="availability-tag">{availabilityLabel(item.availability)}</span>}<h3>{item.title}</h3><p>{item.description}</p>{item.endpoint&&<code className="catalog-endpoint">{item.endpoint}</code>}<ArrowUpRight size={16} className="catalog-card-arrow"/></Link>
 <div className="catalog-card-footer"><span>{item.category}</span><UsageIndicator resourceKey={"catalog:"+item.kind+":"+item.slug}/><small><Link href={"/perfil/"+encodeURIComponent(authorSlug(item.author))}>{item.author}</Link></small></div></article>;})}</div>:<div className="catalog-empty"><Search size={23}/><strong>Nenhum recurso encontrado</strong><p>Altere os termos da busca ou remova os filtros.</p><button type="button" onClick={()=>{setQuery("");setOrigin("all");setCategory("Todas");}}>Limpar filtros</button></div>}
 </div></div></>}</section>;
}
