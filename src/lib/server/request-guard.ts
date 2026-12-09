import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
export type JsonReadResult = { ok:true; data:unknown } | { ok:false; response:NextResponse };
export async function readBoundedJson(request:Request,maxBytes:number):Promise<JsonReadResult>{
 const contentType=request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
 if(contentType!=="application/json")return {ok:false,response:NextResponse.json({error:{code:"UNSUPPORTED_MEDIA_TYPE",message:"Envie application/json."}},{status:415})};
 const declared=Number(request.headers.get("content-length")??"0");
 if(Number.isFinite(declared)&&declared>maxBytes)return {ok:false,response:NextResponse.json({error:{code:"PAYLOAD_TOO_LARGE",message:"Corpo excede o limite permitido."}},{status:413})};
 const reader=request.body?.getReader();if(!reader)return {ok:false,response:NextResponse.json({error:{code:"INVALID_JSON",message:"Corpo JSON ausente."}},{status:400})};
 const chunks:Uint8Array[]=[];let total=0;
 try{
  while(true){const part=await reader.read();if(part.done)break;total+=part.value.byteLength;if(total>maxBytes){await reader.cancel();return {ok:false,response:NextResponse.json({error:{code:"PAYLOAD_TOO_LARGE",message:"Corpo excede o limite permitido."}},{status:413})};}chunks.push(part.value);}
  const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  const raw=new TextDecoder("utf-8",{fatal:true}).decode(bytes);return {ok:true,data:JSON.parse(raw) as unknown};
 }catch{return {ok:false,response:NextResponse.json({error:{code:"INVALID_JSON",message:"Corpo JSON inválido ou codificação inválida."}},{status:400})};}
}
export function getRateLimitKey(request:Request):string{
 // The reverse proxy must overwrite these headers; direct client-provided values are not trustworthy.
 return (request.headers.get("x-real-ip")?.trim()||request.headers.get("cf-connecting-ip")?.trim()||"unknown").slice(0,64);
}
export function safeApiError(error:unknown,fallbackCode:string,fallbackMessage:string){
 const e=error as {statusCode?:number;audit?:unknown;conversionWarnings?:unknown}|null;
 const status=e?.statusCode===409||e?.statusCode===415||e?.statusCode===422?e.statusCode:400;
 const code=status===422?"AUDIT_BLOCKED":status===415?"UNSUPPORTED_FILE_TYPE":status===409?"REVIEW_OR_APPROVAL_REQUIRED":fallbackCode;
 const message=status===422?"Pacote bloqueado pelas verificações de segurança.":status===415?"Tipo de arquivo não suportado ou não inspecionável.":status===409?"Revisão e aprovação explícita necessárias.":fallbackMessage;
 return NextResponse.json({error:{code,message},...(e?.audit?{audit:e.audit}:{}),...(e?.conversionWarnings?{conversionWarnings:e.conversionWarnings}:{})},{status});
}
export function requireApiKey(request:Request):NextResponse|null{
 const configured=(process.env.ROFORGE_API_KEYS??"").split(",").map(value=>value.trim()).filter(Boolean);
 if(!configured.length||configured.some(value=>value.length<32||value.length>256||!/^[A-Za-z0-9._~-]+$/.test(value))){
  return NextResponse.json({error:{code:"API_AUTH_NOT_CONFIGURED",message:"A API não está habilitada: configure chaves de acesso fortes no servidor."}},{status:503,headers:{"Cache-Control":"no-store"}});
 }
 const authorization=request.headers.get("authorization")??"";
 const match=authorization.match(/^Bearer ([A-Za-z0-9._~-]{32,256})$/);
 if(!match)return NextResponse.json({error:{code:"UNAUTHORIZED",message:"Chave de API ausente ou inválida."}},{status:401,headers:{"WWW-Authenticate":"Bearer","Cache-Control":"no-store"}});
 const supplied=Buffer.from(match[1]);
 let valid=false;
 for(const expected of configured){const candidate=Buffer.from(expected);if(candidate.length===supplied.length){const matches=timingSafeEqual(candidate,supplied);valid=matches||valid;}}
 if(!valid)return NextResponse.json({error:{code:"UNAUTHORIZED",message:"Chave de API ausente ou inválida."}},{status:401,headers:{"WWW-Authenticate":"Bearer","Cache-Control":"no-store"}});
 return null;
}

export function containsUnscannedImage(value:unknown):boolean{
 if(Array.isArray(value))return value.some(containsUnscannedImage);
 if(!value||typeof value!=="object")return false;
 const record=value as Record<string,unknown>;
 if(Object.prototype.hasOwnProperty.call(record,"uploadedImage"))return true;
 return Object.values(record).some(containsUnscannedImage);
}
