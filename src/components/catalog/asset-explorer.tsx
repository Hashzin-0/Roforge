"use client";
import {useMemo,useState} from "react";
import {useRouter} from "next/navigation";
import {FilterCarousel} from "@/components/catalog/filter-carousel";
import {CommunityExplorer} from "@/components/community/community-ui";
import {UsageIndicator} from "@/components/security/usage-indicator";
import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight,Search,PackageSearch} from "lucide-react";
import type {AssetItem,AssetCategory} from "@/lib/resource-catalog";
import {assetCategories} from "@/lib/asset-categories";
import {availabilityLabel} from "@/lib/resource-lifecycle";
type Props={items:AssetItem[];selected?:AssetCategory};
export function AssetExplorer({items,selected}:Props){
 const router=useRouter();
 const [query,setQuery]=useState(""),[origin,setOrigin]=useState("all");
 const filtered=useMemo(()=>items.filter(item=>(origin==="all"||origin===item.origin)&&[item.title,item.description,item.author,item.format,...item.categories,...item.tags].join(" ").toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"))),[items,query,origin]);
 return <section className="asset-browser">
 <div className="catalog-controls"><label className="catalog-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar assets, formato, autor ou tag..." aria-label="Pesquisar assets"/></label></div>
 <div className="catalog-filter-bento">
  <FilterCarousel title="Tipo de asset" value={selected??"all"} onChange={v=>router.push(v==="all"?"/catalogo/assets":"/catalogo/assets/"+v)} options={[{id:"all",label:"Todos"},...assetCategories.map(x=>({id:x.slug,label:x.title}))]}/>
  <FilterCarousel title="Origem" value={origin} onChange={setOrigin} options={[{id:"all",label:"Todas",count:items.length},...(["own","external","partner"] as const).map(id=>({id,label:id==="own"?"Próprias":id==="partner"?"Parceiros":"Externas",count:items.filter(x=>x.origin===id).length})),{id:"community",label:"Comunidade"}]}/>
 </div>
 {origin==="community"?<CommunityExplorer initialKind={"asset"}/>:<>
 <div className="catalog-results-heading"><div><span className="eyebrow">RECURSOS DISPONÍVEIS</span><h2>{filtered.length} {filtered.length===1?"asset":"assets"}</h2></div><span>Arquivos cadastrados com fonte e licença verificável</span></div>
 {filtered.length?<div className="resource-grid">{filtered.map(item=><Link href={"/catalogo/assets/"+item.categories[0]+"/"+item.slug} key={item.slug} className="resource-card">{item.previewUrl&&item.previewKind==="image"&&<div className="resource-card-thumbnail"><Image src={item.previewUrl} alt={item.title} width={480} height={270} unoptimized style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>}{item.availability!=="available"&&<span className="availability-tag">{availabilityLabel(item.availability)}</span>}<h2>{item.title}</h2><p>{item.description}</p><div className="detail-tags">{item.categories.map(category=><span key={category}>{category.toUpperCase()}</span>)}</div><div className="resource-card-meta"><span>{item.author}</span><UsageIndicator resourceKey={"catalog:asset:"+item.slug}/><span>{item.format}</span></div><div className="resource-card-link">Ver asset <ArrowUpRight size={15}/></div></Link>)}</div>:<div className="catalog-empty catalog-empty-page"><PackageSearch size={26}/><strong>{items.length?"Nenhum resultado para os filtros":"Nenhum asset publicado nesta categoria"}</strong><p>{items.length?"Experimente outro termo ou origem.":"O catálogo está preparado para receber arquivos autorizados. Recursos de terceiros não são publicados sem licença de redistribuição."}</p>{items.length>0&&<button type="button" onClick={()=>{setOrigin("all");setQuery("");}}>Limpar filtros</button>}</div>}
 </>}</section>;
}