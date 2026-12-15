import {SiteHero} from "@/components/site-hero";
import {CatalogInfoPanel} from "@/components/catalog/catalog-info-panel";
import Link from "next/link";
import {notFound} from "next/navigation";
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
 return <main className="site-shell"><CatalogNav active="mcp"/>
 <SiteHero variant="detail" eyebrow={<>MCP / {item.origin.toUpperCase()}</>} title={<>{item.title}</>} description={<>{item.description}</>} aside={<CatalogInfoPanel entries={[{label:"Autor",value:item.author},{label:"Origem",value:item.origin}]}/>}><div className="detail-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noreferrer">Consultar fonte oficial</a>}</SiteHero>
 <AvailabilityNotice availability={item.availability??"available"} resourceKey={"catalog:mcp:"+slug}/><p><Link href={"/perfil/"+encodeURIComponent(item.author)}>Perfil de {item.author}</Link></p><CatalogResourceExtras resourceKey={"catalog:mcp:"+slug}/>
 <footer className="site-footer"><Link href="/catalogo/mcp">Voltar aos MCPs</Link></footer>
 </main>;
}
