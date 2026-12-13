import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CommunityCollectionsPage} from "@/components/community/community-collections-ui";
export const metadata={title:"Coleções — Roforge",description:"Coleções públicas, privadas e não listadas de Skills, agentes, MCPs, Vaults e assets."};
export default function Page(){return <main className="site-shell"><SiteHeader active="catalogo"/><CatalogNav active="colecoes"/><CommunityCollectionsPage/></main>;}
