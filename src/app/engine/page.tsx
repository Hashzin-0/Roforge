import {Suspense} from "react";
import VisualEditor from "@/components/editor/visual-editor";
import {SiteHeader} from "@/components/site-header";
import {EngineModePreview} from "@/components/engine/mode-preview";
import {EngineModeTabs} from "@/components/engine/mode-tabs";
import type {Metadata} from "next";
type EngineTab="interfaces"|"editor"|"geracao";
const map:Record<EngineTab,string>={interfaces:"",editor:"editor-jogo",geracao:"geracao-3d"};
type Props={searchParams:Promise<{tab?:string}>};
export async function generateMetadata({searchParams}:Props):Promise<Metadata>{const {tab}=await searchParams;return {title:(tab==="editor"?"Editor de jogos":tab==="geracao"?"Geração 3D":"Interfaces")+" — Engine Roforge"};}
export default async function EnginePage({searchParams}:Props){
 const {tab}=await searchParams;
 const selected:EngineTab=tab==="editor"||tab==="geracao"?tab:"interfaces";
 if(selected==="interfaces")return <div className="editor-route"><SiteHeader/><EngineModeTabs active={selected}/><VisualEditor/></div>;
 return <div className="engine-mode-route"><SiteHeader/><main className="site-shell engine-mode-page"><EngineModeTabs active={selected}/><Suspense fallback={<p>Carregando modo…</p>}><EngineModePreview slug={map[selected]}/></Suspense></main></div>;
}
