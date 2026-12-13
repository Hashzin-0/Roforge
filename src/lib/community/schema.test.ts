import {describe,it,expect} from "vitest";
import {SubmissionInput,ReviewInput,RatingPoints,communityApproved,efficacyLabel,ProfileInput} from "./schema";
describe("community input security",()=>{
 const submission={kind:"skill",title:"Agent Roblox",slug:"agent-roblox",description:"Criação de interfaces Roblox demonstráveis.",files:[{path:"SKILL.md",content:"# Intro"}]};
 it("accepts safe textual submissions",()=>{expect(SubmissionInput.safeParse(submission).success).toBe(true);});
 it("rejects traversal and spoofing",()=>{
  expect(SubmissionInput.safeParse({...submission,files:[{path:"../escape.md",content:"x"}]}).success).toBe(false);
  expect(SubmissionInput.safeParse({...submission,status:"approved"}).success).toBe(false);
  expect(SubmissionInput.safeParse({...submission,files:[{path:"/etc/passwd",content:"x"}]}).success).toBe(false);
 });
 it("requires two pieces of proof for reviews",()=>{
  const review={submission_id:"d4b80bf8-9152-47ec-ad7f-a4ff35a7b722",rating:"good",task_description:"A interface deve funcionar no Roblox.",commentary:"O resultado funcionou parcialmente."};
  expect(ReviewInput.safeParse(review).success).toBe(false);
  expect(ReviewInput.safeParse({...review,before:{name:"before.png",mediaType:"image/png",content:"a".repeat(24)},after:{name:"after.mp4",mediaType:"video/mp4",content:"a".repeat(24)}}).success).toBe(true);
 });
 it("calculates quality independently of Hype",()=>{
  expect(RatingPoints.excellent).toBe(100);expect(RatingPoints.good).toBe(80);
  expect(RatingPoints.regular).toBe(50);expect(RatingPoints.bad).toBe(25);expect(RatingPoints.terrible).toBe(0);
  expect(communityApproved(80,5)).toBe(true);expect(communityApproved(99,4)).toBe(false);
  expect(communityApproved(79,500)).toBe(false);
  expect(efficacyLabel(80,5)).toBe("Excelente");expect(efficacyLabel(79,5)).toBe("Ruim");
  expect(efficacyLabel(0,0)).toBe("Não avaliado");
 });
 it("restricts public profile links and usernames",()=>{
  expect(ProfileInput.safeParse({username:"dev-roblox",links:[{label:"GitHub",url:"https://github.com"}]}).success).toBe(true);
  expect(ProfileInput.safeParse({username:"../admin"}).success).toBe(false);
  expect(ProfileInput.safeParse({links:[{label:"A",url:"javascript:alert(1)"}]}).success).toBe(false);
 });
});
