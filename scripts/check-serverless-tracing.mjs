import {readFileSync,existsSync,statSync} from "node:fs";
import {join,dirname} from "node:path";
import {strict as assert} from "node:assert";
const root=process.cwd();
const required={
 "vaults/catalog.json": ["/catalogo/vault/page","/catalogo/vault/[slug]/page","/api/v3/vaults/route","/api/v3/vaults/[slug]/route"],
 "vaults/doom/index.json": ["/catalogo/vault/page","/api/v3/vaults/route"],
 "vaults/vanta-v2-5/index.json": ["/catalogo/vault/[slug]/page","/api/v3/vaults/[slug]/files/route"],
 "assets/catalog.json": ["/catalogo/assets/page","/api/v4/assets/route"],
};
const server=join(root,".next/server");
const normalize=path=>path.replace(/^\/+/,"").replace(/\/$/,"");
const routeTraces=[
 ...Object.values(required).flat()
].map(route=>join(server,normalize(route)+".js.nft.json"));
const failures=[];
for(const [file,routes] of Object.entries(required)){
 assert(existsSync(join(root,file)), "Missing source: "+file);
 for(const route of routes){
  const nft=join(server,normalize(route)+".js.nft.json");
  if(!existsSync(nft)){failures.push("Missing trace "+nft);continue;}
  const trace=JSON.parse(readFileSync(nft,"utf8"));
  const located=(trace.files??[]).map(relative=>join(dirname(nft),relative));
  const found=located.some(path=>path===join(root,file));
  if(!found)failures.push(route+" does not trace "+file);
 }
}
if(failures.length){for(const issue of failures)console.error(issue);process.exitCode=1;}
else console.log("Serverless tracing: all mandatory Vault and Asset catalogs are included.");
