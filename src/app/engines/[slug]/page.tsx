import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft} from "lucide-react";
import {SiteHeader} from "@/components/site-header";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {enginePreview,enginePreviews,availabilityLabel} from "@/lib/resource-lifecycle";
import {releaseOverrides} from "@/lib/server/resource-lifecycle";
type Props={params:Promise<{slug:string}>};
export const dynamic="force-dynamic";
export const dynamicParams=false;
export async function generateStaticParams(){return Object.keys(enginePreviews).map(slug=>({slug}));}
export async function generateMetadata({params}:Props){const item=enginePreview((await params).slug);return {title:item?item.title+" — Engine Roforge":"Engine não encontrada"};}
export default async function Page({params}:Props){
 const slug=(await params).slug;
 const e=enginePreview(slug);if(!e)notFound();
 const overrides=await releaseOverrides();
 const availability=overrides.get("catalog:engine:"+slug)??e.availability;
 return <main className="site-shell"><SiteHeader active="catalogo"/>
 <div className="detail-back"><Link href="/engines"><ArrowLeft size={15}/>Voltar às engines</Link><span>ENGINE / {availabilityLabel(availability)}</span></div>
 <section className="detail-hero"><div className="detail-hero-main"><span className="eyebrow">ENGINES ROFORGE</span>
 <h1>{e.title}</h1><p>{e.description}</p>
 <AvailabilityNotice availability={availability} resourceKey={"catalog:engine:"+slug}/>
 </div><aside className="detail-meta"><div><small>Estado</small><strong>{availabilityLabel(availability)}</strong></div>
 <div><small>Execução</small><strong>Ainda não implementada</strong></div><div><small>Integração</small><strong>Roblox Studio / API / MCP</strong></div></aside></section>
 <section className="resource-section"><h2>Funcionalidades previstas</h2><div className="resource-tags">{e.features.map(x=><span key={x}>{x}</span>)}</div>
 <p>Os contratos REST e MCP já permitem consultar o estado desta engine. As chamadas de execução retornam indisponibilidade explícita, sem simular criação ou alteração de dados.</p>
 </section><CatalogResourceExtras resourceKey={"catalog:engine:"+slug}/></main>;
}
