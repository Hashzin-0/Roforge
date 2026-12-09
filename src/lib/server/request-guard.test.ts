import {afterEach,describe,expect,it,vi} from "vitest";
import {containsUnscannedImage,readBoundedJson,requireApiKey} from "./request-guard";
afterEach(()=>vi.unstubAllEnvs());
describe("readBoundedJson",()=>{
 it("rejects non JSON content types",async()=>{const r=await readBoundedJson(new Request("https://test.invalid",{method:"POST",headers:{"Content-Type":"text/plain"},body:"{}"}),100);expect(!r.ok&&r.response.status).toBe(415);});
 it("enforces actual byte limits without Content-Length",async()=>{const r=await readBoundedJson(new Request("https://test.invalid",{method:"POST",headers:{"Content-Type":"application/json"},body:'{"long":"123456789"}'}),5);expect(!r.ok&&r.response.status).toBe(413);});
 it("rejects malformed JSON",async()=>{const r=await readBoundedJson(new Request("https://test.invalid",{method:"POST",headers:{"Content-Type":"application/json"},body:"{"}),100);expect(!r.ok&&r.response.status).toBe(400);});
 it("returns parsed JSON as unknown data",async()=>{const r=await readBoundedJson(new Request("https://test.invalid",{method:"POST",headers:{"Content-Type":"application/json"},body:'{"ok":true}'}),100);expect(r).toEqual({ok:true,data:{ok:true}});});
});
describe("requireApiKey",()=>{
 it("fails closed when the server has no API key configured",()=>{vi.stubEnv("ROFORGE_API_KEYS","");const r=requireApiKey(new Request("https://test.invalid"));expect(r?.status).toBe(503);});
 it("rejects missing and invalid bearer keys",()=>{vi.stubEnv("ROFORGE_API_KEYS","a".repeat(40));expect(requireApiKey(new Request("https://test.invalid"))?.status).toBe(401);expect(requireApiKey(new Request("https://test.invalid",{headers:{Authorization:"Bearer "+"b".repeat(40)}}))?.status).toBe(401);});
 it("accepts a configured bearer key",()=>{const key="c".repeat(48);vi.stubEnv("ROFORGE_API_KEYS",key);expect(requireApiKey(new Request("https://test.invalid",{headers:{Authorization:"Bearer "+key}}))).toBeNull();});
 it("rejects weak server-side key configuration",()=>{vi.stubEnv("ROFORGE_API_KEYS","weak");expect(requireApiKey(new Request("https://test.invalid",{headers:{Authorization:"Bearer "+"x".repeat(40)}}))?.status).toBe(503);});
});

describe("containsUnscannedImage",()=>{
 it("detects nested image payloads and leaves text-only documents unchanged",()=>{
  expect(containsUnscannedImage({root:{children:[{editorData:{uploadedImage:{dataUrl:"data:image/png;base64,..."} }}]}})).toBe(true);
  expect(containsUnscannedImage({root:{children:[{editorData:{vectorShape:{kind:"polygon"}}}]}})).toBe(false);
 });
});
