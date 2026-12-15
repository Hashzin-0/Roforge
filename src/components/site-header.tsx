"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CommunityNotificationBell} from "@/components/community/community-social-ui";
import {GoogleAuthControl} from "@/components/auth/google-auth-control";
import {Blocks,BookOpen,Home,Shapes,ChevronDown,Cuboid,Gamepad2} from "lucide-react";

const navigation=[
 {href:"/",title:"Início",Icon:Home},
 {href:"/editor",title:"Editor",Icon:Blocks},
 {href:"/catalogo",title:"Catálogo",Icon:BookOpen}
] as const;

/** One single navigation row on mobile and desktop. No second level header. */
export function SiteHeader(){
 const pathname=usePathname()??"/";
 const active=pathname.startsWith("/catalogo")?"/catalogo":pathname.startsWith("/editor")?"/editor":"/";
 return <header className="site-header">
  <Link href="/" className="site-brand" aria-label="Roforge — início"><span className="site-brand-mark"><Shapes size={19}/></span><strong>ROFORGE</strong></Link>
  <nav className="site-nav" aria-label="Navegação principal">{navigation.map(({href,title,Icon})=>href==="/editor"?<div key={href} className="site-nav-editor"><Link href={href} className={active===href?"active":""} aria-current={active===href?"page":undefined} title={title}><Icon size={16}/><span>{title}</span></Link><details className="site-editor-modes"><summary aria-label="Outros modos do editor" title="Modos do Editor"><ChevronDown size={15}/></summary><div className="site-editor-modes-popover"><Link href="/editor"><Blocks size={16}/>Editor UI 2D / 3D</Link><Link href="/editor/modos"><Cuboid size={16}/>Todos os modos</Link><Link href="/editor/modos/editor-jogo"><Gamepad2 size={16}/>EditorJogo</Link><Link href="/editor/modos/geracao-3d"><Cuboid size={16}/>Geração 3D</Link></div></details></div>:<Link href={href} key={href} className={active===href?"active":""} aria-current={active===href?"page":undefined} title={title}><Icon size={16}/><span>{title}</span></Link>)}</nav>
  <div className="site-header-actions"><CommunityNotificationBell/><GoogleAuthControl/></div>
 </header>;
}
