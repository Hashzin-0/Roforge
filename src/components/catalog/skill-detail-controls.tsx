"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ArrowUpRight,BookOpen,Check,ChevronLeft,ChevronRight,ClipboardCheck,Copy,FileText,Github,Layers,MoreHorizontal,Share2,Star,Volume2,VolumeX} from "lucide-react";
import {communityRequest,enc} from "@/components/community/phase4-client";
import type {SkillPreview} from "@/lib/skill-detail";

/** Tiny optional sound, played only after explicit interactions. */
function feedback(enabled:boolean){
 if(!enabled)return;
 try{
  const audio=new AudioContext();
  const oscillator=audio.createOscillator(),gain=audio.createGain();
  oscillator.type="sine";oscillator.frequency.setValueAtTime(540,audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(680,audio.currentTime+.09);
  gain.gain.setValueAtTime(.025,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.13);
  oscillator.connect(gain);gain.connect(audio.destination);
  oscillator.start();oscillator.stop(audio.currentTime+.14);oscillator.onended=()=>{void audio.close().catch(()=>{});};
 }catch{/* Sound is supplementary. */}
}
function saved(key:string){try{return localStorage.getItem(key)==="1";}catch{return false;}}
async function copy(text:string){if(!navigator.clipboard)throw new Error("Clipboard indisponível");await navigator.clipboard.writeText(text);}
export function SkillDetailActions({slug,title,available,canInstallViaApi,markdownUrl,packageUrl,sourceUrl,authorUrl}:{slug:string;title:string;available:boolean;canInstallViaApi:boolean;markdownUrl?:string;packageUrl?:string;sourceUrl?:string;authorUrl?:string}){
 const key="roforge:skill-favorite:"+slug;
 const [favorite,setFavorite]=useState(false),[sound,setSound]=useState(false),[status,setStatus]=useState("");
 const menu=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{setFavorite(saved(key));setSound(saved("roforge:skill-detail-sound"));},[key]);
 useEffect(()=>{
  function close(event:PointerEvent){if(menu.current?.open&&!menu.current.contains(event.target as Node))menu.current.open=false;}
  function escape(event:KeyboardEvent){if(event.key==="Escape"&&menu.current?.open){menu.current.open=false;menu.current.querySelector("summary")?.focus();}}
  document.addEventListener("pointerdown",close);document.addEventListener("keydown",escape);
  return()=>{document.removeEventListener("pointerdown",close);document.removeEventListener("keydown",escape);};
 },[]);
 function toggleFavorite(){
  const next=!favorite;
  try{localStorage.setItem(key,next?"1":"0");setFavorite(next);setStatus(next?"Favorito salvo neste dispositivo.":"Favorito removido deste dispositivo.");feedback(sound);}
  catch{setStatus("Não foi possível salvar neste dispositivo.");}
 }
 async function share(){
  try{const canShare=typeof navigator.share==="function";if(canShare)await navigator.share({title,url:window.location.href});else await copy(window.location.href);setStatus(canShare?"Compartilhamento concluído.":"Link copiado.");feedback(sound);}
  catch(e){if(e instanceof Error&&e.name==="AbortError")return;setStatus("Não foi possível compartilhar. Copie o endereço do navegador.");}
 }
 function toggleSound(){const next=!sound;try{localStorage.setItem("roforge:skill-detail-sound",next?"1":"0");}catch{}setSound(next);feedback(next);}
 return <div className="skill-detail-action-wrap">
  <div className="skill-detail-action-bar">
   <button type="button" onClick={toggleFavorite} aria-pressed={favorite} title="Salvar favorito neste dispositivo"><Star size={20} fill={favorite?"currentColor":"none"}/><span>{favorite?"Favoritado":"Favoritar"}</span></button>
   <button type="button" onClick={()=>void share()}><Share2 size={20}/><span>Compartilhar</span></button>
   {available&&canInstallViaApi&&<Link href="/catalogo/api/capability-install" title="Consultar contrato de preparação de instalação pela API"><ClipboardCheck size={20}/><span>Instalar via API</span></Link>}
   <details className="skill-detail-more" ref={menu}><summary><MoreHorizontal size={21}/><span>Mais</span></summary><div className="skill-detail-more-menu">
    {markdownUrl&&<a href={markdownUrl} download={markdownUrl.startsWith("/")} target={markdownUrl.startsWith("http")?"_blank":undefined} rel="noreferrer"><FileText size={17}/>Baixar SKILL.md</a>}
    {packageUrl&&<a href={packageUrl} target="_blank" rel="noreferrer"><Github size={17}/>Ver pacote <ArrowUpRight size={13}/></a>}
    {sourceUrl&&sourceUrl!==packageUrl&&<a href={sourceUrl} target="_blank" rel="noreferrer"><BookOpen size={17}/>Fonte original <ArrowUpRight size={13}/></a>}
    {authorUrl&&<a href={authorUrl} target="_blank" rel="noreferrer">Contato / fonte do autor <ArrowUpRight size={13}/></a>}
    <a href="#skill-community" onClick={()=>{if(menu.current)menu.current.open=false;}}>Comunidade e ecossistema</a>
    <button type="button" onClick={toggleSound} aria-pressed={sound}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}Sons de confirmação: {sound?"ligados":"desligados"}</button>
   </div></details>
  </div>
  {status&&<small className="skill-action-feedback" role="status">{status}</small>}
 </div>;
}

export function SkillCodePreview({code,language}:{code:string;language:string}){
 const [status,setStatus]=useState<"idle"|"copied"|"error">("idle");
 async function handle(){try{await copy(code);setStatus("copied");feedback(saved("roforge:skill-detail-sound"));}catch{setStatus("error");}}
 return <div className="skill-code-preview"><div><strong>Exemplo{language?" · "+language:""}</strong><button type="button" onClick={()=>void handle()} aria-label={status==="copied"?"Código copiado":"Copiar código"}>{status==="copied"?<Check size={17}/>:<Copy size={17}/>}</button></div><pre><code>{code}</code></pre>{status!=="idle"&&<small role="status">{status==="copied"?"Código copiado":"Selecione o código para copiar."}</small>}</div>;
}

type Tile={href:string;title:string;subtitle:string};
function DetailCarousel({title,tiles,collections=false,empty}:{title:string;tiles:Tile[];collections?:boolean;empty?:string}){
 const track=useRef<HTMLDivElement>(null);
 const [edges,setEdges]=useState({start:true,end:true});
 useEffect(()=>{
  const element=track.current;if(!element)return;
  const sync=()=>setEdges({start:element.scrollLeft<=2,end:element.scrollLeft+element.clientWidth>=element.scrollWidth-2});
  sync();element.addEventListener("scroll",sync,{passive:true});
  const observer=new ResizeObserver(sync);observer.observe(element);
  return()=>{element.removeEventListener("scroll",sync);observer.disconnect();};
 },[tiles.length]);
 function scroll(direction:number){const el=track.current;if(el)el.scrollBy({left:direction*el.clientWidth*.8,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
 return <section className="skill-related-carousel" aria-label={title}>
  <div className="skill-related-head"><Layers size={22}/><h2>{title}</h2>{tiles.length>0&&<div className="skill-related-arrows"><button type="button" disabled={edges.start} onClick={()=>scroll(-1)} aria-label={"Anterior: "+title}><ChevronLeft size={19}/></button><button type="button" disabled={edges.end} onClick={()=>scroll(1)} aria-label={"Próximo: "+title}><ChevronRight size={19}/></button></div>}</div>
  {tiles.length?<div className="skill-related-track" ref={track}>{tiles.map(tile=><Link key={tile.href} href={tile.href} className="skill-related-tile">{collections?<Layers size={29}/>:<BookOpen size={29}/>}<strong>{tile.title}</strong><small>{tile.subtitle}</small></Link>)}</div>:<div className="skill-related-empty"><p>{empty}</p>{collections&&<Link href="/catalogo/colecoes">Explorar coleções <ArrowUpRight size={14}/></Link>}</div>}
 </section>;
}
export function SkillDetailRecommendations({related,resourceKey}:{related:SkillPreview[];resourceKey:string}){
 const [state,setState]=useState<{key:string;tiles:Tile[];status:"loading"|"ready"|"error"}>({key:resourceKey,tiles:[],status:"loading"});
 useEffect(()=>{
  let live=true;
  communityRequest("/api/v3/community/collections/for/"+enc(resourceKey)).then(data=>{
   if(!live)return;
   const rows=Array.isArray(data.results)?data.results as Array<{id:string;title:string;visibility:string}>:[];
   setState({key:resourceKey,status:"ready",tiles:rows.filter(x=>x.visibility==="public"&&typeof x.id==="string"&&typeof x.title==="string").slice(0,12).map(x=>({href:"/catalogo/colecoes/"+encodeURIComponent(x.id),title:x.title,subtitle:"Coleção pública"}))});
  }).catch(()=>{if(live)setState({key:resourceKey,tiles:[],status:"error"});});
  return()=>{live=false;};
 },[resourceKey]);
 const current=state.key===resourceKey?state:{tiles:[],status:"loading"};
 return <div className="skill-recommendations">
  <DetailCarousel title="Mais da categoria" tiles={related.map(x=>({href:x.href,title:x.title,subtitle:x.category}))} empty="Ainda não há outras Skills nesta categoria."/>
  <DetailCarousel title="Coleções relacionadas" tiles={current.tiles} collections empty={current.status==="loading"?"Buscando coleções…":current.status==="error"?"Coleções temporariamente indisponíveis.":"Nenhuma coleção pública inclui esta Skill."}/>
 </div>;
}
