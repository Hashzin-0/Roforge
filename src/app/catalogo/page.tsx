import {CatalogStudio} from "@/components/catalog/catalog-studio";
import Link from "next/link";
import {Plug} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {CatalogShelf} from "@/components/catalog/catalog-shelf";
import {catalogShelfKinds} from "@/lib/catalog-shelf-pagination";
import {catalogShelfInfo,getCatalogShelfPage} from "@/lib/catalog-shelves";
export const metadata={title:"Catálogo — Roforge",description:"Biblioteca navegável em carrosséis de Skills, agentes, MCPs, APIs, Vaults e Assets do Roforge."};
export default async function CatalogPage(){
 const groups=await Promise.all(catalogShelfKinds.map(async kind=>({
  kind,...catalogShelfInfo[kind],page:await getCatalogShelfPage(kind,0)
 })));
 return <main className="site-shell"><CatalogStudio groups={groups.map(g=>({kind:g.kind,title:g.title,description:g.description,total:g.page.total,preview:g.page.items[0],href:g.href}))}/>
  <CatalogNav/>
  <div className="catalog-resource-shelves">{groups.map(group=><div key={group.kind} id={"colecao-"+group.kind} className="catalog-collection"><CatalogShelf kind={group.kind} title={group.title} description={group.description} href={group.href} initial={group.page}/></div>)}
   <Link className="catalog-coming-soon" href="/catalogo/plugin"><Plug size={20}/><span><strong>Plugins</strong><small>Integrações Roblox e publicações da comunidade</small></span></Link>
  </div>
  <div className="catalog-origin-explainer"><span><i className="origin-dot origin-dot-own"/>Próprias <small>Roforge</small></span><span><i className="origin-dot origin-dot-external"/>Externas <small>Terceiros</small></span><span><i className="origin-dot origin-dot-partner"/>Parceiros <small>Com autoria e crédito</small></span></div>
  <footer className="site-footer"><span>ROFORGE / CATÁLOGO</span><span>Origem e autoria identificadas em cada recurso</span><Link href="/">Início</Link></footer>
 </main>;
}

