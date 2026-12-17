import {afterEach,describe,expect,it,vi} from "vitest";
const mockCreate=vi.hoisted(()=>vi.fn());
vi.mock("@vercel/sandbox",()=>({Sandbox:{create:mockCreate}}));
import {scanInSandbox} from "./sandbox-scanner";
afterEach(()=>{vi.unstubAllEnvs();mockCreate.mockReset();});
describe("disposable sandbox malware scan",()=>{
 it("returns unavailable if not provisioned, without running scanners",async()=>{
  vi.stubEnv("ROFORGE_SANDBOX_SNAPSHOT_ID","");
  expect((await scanInSandbox([{path:"SKILL.md",content:"# harmless"}])).status).toBe("unavailable");
  expect(mockCreate).not.toHaveBeenCalled();
 });
 it("runs only the scanner binaries in a network-denied disposable VM",async()=>{
  vi.stubEnv("ROFORGE_SANDBOX_SNAPSHOT_ID","snap-test");
  const runCommand=vi.fn(async(command:{cmd:string})=>{void command;return {exitCode:0,stdout:async()=>""};});
  const stop=vi.fn(async()=>{});
  mockCreate.mockResolvedValue({runCommand,writeFiles:async()=>{},stop});
  expect((await scanInSandbox([{path:"SKILL.md",content:"untrusted input"}])).status).toBe("clean");
  expect(mockCreate).toHaveBeenCalledWith(expect.objectContaining({networkPolicy:"deny-all",persistent:false}));
  expect(runCommand.mock.calls.map(call=>call[0].cmd)).toEqual(["mkdir","clamscan","yara"]);
  expect(stop).toHaveBeenCalledTimes(1);
 });
 it("fails closed and stops the VM if a scanner fails",async()=>{
  vi.stubEnv("ROFORGE_SANDBOX_SNAPSHOT_ID","snap-test");
  const stop=vi.fn(async()=>{});
  mockCreate.mockResolvedValue({stop,writeFiles:async()=>{},runCommand:async({cmd}:{cmd:string})=>({exitCode:cmd==="clamscan"?2:0,stdout:async()=>""})});
  expect((await scanInSandbox([{path:"SKILL.md",content:"test"}])).status).toBe("error");
  expect(stop).toHaveBeenCalled();
 });
 it("blocks image payload if YARA finds an embedded executable",async()=>{
  vi.stubEnv("ROFORGE_SANDBOX_SNAPSHOT_ID","snap-test");
  mockCreate.mockResolvedValue({stop:async()=>{},writeFiles:async()=>{},runCommand:async({cmd}:{cmd:string})=>({exitCode:0,stdout:async()=>cmd==="yara"?"Roforge_Executable_Embedded_In_Image /vercel/sandbox/quarantine/000\n":""})});
  expect(await scanInSandbox([{path:"image.png",content:"iVBORw0KGgo=",encoding:"base64"}])).toMatchObject({status:"infected",detectedFiles:[0]});
 });
});
