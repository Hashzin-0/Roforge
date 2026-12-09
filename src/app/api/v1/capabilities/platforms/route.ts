import { NextResponse } from "next/server";
import { PLATFORM_ADAPTERS } from "@/lib/capabilities/platforms";
export const dynamic="force-static";
export async function GET(){return NextResponse.json({data:PLATFORM_ADAPTERS.map(p=>({id:p.id,label:p.label,docsUrl:p.docsUrl,verifiedOn:p.verifiedOn,supportedArtifacts:[p.skill?"skill":null,p.agent?"agent":null].filter(Boolean),destinations:{skill:p.skill??null,agent:p.agent??null}})),meta:{count:PLATFORM_ADAPTERS.length,pluginsSupported:false}});}
