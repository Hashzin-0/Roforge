import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {GET as system} from "@/app/api/v0/route";
import {GET as users} from "@/app/api/v1/route";
import {GET as assets} from "@/app/api/v3.5/assets/route";
import {NextRequest} from "next/server";

describe("API domains and migration",()=>{
 it("separates system from user root",async()=>{
  expect((await (await system()).json()).data.domain).toBe("system");
  expect((await (await users()).json()).data.domain).toBe("users");
 });
 it("has official V0, V0.5, V1, V3.5 OpenAPI contracts",()=>{
  const root=process.cwd();
  const v0=readFileSync(join(root,"docs/api/v0.yaml"),"utf8");
  const v1=readFileSync(join(root,"docs/api/v1.yaml"),"utf8");
  expect(v0).toContain("  /capabilities/audit:");
  expect(v1).toContain("  /community/profiles/me:");
  expect(v1).not.toContain("  /config:");
  expect(readFileSync(join(root,"docs/api/v0.5.yaml"),"utf8")).toContain("  - url: /api/v0.5");
  expect(readFileSync(join(root,"docs/api/v3.5.yaml"),"utf8")).toContain("  /assets:");
 });
 it("makes V3.5 asset route executable with existing validation",async()=>{
  const res=await assets(new NextRequest("http://localhost/api/v3.5/assets?category=unknown"));
  expect(res.status).toBe(400);
 });
});