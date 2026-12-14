import {readFile} from "node:fs/promises";
import {join} from "node:path";
import Link from "next/link";
import {parse} from "yaml";
import type {CatalogItem} from "@/lib/catalog";

type Operation={
 summary?:string;
 description?:string;
 parameters?:unknown[];
 requestBody?:unknown;
 responses?:Record<string,unknown>;
 security?:unknown[];
};
type OpenApiDocument={
 servers?:Array<{url?:string}>;
 paths?:Record<string,Record<string,Operation|undefined>|undefined>;
};
export type LoadedApiContract={
 version:string;
 operation:Operation;
 specificationHref:string;
};

export async function loadApiContract(item:CatalogItem):Promise<LoadedApiContract|null>{
 if(item.origin!=="own"||!item.method||!item.endpoint)return null;
 const categoryPrefix="Roforge API ";
 const categoryVersion=item.category.startsWith(categoryPrefix)?item.category.slice(categoryPrefix.length).split("·")[0].trim():"";
 const pathParts=item.endpoint.split("/").filter(Boolean);
 const endpointVersion=pathParts[0]==="api"?pathParts[1]??"":"";
 const version=/^v[0-9]+(?:[.][0-9]+)?$/.test(endpointVersion)?endpointVersion:categoryVersion;
 if(!/^v[0-9]+(?:[.][0-9]+)?$/.test(version))return null;
 const source=await readFile(join(process.cwd(),"docs","api",version+".yaml"),"utf8");
 const document=parse(source) as OpenApiDocument;
 const rawServer=(document.servers??[]).map(entry=>entry.url).find((url):url is string=>!!url)??("/api/"+version);
 const server=rawServer.endsWith("/")?rawServer.slice(0,-1):rawServer;
 const relativePath=item.endpoint.startsWith(server+"/")?item.endpoint.slice(server.length):item.endpoint===server?"/":item.endpoint;
 const operation=document.paths?.[relativePath]?.[item.method.toLowerCase()];
 return operation?{version,operation,specificationHref:"/api/v0.5/docs/openapi/"+version}:null;
}

function JsonBlock({value}:{value:unknown}){
 return <pre className="api-contract-json"><code>{JSON.stringify(value,null,2)}</code></pre>;
}

export async function ApiContract({item}:{item:CatalogItem}){
 const contract=await loadApiContract(item);
 if(!contract)return null;
 const {operation,version,specificationHref}=contract;
 const parameters=operation.parameters??[];
 const responses=Object.entries(operation.responses??{});
 return <section className="detail-content api-contract">
  <div className="detail-content-heading"><div><span className="eyebrow">CONTRATO OPENAPI {version.toUpperCase()}</span><h2>Requisição e respostas</h2></div><Link href={specificationHref}>Especificação completa</Link></div>
  <p><strong>{item.method}</strong> <code>{item.endpoint}</code></p>
  {operation.summary&&<p>{operation.summary}</p>}
  {operation.description&&<p>{operation.description}</p>}
  <h3>Parâmetros</h3>
  {parameters.length?<JsonBlock value={parameters}/>:<p>Esta operação não declara parâmetros no contrato OpenAPI.</p>}
  <h3>Corpo da requisição</h3>
  {operation.requestBody?<JsonBlock value={operation.requestBody}/>:<p>Esta operação não declara corpo de requisição no contrato OpenAPI.</p>}
  <h3>Respostas documentadas</h3>
  {responses.length?<div className="api-contract-responses">{responses.map(([status,response])=><details key={status}><summary>HTTP {status}</summary><JsonBlock value={response}/></details>)}</div>:<p>O contrato OpenAPI ainda não declara respostas para esta operação.</p>}
  {operation.security&&<><h3>Autenticação declarada</h3><JsonBlock value={operation.security}/></>}
 </section>;
}
