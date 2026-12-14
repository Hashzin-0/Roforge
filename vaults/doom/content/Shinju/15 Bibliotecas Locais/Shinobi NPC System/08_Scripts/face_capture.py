import asyncio,json,base64,sys
from pathlib import Path
from mcp import ClientSession,StdioServerParameters
from mcp.client.stdio import stdio_client
async def run():
 async with stdio_client(StdioServerParameters(command=r'C:\Users\Joaqu\AppData\Local\Roblox\Versions\version-7f4fdf0456f844a4\StudioMCP.exe',args=[])) as (r,w):
  async with ClientSession(r,w) as s:
   await s.initialize()
   o=await s.call_tool('list_roblox_studios',{})
   sid=next(t['id'] for t in json.loads(o.content[0].text)['studios'] if t.get('placeId')==105342455243395 and t.get('mode')=='Edit')
   a=json.loads(sys.argv[1]);a['studio_id']=sid
   o=await s.call_tool('screen_capture',a)
   for c in o.content:
    if c.type=='image':
     f=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM\10_Quality_Assurance')/(a['capture_id']+'.png')
     f.write_bytes(base64.b64decode(c.data));print('IMAGE_SAVED '+str(f))
    else:print(str(c)[:1500])
asyncio.run(asyncio.wait_for(run(),timeout=20))
