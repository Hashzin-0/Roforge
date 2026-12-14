import {SiteHero} from "@/components/site-hero";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CommunityExplorer} from "@/components/community/community-ui";
export const metadata={title:"Comunidade — Roforge",description:"Explore e avalie Skills, Agents e Assets enviados pela comunidade."};
export default function Page(){return <main className="site-shell"><SiteHero eyebrow={<>ROFORGE / COMUNIDADE</>} title={<>Comunidade</>} description={<>Descubra projetos, impulsione com Hype e avalie resultados comprovados.</>}/><CatalogNav active="community"/><CommunityExplorer/></main>;}