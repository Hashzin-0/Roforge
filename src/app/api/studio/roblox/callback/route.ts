import { NextRequest, NextResponse } from "next/server";
import { adminAssetsDb, completeRobloxAuth } from "@/lib/server/studio-assets";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest){
  const state=request.nextUrl.searchParams.get("state")??"";
  const code=request.nextUrl.searchParams.get("code")??"";
  if(!state||!code||request.nextUrl.searchParams.has("error"))return NextResponse.json({error:"ROBLOX_OAUTH_DENIED"},{status:400});
  try{
    await completeRobloxAuth(adminAssetsDb(),code,state);
    return NextResponse.redirect(new URL("/catalogo/plugin?roblox=connected",request.url),{headers:{"Cache-Control":"no-store"}});
  }catch{
    return NextResponse.json({error:"ROBLOX_OAUTH_FAILED",message:"Não foi possível finalizar a autorização Roblox."},{status:400,headers:{"Cache-Control":"no-store"}});
  }
}
