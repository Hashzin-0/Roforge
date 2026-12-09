import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {detectPlatform} from "@/lib/capabilities/platforms";
import {checkRateLimit} from "@/lib/server/rate-limit";
const Schema=z.object({evidence:z.array(z.string().trim().min(1).max(500)).min(1).max(20)}).strict();
export async function POST(request:NextRequest){const key=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";if(!checkRateLimit("capability-detect:"+key,40,60000).allowed)return NextResponse.json({error:{code:"RATE_LIMITED"}},{status:429});try{const p=Schema.safeParse(await request.json());if(!p.success)return NextResponse.json({error:{code:"INVALID_INPUT",issues:p.error.issues}},{status:400});return NextResponse.json(detectPlatform(p.data.evidence));}catch{return NextResponse.json({error:{code:"INVALID_JSON"}},{status:400});}}
