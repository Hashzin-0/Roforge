import {SiteHeader} from "@/components/site-header";
import {CommunityFAQ} from "@/components/community/community-faq-ui";
import {CommunityNavigation} from "@/components/community/community-social-ui";
type Props={params:Promise<{id:string}>,searchParams:Promise<{namespace?:string}>};
export default async function Page({params,searchParams}:Props){
 const {id}=await params;const {namespace}=await searchParams;
 const ns: "v3"|"v3.5"=(namespace==="v4"||namespace==="v3.5")?"v3.5":"v3";
 return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityNavigation id={id} namespace={ns} active="faq"/><CommunityFAQ resourceKey={'community:'+id} namespace={ns}/></main>;
}
