import {createHash} from "node:crypto";

/** Deterministic evidence intake. This does NOT authenticate execution or infer skill usage. */
export type EvidenceMedia={mediaType:string;content:string};
export type EvidenceAssessment={
 engine:"ree-local-precheck-1";
 decision:"manual_review"|"insufficient_evidence";
 signals:string[];
 files:{before:{sha256:string;bytes:number;mediaType:string};after:{sha256:string;bytes:number;mediaType:string}};
 verification:{file_integrity:"prechecked";skill_presence:"unverified";actual_usage:"unverified";causal_attribution:"unverified";human_review_required:true};
};
export function assessEvidencePair(before:EvidenceMedia,after:EvidenceMedia):EvidenceAssessment{
 const inspect=(media:EvidenceMedia)=>{
  const bytes=Buffer.from(media.content,"base64");
  return {sha256:createHash("sha256").update(bytes).digest("hex"),bytes:bytes.length,mediaType:media.mediaType};
 };
 const b=inspect(before),a=inspect(after);
 const identical=b.sha256===a.sha256;
 return {
  engine:"ree-local-precheck-1",
  decision:identical?"insufficient_evidence":"manual_review",
  signals:identical?["BEFORE_AFTER_IDENTICAL"]:["BEFORE_AFTER_BYTES_DIFFER"],
  files:{before:b,after:a},
  verification:{file_integrity:"prechecked",skill_presence:"unverified",actual_usage:"unverified",causal_attribution:"unverified",human_review_required:true}
 };
}
