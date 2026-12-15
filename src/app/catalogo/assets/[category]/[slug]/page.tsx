import {SiteHero} from "@/components/site-hero";
import {CatalogInfoPanel} from "@/components/catalog/catalog-info-panel";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import Link from "next/link";
import Image from "next/image";
import {ModelPreview} from "@/components/catalog/model-preview";
import {notFound} from "next/navigation";
import {Download,ArrowLeft,ExternalLink,Box} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";
import {getAssetEntry,assetCategories} from "@/lib/resource-catalog";
type Props={params:Promise<{category:string;slug:string}>};
export const dynamic="force-static";
export const dynamicParams=true;
export const revalidate=false;
export async function generateMetadata({params}:Props){const {slug}=await params;const item=await getAssetEntry(slug);return {title:item?item.title+" — Assets Roforge":"Asset não encontrado"};}
export default async function AssetDetail({params}:Props){
 const {category,slug}=await params;const item=await getAssetEntry(slug);if(!item||!assetCategories.some(entry=>entry.slug===category)||!item.categories.some(name=>name===category))notFound();
 return <main className="site-shell"><div className="detail-back"><Link href={"/catalogo/assets/"+category}><ArrowLeft size={15}/>Voltar à categoria</Link><span>{category.toUpperCase()}</span></div><CatalogNav active="assets"/><SiteHero variant="detail" eyebrow={<>ASSET / {item.origin.toUpperCase()}</>} title={<>{item.title}</>} description={<>{item.description}</>} aside={<CatalogInfoPanel entries={[{label:"Autor",value:item.authorUrl?<a href={item.authorUrl} target="_blank" rel="noopener noreferrer">{item.author} <ExternalLink size={13}/></a>:item.author},{label:"Formato",value:item.format},{label:"Licença",value:item.license}]}/>}><div className="detail-tags">{item.categories.map(entry=><span key={entry}>{entry.toUpperCase()}</span>)}<AvailabilityNotice availability={item.availability} resourceKey={"catalog:asset:"+slug}/></div></SiteHero>
 <section className="resource-section">{item.socialLinks?.length?<><h2>Redes e referências do autor</h2><div className="resource-actions">{item.socialLinks.map(social=><a key={social.url} className="button-secondary" href={social.url} target="_blank" rel="noopener noreferrer">{social.label} <ExternalLink size={15}/></a>)}</div></>:null}<h2>Pré-visualização</h2><div className="asset-preview">{item.previewUrl&&item.previewKind==="image"?<Image src={item.previewUrl} alt={item.title} width={960} height={540} unoptimized style={{width:"100%",height:"auto",objectFit:"contain"}}/>:item.previewUrl&&item.previewKind==="video"?<video controls preload="metadata" src={item.previewUrl}/>:item.previewUrl&&item.previewKind==="audio"?<audio controls preload="none" src={item.previewUrl}/>:item.previewUrl&&item.previewKind==="model"?<ModelPreview src={item.previewUrl} title={item.title}/>:<div className="asset-preview-fallback"><Box size={36}/><p>{"Pré-visualização local não disponível. Se houver download habilitado, baixe o arquivo original; caso contrário consulte a fonte."}</p></div>}</div><div className="resource-actions"><a className="button-secondary" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{item.previewKind==="none"?"Visualizar no site do autor":"Ver fonte"} <ExternalLink size={15}/></a>{item.availability==="available"&&item.downloadParts?.length?item.downloadParts.map((part,index)=><a className="button-secondary" key={part.url} href={"/api/v3.5/assets/"+slug+"/download?part="+(index+1)} download>{part.label} <Download size={15}/></a>):item.availability==="available"&&item.downloadUrl?<a className="button-secondary" href={"/api/v3.5/assets/"+slug+"/download"} download>Baixar arquivo <Download size={15}/></a>:null}</div></section><p><Link href={"/perfil/"+encodeURIComponent(item.author)}>Perfil de {item.author}</Link></p><CatalogResourceExtras resourceKey={"catalog:asset:"+slug} namespace="v3.5"/><footer className="site-footer"><Link href="/catalogo/assets">Todos os Assets</Link></footer></main>;
}
