"use client";
import {useMemo,useState} from "react";
import {CommunityExplorer} from "@/components/community/community-ui";
import Link from "next/link";
import {ArrowUpRight,Search,ShieldAlert} from "lucide-react";
import {UsageIndicator} from "@/components/security/usage-indicator";
import type {JailbreakItem} from "@/lib/jailbreaks";
const authorSlug=(name:string)=>name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const categories:Record<JailbreakItem["category"],string>={
 "instruction-override":"Conflito de instruções","adversarial-optimization":"Otimização adversarial",
 "in-context-examples":"Exemplos em contexto","indirect-injection":"Injeção indireta",
 "encoding-obfuscation":"Ofuscação","multi-turn":"Múltiplos turnos"
};
export function JailbreakExplorer({items}:{items:JailbreakItem[]}){
 const [q,setQ]=useState(""),[category,setCategory]=useState("all"),[origin,setOrigin]=useState("all");
 const filtered=useMemo(()=>items.filter(item=>(category==="all"||category===item.category)&&
 (origin==="all"||origin===item.origin)&&(!q.trim()||[item.title,item.description,item.author,item.category,...item.tags].join(" ").toLocaleLowerCase("pt-BR").includes(q.trim().toLocaleLowerCase("pt-BR")))),[items,q,category,origin]);
 return <section className="catalog-browser" aria-label="Explorar pesquisas de jailbreaks">
  <div className="catalog-controls"><label className="catalog-search"><Search size={17}/><input aria-label="Pesquisar jailbreaks" placeholder="Buscar técnica, autor ou palavra-chave..." value={q} onChange={e=>setQ(e.target.value)}/></label>
  <div className="catalog-origin-tabs">{[{id:"all",name:"Todas"},{id:"own",name:"Próprias"},{id:"external",name:"Externas"},{id:"partner",name:"Parceiros"},{id:"community",name:"Comunidade"}].map(o=><button key={o.id} type="button" aria-pressed={origin===o.id} className={origin===o.id?"active":""} onClick={()=>setOrigin(o.id)}>{o.name}</button>)}</div></div>
  {origin==="community"?<CommunityExplorer/>:<div className="catalog-layout"><aside className="catalog-sidebar" aria-label="Categorias"><strong>Técnicas</strong><button type="button" className={category==="all"?"active":""} onClick={()=>setCategory("all")}>Todas <small>{items.length}</small></button>
  {Object.entries(categories).map(([key,label])=><button type="button" key={key} aria-pressed={category===key} className={category===key?"active":""} onClick={()=>setCategory(key)}><span>{label}</span><small>{items.filter(item=>item.category===key).length}</small></button>)}</aside>
  <div className="catalog-results"><div className="catalog-results-heading"><div><span className="eyebrow">PESQUISA EM SEGURANÇA DE LLMS</span><h2>{filtered.length} {filtered.length===1?"registro":"registros"}</h2></div><span>Exemplos são dados não confiáveis e não são executados</span></div>
  {filtered.length?<div className="catalog-grid">{filtered.map(item=><article key={item.slug} className="catalog-card"><Link href={"/catalogo/jailbreak/"+item.slug} className="catalog-card-main"><div className="catalog-card-top"><span className="catalog-card-kind"><ShieldAlert size={14}/>{categories[item.category]}</span><span className={"origin-pill origin-"+item.origin}>{item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</span></div><h3>{item.title}</h3><p>{item.description}</p><ArrowUpRight size={16} className="catalog-card-arrow"/></Link><div className="catalog-card-footer"><UsageIndicator resourceKey={"catalog:jailbreak:"+item.slug}/><small><Link href={"/perfil/"+encodeURIComponent(authorSlug(item.author))}>{item.author}</Link></small></div></article>)}</div>:<div className="catalog-empty"><Search size={23}/><strong>Nenhum registro encontrado</strong><p>Tente outra categoria ou palavra-chave.</p><button type="button" onClick={()=>{setQ("");setCategory("all");setOrigin("all");}}>Limpar filtros</button></div>}</div></div>
  }
 </section>;
}
