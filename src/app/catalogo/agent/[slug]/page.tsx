import {SiteHero} from "@/components/site-hero";
import {CatalogInfoPanel} from "@/components/catalog/catalog-info-panel";
import {SkillDetailTabs} from "@/components/catalog/skill-detail-tabs";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ArrowUpRight,Bot,ExternalLink,FileText,Github} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {SkillDownloadActions} from "@/components/catalog/skill-download-actions";
import {CatalogInstallCommands} from "@/components/catalog/catalog-install-commands";
import {getCatalogEntry,getCatalogIndex} from "@/lib/catalog";
type Props={params:Promise<{slug:string}>};
export async function generateStaticParams(){return (await getCatalogIndex("agent")).map(item=>({slug:item.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){const {slug}=await params;const item=await getCatalogEntry("agent",slug);return item?{title:item.title+" — Agentes Roforge",description:item.description}:{title:"Agente não encontrado — Roforge"};}
export default async function AgentDetail({params}:Props){const {slug}=await params;const item=await getCatalogEntry("agent",slug);if(!item)notFound();const files=item.files??[];
 const available=item.availability==="available";
 const tabs=[
  {id:"documentation",title:"Documentação",content:<section className="external-reference-panel agent-reference"><Bot size={25}/><h2>Agente referenciado</h2><p>A documentação é mantida na fonte original e não é executada pelo site.</p>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Consultar fonte original<ArrowUpRight size={15}/></a>}</section>},
  ...(available&&(item.installCommands?.length??0)>0?[{id:"installation",title:"Instalação",content:<CatalogInstallCommands commands={item.installCommands}/>}]:[])
 ];
 return <main className="site-shell"><div className="detail-back"><Link href="/catalogo/agent"><ArrowLeft size={15}/>Voltar aos agentes</Link></div><CatalogNav active="agent"/>
 <SiteHero variant="resource" eyebrow={<><Bot size={14}/>AGENTE</>} title={item.title} description={item.description}
  aside={<aside className="skill-package-aside"><h2>Arquivos do agente</h2><p>{files.length?files.length+" arquivo(s) cadastrado(s)":"Arquivos locais não cadastrados"}</p>{files.length>0&&<ul>{files.map(f=><li key={f.path}><FileText size={13}/>{f.path}</li>)}</ul>}
    <SkillDownloadActions availability={item.availability} kind="agent" slug={slug} markdownUrl={item.downloadUrl} hasCompletePackage={files.length>1}/>
    {item.packageUrl&&<a className="button-secondary detail-source-button" href={item.packageUrl} target="_blank" rel="noopener noreferrer"><Github size={16}/>Ver pacote</a>}
    {item.sourceUrl&&item.sourceUrl!==item.packageUrl&&<a className="button-secondary detail-source-button" href={item.sourceUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/>Fonte original</a>}
  </aside>}>
  <div className="detail-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
  <AvailabilityNotice availability={item.availability??"available"} resourceKey={"catalog:agent:"+slug}/>
  <CatalogInfoPanel entries={[{label:"Origem",value:item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"},{label:"Autor",value:item.author},{label:"Categoria",value:item.category}]} note={item.note}/>
 </SiteHero><SkillDetailTabs tabs={tabs}/><p><Link href={"/autores/"+encodeURIComponent(item.author)}>Perfil de {item.author}</Link></p><CatalogResourceExtras resourceKey={"catalog:agent:"+slug}/>
 <footer className="site-footer"><Link href="/catalogo/agent"><ArrowLeft size={14}/>Todos os agentes</Link><Link href="/catalogo">Catálogo completo</Link></footer></main>;
}
