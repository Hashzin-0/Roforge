import {SiteHeader} from "@/components/site-header";
import {SecurityCenterPage} from "@/components/security/security-center-ui";
export const metadata={title:"Central de segurança — Roforge"};
export default function Page(){return <main className="site-shell"><SiteHeader/><SecurityCenterPage/></main>;}
