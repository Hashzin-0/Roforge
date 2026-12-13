import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CommunityCollectionDetail} from "@/components/community/community-collections-ui";
type Props={params:Promise<{id:string}>};
export default async function Page({params}:Props){const {id}=await params;return <main className="site-shell"><SiteHeader active="catalogo"/><CatalogNav active="colecoes"/><CommunityCollectionDetail id={id}/></main>;}
