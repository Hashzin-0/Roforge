import {Suspense} from "react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {AdaptiveCatalog} from "@/components/catalog/adaptive-catalog";
import {getCatalogIndex} from "@/lib/catalog";
export const dynamic="force-static";
export const dynamicParams=true;
export const revalidate=false;
type Props={params:Promise<{slug:string}>};
export const metadata={title:"Agente — Catálogo Roforge"};
export default async function Page({params}:Props){const {slug}=await params;const items=await getCatalogIndex("agent");return <main className="site-shell"><CatalogNav active="agent"/><Suspense fallback={<section className="adaptive-loading">Carregando detalhes…</section>}><AdaptiveCatalog kind="agent" items={items} initialSlug={slug}/></Suspense></main>;}
