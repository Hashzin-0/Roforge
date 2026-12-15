import {SiteHero} from "@/components/site-hero";
import Link from "next/link";
import {Box,SlidersHorizontal,ArrowRight} from "lucide-react";
import {enginePreviews} from "@/lib/resource-lifecycle";
import {availabilityLabel} from "@/lib/resource-lifecycle";
export const metadata={title:"Modos do Editor — Roforge",description:"Motores de criação, edição e geração do Roforge"};
export default function Page(){
 return <main className="site-shell">
 <SiteHero eyebrow={<>EDITOR ROFORGE</>} title={<>Editor e modos</>} description={<>Ferramentas de edição e geração organizadas dentro do Editor, incluindo os próximos módulos da plataforma.</>}></SiteHero>
 <div className="resource-grid">
  <Link className="resource-card" href="/editor"><div className="resource-card-heading"><SlidersHorizontal size={22}/></div><h2>Editor UI 2D / 3D</h2><p>Editor visual de interfaces Roblox, com exportação de código e painéis.</p><span className="resource-card-link">Abrir editor <ArrowRight size={15}/></span></Link>
  {Object.values(enginePreviews).map(e=><Link className="resource-card" key={e.slug} href={"/editor/modos/"+e.slug}>
   <div className="resource-card-heading"><Box size={22}/><span className="availability-tag">{availabilityLabel(e.availability)}</span></div>
   <h2>{e.title}</h2><p>{e.description}</p><span className="resource-card-link">Ver roadmap e detalhes <ArrowRight size={15}/></span>
  </Link>)}
 </div></main>;
}
