import {SiteHeader} from "@/components/site-header";
import {WishList} from "@/components/catalog/wishlist-list";
export const metadata={title:"Minha lista de desejos — Roforge"};
export default function Page(){return <main className="site-shell"><SiteHeader active="catalogo"/><section className="community-section"><h1>Lista de desejos</h1><p>Recursos ainda não lançados que você deseja acompanhar.</p><WishList/></section></main>;}
