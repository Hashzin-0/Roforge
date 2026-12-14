"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {File,FileImage,FileText,Folder,Search} from "lucide-react";
export type VaultFileInfo={path:string;size:number;kind:"image"|"text"|"other"};
export function VaultFileBrowser({files,slug,downloadable=true}:{files:VaultFileInfo[];slug:string;downloadable?:boolean}){
 const [query,setQuery]=useState("");
 const [visibleLimit,setVisibleLimit]=useState(120);
 const filtered=useMemo(()=>files.filter(file=>file.path.toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"))),[files,query]);
 const visible=useMemo(()=>filtered.slice(0,visibleLimit),[filtered,visibleLimit]);
 const groups=useMemo(()=>Object.entries(visible.reduce<Record<string,VaultFileInfo[]>>((obj,file)=>{
  const first=file.path.split("/")[0];const name=file.path.includes("/")?first:"Arquivos da raiz";
  (obj[name]??=[]).push(file);return obj;
 },{})).sort((a,b)=>a[0].localeCompare(b[0],"pt-BR")),[visible]);
 const pathToUrl=(path:string)=>"/catalogo/vault/"+encodeURIComponent(slug)+"/arquivo/"+path.split("/").map(encodeURIComponent).join("/");
 return <section className="vault-browser">
 <label className="catalog-search"><Search size={16}/><input value={query} onChange={e=>{setQuery(e.target.value);setVisibleLimit(120);}} placeholder="Buscar notas, imagens e arquivos..." aria-label="Buscar arquivos no Vault"/></label>
 <div className="vault-browser-summary">{filtered.length} arquivos encontrados · exibindo {visible.length}</div>
 {groups.length?groups.map(([group,items],index)=><details className="vault-folder" key={group} open={index===0}>
  <summary><Folder size={16}/><strong>{group}</strong><small>{items.length} arquivos</small></summary>
  <ul>{items.map(file=><li key={file.path}>{downloadable?<Link href={pathToUrl(file.path)}>{file.kind==="image"?<FileImage size={15}/>:file.kind==="text"?<FileText size={15}/>:<File size={15}/>}<span>{file.path.startsWith(group+"/")?file.path.slice(group.length+1):file.path}</span><small>{Math.max(1,Math.round(file.size/1024))} KB</small></Link>:<span className="vault-file-unreleased">{file.path.startsWith(group+"/")?file.path.slice(group.length+1):file.path} · {Math.max(1,Math.round(file.size/1024))} KB</span>}</li>)}</ul>
 </details>):<p className="vault-browser-empty">Nenhum arquivo encontrado para a busca.</p>}
 {visible.length<filtered.length&&<button className="button-secondary" type="button" onClick={()=>setVisibleLimit(current=>Math.min(current+120,filtered.length))}>Mostrar mais arquivos ({filtered.length-visible.length} restantes)</button>}
 </section>;
}
