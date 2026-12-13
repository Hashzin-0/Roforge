import Link from "next/link";
import {notFound} from "next/navigation";
import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import {getCatalogEntry,getCatalogIndex} from "@/lib/catalog";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export async function generateStaticParams(){return (await getCatalogIndex("mcp")).map(x=>({slug:x.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const item=await getCatalogEntry("mcp",slug);return {title:item?item.title+" — MCP Roforge":"MCP não encontrado"};}
export default async function MCPDetail({params}:Props){
 const {slug}=await params;const item=await getCatalogEntry("mcp",slug);if(!item)notFound();
 return <main className="site-shell"><SiteHeader active="catalogo"/><CatalogNav active="mcp"/>
 <section className="detail-hero"><div className="detail-hero-main"><span className="eyebrow">MCP / {item.origin.toUpperCase()}</span><h1>{item.title}</h1><p>{item.description}</p><div className="detail-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noreferrer">Consultar fonte oficial</a>}</div>
 <aside className="detail-meta"><div><small>Autor</small><strong>{item.author}</strong></div><div><small>Origem</small><strong>{item.origin}</strong></div></aside></section>
 <AvailabilityNotice availability={item.availability??"available"} resourceKey={"catalog:mcp:"+slug}/><CatalogResourceExtras resourceKey={"catalog:mcp:"+slug}/>
 <footer className="site-footer"><Link href="/catalogo/mcp">Voltar aos MCPs</Link></footer>
 </main>;
}
