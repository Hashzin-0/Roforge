import Link from "next/link";
import {SiteHeader} from "@/components/site-header";
import {POLICIES,LEGAL_VERSION} from "@/lib/legal/policies";
export const metadata={title:"Políticas e regras — Roforge"};
export default function Page(){return <main className="site-shell"><SiteHeader active="catalogo"/>
 <section className="community-section legal-page"><h1>Políticas, privacidade e regras</h1><p>Versão: {LEGAL_VERSION}. Documentos informativos da plataforma, sujeitos à legislação aplicável.</p>
 <div className="legal-grid">{POLICIES.map(x=><article className="community-card" key={x.slug}><h2><Link href={"/legal/"+x.slug}>{x.title}</Link></h2><p>{x.summary}</p></article>)}</div>
 <p>Você pode gerenciar preferências e solicitar a exclusão de conta em <Link href="/configuracoes/privacidade">Privacidade e dados</Link>.</p></section></main>;}
