import Link from "next/link";
import {notFound} from "next/navigation";
import {SiteHeader} from "@/components/site-header";
import {getPolicy,POLICIES,LEGAL_VERSION} from "@/lib/legal/policies";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export async function generateStaticParams(){return POLICIES.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const x=getPolicy(slug);return {title:x?x.title+" — Roforge":"Política não encontrada"};}
export default async function Page({params}:Props){const {slug}=await params;const p=getPolicy(slug);if(!p)notFound();
 return <main className="site-shell"><SiteHeader active="catalogo"/><article className="community-section legal-page">
 <p><Link href="/legal">Políticas e regras</Link> / {p.title}</p><h1>{p.title}</h1><p>{p.summary}</p><small>Versão {LEGAL_VERSION}</small>
 {p.sections.map(s=><section key={s.heading} className="legal-section"><h2>{s.heading}</h2>{s.paragraphs.map((para,i)=><p key={i}>{para}</p>)}</section>)}
 <section className="legal-section"><h2>Fundamentos normativos</h2><p>Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018), Marco Civil da Internet (Lei nº 12.965/2014), Código de Defesa do Consumidor (Lei nº 8.078/1990) e orientações da Autoridade Nacional de Proteção de Dados, conforme aplicáveis.</p>
 <p><a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noreferrer">Lei Geral de Proteção de Dados</a> · <a href="https://www.gov.br/anpd/pt-br/" target="_blank" rel="noreferrer">ANPD</a></p></section>
 <p><Link href="/configuracoes/privacidade">Gerenciar meus dados e solicitações</Link></p>
 <p><Link href="/legal">Voltar a todas as políticas</Link></p></article></main>;}
