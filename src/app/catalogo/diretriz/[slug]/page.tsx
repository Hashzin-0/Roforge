import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ExternalLink,FileText} from "lucide-react";
import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {DirectiveActions} from "@/components/catalog/directive-actions";
import {DIRECTIVE_LIMITS,getDirectiveBySlug,getDirectiveIndex} from "@/lib/directives";
type Props={params:Promise<{slug:string}>};
export async function generateStaticParams(){return (await getDirectiveIndex()).map(item=>({slug:item.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){
  const {slug}=await params;const item=await getDirectiveBySlug(slug);
  return {title:item?item.title+" — Diretrizes Roforge":"Diretriz não encontrada",description:item?.description};
}
export default async function DirectiveDetailPage({params}:Props){
  const {slug}=await params;const item=await getDirectiveBySlug(slug);if(!item)notFound();
  const max=DIRECTIVE_LIMITS[item.scope];
  return <main className="site-shell"><SiteHeader active="catalogo"/><div className="detail-back"><Link href="/catalogo/diretriz"><ArrowLeft size={15}/>Voltar às diretrizes</Link><span>{item.scope==="geral"?"Geral":"Projeto"}</span></div><CatalogNav active="directive"/>
  <section className="detail-hero"><div className="detail-hero-main"><span className="eyebrow"><FileText size={14}/>DIRETRIZ / {item.origin==="own"?"PRÓPRIA":item.origin==="partner"?"PARCEIRO":"EXTERNA"}</span><h1>{item.title}</h1><p>{item.description}</p><div className="detail-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><DirectiveActions content={item.content} downloadUrl={item.downloadUrl}/></div><aside className="detail-meta"><div><small>Tipo</small><strong>{item.scope==="geral"?"Geral":"Projeto"}</strong></div><div><small>Origem</small><strong>{item.origin==="own"?"Própria":item.origin==="partner"?"Parceiro":"Externa"}</strong></div><div><small>Autor / mantenedor</small><strong>{item.authorUrl?<a className="skill-author-link" href={item.authorUrl} target="_blank" rel="noopener noreferrer">{item.author}</a>:item.author}</strong></div><div><small>Caracteres</small><strong>{item.characters.toLocaleString("pt-BR")} / {max.toLocaleString("pt-BR")}</strong></div>{item.license&&<div><small>Licença declarada</small><strong>{item.license}</strong></div>}<a className="skill-author-link" href={item.sourceUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={13}/> {item.sourceLabel}</a></aside></section>
  <section className="detail-content"><div className="detail-content-heading"><div><span className="eyebrow">CONTEÚDO ORIGINAL</span><h2>Texto completo</h2></div><span><FileText size={15}/>{item.characters.toLocaleString("pt-BR")} caracteres</span></div><div className="directive-text-panel"><pre>{item.content}</pre></div></section>
  <CatalogResourceExtras resourceKey={"catalog:diretriz:"+slug}/><footer className="site-footer"><Link href="/catalogo/diretriz"><ArrowLeft size={14}/>Todas as diretrizes</Link><Link href="/catalogo">Catálogo completo</Link></footer></main>;
}
