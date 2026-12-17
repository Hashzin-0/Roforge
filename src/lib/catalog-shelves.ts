import {getCatalogIndex} from "./catalog";
import {getDirectiveIndex} from "./directives";
import {getJailbreakIndex} from "./jailbreaks";
import {getAssetIndexPage,getVaultIndex} from "./resource-catalog";
import {CATALOG_SHELF_PAGE_SIZE,sliceCatalogShelf,type CatalogShelfKind} from "./catalog-shelf-pagination";

export const catalogShelfInfo:Record<CatalogShelfKind,{title:string;description:string;href:string}> = {
  skills:{title:"Skills",description:"Fluxos de desenvolvimento e engenharia Roblox.",href:"/catalogo/skill"},
  agents:{title:"Agents",description:"Agentes especializados para diferentes trabalhos.",href:"/catalogo/agent"},
  mcps:{title:"MCPs",description:"Ferramentas integradas pelo Model Context Protocol.",href:"/catalogo/mcp"},
  apis:{title:"APIs",description:"Contratos e referências para integrações.",href:"/catalogo/api"},
  directives:{title:"Diretrizes",description:"Instruções gerais e de projetos.",href:"/catalogo/diretriz"},
  vaults:{title:"Vaults",description:"Acervos de conhecimento e arquivos com procedência.",href:"/catalogo/vault"},
  assets:{title:"Assets",description:"Recursos 2D, 3D e mídia para experiências Roblox.",href:"/catalogo/assets"},
  jailbreaks:{title:"Jailbreaks",description:"Pesquisa sobre ameaças, testes e defesas.",href:"/catalogo/jailbreak"}
};

export async function getCatalogShelfPage(kind:CatalogShelfKind,offset:number) {
  switch(kind) {
    case "skills":
    case "agents":
    case "mcps":
    case "apis": {
      const type = {skills:"skill",agents:"agent",mcps:"mcp",apis:"api"} as const;
      const records = await getCatalogIndex(type[kind]);
      return sliceCatalogShelf(records,offset,x=>({
        href:catalogShelfInfo[kind].href + (kind==="agents"||kind==="mcps" ? "?item=" : "/") + encodeURIComponent(x.slug),
        title:x.title,description:x.description,category:x.category,origin:x.origin,author:x.author,authorUrl:x.authorUrl,availability:x.availability??"available"
      }));
    }
    case "directives":
      return sliceCatalogShelf(await getDirectiveIndex(),offset,x=>({href:"/catalogo/diretriz/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.scope,origin:x.origin,author:x.author,authorUrl:x.authorUrl,availability:"available"}));
    case "vaults":
      return sliceCatalogShelf(await getVaultIndex(),offset,x=>({href:"/catalogo/vault/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.version,origin:x.origin,author:x.author,authorUrl:x.authorUrl,availability:x.availability??"available"}));
    case "assets": {
      const {items,total}=await getAssetIndexPage(offset,CATALOG_SHELF_PAGE_SIZE);
      if(offset>total)throw new RangeError("Offset inválido");
      const page=sliceCatalogShelf(items,0,x=>({href:"/catalogo/assets/"+encodeURIComponent(x.categories[0])+"/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.format,origin:x.origin,author:x.author,authorUrl:x.authorUrl,availability:x.availability??"available"}));
      const end=offset+items.length;
      return {...page,total,nextOffset:end<total?end:null};
    }
    case "jailbreaks":
      return sliceCatalogShelf(getJailbreakIndex(),offset,x=>({href:"/catalogo/jailbreak/"+encodeURIComponent(x.slug),title:x.title,description:x.description,category:x.category,origin:x.origin,author:x.author,availability:"available"}));
  }
}
