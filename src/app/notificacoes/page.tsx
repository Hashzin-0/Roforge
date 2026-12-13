import {SiteHeader} from "@/components/site-header";
import {CommunityNotifications} from "@/components/community/community-social-ui";
export const metadata={title:"Notificações — Roforge"};
export default function Page(){return <main className="site-shell"><SiteHeader active="catalogo"/><CommunityNotifications/></main>;}