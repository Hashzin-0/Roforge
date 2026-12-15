import {SiteHero} from "@/components/site-hero";
import Link from "next/link";
import {Layers3,Plug} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {ResourceCarousel} from "@/components/catalog/resource-carousel";
import {getCatalogIndex} from "@/lib/catalog";
import {getDirectiveIndex} from "@/lib/directives";
import {getJailbreakIndex} from "@/lib/jailbreaks";
import {getAssetIndex,getVaultIndex} from "@/lib/resource-catalog";
export const metadata={title:"Catálogo — Roforge",description:"Biblioteca navegável em carrosséis de Skills, agentes, MCPs, APIs, Vaults e Assets do Roforge."};
export default async function CatalogPage(){
 const [skills,agents,mcps,apis,directives,vaults,assets]=await Promise.all([getCatalogIndex("skill"),getCatalogIndex("agent"),getCatalogIndex("mcp"),getCatalogIndex("api"),getDirectiveIndex(),getVaultIndex(),getAssetIndex()]);
 const jailbreaks=getJailbreakIndex();
 const groups=[
  {title:"Skills",description:"Fluxos de desenvolvimento e engenharia Roblox.",href:"/catalogo/skill",items:skills.map(x=>({href:"/catalogo/skill/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.category,origin:x.origin}))},
  {title:"Agents",description:"Agentes especializados para diferentes trabalhos.",href:"/catalogo/agent",items:agents.map(x=>({href:"/catalogo/agent?item="+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.category,origin:x.origin}))},
  {title:"MCPs",description:"Ferramentas integradas pelo Model Context Protocol.",href:"/catalogo/mcp",items:mcps.map(x=>({href:"/catalogo/mcp?item="+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.category,origin:x.origin}))},
  {title:"APIs",description:"Contratos e referências para integrações.",href:"/catalogo/api",items:apis.map(x=>({href:"/catalogo/api/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.category,origin:x.origin}))},
  {title:"Diretrizes",description:"Instruções gerais e de projetos.",href:"/catalogo/diretriz",items:directives.map(x=>({href:"/catalogo/diretriz/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.scope,origin:x.origin}))},
  {title:"Vaults",description:"Acervos de conhecimento e arquivos com procedência.",href:"/catalogo/vault",items:vaults.map(x=>({href:"/catalogo/vault/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.version,origin:x.origin}))},
  {title:"Assets",description:"Recursos 2D, 3D e mídia para experiências Roblox.",href:"/catalogo/assets",items:assets.map(x=>({href:"/catalogo/assets/"+encodeURIComponent(x.categories[0])+"/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.format,origin:x.origin}))},
  {title:"Jailbreaks",description:"Pesquisa sobre ameaças, testes e defesas.",href:"/catalogo/jailbreak",items:jailbreaks.map(x=>({href:"/catalogo/jailbreak/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.category,origin:x.origin}))}
 ];
 const total=groups.reduce((sum,group)=>sum+group.items.length,0);
 return <main className="site-shell"><SiteHero variant="catalog" eyebrow={<><Layers3 size={14}/>BIBLIOTECA ROFORGE</>} title={<>Recursos para descobrir.<br/><span>Sem camadas de abas.</span></>} description="Explore diretamente cada coleção: deslize entre recursos, abra detalhes ou veja a categoria inteira." aside={<div className="catalog-hero-stats"><div><strong>{total}</strong><span>recursos catalogados</span></div><div><strong>{skills.length}</strong><span>Skills</span></div><div><strong>{agents.length}</strong><span>Agents</span></div><div><strong>{apis.length}</strong><span>APIs</span></div></div>}/>
  <CatalogNav/>
  <div className="catalog-resource-shelves">{groups.map(group=><ResourceCarousel key={group.href} title={group.title} description={group.description} viewAllHref={group.href} items={group.items}/>)}
   <Link className="catalog-coming-soon" href="/catalogo/plugin"><Plug size={20}/><span><strong>Plugins</strong><small>Integrações Roblox e publicações da comunidade</small></span></Link>
  </div>
  <div className="catalog-origin-explainer"><span><i className="origin-dot origin-dot-own"/>Próprias <small>Roforge</small></span><span><i className="origin-dot origin-dot-external"/>Externas <small>Terceiros</small></span><span><i className="origin-dot origin-dot-partner"/>Parceiros <small>Com autoria e crédito</small></span></div>
  <footer className="site-footer"><span>ROFORGE / CATÁLOGO</span><span>Origem e autoria identificadas em cada recurso</span><Link href="/">Início</Link></footer>
 </main>;
}
