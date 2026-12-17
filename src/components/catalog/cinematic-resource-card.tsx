"use client";
import Link from "next/link";
import React,{useEffect,useState} from "react";
import {ArrowUpRight,Star,Share2,UserRound,Layers3,Activity,Check,Box,Bot,Braces,Cable,Archive,ScrollText,ShieldAlert} from "lucide-react";
import type {ShelfPreview} from "@/lib/catalog-shelf-pagination";

const originLabel:Record<string,string>={own:"Própria",partner:"Parceiro",external:"Externa"};
const statusLabel={available:"Disponível",development:"Em desenvolvimento",soon:"Em breve"};
function favoriteKey(href:string){
 const url=new URL(href,"https://roforge.invalid");
 const slug=url.searchParams.get("item")??decodeURIComponent(url.pathname.split("/").pop()??"");
 if(url.pathname.startsWith("/catalogo/skill/"))return "roforge:skill-favorite:"+slug;
 return "roforge:catalog-favorite:"+url.pathname+":"+slug;
}
export function CinematicResourceCard({item,index,title}:{item:ShelfPreview;index:number;title:string}){
 const [favorite,setFavorite]=useState(false),[message,setMessage]=useState("");
 const key=favoriteKey(item.href);
 const Glyph=item.href.includes("/assets/")?Box:item.href.includes("/agent")?Bot:item.href.includes("/mcp")?Cable:item.href.includes("/api")?Braces:item.href.includes("/vault")?Archive:item.href.includes("/diretriz")?ScrollText:item.href.includes("/jailbreak")?ShieldAlert:Layers3;
 useEffect(()=>{try{setFavorite(localStorage.getItem(key)==="1");}catch{/* Storage unavailable. */}},[key]);
 function toggle(){
  try{const next=!favorite;localStorage.setItem(key,next?"1":"0");setFavorite(next);setMessage(next?"Favorito salvo neste dispositivo.":"Favorito removido.");}
  catch{setMessage("Não foi possível salvar o favorito.");}
 }
 async function share(){
  try{
   const url=new URL(item.href,window.location.origin).href;
   if(navigator.share)await navigator.share({title:item.title,url});
   else if(navigator.clipboard)await navigator.clipboard.writeText(url);
   else throw Error();
   setMessage("Link compartilhado ou copiado.");
  }catch(e){if(!(e instanceof Error&&e.name==="AbortError"))setMessage("Não foi possível compartilhar.");}
 }
 return <article className={"cinema-resource tone-"+index%5}>
  <div className="cinema-resource-art" aria-hidden="true"><div className="resource-halo"/><div className="resource-glyph"><Glyph size={31} strokeWidth={1.15}/></div><span>RF / {String(index+1).padStart(2,"0")}</span></div>
  <div className="cinema-resource-content">
   <div className="resource-badges"><span>{item.category??title}</span>{item.origin&&<span>{originLabel[item.origin]??item.origin}</span>}{item.availability&&<span className={"resource-status "+item.availability}><Activity size={12}/>{statusLabel[item.availability]}</span>}</div>
   <h3><Link href={item.href}>{item.title} <ArrowUpRight size={17}/></Link></h3>
   {item.description&&<p>{item.description}</p>}
   {item.author&&<div className="resource-author"><UserRound size={14}/>{item.authorUrl?<a href={item.authorUrl} target="_blank" rel="noopener noreferrer">{item.author}</a>:<span>{item.author}</span>}</div>}
   <div className="resource-actions"><Link href={item.href}>Explorar <ArrowUpRight size={15}/></Link>
    <button type="button" onClick={toggle} aria-label={favorite?"Remover favorito":"Favoritar "+item.title} aria-pressed={favorite}><Star size={16} fill={favorite?"currentColor":"none"}/></button>
    <button type="button" onClick={()=>void share()} aria-label={"Compartilhar "+item.title}><Share2 size={15}/></button>
   </div>
   <span className="sr-only" role="status">{message&&<><Check size={12}/>{message}</>}</span>
  </div>
 </article>;
}
