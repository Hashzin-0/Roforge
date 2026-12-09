import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {auditCapability} from "@/lib/capabilities/converter";
import {checkRateLimit} from "@/lib/server/rate-limit";
const Schema=z.object({files:z.array(z.object({path:z.string().min(1).max(300),content:z.string().max(250000)}).strict()).min(1).max(80)}).strict();
export async function POST(request:NextRequest){const key=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";if(!checkRateLimit("capability-audit:"+key,20,60000).allowed)return NextResponse.json({error:{code:"RATE_LIMITED"}},{status:429});try{const p=Schema.safeParse(await request.json());if(!p.success)return NextResponse.json({error:{code:"INVALID_INPUT",issues:p.error.issues}},{status:400});return NextResponse.json(auditCapability(p.data.files));}catch(e){return NextResponse.json({error:{code:"INVALID_PACKAGE",message:e instanceof Error?e.message:"Pacote inválido."}},{status:400});}}
