import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogExplorer} from "@/components/catalog/catalog-explorer";
import {getCatalogIndex} from "@/lib/catalog";
export const metadata={title:"APIs — Catálogo Roforge",description:"APIs próprias do Roforge e referências externas e parceiras."};
export default async function ApiPage(){const items=await getCatalogIndex("api");return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">BIBLIOTECA / APIs</span><h1>APIs</h1><p>Contratos HTTP do Roforge e referências de APIs externas. A origem indica se a integração é própria, externa ou de parceiro.</p></section><CatalogNav active="api"/><CatalogExplorer items={items} kind="api"/><footer className="site-footer"><span>ROFORGE / APIs</span><span>{items.length} entradas</span></footer></main>;}