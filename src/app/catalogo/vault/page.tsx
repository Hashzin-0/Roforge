import Link from "next/link";
import {Archive,ArrowUpRight,FolderOpen} from "lucide-react";
import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {getVaultIndex} from "@/lib/resource-catalog";
import {availabilityLabel} from "@/lib/resource-lifecycle";
export const metadata={title:"Vaults — Catálogo Roforge",description:"Bibliotecas de conhecimento e Vaults, com licença e origem identificadas."};
export default async function VaultPage(){
 const items=await getVaultIndex();
 return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">BIBLIOTECA / VAULTS</span><h1>Vaults</h1><p>Bibliotecas de conhecimento com proveniência, autor e condições de acesso claramente identificadas.</p></section><CatalogNav active="vault"/><div className="resource-grid">{items.map(item=><Link key={item.slug} href={"/catalogo/vault/"+item.slug} className="resource-card"><div className="resource-card-heading"><Archive size={19}/><span className={"origin-pill origin-"+item.origin}>{item.origin==="external"?"Externa":item.origin==="own"?"Própria":"Parceiro"}</span></div>{item.availability!=="available"&&<span className="availability-tag">{availabilityLabel(item.availability)}</span>}<h2>{item.title}</h2><p>{item.description}</p><div className="resource-card-meta"><span>{item.sections.length} áreas temáticas</span>{item.redistribution==="permitted"&&item.availability==="available"&&<span><FolderOpen size={13}/> Acervo autorizado</span>}</div><div className="resource-card-link">Ver catálogo <ArrowUpRight size={15}/></div></Link>)}</div><footer className="site-footer"><span>ROFORGE / VAULTS</span><span>{items.length} entradas</span></footer></main>;
}