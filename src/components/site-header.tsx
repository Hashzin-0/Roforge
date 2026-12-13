import {GoogleAuthControl} from "@/components/auth/google-auth-control";
import {AdminHeaderLink} from "@/components/admin/admin-header-link";
import Link from "next/link";
import {CommunityNotificationBell} from "@/components/community/community-social-ui";
import {Blocks,BookOpen,Home,Shapes,Users,ShieldCheck,Settings} from "lucide-react";
type Props={active?:"home"|"editor"|"catalogo"};
export function SiteHeader({active="home"}:Props){return <header className="site-header">
 <Link href="/" className="site-brand" aria-label="Roforge — início"><span className="site-brand-mark"><Shapes size={19}/></span><span><strong>ROFORGE</strong><small>Roblox UI Forge</small></span></Link>
 <nav className="site-nav" aria-label="Navegação principal"><Link href="/" className={active==="home"?"active":""} aria-current={active==="home"?"page":undefined}><Home size={15}/>Início</Link><Link href="/editor" className={active==="editor"?"active":""} aria-current={active==="editor"?"page":undefined}><Blocks size={15}/>Editor</Link><Link href="/engines">Engines</Link><Link href="/desejos">Desejos</Link><Link href="/catalogo" className={active==="catalogo"?"active":""} aria-current={active==="catalogo"?"page":undefined}><BookOpen size={15}/>Catálogo</Link><Link href="/catalogo/comunidade"><Users size={15}/>Comunidade</Link><Link href="/seguranca"><ShieldCheck size={15}/>Segurança</Link><Link href="/configuracoes/privacidade"><Settings size={15}/>Privacidade</Link><AdminHeaderLink/></nav>
 <div className="site-header-actions"><CommunityNotificationBell/><Link href="/catalogo/skill" className="site-header-cta">Explorar Skills <span aria-hidden="true">↗</span></Link><GoogleAuthControl /></div>
 </header>;}