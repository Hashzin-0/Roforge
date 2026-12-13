import {SiteHeader} from "@/components/site-header";
import {CommunityShowcaseGallery} from "@/components/community/community-showcase-ui";
import {CommunityNavigation} from "@/components/community/community-social-ui";
type Props={params:Promise<{id:string}>,searchParams:Promise<{namespace?:string}>};
export default async function Page({params,searchParams}:Props){
 const {id}=await params;const {namespace}=await searchParams;
 const ns: "v3"|"v3.5"=(namespace==="v4"||namespace==="v3.5")?"v3.5":"v3";
 return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityNavigation id={id} namespace={ns} active="showcase"/><CommunityShowcaseGallery resourceKey={'community:'+id} namespace={ns}/></main>;
}
