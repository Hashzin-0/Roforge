import {SiteHeader} from "@/components/site-header";
import {CommunityThread} from "@/components/community/community-social-ui";
type Props={params:Promise<{id:string;threadId:string}>,searchParams:Promise<{namespace?:string}>};
export default async function Page({params,searchParams}:Props){const {id,threadId}=await params;const {namespace}=await searchParams;return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityThread id={id} threadId={threadId} namespace={(namespace==="v3.5"||namespace==="v4")?"v3.5":"v3"}/></main>;}