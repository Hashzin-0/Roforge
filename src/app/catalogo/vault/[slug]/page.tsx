import Link from "next/link";
import {notFound} from "next/navigation";
import {Archive,ArrowLeft,ExternalLink,LockKeyhole} from "lucide-react";
import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {getVaultEntry,getVaultIndex} from "@/lib/resource-catalog";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export async function generateStaticParams(){return (await getVaultIndex()).map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const item=await getVaultEntry(slug);return {title:item?item.title+" — Vaults Roforge":"Vault não encontrado"};}
export default async function VaultDetail({params}:Props){
 const {slug}=await params;const item=await getVaultEntry(slug);if(!item)notFound();
 return <main className="site-shell"><SiteHeader active="catalogo"/><div className="detail-back"><Link href="/catalogo/vault"><ArrowLeft size={15}/>Voltar aos Vaults</Link><span>Vault / {item.version}</span></div><CatalogNav active="vault"/><section className="detail-hero"><div className="detail-hero-main"><span className="eyebrow"><Archive size={14}/>BIBLIOTECA DE CONHECIMENTO</span><h1>{item.title}</h1><p>{item.description}</p><div className="detail-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><aside className="detail-meta"><div><small>Autor</small><strong>{item.authorUrl?<a href={item.authorUrl} target="_blank" rel="noreferrer">{item.author}</a>:item.author}</strong></div><div><small>Versão</small><strong>{item.version}</strong></div><div><small>Licença</small><strong>{item.license}</strong></div></aside></section>
 {item.redistribution==="restricted"&&<section className="resource-notice"><LockKeyhole size={22}/><div><h2>Conteúdo com distribuição restrita</h2><p>{item.notice}</p><p>Apenas o título, a classificação e os temas são listados. Nenhum arquivo do Vault é oferecido pelo Roforge.</p></div></section>}
 <section className="resource-section"><div className="resource-section-header"><h2>Áreas de conhecimento</h2><span>{item.sections.length} seções</span></div><div className="resource-tags">{item.sections.map(section=><span key={section}>{section}</span>)}</div></section>
 {item.sourceUrl&&<a className="resource-source" href={item.sourceUrl} target="_blank" rel="noreferrer">Referência da fonte <ExternalLink size={15}/></a>}
 <footer className="site-footer"><Link href="/catalogo/vault">Todos os Vaults</Link><Link href="/catalogo">Catálogo completo</Link></footer></main>;
}