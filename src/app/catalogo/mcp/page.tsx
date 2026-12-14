import {SiteHero} from "@/components/site-hero";
import {Cable} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogExplorer} from "@/components/catalog/catalog-explorer";
import {getCatalogIndex} from "@/lib/catalog";
export const metadata={title:"MCPs — Catálogo Roforge",description:"Catálogo de servidores Model Context Protocol."};
export default async function McpPage(){const items=await getCatalogIndex("mcp");return <main className="site-shell"><SiteHero eyebrow={<>BIBLIOTECA / MCP</>} title={<>Servidores MCP</>} description={<>Servidores que disponibilizam ferramentas e recursos por meio do Model Context Protocol.</>}/><CatalogNav active="mcp"/>{items.length?<CatalogExplorer items={items} kind="mcp"/>:<div className="catalog-empty catalog-empty-page"><Cable size={28}/><strong>Nenhum servidor MCP cadastrado</strong><p>Esta área está pronta para receber servidores próprios, externos ou de parceiros. Nenhum MCP está implementado ou registrado no repositório neste momento.</p></div>}<footer className="site-footer"><span>ROFORGE / MCP</span><span>{items.length} servidores</span></footer></main>;}