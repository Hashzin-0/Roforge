"use client";
import Link from "next/link";
import {useSearchParams,useRouter} from "next/navigation";
import {useAuthUser} from "@/lib/supabase/use-auth";
import {UserRound,Heart,ShieldCheck,LockKeyhole,SlidersHorizontal} from "lucide-react";
import {AuthorProfile} from "@/components/community/author-profile";
import {WishList} from "@/components/catalog/wishlist-list";
import {SecurityCenterPage} from "@/components/security/security-center-ui";
import {VisualSettings} from "@/components/profile/visual-settings";
import {PrivacyDashboard} from "@/components/security/privacy-dashboard";
type SectionId="perfil"|"desejos"|"seguranca"|"privacidade"|"interface";
const sections=[
 {id:"perfil" as const,title:"Meu perfil",Icon:UserRound,summary:"Identidade, publicações e informações públicas"},
 {id:"desejos" as const,title:"Desejos",Icon:Heart,summary:"Lançamentos que você acompanha"},
 {id:"seguranca" as const,title:"Segurança",Icon:ShieldCheck,summary:"Restrições, recursos e proteção"},
 {id:"interface" as const,title:"Interface",Icon:SlidersHorizontal,summary:"Animações e volume de feedback"},
 {id:"privacidade" as const,title:"Privacidade",Icon:LockKeyhole,summary:"Preferências e direitos sobre dados"}
];
export function AccountHub(){
 const router=useRouter(),params=useSearchParams(),{user,loading}=useAuthUser();
 const selected=sections.find(s=>s.id===params.get("tab"))?.id??"perfil";
 function select(id:SectionId){router.replace(id==="perfil"?"/perfil":"/perfil?tab="+id,{scroll:false});}
 return <section className="account-hub">
  <div className="account-hub-heading"><span className="eyebrow">ÁREA PESSOAL</span><h1>Meu perfil</h1><p>Seu espaço para publicações, interesses, segurança e controle de dados.</p></div>
  {loading?<p>Verificando sessão…</p>:!user?<div className="catalog-empty"><strong>Entre para acessar seu perfil</strong><p>Utilize o botão de acesso no cabeçalho.</p><Link href="/catalogo">Explorar catálogo</Link></div>:<>
   <p className="account-hub-identity">{user.email}</p>
   <div className="account-hub-layout"><nav className="account-hub-sections" aria-label="Seções do perfil">{sections.map(({id,title,Icon,summary})=><button type="button" key={id} onClick={()=>select(id)} aria-current={selected===id?"page":undefined} className={"account-section-option "+(selected===id?"selected":"")}><Icon size={21}/><strong>{title}</strong><small>{summary}</small></button>)}</nav>
   <div className="account-hub-content" aria-live="polite">{selected==="perfil"?<AuthorProfile username="me"/>:selected==="desejos"?<section><h2>Lista de desejos</h2><WishList/></section>:selected==="seguranca"?<SecurityCenterPage/>:selected==="interface"?<VisualSettings/>:<PrivacyDashboard/>}</div></div>
  </>}
 </section>;
}
