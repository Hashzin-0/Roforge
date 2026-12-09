import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogExplorer} from "@/components/catalog/catalog-explorer";
import {getCatalogIndex} from "@/lib/catalog";
export const metadata={title:"Skills — Catálogo Roforge",description:"Explore Skills próprias, externas e de parceiros para desenvolvimento Roblox."};
export default async function SkillsPage(){const items=await getCatalogIndex("skill");return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">BIBLIOTECA / SKILLS</span><h1>Skills</h1><p>Instruções especializadas, com autoria, origem e documentação identificadas.</p></section><CatalogNav active="skill"/><CatalogExplorer items={items} kind="skill"/><footer className="site-footer"><span>ROFORGE / SKILLS</span><span>{items.length} entradas</span></footer></main>;}