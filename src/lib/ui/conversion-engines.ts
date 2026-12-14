import { z } from "zod";
import {
  UiDocumentSchema, UiSpatial3DSchema,
  type UiDocument, type UiNode, type UiMotionAction
} from "./schema";
import { DEFAULT_SPATIAL3D, surfaceDimensions } from "./editor3d";
import { getComponentProperties } from "@/lib/registry/components";

const viewportSchema=z.object({
  width:z.number().int().min(320).max(4096),
  height:z.number().int().min(240).max(4096)
}).strict();

export const DimensionalConversionSchema=z.object({
  document:UiDocumentSchema,
  target:z.enum(["2d","3d"]),
  viewport:viewportSchema.default({width:1920,height:1080}),
  spatial3d:UiSpatial3DSchema.optional(),
  flattenParts:z.boolean().default(false)
}).strict();

const mappingSchema=z.record(
  z.string().min(1).max(100),
  z.string().min(1).max(100)
).refine(map=>Object.keys(map).length<=250,{message:"Máximo de 250 mapeamentos."});

export const StyleTransferSchema=z.object({
  source:UiDocumentSchema,
  destination:UiDocumentSchema,
  mapping:mappingSchema.default({}),
  strict:z.boolean().default(false),
  includeDecorators:z.boolean().default(true)
}).strict();

export const MotionTransferSchema=z.object({
  source:UiDocumentSchema,
  destination:UiDocumentSchema,
  mapping:mappingSchema.default({}),
  strict:z.boolean().default(false),
  mode:z.enum(["replace-mapped","append"]).default("replace-mapped")
}).strict();

export class UiConversionError extends Error {
  constructor(message:string,public readonly code="CONVERSION_FAILED"){super(message);}
}

type Result={data:UiDocument;meta:{engine:string;preserved:string[];warnings:string[];[key:string]:unknown}};
type TypedDimension={type:"UDim2";x:{scale:number;offset:number};y:{scale:number;offset:number}};
function isDimension(v:unknown):v is TypedDimension{
  if(!v||typeof v!=="object")return false;
  const p=v as Record<string,unknown>;
  return p.type==="UDim2"&&p.x!==null&&p.y!==null&&typeof p.x==="object"&&typeof p.y==="object";
}
function scaleUd2(value:TypedDimension,sx:number,sy:number):TypedDimension{
  return {type:"UDim2",
    x:{scale:value.x.scale,offset:Math.round(value.x.offset*sx*1000)/1000},
    y:{scale:value.y.scale,offset:Math.round(value.y.offset*sy*1000)/1000}};
}
function scaleResponsive(doc:UiDocument,sx:number,sy:number){
  if(!doc.responsive)return;
  doc.responsive=doc.responsive.map(rule=>({
    ...rule,minWidth:Math.max(0,Math.min(8192,Math.round(rule.minWidth*sx))),
    maxWidth:Math.max(1,Math.min(8192,Math.round(rule.maxWidth*sx))),
    properties:{...rule.properties,
      ...(rule.properties.Position?{Position:scaleUd2(rule.properties.Position,sx,sy)}:{}),
      ...(rule.properties.Size?{Size:scaleUd2(rule.properties.Size,sx,sy)}:{})
    }
  }));
}
function scaleNode(node:UiNode,sx:number,sy:number):UiNode{
  const result:UiNode={...node,properties:{...node.properties},children:node.children.map(child=>scaleNode(child,sx,sy))};
  // Roblox scale is parent-relative; only absolute offsets change in pixel density conversion.
  for(const key of ["Position","Size","CanvasSize","CellSize","CellPadding"]){
    const value=node.properties[key];
    if(isDimension(value)){
      result.properties[key]=scaleUd2(value,sx,sy);
    }
  }
  return result;
}

export function convertDimensional(raw:unknown):Result{
  const {document,target,viewport,spatial3d,flattenParts}=DimensionalConversionSchema.parse(raw);
  const isSpatial=Boolean(document.spatial3d);
  if((target==="3d")===isSpatial)throw new UiConversionError(
    "O documento já pertence à dimensão solicitada.","SAME_DIMENSION");
  const warnings:string[]=[];
  const output:UiDocument=structuredClone(document);
  if(target==="3d"){
    const spatial=spatial3d??structuredClone(DEFAULT_SPATIAL3D);
    const validated=UiSpatial3DSchema.parse(spatial);
    const surface=surfaceDimensions(validated);
    output.root=scaleNode(output.root,surface.width/viewport.width,surface.height/viewport.height);
    scaleResponsive(output,surface.width/viewport.width,surface.height/viewport.height);
    output.spatial3d=validated;
    if(output.spatialParts?.length)throw new UiConversionError("Documento 2D não pode conter Parts secundárias.","INVALID_SOURCE");
  }else{
    const original=document.spatial3d!;
    if(spatial3d)throw new UiConversionError("spatial3d só é aceito ao converter para 3D.","UNEXPECTED_SPATIAL");
    if(document.spatialParts?.length&&!flattenParts)
      throw new UiConversionError("Documento possui Parts secundárias. Use flattenParts=true para achatar explicitamente.","SPATIAL_PARTS_REQUIRE_FLATTEN");
    const surface=surfaceDimensions(original);
    output.root=scaleNode(output.root,viewport.width/surface.width,viewport.height/surface.height);
    scaleResponsive(output,viewport.width/surface.width,viewport.height/surface.height);
    if(document.spatialParts?.length){
      const additions:UiNode[]=[];
      for(const part of document.spatialParts){
        const bounds=surfaceDimensions({...part,partName:part.name});
        for(const node of part.nodes)additions.push(scaleNode(node,viewport.width/bounds.width,viewport.height/bounds.height));
      }
      output.root.children=[...output.root.children,...additions];
      warnings.push("Parts secundárias foram achatadas em ScreenGui; posições, faces e profundidades 3D não são representáveis em 2D.");
    }
    delete output.spatial3d;
    delete output.spatialParts;
    // Gameplay camera is spatial context; do not silently retain 3D parallax in 2D.
    if(output.gameplayCamera){
      delete output.gameplayCamera;
      warnings.push("Configuração de câmera 3D removida; nenhuma animação de UI foi alterada.");
    }
  }
  const validated=UiDocumentSchema.parse(output);
  return {data:validated,meta:{
    engine:"dimensional-conversion",source:isSpatial?"3d":"2d",target,
    preserved:["node ids","hierarchy","relative scale","motion","responsive","interactions","tokens","component definitions"],
    viewport,warnings
  }};
}

type Entry={node:UiNode;path:string};
function indexNodes(document:UiDocument):Map<string,Entry>{
  const items=new Map<string,Entry>();
  const add=(node:UiNode,path:string)=>{
    items.set(node.id,{node,path});
    for(const [idx,child] of node.children.entries())add(child,path+"/"+child.name+"#"+idx);
  };
  add(document.root,"root");
  for(const [idx,part] of (document.spatialParts??[]).entries())
    for(const [n,node] of part.nodes.entries())add(node,"spatialpart#"+idx+"/"+node.name+"#"+n);
  return items;
}
function matchNodes(source:UiDocument,destination:UiDocument,map:Record<string,string>,strict:boolean){
  const sources=indexNodes(source),destinations=indexNodes(destination);
  const paths=new Map<string,string>();
  for(const [id,entry] of destinations)paths.set(entry.path,id);
  const matches=new Map<string,string>();
  const used=new Set<string>();
  const unmatched:string[]=[];
  for(const from of Object.keys(map)){
    if(!sources.has(from)||!destinations.has(map[from]))
      throw new UiConversionError("Mapeamento inexistente: "+from+" → "+map[from],"INVALID_MAPPING");
  }
  const resolve=(id:string)=>{
    if(map[id])return map[id];
    if(destinations.has(id))return id;
    return paths.get(sources.get(id)?.path??"");
  };
  // Fail on ambiguous aliases rather than overwriting two source nodes into one destination.
  for(const [id,entry] of sources){
    if(entry.node.className==="ScreenGui"||DECORATORS.has(entry.node.className))continue;
    const to=resolve(id);
    if(!to||!destinations.has(to)){unmatched.push(id);continue;}
    if(used.has(to))throw new UiConversionError("Vários nós de origem apontam para "+to,"AMBIGUOUS_MAPPING");
    used.add(to);matches.set(id,to);
  }
  if(strict&&unmatched.length)throw new UiConversionError("Nós não mapeados: "+unmatched.slice(0,10).join(", "),"UNMAPPED_NODES");
  return {sources,destinations,matches,unmatched};
}

const STYLE=new Set([
  "BackgroundColor3","BackgroundTransparency","BorderColor3","BorderSizePixel","BorderMode",
  "TextColor3","TextTransparency","TextStrokeColor3","TextStrokeTransparency","TextSize","TextScaled",
  "Font","FontFace","TextXAlignment","TextYAlignment","TextWrapped",
  "ImageColor3","ImageTransparency","ResampleMode",
  "PlaceholderColor3","ScrollBarImageColor3","ScrollBarImageTransparency",
  "ScrollBarThickness","ScrollBarInset","VerticalScrollBarPosition"
]);
const DECORATORS=new Set(["UICorner","UIStroke","UIGradient"]);
function allNodeIds(document:UiDocument){
  const ids=new Set<string>(indexNodes(document).keys());
  for(const definition of document.componentDefinitions??[])
    for(const variant of definition.variants)
      for(const id of indexSingle(variant.root).keys())ids.add(id);
  return ids;
}
function indexSingle(root:UiNode){
  const ids=new Map<string,UiNode>();
  const visit=(node:UiNode)=>{ids.set(node.id,node);node.children.forEach(visit)};
  visit(root);return ids;
}
function transferDecorator(src:UiNode,dst:UiNode,usedIds:Set<string>,serial:{value:number}):UiNode{
  const copied:UiNode={...dst,properties:{...dst.properties},children:[...dst.children]};
  // Modify only decoration subtree: never copy destination scripts or application callbacks.
  for(const [name,value] of Object.entries(src.properties))copied.properties[name]=structuredClone(value);
  for(const child of src.children.filter(node=>DECORATORS.has(node.className))){
    const match=copied.children.find(c=>c.className===child.className);
    if(match)copied.children=copied.children.map(n=>n===match?transferDecorator(child,match,usedIds,serial):n);
    else {
      let id="";
      do{id="roforge-theme-"+serial.value++}while(usedIds.has(id));
      usedIds.add(id);
      const next:UiNode={id,className:child.className,name:child.name,properties:{},children:[]};
      copied.children=[...copied.children,transferDecorator(child,next,usedIds,serial)];
    }
  }
  return copied;
}
export function transferStyle(raw:unknown):Result{
  const {source,destination,mapping,strict,includeDecorators}=StyleTransferSchema.parse(raw);
  const result:UiDocument=structuredClone(destination);
  const {sources,matches,unmatched}=matchNodes(source,result,mapping,strict);
  const targets=indexNodes(result);
  const ids=allNodeIds(result),serial={value:1};
  let changed=0;
  for(const [sourceId,destId] of matches){
    const src=sources.get(sourceId)!.node,dst=targets.get(destId)!.node;
    if(DECORATORS.has(src.className)||DECORATORS.has(dst.className))continue;
    const available=new Set(getComponentProperties(dst.className).map(p=>p.name));
    const applied:string[]=[];
    for(const [key,value] of Object.entries(src.properties)){
      if(!STYLE.has(key)||!available.has(key))continue;
      dst.properties[key]=structuredClone(value);
      applied.push(key);
    }
    if(applied.length){
      const bindings=dst.editorData?.tokenBindings;
      if(bindings){
        const next={...bindings};
        for(const name of applied)delete next[name];
        dst.editorData={...dst.editorData,tokenBindings:next};
      }
    }
    if(includeDecorators){
      for(const deco of src.children.filter(c=>DECORATORS.has(c.className))){
        const old=dst.children.find(c=>c.className===deco.className);
        if(old)dst.children=dst.children.map(c=>c===old?transferDecorator(deco,old,ids,serial):c);
        else {
          let id="";
          do{id="roforge-theme-"+serial.value++}while(ids.has(id));
          ids.add(id);
          dst.children.push(transferDecorator(deco,{id,className:deco.className,name:deco.name,properties:{},children:[]},ids,serial));
        }
      }
    }
    if(applied.length||includeDecorators&&src.children.some(c=>DECORATORS.has(c.className)))changed++;
  }
  const validated=UiDocumentSchema.parse(result);
  return {data:validated,meta:{engine:"style-transfer",changedNodes:changed,matchedNodes:matches.size,
    preserved:["Position","Size","AnchorPoint","Rotation","ZIndex","LayoutOrder","motion","interactions","responsive","assets","content"],
    warnings:unmatched.length?["Nós de origem sem correspondência: "+unmatched.slice(0,15).join(", ")]:[]}};
}

export function transferMotion(raw:unknown):Result{
  const {source,destination,mapping,strict,mode}=MotionTransferSchema.parse(raw);
  const result:UiDocument=structuredClone(destination);
  const {matches,unmatched}=matchNodes(source,result,mapping,strict);
  const actions:UiMotionAction[]=[];
  const missingActions:string[]=[];
  for(const action of source.motion??[]){
    const targetId=matches.get(action.nodeId);
    if(!targetId){missingActions.push(action.nodeId);continue;}
    actions.push({...structuredClone(action),nodeId:targetId});
  }
  if(strict&&missingActions.length)throw new UiConversionError("Animações sem destino: "+missingActions.join(", "),"UNMAPPED_MOTION");
  const replaced=new Set(actions.map(x=>x.nodeId));
  const retained=mode==="append"?(result.motion??[]):(result.motion??[]).filter(action=>!replaced.has(action.nodeId));
  result.motion=[...retained,...actions];
  if(result.motion.length>250)throw new UiConversionError("O documento excedeu 250 animações.","MOTION_LIMIT");
  // Entire destination is retained except for its motion array.
  try{
    const validated=UiDocumentSchema.parse(result);
    return {data:validated,meta:{engine:"motion-transfer",mode,copiedActions:actions.length,
      preserved:["styles","layout","geometry","interactions","responsive","assets","tokens"],
      warnings:[...(unmatched.length?["Nós sem correspondente: "+unmatched.slice(0,15).join(", ")]:[]),
        ...(missingActions.length?["Animações sem destino ignoradas: "+missingActions.join(", ")]:[])]}};
  }catch(err){
    if(err instanceof z.ZodError)throw new UiConversionError(
      "Animação incompatível com a classe de destino: "+err.issues.map(i=>i.path.join(".")).slice(0,6).join(", "),
      "INCOMPATIBLE_MOTION");
    throw err;
  }
}
