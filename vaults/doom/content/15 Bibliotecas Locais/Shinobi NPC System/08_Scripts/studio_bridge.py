import asyncio,json,sys
from pathlib import Path
from mcp import ClientSession,StdioServerParameters
from mcp.client.stdio import stdio_client
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
async def run():
 q=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8-sig'))
 exe=r'C:\Users\Joaqu\AppData\Local\Roblox\Versions\version-7f4fdf0456f844a4\StudioMCP.exe'
 async with stdio_client(StdioServerParameters(command=exe,args=[])) as (r,w):
  async with ClientSession(r,w) as s:
   await s.initialize()
   result=await s.call_tool('list_roblox_studios',{})
   studios=json.loads(result.content[0].text)['studios']
   if q['name']=='list_roblox_studios':
    print(json.dumps(studios));return
   st=next((x for x in studios if x.get('placeId')==105342455243395),None)
   if not st:raise RuntimeError('Shinju not found')
   if q['name']=='schemas':
    ts=(await s.list_tools()).tools
    print(json.dumps([{'name':t.name,'description':t.description,'schema':t.inputSchema} for t in ts if t.name in q['tools']]))
    return
   a=q.get('args',{});a['studio_id']=st['id']
   out=await s.call_tool(q['name'],a)
   print(out.model_dump_json(),flush=True)
try: asyncio.run(asyncio.wait_for(run(),timeout=20))
except BaseException as e:
 print(repr(e))
 if isinstance(e,BaseExceptionGroup):
  for x in e.exceptions: print(repr(x))