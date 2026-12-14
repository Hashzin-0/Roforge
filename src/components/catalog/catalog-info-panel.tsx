import type {ReactNode} from "react";
import {Info} from "lucide-react";
export function CatalogInfoPanel({entries,note}:{entries:Array<{label:string;value:ReactNode}>;note?:ReactNode}){
 const rows=entries.filter(e=>e.value!==null&&e.value!==undefined&&e.value!=="");
 if(!rows.length&&!note)return null;
 return <details className="catalog-info-panel">
  <summary aria-label="Mostrar informações do recurso" title="Informações do recurso"><Info size={18}/><span>Informações</span></summary>
  <div className="catalog-info-bento">{rows.map(row=><div key={row.label} className="catalog-info-cell"><small>{row.label}</small><strong>{row.value}</strong></div>)}{note&&<p>{note}</p>}</div>
 </details>;
}
