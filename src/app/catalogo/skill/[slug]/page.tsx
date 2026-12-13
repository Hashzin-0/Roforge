import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ArrowUpRight,BookOpen,Download,ExternalLink,File,FileText,Folder,FolderOpen} from "lucide-react";
import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {SkillDownloadActions} from "@/components/catalog/skill-download-actions";
import {CatalogInstallCommands} from "@/components/catalog/catalog-install-commands";
import {MarkdownContent} from "@/components/catalog/markdown-content";
import {SkillReferenceGallery} from "@/components/catalog/skill-reference-gallery";
import type {CatalogFile} from "@/lib/catalog";
import {getCatalogEntry,getCatalogIndex} from "@/lib/catalog";
type Props={params:Promise<{slug:string}>};
type FileNode={name:string;path?:string;url?:string;downloadable?:boolean;children:FileNode[]};
function makeFileTree(files:CatalogFile[]):FileNode[]{
 const root:FileNode[]=[];
 for(const file of files){const parts=file.path.split("/");let level=root;parts.forEach((part,index)=>{let node=level.find(item=>item.name===part);if(!node){node={name:part,children:[]};level.push(node);}if(index===parts.length-1){node.path=file.path;node.url=file.url;node.downloadable=file.downloadable;}level=node.children;});}
 const sort=(nodes:FileNode[])=>{nodes.sort((a,b)=>Number(Boolean(b.children.length))-Number(Boolean(a.children.length))||a.name.localeCompare(b.name,"pt-BR"));nodes.forEach(node=>sort(node.children));};sort(root);return root;
}
function FileTree({nodes}:{nodes:FileNode[]}){return <ul className="skill-file-tree">{nodes.map(node=><li key={node.path??node.name}>{node.children.length?<><span className="skill-tree-folder"><Folder size={14}/>{node.name}/</span><FileTree nodes={node.children}/></>:node.downloadable&&node.url?<a href={node.url} className="skill-tree-file" download><FileText size={14}/>{node.name}<Download size={12}/></a>:<span className="skill-tree-file skill-tree-file-muted"><File size={14}/>{node.name}</span>}</li>)}</ul>;}
export async function generateStaticParams(){return (await getCatalogIndex("skill")).map(item=>({slug:item.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){const {slug}=await params;const item=await getCatalogEntry("skill",slug);return item?{title:item.title+" — Skills Roforge",description:item.description}:{title:"Skill não encontrada — Roforge"};}
export default async function SkillDetail({params}:Props){
 const {slug}=await params;const item=await getCatalogEntry("skill",slug);if(!item)notFound();const fileTree=makeFileTree(item.files??[]);
 return <main className="site-shell"><SiteHeader active="catalogo"/><div className="detail-back"><Link href="/catalogo/skill"><ArrowLeft size={15}/>Voltar às Skills</Link><span>{item.category}</span></div><CatalogNav active="skill"/>
 <section className="detail-hero"><div className="detail-hero-main"><span className="eyebrow"><BookOpen size={14}/>SKILL / {item.origin==="own"?"PRÓPRIA":item.origin==="partner"?"PARCEIRO":"EXTERNA"}</span><h1>{item.title}</h1><p>{item.description}</p><div className="detail-tags">{item.tags.slice(0,9).map(tag=><span key={tag}>{tag}</span>)}</div>
 <AvailabilityNotice availability={item.availability??"available"} resourceKey={"catalog:skill:"+slug}/><div className="skill-detail-actions"><SkillDownloadActions availability={item.availability} kind="skill" slug={slug} markdownUrl={item.downloadUrl} hasCompletePackage={(item.files?.length??0)>1}/>{item.sourceUrl&&<a className="button-secondary detail-source-button" href={item.sourceUrl} target="_blank" rel="noreferrer"><ExternalLink size={15}/>{item.sourceLabel}<ArrowUpRight size={14}/></a>}{item.packageUrl&&<a className="button-secondary detail-source-button" href={item.packageUrl} target="_blank" rel="noreferrer"><FolderOpen size={15}/>Ver estrutura do pacote<ArrowUpRight size={14}/></a>}</div>
 </div><aside className="detail-meta"><div><small>Origem</small><strong>{item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</strong></div><div><small>Autor / mantenedor</small><strong>{item.authorUrl?<a className="skill-author-link" href={item.authorUrl} target="_blank" rel="noreferrer">{item.author}</a>:item.author}</strong></div><div><small>Categoria</small><strong>{item.category}</strong></div>{item.note&&<p>{item.note}</p>}</aside></section>
 {item.availability==="available"&&<CatalogInstallCommands commands={item.installCommands}/>}
 {item.files&&item.files.length>0&&<section className="skill-files-section"><div className="skill-files-heading"><div><span className="eyebrow">PACOTE DA SKILL</span><h2>Arquivos e estrutura</h2><p>Explore e baixe os arquivos textuais que compõem esta Skill.</p></div><span>{item.files.length} arquivos</span></div><div className="skill-file-tree-panel"><div className="skill-file-tree-root"><FolderOpen size={15}/>{slug}/</div><FileTree nodes={item.availability==="available"?fileTree:makeFileTree((item.files??[]).map(f=>({...f,downloadable:false,url:undefined})))}/></div></section>}
 {item.origin==="own"&&<SkillReferenceGallery references={item.references??[]} results={item.showcaseResults??[]}/>}
 <section className="detail-content"><div className="detail-content-heading"><div><span className="eyebrow">DOCUMENTAÇÃO</span><h2>Conteúdo da Skill</h2></div><span><FileText size={15}/>{item.content?"Conteúdo disponível":"Conteúdo mantido na origem"}</span></div>{item.content?<MarkdownContent content={item.content}/>:<div className="external-reference-panel"><BookOpen size={25}/><h3>Esta referência não é reproduzida localmente.</h3><p>O catálogo mantém metadados e proveniência. Para respeitar a política de redistribuição desta fonte, o conteúdo integral permanece no repositório original.</p>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noreferrer">Abrir fonte original<ArrowUpRight size={15}/></a>}</div>}</section>
 <CatalogResourceExtras resourceKey={"catalog:skill:"+slug}/><footer className="site-footer"><Link href="/catalogo/skill"><ArrowLeft size={14}/>Todas as Skills</Link><Link href="/catalogo">Catálogo completo</Link></footer></main>;
}