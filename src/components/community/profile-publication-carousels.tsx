"use client";
import React from "react";
import {ResourceCarousel} from "@/components/catalog/resource-carousel";

export type ProfilePublication={
 id:string;kind:string;slug:string;title:string;description:string;href:string;status:string;created_at:string|null;
};

const categories:Record<string,string>={
 skill:"Skills",agent:"Agentes",mcp:"MCPs",api:"APIs",diretriz:"Diretrizes",
 vault:"Vaults",asset:"Assets",jailbreak:"Pesquisa de segurança",plugin:"Plugins",
 template:"Templates",script:"Scripts"
};

export function groupProfilePublications(publications:ProfilePublication[]){
 const groups=new Map<string,ProfilePublication[]>();
 for(const item of publications){
  const group=groups.get(item.kind);
  if(group)group.push(item);
  else groups.set(item.kind,[item]);
 }
 const order=[...Object.keys(categories),...[...groups.keys()].filter(kind=>!Object.prototype.hasOwnProperty.call(categories,kind)).sort()];
 return order.flatMap(kind=>{
  const items=groups.get(kind);
  return items?[{kind,title:Object.prototype.hasOwnProperty.call(categories,kind)?categories[kind]:kind,items}]:[];
 });
}

export function ProfilePublicationCarousels({publications}:{publications:ProfilePublication[]}){
 return <div className="profile-publication-carousels">
  {groupProfilePublications(publications).map(group=><ResourceCarousel key={group.kind} title={group.title}
   description={group.items.length+" publicação(ões)"}
   items={group.items.map(item=>({href:item.href,title:item.title,description:item.description,category:group.title}))}/>)}
 </div>;
}
