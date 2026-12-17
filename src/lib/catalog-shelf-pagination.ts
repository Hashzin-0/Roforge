export const CATALOG_SHELF_PAGE_SIZE = 12;
export const catalogShelfKinds = ["skills","agents","mcps","apis","directives","vaults","assets","jailbreaks"] as const;
export type CatalogShelfKind = typeof catalogShelfKinds[number];
export type ShelfPreview = {href:string;title:string;description?:string;category?:string;origin?:string;author?:string;authorUrl?:string;availability?:"available"|"development"|"soon"};
export type ShelfPage = {items:ShelfPreview[];total:number;nextOffset:number|null};

/** Project only the requested page so the RSC payload stays bounded. */
export function sliceCatalogShelf<T>(records:readonly T[],offset:number,project:(record:T)=>ShelfPreview):ShelfPage {
  if (!Number.isSafeInteger(offset) || offset < 0 || offset > records.length) throw new RangeError("Offset inválido");
  const end = Math.min(offset + CATALOG_SHELF_PAGE_SIZE, records.length);
  return {items:records.slice(offset,end).map(project),total:records.length,nextOffset:end < records.length ? end : null};
}
