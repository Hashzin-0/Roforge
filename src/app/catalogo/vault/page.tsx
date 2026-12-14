import {SiteHero} from "@/components/site-hero";
import {UsageIndicator} from "@/components/security/usage-indicator";
import Link from "next/link";
import {Archive,ArrowUpRight,FolderOpen} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {getVaultIndex} from "@/lib/resource-catalog";
import {availabilityLabel} from "@/lib/resource-lifecycle";
export const metadata={title:"Vaults — Catálogo Roforge",description:"Bibliotecas de conhecimento e Vaults, com licença e origem identificadas."};
export default async function VaultPage(){
 const items=await getVaultIndex();
 return <main className="site-shell"><SiteHero eyebrow={<>BIBLIOTECA / VAULTS</>} title={<>Vaults</>} description={<>Bibliotecas de conhecimento com proveniência, autor e condições de acesso claramente identificadas.</>}/><CatalogNav active="vault"/><div className="resource-grid">{items.map(item=><Link key={item.slug} href={"/catalogo/vault/"+item.slug} className="resource-card"><div className="resource-card-heading"><Archive size={19}/><span className={"origin-pill origin-"+item.origin}>{item.origin==="external"?"Externa":item.origin==="own"?"Própria":"Parceiro"}</span></div>{item.availability!=="available"&&<span className="availability-tag">{availabilityLabel(item.availability)}</span>}<h2>{item.title}</h2><p>{item.description}</p><div className="resource-card-meta"><UsageIndicator resourceKey={"catalog:vault:"+item.slug}/><span>{item.sections.length} áreas temáticas</span>{item.redistribution==="permitted"&&item.availability==="available"&&<span><FolderOpen size={13}/> Acervo autorizado</span>}</div><div className="resource-card-link">Ver catálogo <ArrowUpRight size={15}/></div></Link>)}</div><footer className="site-footer"><span>ROFORGE / VAULTS</span><span>{items.length} entradas</span></footer></main>;
}