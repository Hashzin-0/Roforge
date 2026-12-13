import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CommunityExplorer} from "@/components/community/community-ui";
export const metadata={title:"Comunidade — Roforge",description:"Explore e avalie Skills, Agents e Assets enviados pela comunidade."};
export default function Page(){return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">ROFORGE / COMUNIDADE</span><h1>Comunidade</h1><p>Descubra projetos, impulsione com Hype e avalie resultados comprovados.</p></section><CatalogNav active="community"/><CommunityExplorer/></main>;}