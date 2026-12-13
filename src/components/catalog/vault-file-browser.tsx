"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {File,FileImage,FileText,Folder,Search} from "lucide-react";
export type VaultFileInfo={path:string;size:number;kind:"image"|"text"|"other"};
export function VaultFileBrowser({files,slug}:{files:VaultFileInfo[];slug:string}){
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>files.filter(file=>file.path.toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"))),[files,query]);
 const groups=useMemo(()=>Object.entries(filtered.reduce<Record<string,VaultFileInfo[]>>((obj,file)=>{
  const first=file.path.split("/")[0];const name=file.path.includes("/")?first:"Arquivos da raiz";
  (obj[name]??=[]).push(file);return obj;
 },{})).sort((a,b)=>a[0].localeCompare(b[0],"pt-BR")),[filtered]);
 const pathToUrl=(path:string)=>"/catalogo/vault/"+slug+"/arquivo/"+path.split("/").map(encodeURIComponent).join("/");
 return <section className="vault-browser">
 <label className="catalog-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar notas, imagens e arquivos..." aria-label="Buscar arquivos no Vault"/></label>
 <div className="vault-browser-summary">{filtered.length} arquivos encontrados</div>
 {groups.length?groups.map(([group,items])=><details className="vault-folder" key={group} open={groups.length<4}>
  <summary><Folder size={16}/><strong>{group}</strong><small>{items.length} arquivos</small></summary>
  <ul>{items.map(file=><li key={file.path}><Link href={pathToUrl(file.path)}>{file.kind==="image"?<FileImage size={15}/>:file.kind==="text"?<FileText size={15}/>:<File size={15}/>}<span>{file.path.startsWith(group+"/")?file.path.slice(group.length+1):file.path}</span><small>{Math.max(1,Math.round(file.size/1024))} KB</small></Link></li>)}</ul>
 </details>):<p className="vault-browser-empty">Nenhum arquivo encontrado para a busca.</p>}
 </section>;
}
