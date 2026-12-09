import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {DirectiveExplorer} from "@/components/catalog/directive-explorer";
import {getDirectiveIndex} from "@/lib/directives";
export const metadata={title:"Diretrizes — Catálogo Roforge",description:"Diretrizes gerais e de projeto, com autoria, fonte e limites de caracteres."};
export default async function DirectivePage(){
  const items=await getDirectiveIndex();
  return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">BIBLIOTECA / DIRETRIZES</span><h1>Diretrizes</h1><p>Instruções gerais e de projeto com autoria, origem, fonte verificável e limites definidos.</p></section><CatalogNav active="directive"/><DirectiveExplorer items={items}/><footer className="site-footer"><span>ROFORGE / DIRETRIZES</span><span>{items.length} entradas</span></footer></main>;
}
