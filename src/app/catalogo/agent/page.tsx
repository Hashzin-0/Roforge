import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogExplorer} from "@/components/catalog/catalog-explorer";
import {getCatalogIndex} from "@/lib/catalog";
export const metadata={title:"Agentes — Catálogo Roforge",description:"Agentes próprios, externos e de parceiros."};
export default async function AgentsPage(){const items=await getCatalogIndex("agent");return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">BIBLIOTECA / AGENTES</span><h1>Agentes</h1><p>Agentes catalogados com sua origem e repositório mantenedor.</p></section><CatalogNav active="agent"/><CatalogExplorer items={items} kind="agent"/><footer className="site-footer"><span>ROFORGE / AGENTES</span><span>{items.length} entradas</span></footer></main>;}