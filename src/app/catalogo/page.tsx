import {SiteHero} from "@/components/site-hero";
import Link from "next/link";
import {Layers3,Plug} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogShelf} from "@/components/catalog/catalog-shelf";
import {catalogShelfKinds} from "@/lib/catalog-shelf-pagination";
import {catalogShelfInfo,getCatalogShelfPage} from "@/lib/catalog-shelves";
export const metadata={title:"Catálogo — Roforge",description:"Biblioteca navegável em carrosséis de Skills, agentes, MCPs, APIs, Vaults e Assets do Roforge."};
export default async function CatalogPage(){
 const groups=await Promise.all(catalogShelfKinds.map(async kind=>({
  kind,...catalogShelfInfo[kind],page:await getCatalogShelfPage(kind,0)
 })));
 const total=groups.reduce((sum,group)=>sum+group.page.total,0);
 const count=(kind:typeof catalogShelfKinds[number])=>groups.find(group=>group.kind===kind)?.page.total??0;
 return <main className="site-shell"><SiteHero variant="catalog" eyebrow={<><Layers3 size={14}/>BIBLIOTECA ROFORGE</>} title={<>Recursos para descobrir.<br/><span>Sem camadas de abas.</span></>} description="Explore diretamente cada coleção: deslize entre recursos, abra detalhes ou veja a categoria inteira." aside={<div className="catalog-hero-stats"><div><strong>{total}</strong><span>recursos catalogados</span></div><div><strong>{count("skills")}</strong><span>Skills</span></div><div><strong>{count("agents")}</strong><span>Agents</span></div><div><strong>{count("apis")}</strong><span>APIs</span></div></div>}/>
  <CatalogNav/>
  <div className="catalog-resource-shelves">{groups.map(group=><CatalogShelf key={group.kind} kind={group.kind} title={group.title} description={group.description} href={group.href} initial={group.page}/>)}
   <Link className="catalog-coming-soon" href="/catalogo/plugin"><Plug size={20}/><span><strong>Plugins</strong><small>Integrações Roblox e publicações da comunidade</small></span></Link>
  </div>
  <div className="catalog-origin-explainer"><span><i className="origin-dot origin-dot-own"/>Próprias <small>Roforge</small></span><span><i className="origin-dot origin-dot-external"/>Externas <small>Terceiros</small></span><span><i className="origin-dot origin-dot-partner"/>Parceiros <small>Com autoria e crédito</small></span></div>
  <footer className="site-footer"><span>ROFORGE / CATÁLOGO</span><span>Origem e autoria identificadas em cada recurso</span><Link href="/">Início</Link></footer>
 </main>;
}

