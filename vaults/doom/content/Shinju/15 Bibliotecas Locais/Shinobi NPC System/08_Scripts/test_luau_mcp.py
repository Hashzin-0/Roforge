import asyncio,json
from pathlib import Path
from mcp import ClientSession,StdioServerParameters
from mcp.client.stdio import stdio_client
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
src=ROOT/'08_Scripts/Roblox'
async def run():
 exe=r'C:\Users\Joaqu\AppData\Local\Roblox\Versions\version-7f4fdf0456f844a4\StudioMCP.exe'
 async with stdio_client(StdioServerParameters(command=exe,args=[])) as (r,w):
  async with ClientSession(r,w) as s:
   await s.initialize()
   resp=await s.call_tool('list_roblox_studios',{})
   sid=next(t['id'] for t in json.loads(resp.content[0].text)['studios'] if t.get('placeId')==105342455243395 and t.get('mode')=='Edit')
   async def call(code):
    o=await s.call_tool('execute_luau',{'studio_id':sid,'datamodel_type':'Edit','code':code})
    return {'isError':o.isError,'text':'\n'.join(getattr(c,'text','') for c in o.content)}
   paths=sorted(src.rglob('*.luau'))
   report=[]
   for p in paths:
    code='local function syntaxCheck()\n'+p.read_text(encoding='utf-8-sig')+'\nend\nreturn "SYNTAX_OK"'
    result=await call(code);report.append({'file':str(p.relative_to(src)),**result})
   lookup={p.stem:p for p in paths}
   code=''
   for module in ['DialogueDatabase','SessionService','ValidationService']:
    code+='local '+module+'=(function()\n'+lookup[module].read_text(encoding='utf-8-sig')+'\nend)()\n'
   code+='''
local a,b={},{}
local tests={}
local function check(name,condition) table.insert(tests,{name=name,pass=condition==true}) end
check("three questions",#DialogueDatabase.Questions==3)
check("allowed answers",DialogueDatabase.Answers["DLG-001"]~=nil and DialogueDatabase.Answers["INVALID"]==nil)
local sa=SessionService.open(a,"NPC-001")
local sb=SessionService.open(b,"NPC-001")
check("unique sessions",sa.token~=sb.token)
check("cannot control another player",SessionService.matches(a,sb.token)==nil)
check("reject invalid token",SessionService.matches(a,{})==nil and SessionService.matches(a,123)==nil)
check("shared npc count",SessionService.count("NPC-001")==2)
SessionService.remove(a)
check("other session survives",SessionService.get(b)==sb and SessionService.count("NPC-001")==1)
for i=1,5 do ValidationService.allow(a) end
check("rate limit rejects sixth request",not ValidationService.allow(a))
ValidationService.clear(a)
check("rate bucket resets",ValidationService.allow(a))
return game:GetService("HttpService"):JSONEncode(tests)
'''
   units=await call(code)
   out={'syntax':report,'unit':units,'scope':'Edit-mode syntax compilation and pure module tests only; no place mutation'}
   (ROOT/'10_Quality_Assurance'/'LUAU_MCP_TEST.json').write_text(json.dumps(out,indent=2),encoding='utf-8')
   print(json.dumps(out),flush=True)
try: asyncio.run(asyncio.wait_for(run(),timeout=25))
except Exception as e: print(type(e).__name__,str(e))
