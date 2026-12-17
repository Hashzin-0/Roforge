"use client";
import React from "react";
import {useLayoutEffect,useRef,useState} from "react";
import type {CSSProperties,ReactNode} from "react";
import {roundedPolygon} from "./contour-geometry";

/** The origin seal sits across the top edge. Its actual size defines the recess. */
export function CatalogCardFrame({children}:{children:ReactNode}){
 const root=useRef<HTMLElement>(null);
 const [frame,setFrame]=useState<{path:string;width:number;height:number}>();
 useLayoutEffect(()=>{
  const el=root.current,seal=el?.querySelector<HTMLElement>(".origin-pill");
  if(!el||!seal)return;
  const measure=()=>{
   const box=el.getBoundingClientRect(),badge=seal.getBoundingClientRect(),gap=4;
   if(!box.width||!box.height)return;
   const left=Math.max(20,badge.left-box.left-gap),right=Math.min(box.width-20,badge.right-box.left+gap);
   const depth=Math.min(box.height/3,Math.max(8,badge.bottom-box.top+gap));
   if(right<=left)return;
   const path=roundedPolygon([{x:1,y:1},{x:left,y:1},{x:left,y:depth},{x:right,y:depth},{x:right,y:1},{x:box.width-1,y:1},{x:box.width-1,y:box.height-1},{x:1,y:box.height-1}],14);
   setFrame(previous=>previous?.path===path?previous:{path,width:box.width,height:box.height});
  };
  measure();
  const observer=new ResizeObserver(measure);observer.observe(el);observer.observe(seal);
  return()=>observer.disconnect();
 },[]);
 const style=frame?{"--card-contour":`path("${frame.path}")`} as CSSProperties:undefined;
 return <article ref={root} className={"catalog-card contour-card"+(frame?" contour-card-ready":"")} style={style}>
  {frame&&<><span className="contour-card-native" aria-hidden="true"/><svg className="contour-card-outline" viewBox={`0 0 ${frame.width} ${frame.height}`} aria-hidden="true"><path d={frame.path}/></svg></>}
  {children}
 </article>;
}
