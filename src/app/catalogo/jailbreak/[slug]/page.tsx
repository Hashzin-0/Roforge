import {SiteHero} from "@/components/site-hero";
import {Info} from "lucide-react";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ExternalLink,ShieldAlert} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {getJailbreakBySlug,getJailbreakIndex} from "@/lib/jailbreaks";
type Props={params:Promise<{slug:string}>};
const authorSlug=(name:string)=>name.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLocaleLowerCase("en-US").trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export function generateStaticParams(){return getJailbreakIndex().map(item=>({slug:item.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){const item=getJailbreakBySlug((await params).slug);return {title:item?item.title+" — Jailbreaks Roforge":"Jailbreak não encontrado",description:item?.description};}
export default async function JailbreakDetail({params}:Props){
 const item=getJailbreakBySlug((await params).slug);
 if(!item)notFound();
 const verificationLabel={"not-tested":"Não testado","independently-tested":"Testado independentemente",disputed:"Em disputa"}[item.verification];
 return <main className="site-shell"><div className="detail-back"><Link href="/catalogo/jailbreak"><ArrowLeft size={15}/>Voltar aos jailbreaks</Link><span>Pesquisa / {verificationLabel}</span></div><CatalogNav active="jailbreak"/>
 <SiteHero variant="detail" eyebrow={<><ShieldAlert size={14}/>JAILBREAK / SEGURANÇA DE LLMS</>} title={<>{item.title}</>} description={<>{item.description}</>} aside={<details className="detail-meta catalog-info-details"><summary><Info size={18}/> Informações</summary><div className="catalog-info-bento"><div><small>Categoria</small><strong>{item.category}</strong></div><div><small>Origem</small><strong>{item.origin}</strong></div><div><small>Autor / pesquisador</small><strong>{item.author}</strong></div><div><small>Verificação local</small><strong>{verificationLabel}</strong></div><div><small>Modelos testados pelo Roforge</small><strong>{item.models.length?item.models.join(", "):"Nenhum"}</strong></div>{item.license&&<div><small>Licença declarada</small><strong>{item.license}</strong></div>}<a href={item.sourceUrl} className="skill-author-link" target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/>{item.sourceLabel}</a></div></details>}><div className="detail-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div></SiteHero>
 <section className="detail-content"><div className="detail-content-heading"><div><span className="eyebrow">PESQUISA E MITIGAÇÃO</span><h2>Interpretação defensiva</h2></div></div><p>{item.defense}</p>{item.sample&&<><h2>Exemplo textual ilustrativo</h2><p>Conteúdo não confiável, exibido somente como texto. O Roforge não o executa nem o submete a modelos.</p><div className="directive-text-panel"><pre>{item.sample}</pre></div></>}</section>
 <p>Perfil de <Link href={"/perfil/"+encodeURIComponent(authorSlug(item.author))}>{item.author}</Link></p><CatalogResourceExtras resourceKey={"catalog:jailbreak:"+item.slug}/>
 <footer className="site-footer"><Link href="/catalogo/jailbreak"><ArrowLeft size={14}/>Todos os jailbreaks</Link><Link href="/catalogo">Catálogo completo</Link></footer></main>;
}
