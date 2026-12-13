import {notFound} from "next/navigation";
import {SiteHeader} from "@/components/site-header";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {AssetExplorer} from "@/components/catalog/asset-explorer";
import {getAssetIndex,assetCategories,type AssetCategory} from "@/lib/resource-catalog";
type Props={params:Promise<{category:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return assetCategories.map(item=>({category:item.slug}));}
export async function generateMetadata({params}:Props){const {category}=await params;const item=assetCategories.find(item=>item.slug===category);return {title:item?item.title+" — Assets Roforge":"Categoria desconhecida"};}
export default async function AssetCategoryPage({params}:Props){const {category}=await params;const entry=assetCategories.find(item=>item.slug===category);if(!entry)notFound();const items=await getAssetIndex(category as AssetCategory);return <main className="site-shell"><SiteHeader active="catalogo"/><section className="catalog-page-heading"><span className="eyebrow">BIBLIOTECA / ASSETS / {entry.slug.toUpperCase()}</span><h1>{entry.title}</h1><p>{entry.description}</p></section><CatalogNav active="assets"/><AssetExplorer items={items} selected={entry.slug}/><footer className="site-footer"><span>ROFORGE / ASSETS</span><span>{items.length} recursos</span></footer></main>;}
