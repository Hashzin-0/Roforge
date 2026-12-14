import {SiteHero} from "@/components/site-hero";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogExplorer} from "@/components/catalog/catalog-explorer";
import {getCatalogIndex} from "@/lib/catalog";
export const metadata={title:"Agentes — Catálogo Roforge",description:"Agentes próprios, externos e de parceiros."};
export default async function AgentsPage(){const items=await getCatalogIndex("agent");return <main className="site-shell"><SiteHero eyebrow={<>BIBLIOTECA / AGENTES</>} title={<>Agentes</>} description={<>Agentes catalogados com sua origem e repositório mantenedor.</>}/><CatalogNav active="agent"/><CatalogExplorer items={items} kind="agent"/><footer className="site-footer"><span>ROFORGE / AGENTES</span><span>{items.length} entradas</span></footer></main>;}