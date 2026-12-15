"use client";
import React from "react";
import Link from "next/link";
import {useRef} from "react";
import {ArrowUpRight,ChevronLeft,ChevronRight} from "lucide-react";
export type ResourcePreview={href:string;title:string;description?:string;category?:string;origin?:string};
export function ResourceCarousel({title,description,viewAllHref,items}:{title:string;description?:string;viewAllHref:string;items:ResourcePreview[]}){
 const track=useRef<HTMLDivElement>(null);
 if(!items.length)return null;
 return <section className="resource-carousel" aria-label={title}>
  <div className="resource-carousel-heading"><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>
   <div className="resource-carousel-controls"><Link href={viewAllHref}>Ver todos <ArrowUpRight size={15}/></Link><button type="button" aria-label={"Voltar itens de "+title} onClick={()=>track.current?.scrollBy({left:-340,behavior:"smooth"})}><ChevronLeft size={18}/></button><button type="button" aria-label={"Avançar itens de "+title} onClick={()=>track.current?.scrollBy({left:340,behavior:"smooth"})}><ChevronRight size={18}/></button></div>
  </div>
  <div className="resource-carousel-track" ref={track}>{items.map((item,i)=><Link href={item.href} key={item.href} className={"resource-carousel-item resource-carousel-item-"+i%5}>
   <span className="resource-carousel-category">{item.category??title}{item.origin&&<small> · {item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</small>}</span>
   <h3>{item.title}</h3>{item.description&&<p>{item.description}</p>}<span className="resource-carousel-open">Explorar <ArrowUpRight size={17}/></span>
  </Link>)}</div>
 </section>;
}
