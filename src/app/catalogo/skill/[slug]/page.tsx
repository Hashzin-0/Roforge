import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ArrowUpRight,BookOpen,Download,ExternalLink,File,FileText,Folder,FolderOpen,Handshake,Layers,UserRound,Code2,Video,Images} from "lucide-react";
import {SkillDetailTabs} from "@/components/catalog/skill-detail-tabs";
import {SkillDownloadActions} from "@/components/catalog/skill-download-actions";
import {SkillDetailActions,SkillDetailRecommendations,SkillCodePreview} from "@/components/catalog/skill-detail-controls";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import {CatalogInstallCommands} from "@/components/catalog/catalog-install-commands";
import {MarkdownContent} from "@/components/catalog/markdown-content";
import {SkillReferenceGallery} from "@/components/catalog/skill-reference-gallery";
import {getCatalogEntry,getCatalogIndex,type CatalogFile} from "@/lib/catalog";
import {relatedSkills,firstCodeExample} from "@/lib/skill-detail";
import "./skill-detail.css";

type Props={params:Promise<{slug:string}>};
type FileNode={name:string;path?:string;url?:string;downloadable?:boolean;children:FileNode[]};
function makeFileTree(files:CatalogFile[]):FileNode[]{
 const root:FileNode[]=[];
 for(const file of files){const parts=file.path.split("/");let level=root;parts.forEach((part,index)=>{let node=level.find(item=>item.name===part);if(!node){node={name:part,children:[]};level.push(node);}if(index===parts.length-1){node.path=file.path;node.url=file.url;node.downloadable=file.downloadable;}level=node.children;});}
 const sort=(nodes:FileNode[])=>{nodes.sort((a,b)=>Number(Boolean(b.children.length))-Number(Boolean(a.children.length))||a.name.localeCompare(b.name,"pt-BR"));nodes.forEach(node=>sort(node.children));};sort(root);return root;
}
function FileTree({nodes}:{nodes:FileNode[]}){return <ul className="skill-file-tree">{nodes.map(node=><li key={node.path??node.name}>{node.children.length?<><span className="skill-tree-folder"><Folder size={14}/>{node.name}/</span><FileTree nodes={node.children}/></>:node.downloadable&&node.url?<a href={node.url} className="skill-tree-file" download><FileText size={14}/>{node.name}<Download size={12}/></a>:<span className="skill-tree-file skill-tree-file-muted"><File size={14}/>{node.name}</span>}</li>)}</ul>;}
export const dynamic="force-static";
export const dynamicParams=true;
export const revalidate=false;
export async function generateMetadata({params}:Props){const {slug}=await params;const item=await getCatalogEntry("skill",slug);return item?{title:item.title+" — Skills Roforge",description:item.description}:{title:"Skill não encontrada — Roforge"};}

export default async function SkillDetail({params}:Props){
 const {slug}=await params;
 const [item,index]=await Promise.all([getCatalogEntry("skill",slug),getCatalogIndex("skill")]);
 if(!item)notFound();
 const files=item.files??[],available=(item.availability??"available")==="available";
 const hasCompletePackage=available&&files.length>1;
 const hasReferences=(item.references?.length??0)+(item.showcaseResults?.length??0)>0;
 const example=firstCodeExample(item.content);
 const preview=item.showcaseResults?.[0];
 const reference=item.references?.find(r=>r.sourceUrl&&r.mediaType==="video")??item.references?.find(r=>r.sourceUrl);
 const origin=item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa";
 const authorSlug=item.author.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const resourceKey="catalog:skill:"+slug;
 const tabs=[
  {id:"overview",title:"Visão geral",content:<section className="skill-overview"><div><h2>Visão geral</h2><p>{item.description}</p>{example&&<SkillCodePreview code={example.code} language={example.language}/>}</div>
   {preview?<a className="skill-reference-preview" href={preview.sourceUrl} target="_blank" rel="noopener noreferrer"><Video size={38}/><strong>{preview.title}</strong><span>Ver demonstração <ArrowUpRight size={15}/></span></a>:reference?.sourceUrl?<a className="skill-reference-preview" href={reference.sourceUrl} target="_blank" rel="noopener noreferrer">{reference.mediaType==="video"?<Video size={38}/>:<Images size={38}/>}<strong>{reference.title}</strong><span>Referência de {reference.author} <ArrowUpRight size={15}/></span></a>:null}
  </section>},
  ...(available&&(item.installCommands?.length??0)>0?[{id:"installation",title:"Como usar",content:<CatalogInstallCommands commands={item.installCommands}/>}]:[]),
  ...(files.length?[{id:"package",title:"Arquivos",content:<section className="skill-files-section"><div className="skill-files-heading"><div><h2>Arquivos do pacote</h2><p>Explore a estrutura e baixe os arquivos disponíveis.</p></div><span>{files.length} arquivos</span></div><div className="skill-file-tree-panel"><div className="skill-file-tree-root"><FolderOpen size={15}/>{slug}/</div><FileTree nodes={makeFileTree(available?files:files.map(f=>({...f,downloadable:false,url:undefined})))}/></div></section>}]:[]),
  ...(hasReferences?[{id:"references",title:"Exemplos e referências",content:<SkillReferenceGallery references={item.references??[]} results={item.showcaseResults??[]}/>}]:[]),
  {id:"documentation",title:"Documentação",content:<section className="detail-content"><div className="detail-content-heading"><div><h2>Conteúdo da Skill</h2></div><span><FileText size={15}/>{item.content?"Conteúdo disponível":"Conteúdo mantido na origem"}</span></div>{item.content?<MarkdownContent content={item.content}/>:<div className="external-reference-panel"><BookOpen size={25}/><h3>Esta referência não é reproduzida localmente.</h3><p>O conteúdo integral permanece no repositório original, conforme sua política de redistribuição.</p>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noreferrer">Abrir fonte original<ArrowUpRight size={15}/></a>}</div>}</section>},
  ...(item.note?[{id:"license",title:"Licença e origem",content:<section className="skill-overview"><div><h2>Licença e origem</h2><p>{item.note}</p>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noreferrer">Consultar fonte original <ArrowUpRight size={15}/></a>}</div></section>}]:[])
 ];
 return <main className="site-shell skill-detail-page">
 <div className="skill-detail-inner">
  <div className="skill-detail-back"><Link href="/catalogo/skill"><ArrowLeft size={18}/>Voltar ao Catálogo</Link></div>
  <section className="skill-detail-hero" aria-label="Detalhes da Skill">
   <div className="skill-hero-copy"><span className="skill-detail-eyebrow"><BookOpen size={21}/>SKILL</span><h1>{item.title}</h1><p>{item.description}</p><div className="detail-tags">{item.tags.slice(0,9).map(tag=><span key={tag}>{tag}</span>)}</div></div>
   <div className="skill-hero-art" aria-hidden="true"><div className="skill-hero-art-window"><div className="skill-art-lines"><i/><i/><i/></div></div><div className="skill-hero-orbit"><div className="skill-hero-orbit-inner"><Code2 size={56}/></div><i/><i/><i/></div></div>
   <dl className="skill-detail-facts">
    <div><UserRound size={25} aria-hidden="true"/><div><dt>Autor / mantenedor</dt><dd><Link href={"/perfil/"+encodeURIComponent(authorSlug)}>{item.author}</Link></dd></div></div>
    <div><Handshake size={25} aria-hidden="true"/><div><dt>Origem</dt><dd>{origin}</dd></div></div>
    <div><Layers size={25} aria-hidden="true"/><div><dt>Categoria</dt><dd>{item.category}</dd></div></div>
   </dl>
   <div className="skill-detail-download"><SkillDownloadActions availability={item.availability} kind="skill" slug={slug} markdownUrl={hasCompletePackage?undefined:item.downloadUrl} hasCompletePackage={hasCompletePackage}/>
    {!available&&<AvailabilityNotice availability={item.availability??"available"} resourceKey={resourceKey}/>}
    {available&&!hasCompletePackage&&!item.downloadUrl&&item.sourceUrl&&<a className="skill-download-option" href={item.sourceUrl} target="_blank" rel="noreferrer"><ExternalLink size={18}/>Abrir fonte original</a>}
   </div>
   <SkillDetailActions slug={slug} title={item.title} available={available} canInstallViaApi={hasCompletePackage||Boolean(item.downloadUrl?.startsWith("/api/"))} markdownUrl={hasCompletePackage?item.downloadUrl:undefined} packageUrl={item.packageUrl} sourceUrl={item.sourceUrl} authorUrl={item.authorUrl}/>
  </section>
  <SkillDetailRecommendations related={relatedSkills(item,index)} resourceKey={resourceKey}/>
  <SkillDetailTabs tabs={tabs} layout="sidebar"/>
  <div id="skill-community"><CatalogResourceExtras resourceKey={resourceKey}/></div>
  <footer className="site-footer"><Link href="/catalogo/skill"><ArrowLeft size={14}/>Todas as Skills</Link><Link href="/catalogo">Catálogo completo</Link></footer>
 </div></main>;
}
