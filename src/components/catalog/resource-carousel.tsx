"use client";
import React from "react";
import Link from "next/link";
import {useRef} from "react";
import {ArrowUpRight,ChevronLeft,ChevronRight} from "lucide-react";
export type ResourcePreview={href:string;title:string;description?:string;category?:string;origin?:string};
export function ResourceCarousel({title,description,viewAllHref,items,onLoadMore,loading=false,loadError=false}:{title:string;description?:string;viewAllHref?:string;items:ResourcePreview[];onLoadMore?:()=>Promise<void>;loading?:boolean;loadError?:boolean}){
 const track=useRef<HTMLDivElement>(null);
 async function scroll(direction:number){
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const element=track.current;
  if(direction>0&&element&&onLoadMore&&!loading&&element.scrollLeft+element.clientWidth>=element.scrollWidth-64){
   await onLoadMore();
   await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
  }
  track.current?.scrollBy({left:direction*340,behavior:reduced?"instant":"smooth"});
 }
 if(!items.length)return null;
 return <section className="resource-carousel" aria-label={title}>
  <div className="resource-carousel-heading"><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>
   <div className="resource-carousel-controls">{viewAllHref&&<Link href={viewAllHref}>Ver todos <ArrowUpRight size={15}/></Link>}<button type="button" aria-label={"Voltar itens de "+title} onClick={()=>scroll(-1)}><ChevronLeft size={18}/></button><button type="button" aria-label={"Avançar itens de "+title} onClick={()=>scroll(1)}><ChevronRight size={18}/></button></div>
  </div>
  <div className="resource-carousel-track" ref={track} tabIndex={0} role="group" aria-label={"Itens de "+title}>{items.map((item,i)=><Link href={item.href} key={item.href} className={"resource-carousel-item resource-carousel-item-"+i%5}>
   <span className="resource-carousel-category">{item.category??title}{item.origin&&<small> · {item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</small>}</span>
   <h3>{item.title}</h3>{item.description&&<p>{item.description}</p>}<span className="resource-carousel-open">Explorar <ArrowUpRight size={17}/></span>
  </Link>)}{onLoadMore&&<button type="button" className="resource-carousel-item" disabled={loading} onClick={()=>void onLoadMore()}>{loading?"Carregando…":loadError?"Tentar novamente":"Carregar mais"}</button>}</div>
  {loadError&&<p role="alert">Não foi possível carregar mais itens. Tente novamente.</p>}
 </section>;
}

