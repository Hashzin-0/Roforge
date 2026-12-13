import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CommunityDetail} from "@/components/community/community-ui";
type Props={params:Promise<{id:string}>,searchParams:Promise<{namespace?:string}>};
export default async function Page({params,searchParams}:Props){const {id}=await params;const {namespace}=await searchParams;return <main className="site-shell"><SiteHeader active="catalogo"/><CatalogNav active="community"/><CommunityDetail id={id} namespace={(namespace==="v3.5"||namespace==="v4")?"v3.5":"v3"}/></main>;}