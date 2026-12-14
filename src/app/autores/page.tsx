import Link from "next/link";
import {authorResources} from "@/lib/catalog-authors";
export default async function Authors(){
 const names=[...new Set((await authorResources()).map(x=>x.author))].sort();
 return <main className="site-shell"><h1>Autores do catálogo</h1><ul>{names.map(name=><li key={name}><Link href={"/autores/"+encodeURIComponent(name)}>{name}</Link></li>)}</ul></main>;
}
