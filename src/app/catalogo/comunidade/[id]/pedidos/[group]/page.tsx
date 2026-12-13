import {notFound} from "next/navigation";
import {SiteHeader} from "@/components/site-header";
import {CommunityThreads} from "@/components/community/community-social-ui";
type Props={params:Promise<{id:string;group:string}>,searchParams:Promise<{namespace?:string}>};
export default async function Page({params,searchParams}:Props){const {id,group}=await params;const {namespace}=await searchParams;if(!["pendentes","andamento","finalizados"].includes(group))notFound();return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityThreads id={id} namespace={(namespace==="v3.5"||namespace==="v4")?"v3.5":"v3"} kind="request" group={group}/></main>;}