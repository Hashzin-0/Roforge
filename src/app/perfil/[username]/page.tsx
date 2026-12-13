import {SiteHeader} from "@/components/site-header";
import {CommunityProfile} from "@/components/community/community-ui";
type Props={params:Promise<{username:string}>};
export default async function Page({params}:Props){const {username}=await params;return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityProfile username={username}/></main>;}