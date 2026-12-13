import {SiteHeader} from "@/components/site-header";
import {CommunityVersions} from "@/components/community/community-social-ui";
type Props={params:Promise<{id:string}>,searchParams:Promise<{namespace?:string}>};
export default async function Page({params,searchParams}:Props){const {id}=await params;const {namespace}=await searchParams;return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityVersions id={id} namespace={(namespace==="v3.5"||namespace==="v4")?"v3.5":"v3"}/></main>;}