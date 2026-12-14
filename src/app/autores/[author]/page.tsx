import Link from "next/link";
import {notFound} from "next/navigation";
import {SiteHero} from "@/components/site-hero";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {getCatalogIndex} from "@/lib/catalog";
import {getAssetIndex,getVaultIndex} from "@/lib/resource-catalog";

type Props={params:Promise<{author:string}>};

export default async function AuthorPage({params}:Props){
 const {author}=await params;
 const name=decodeURIComponent(author).trim();
 if(!name||name.length>100)notFound();
 const needle=name.toLocaleLowerCase("pt-BR");
 const [catalog,assets,vaults]=await Promise.all([getCatalogIndex(),getAssetIndex(),getVaultIndex()]);
 const resources=[
  ...catalog.filter(item=>item.author.toLocaleLowerCase("pt-BR")===needle).map(item=>({title:item.title,description:item.description,href:"/catalogo/"+item.kind+"/"+encodeURIComponent(item.slug),kind:item.kind})),
  ...assets.filter(item=>item.author.toLocaleLowerCase("pt-BR")===needle).map(item=>({title:item.title,description:item.description,href:"/catalogo/assets/"+item.categories[0]+"/"+encodeURIComponent(item.slug),kind:"asset"})),
  ...vaults.filter(item=>item.author.toLocaleLowerCase("pt-BR")===needle).map(item=>({title:item.title,description:item.description,href:"/catalogo/vault/"+encodeURIComponent(item.slug),kind:"vault"}))
 ].sort((a,b)=>a.title.localeCompare(b.title,"pt-BR"));
 return <main className="site-shell"><SiteHero eyebrow={<>ROFORGE / AUTORES</>} title={<>{name}</>} description={<>Recursos catalogados com autoria atribuída a {name}.</>}/><CatalogNav/><section className="catalog-browser"><div className="catalog-results-heading"><div><span className="eyebrow">RECURSOS DO AUTOR</span><h2>{resources.length} {resources.length===1?"recurso":"recursos"}</h2></div></div>{resources.length?<div className="catalog-grid">{resources.map(item=><Link className="catalog-card" key={item.href} href={item.href}><span className="catalog-card-kind">{item.kind.toUpperCase()}</span><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div>:<div className="catalog-empty"><strong>Nenhum recurso catalogado para este autor</strong><p>Publicações comunitárias associadas a uma conta aparecem no perfil da comunidade.</p><Link href="/catalogo">Explorar catálogo</Link></div>}</section></main>;
}
