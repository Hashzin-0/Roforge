import Link from "next/link";
import {BookOpen,Braces,Bot,Cable} from "lucide-react";
import type {CatalogKind} from "@/lib/catalog";
const links:{kind:CatalogKind;href:string;label:string;icon:typeof BookOpen}[]=[{kind:"skill",href:"/catalogo/skill",label:"Skills",icon:BookOpen},{kind:"agent",href:"/catalogo/agent",label:"Agents",icon:Bot},{kind:"mcp",href:"/catalogo/mcp",label:"MCPs",icon:Cable},{kind:"api",href:"/catalogo/api",label:"APIs",icon:Braces}];
export function CatalogNav({active}:{active?:CatalogKind}){return <nav className="catalog-nav" aria-label="Categorias do catálogo">{links.map(({kind,href,label,icon:Icon})=><Link key={kind} href={href} className={active===kind?"active":""} aria-current={active===kind?"page":undefined}><Icon size={16}/>{label}</Link>)}</nav>;}