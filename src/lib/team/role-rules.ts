export const ROLES=["reviewer","moderator","admin","owner"] as const;
export type StaffRole=typeof ROLES[number];
export const roleRank=(role:string|null|undefined)=>role==="owner"?4:role==="admin"?3:role==="moderator"?2:role==="reviewer"?1:0;
export const isAbove=(actor:string|null,target:string|null)=>roleRank(actor)>roleRank(target);
export const canManageRole=(actor:StaffRole,target:string)=>roleRank(actor)>=3&&isAbove(actor,target)&&target!=="owner";
