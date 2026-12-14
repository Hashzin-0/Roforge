"use client";
import {GoogleAuthControl} from "@/components/auth/google-auth-control";
import {AdminHeaderLink} from "@/components/admin/admin-header-link";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CommunityNotificationBell} from "@/components/community/community-social-ui";
import {Blocks,BookOpen,Home,Shapes,Users,ShieldCheck,Settings} from "lucide-react";

const navigation = [
 {href:"/",title:"Início",Icon:Home},
 {href:"/editor",title:"Editor",Icon:Blocks},
 {href:"/engines",title:"Engines",Icon:null},
 {href:"/desejos",title:"Desejos",Icon:null},
 {href:"/catalogo",title:"Catálogo",Icon:BookOpen},
 {href:"/catalogo/comunidade",title:"Comunidade",Icon:Users},
 {href:"/seguranca",title:"Segurança",Icon:ShieldCheck},
 {href:"/configuracoes/privacidade",title:"Privacidade",Icon:Settings},
] as const;

export function SiteHeader() {
 const path = usePathname();
 const active = path.startsWith("/catalogo/comunidade") ? "/catalogo/comunidade"
  : path.startsWith("/catalogo") ? "/catalogo"
  : navigation.find(item => item.href !== "/" && (path === item.href || path.startsWith(item.href + "/")))?.href ?? "/";
 return <header className="site-header">
  <Link href="/" className="site-brand" aria-label="Roforge — início"><span className="site-brand-mark"><Shapes size={19}/></span><span><strong>ROFORGE</strong><small>Roblox UI Forge</small></span></Link>
  <nav className="site-nav" aria-label="Navegação principal">
   {navigation.map(({href,title,Icon})=><Link key={href} href={href} className={active===href?"active":""} aria-current={active===href?"page":undefined}>{Icon&&<Icon size={15}/ >}{title}</Link>)}
   <AdminHeaderLink/>
  </nav>
  <div className="site-header-actions"><CommunityNotificationBell/><Link href="/catalogo/skill" className="site-header-cta">Explorar Skills <span aria-hidden="true">↗</span></Link><GoogleAuthControl/></div>
 </header>;
}
