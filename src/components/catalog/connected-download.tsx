"use client";
import React from "react";
import {useLayoutEffect,useRef,useState} from "react";
import type {CSSProperties,ReactNode} from "react";
import {connectedDownloadPath} from "./contour-geometry";

export function ConnectedDownload({href,icon}:{href:string;icon:ReactNode}){
 const root=useRef<HTMLAnchorElement>(null);
 const word=useRef<HTMLSpanElement>(null),label=useRef<HTMLSpanElement>(null);
 const [outline,setOutline]=useState<{path:string;width:number;height:number}>();
 useLayoutEffect(()=>{
  const el=root.current,a=word.current,b=label.current;
  if(!el||!a||!b)return;
  const measure=()=>{
   const box=el.getBoundingClientRect(),first=a.getBoundingClientRect(),last=b.getBoundingClientRect();
   if(!box.width||!box.height)return;
   const bounds=(r:DOMRect)=>({left:r.left-box.left,top:r.top-box.top,right:r.right-box.left,bottom:r.bottom-box.top});
   const path=connectedDownloadPath(box.width,box.height,bounds(first),bounds(last),18);
   setOutline(previous=>previous?.path===path?previous:{path,width:box.width,height:box.height});
  };
  measure();
  const observer=new ResizeObserver(measure);
  observer.observe(el);observer.observe(a);observer.observe(b);
  return()=>observer.disconnect();
 },[]);
 const style=outline?{"--download-contour":`path("${outline.path}")`} as CSSProperties:undefined;
 return <a ref={root} href={href} className="organic-download-button connected-download" style={style}>
  {outline&&<><span className="connected-download-native" aria-hidden="true"/><svg className="connected-download-outline" viewBox={`0 0 ${outline.width} ${outline.height}`} aria-hidden="true"><path d={outline.path}/></svg></>}
  <span ref={word} className="organic-download-word">Baixar</span>
  <span className="organic-download-ext">.zip</span>
  <span className="organic-download-icon">{icon}</span>
  <span ref={label} className="organic-download-label">Completo</span>
 </a>;
}
