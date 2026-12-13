import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CommunitySubmit} from "@/components/community/community-ui";
export const metadata={title:"Enviar contribuição — Roforge"};
export default function Page(){return <main className="site-shell"><SiteHeader active="catalogo"/><CatalogNav active="community"/><CommunitySubmit/></main>;}