import Link from "next/link";
import {Blocks,Gamepad2,Cuboid} from "lucide-react";
const tabs=[{id:"interfaces",label:"Interfaces",Icon:Blocks},{id:"editor",label:"Editor",Icon:Gamepad2},{id:"geracao",label:"Geração",Icon:Cuboid}] as const;
export function EngineModeTabs({active}:{active:"interfaces"|"editor"|"geracao"}){return <nav className="engine-mode-tabs" aria-label="Modos da Engine">{tabs.map(({id,label,Icon})=><Link key={id} href={"/engines?tab="+id} aria-current={active===id?"page":undefined} className={active===id?"selected":""}><Icon size={16}/>{label}</Link>)}</nav>;}
