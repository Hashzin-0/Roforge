import "./studio-home.css";
import {HomeCinema} from "@/components/home/home-cinema";
import {HomeShowcase} from "@/components/home/home-showcase";
import {AnnouncementCarousel} from "@/components/home/announcement-carousel";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";

export const dynamic="force-static";

const categories=[
 ["Skills","/catalogo/skill"],["Agentes","/catalogo/agent"],["MCPs","/catalogo/mcp"],
 ["APIs","/catalogo/api"],["Diretrizes","/catalogo/diretriz"],["Jailbreaks","/catalogo/jailbreak"],
 ["Vaults","/catalogo/vault"],["Assets","/catalogo/assets"],["Plugins","/catalogo/plugin"]
] as const;

export default function HomePage(){
 return <main className="site-shell home-studio">
  <HomeCinema/>
  <section className="home-category-strip" aria-label="Categorias do catálogo">
   <div><span className="eyebrow">EXPLORAR</span><strong>Biblioteca</strong></div>
   <nav aria-label="Categorias">{categories.map(([label,href])=><Link key={href} href={href}>{label}<ArrowUpRight size={13}/></Link>)}</nav>
  </section>
  <HomeShowcase/>
  <div className="home-announcements"><AnnouncementCarousel announcements={[{id:"news-default",title:"Novidades do Roforge",body:"Explore as ferramentas e a comunidade Roblox.",href:"/catalogo",priority:0}]}/></div>
  <footer className="site-footer"><strong>ROFORGE</strong><span>Roblox UI Forge · Projeto open source</span></footer>
 </main>;
}
