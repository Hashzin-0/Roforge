import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {installCapability} from "@/lib/capabilities/converter";
import {checkRateLimit} from "@/lib/server/rate-limit";
const F=z.object({path:z.string().min(1).max(300),content:z.string().max(250000)}).strict();
const S=z.object({
 name:z.string().min(1).max(64).optional(),
 description:z.string().min(1).max(1024).optional(),
 artifactType:z.enum(["skill","agent","plugin"]).default("skill"),
 ide:z.enum(["codex","claude-code","vscode-copilot","gemini-cli","opencode"]).optional(),
 scope:z.enum(["project","user"]).default("project"),
 files:z.array(F).min(1).max(80),
 approveReviewFindings:z.boolean().optional().default(false),
 approveMetadataLoss:z.boolean().optional().default(false)
}).strict();
export async function POST(request:NextRequest){
 const key=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";
 if(!checkRateLimit("capability-install:"+key,12,60000).allowed)return NextResponse.json({error:{code:"RATE_LIMITED"}},{status:429});
 try{
  const parsed=S.safeParse(await request.json());
  if(!parsed.success)return NextResponse.json({error:{code:"INVALID_INPUT",issues:parsed.error.issues}},{status:400});
  return NextResponse.json(installCapability(parsed.data));
 }catch(error){
  const e=error as Error&{statusCode?:number;audit?:unknown;conversionWarnings?:unknown};
  const status=e.statusCode??400;
  return NextResponse.json({error:{code:status===422?"AUDIT_BLOCKED":status===409?"REVIEW_OR_METADATA_APPROVAL_REQUIRED":"INSTALL_FAILED",message:e.message},audit:e.audit,conversionWarnings:e.conversionWarnings},{status});
 }
}
