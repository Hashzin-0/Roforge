import {describe,expect,it} from "vitest";
import {NextRequest} from "next/server";
import {GET} from "./route";
describe("GET /api/v1/directives",()=>{
 it("is publicly accessible without a key",async()=>{
  const response=await GET(new NextRequest("http://localhost/api/v1/directives"));
  expect(response.status).toBe(200);
 });
 it("returns filtered metadata without bearer token",async()=>{
  const response=await GET(new NextRequest("http://localhost/api/v1/directives?scope=geral"));
  expect(response.status).toBe(200);
  const body=await response.json();
  expect(body.data).toHaveLength(3);
  expect(body.data[0].scope).toBe("geral");
  expect(body.data[0].authorUrl).toContain("github.com");
  expect(body.data[0]).not.toHaveProperty("content");
 });
 it("rejects unknown or duplicated filters",async()=>{
  for(const suffix of ["?origin=invalid","?q=x&q=y","?other=true"]){
   const response=await GET(new NextRequest("http://localhost/api/v1/directives"+suffix));
   expect(response.status).toBe(400);
  }
 });
});
