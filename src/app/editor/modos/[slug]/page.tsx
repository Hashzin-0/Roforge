import {SiteHero} from "@/components/site-hero";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft} from "lucide-react";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {enginePreview,enginePreviews,availabilityLabel} from "@/lib/resource-lifecycle";
import {releaseOverrides} from "@/lib/server/resource-lifecycle";
type Props={params:Promise<{slug:string}>};
export const dynamic="force-dynamic";
export const dynamicParams=false;
export async function generateStaticParams(){return Object.keys(enginePreviews).map(slug=>({slug}));}
export async function generateMetadata({params}:Props){const item=enginePreview((await params).slug);return {title:item?item.title+" — Editor Roforge":"Engine não encontrada"};}
export default async function Page({params}:Props){
 const slug=(await params).slug;
 const e=enginePreview(slug);if(!e)notFound();
 const overrides=await releaseOverrides();
 const availability=overrides.get("catalog:engine:"+slug)??e.availability;
 return <main className="site-shell">
 <div className="detail-back"><Link href="/editor/modos"><ArrowLeft size={15}/>Voltar aos modos</Link><span>ENGINE / {availabilityLabel(availability)}</span></div>
 <SiteHero variant="detail" eyebrow={<>MODOS DO EDITOR</>} title={<>{e.title}</>} description={<>{e.description}</>} aside={<aside className="detail-meta"><div><small>Estado</small><strong>{availabilityLabel(availability)}</strong></div>
 <div><small>Execução</small><strong>Ainda não implementada</strong></div><div><small>Integração</small><strong>Roblox Studio / API / MCP</strong></div></aside>}>
 <AvailabilityNotice availability={availability} resourceKey={"catalog:engine:"+slug}/>
 </SiteHero>
 <section className="resource-section"><h2>Funcionalidades previstas</h2><div className="resource-tags">{e.features.map(x=><span key={x}>{x}</span>)}</div>
 <p>Os contratos REST e MCP já permitem consultar o estado desta engine. As chamadas de execução retornam indisponibilidade explícita, sem simular criação ou alteração de dados.</p>
 </section><CatalogResourceExtras resourceKey={"catalog:engine:"+slug}/></main>;
}
