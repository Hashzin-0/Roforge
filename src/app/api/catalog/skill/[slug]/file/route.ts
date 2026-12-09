import {getCatalogFile} from "@/lib/catalog";
type RouteContext={params:Promise<{slug:string}>};
export async function GET(request:Request,{params}:RouteContext){
 const {slug}=await params;const path=new URL(request.url).searchParams.get("path")??"SKILL.md";
 const file=await getCatalogFile("skill",slug,path);
 if(!file)return new Response("Arquivo não encontrado.",{status:404,headers:{"X-Content-Type-Options":"nosniff"}});
 return new Response(file.content,{headers:{"Content-Type":"text/markdown; charset=utf-8","Content-Disposition":`attachment; filename="${file.fileName.replace(/["\\r\\n]/g,"_")}"`,"X-Content-Type-Options":"nosniff","Cache-Control":"private, no-store"}});
}