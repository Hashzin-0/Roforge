import {SiteHero} from "@/components/site-hero";
import {CatalogInfoPanel} from "@/components/catalog/catalog-info-panel";
import {SkillDetailTabs} from "@/components/catalog/skill-detail-tabs";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ArrowUpRight,BookOpen,Download,ExternalLink,File,FileText,Folder,FolderOpen,Github} from "lucide-react";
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
 const files=item.files??[];
 const available=item.availability==="available";
 const hasReferences=(item.references?.length??0)+(item.showcaseResults?.length??0)>0;
 const tabs=[
  ...(files.length?[{id:"package",title:"Estrutura do pacote",content:<section className="skill-files-section"><div className="skill-files-heading"><div><h2>Arquivos e estrutura</h2><p>Explore os arquivos deste pacote.</p></div><span>{files.length} arquivos</span></div><div className="skill-file-tree-panel"><div className="skill-file-tree-root"><FolderOpen size={15}/>{slug}/</div><FileTree nodes={available?fileTree:makeFileTree(files.map(f=>({...f,downloadable:false,url:undefined})))}/></div></section>}] : []),
  {id:"documentation",title:"Documentação",content:<section className="detail-content"><div className="detail-content-heading"><div><h2>Conteúdo da Skill</h2></div><span><FileText size={15}/>{item.content?"Conteúdo disponível":"Conteúdo mantido na origem"}</span></div>{item.content?<MarkdownContent content={item.content}/>:<div className="external-reference-panel"><BookOpen size={25}/><h3>Esta referência não é reproduzida localmente.</h3><p>O conteúdo integral permanece no repositório original, conforme sua política de redistribuição.</p>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noreferrer">Abrir fonte original<ArrowUpRight size={15}/></a>}</div>}</section>},
  ...(hasReferences?[{id:"references",title:"Referências e resultados",content:<SkillReferenceGallery references={item.references??[]} results={item.showcaseResults??[]}/>}]:[]),
  ...(available&&(item.installCommands?.length??0)>0?[{id:"installation",title:"Instalação",content:<CatalogInstallCommands commands={item.installCommands}/>}]:[])
 ];
 return <main className="site-shell"><div className="detail-back"><Link href="/catalogo/skill"><ArrowLeft size={15}/>Voltar às Skills</Link></div><CatalogNav active="skill"/>
 <SiteHero variant="resource" eyebrow={<><BookOpen size={14}/>SKILL</>} title={item.title} description={item.description}
  aside={<aside className="skill-package-aside"><h2>Arquivos do pacote</h2><p>{files.length?files.length+" arquivo(s) no pacote":"Arquivos locais não cadastrados"}</p>
   {files.length>0&&<ul>{files.map(file=><li key={file.path}><FileText size={13}/>{file.path}</li>)}</ul>}
   <SkillDownloadActions availability={item.availability} kind="skill" slug={slug} markdownUrl={item.downloadUrl} hasCompletePackage={files.length>1}/>
   <div className="skill-detail-actions">{item.packageUrl&&<a className="button-secondary detail-source-button" href={item.packageUrl} target="_blank" rel="noopener noreferrer"><Github size={16}/>Ver pacote<ArrowUpRight size={14}/></a>}
   {item.sourceUrl&&item.sourceUrl!==item.packageUrl&&<a className="button-secondary detail-source-button" href={item.sourceUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/>Fonte original<ArrowUpRight size={14}/></a>}</div>
  </aside>}>
  <div className="detail-tags">{item.tags.slice(0,9).map(tag=><span key={tag}>{tag}</span>)}</div>
  <AvailabilityNotice availability={item.availability??"available"} resourceKey={"catalog:skill:"+slug}/>
  <CatalogInfoPanel entries={[{label:"Origem",value:item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"},
   {label:"Autor / mantenedor",value:item.authorUrl?<a href={item.authorUrl} target="_blank" rel="noopener noreferrer">{item.author}</a>:item.author},
   {label:"Categoria",value:item.category}]} note={item.note}/>
 </SiteHero>
 <SkillDetailTabs tabs={tabs}/>
 <p><Link href={"/autores/"+encodeURIComponent(item.author)}>Perfil de {item.author}</Link></p><CatalogResourceExtras resourceKey={"catalog:skill:"+slug}/>
 <footer className="site-footer"><Link href="/catalogo/skill"><ArrowLeft size={14}/>Todas as Skills</Link><Link href="/catalogo">Catálogo completo</Link></footer></main>;
}
