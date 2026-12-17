"use client";
import {CatalogCardFrame} from "./catalog-card-frame";
import {useMemo,useState} from "react";
import Image from "next/image";
import {CommunityExplorer} from "@/components/community/community-ui";
import {FilterCarousel} from "@/components/catalog/filter-carousel";
import Link from "next/link";
import {ArrowUpRight,BookOpen,Bot,Cable,Code2,Search,Sparkles} from "lucide-react";
import type {CatalogItem,CatalogKind,CatalogOrigin} from "@/lib/catalog";
import {UsageIndicator} from "@/components/security/usage-indicator";
import {availabilityLabel} from "@/lib/resource-lifecycle";
import {WishButton} from "@/components/catalog/wishlist-ui";
import {Star,Heart} from "lucide-react";

const origins:{id:"all"|"community"|CatalogOrigin;label:string}[]=[{id:"all",label:"Todas"},{id:"own",label:"Próprias"},{id:"external",label:"Externas"},{id:"partner",label:"Parceiros"},{id:"community",label:"Comunidade"}];
const iconFor=(item:CatalogItem)=>item.kind==="agent"?Bot:item.kind==="mcp"?Cable:item.kind==="api"?Code2:item.origin==="own"?Sparkles:BookOpen;
const authorSlug=(name:string)=>name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

export function CatalogExplorer({items,kind}:{items:CatalogItem[];kind:CatalogKind}){
 const [query,setQuery]=useState(""),[origin,setOrigin]=useState<"all"|"community"|CatalogOrigin>("all"),[category,setCategory]=useState("Todas");
 const categories=useMemo(()=>["Todas",...Array.from(new Set(items.map(item=>item.category))).sort((a,b)=>a.localeCompare(b,"pt-BR"))],[items]);
 const filtered=useMemo(()=>{const term=query.trim().toLocaleLowerCase("pt-BR");return items.filter(item=>(!term||[item.title,item.description,item.category,item.author,...item.tags,item.endpoint??""].join(" ").toLocaleLowerCase("pt-BR").includes(term))&&(origin==="all"||item.origin===origin)&&(category==="Todas"||item.category===category));},[items,query,origin,category]);
 const categoryOptions=categories.map(value=>({id:value,label:value,count:value==="Todas"?items.length:items.filter(item=>item.category===value).length}));
 const originOptions=origins.map(item=>({id:item.id,label:item.label,count:item.id==="community"?undefined:item.id==="all"?items.length:items.filter(x=>x.origin===item.id).length}));
 const base="/catalogo/"+kind+"/";
 return <section className="catalog-browser" aria-label={"Explorar "+kind}>
  <div className="catalog-controls"><label className="catalog-search"><Search size={17} aria-hidden="true"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar nome, tema, autor ou tecnologia..." aria-label="Buscar no catálogo"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Limpar busca">×</button>}</label></div>
  <div className="catalog-filter-bento">
   <FilterCarousel title="Origem" value={origin} options={originOptions} onChange={value=>setOrigin(value as typeof origin)}/>
   {origin!=="community"&&<FilterCarousel title="Categorias" value={category} options={categoryOptions} onChange={setCategory}/>}
  </div>
  {origin==="community"?<CommunityExplorer initialKind={kind}/>:<div className="catalog-results"><div className="catalog-results-heading"><div><span className="eyebrow">BIBLIOTECA ROFORGE</span><h2>{filtered.length} {filtered.length===1?"recurso":"recursos"}</h2></div><span>Origem e autoria em cada recurso</span></div>
   {filtered.length?<div className="catalog-grid">{filtered.map(item=>{const Icon=iconFor(item);return <CatalogCardFrame key={item.kind+":"+item.slug}>
    <Link href={base+encodeURIComponent(item.slug)} className="catalog-card-main"><div className="catalog-card-top"><span className="catalog-card-kind"><Icon size={14}/>{item.kind==="agent"?"Agente":item.kind==="mcp"?"Servidor MCP":item.kind==="api"?(item.method??"API"):"Skill"}</span><span className={"origin-pill origin-"+item.origin}>{item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</span></div>{item.availability&&item.availability!=="available"&&<span className="availability-tag">{availabilityLabel(item.availability)}</span>}<h3>{item.title}</h3><p>{item.description}</p>{item.endpoint&&<code className="catalog-endpoint">{item.endpoint}</code>}<ArrowUpRight size={16} className="catalog-card-arrow"/></Link>
    <div className="catalog-card-footer"><span className="catalog-card-category">{item.category}</span><div className="catalog-card-stats"><span title="Favoritos registrados"><Heart size={13}/>0</span><span title="Avaliações verificadas"><Star size={13}/>0 avaliações</span></div><div className="catalog-card-author"><span className="catalog-card-avatar" aria-hidden="true">{item.author.trim().slice(0,1).toUpperCase()}</span><Link href={"/perfil/"+encodeURIComponent(authorSlug(item.author))}>{item.author}</Link></div><div className="catalog-card-usage"><UsageIndicator resourceKey={"catalog:"+item.kind+":"+item.slug}/></div><div className="catalog-card-actions"><WishButton resourceKey={"catalog:"+item.kind+":"+item.slug} availability={item.availability??"available"}/><Link href={base+encodeURIComponent(item.slug)} className="catalog-card-open" aria-label={"Abrir "+item.title}><ArrowUpRight size={16}/></Link></div></div>
   </CatalogCardFrame>;})}</div>:<div className="catalog-empty"><Search size={23}/><strong>Nenhum recurso encontrado</strong><p>Altere os termos de busca ou remova filtros.</p><button type="button" onClick={()=>{setQuery("");setOrigin("all");setCategory("Todas");}}>Limpar filtros</button></div>}
  </div>}
 </section>;
}
