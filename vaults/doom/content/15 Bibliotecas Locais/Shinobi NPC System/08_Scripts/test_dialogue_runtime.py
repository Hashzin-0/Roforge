import asyncio,json
from pathlib import Path
from mcp import ClientSession,StdioServerParameters
from mcp.client.stdio import stdio_client
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
async def run():
 async with stdio_client(StdioServerParameters(command=r'C:\Users\Joaqu\AppData\Local\Roblox\Versions\version-7f4fdf0456f844a4\StudioMCP.exe',args=[])) as (r,w):
  async with ClientSession(r,w) as s:
   await s.initialize()
   o=await s.call_tool('list_roblox_studios',{}); sid=next(t['id'] for t in json.loads(o.content[0].text)['studios'] if t.get('placeId')==105342455243395)
   async def call(n,a):
    res=await s.call_tool(n,dict(a,studio_id=sid));return res.content[0].text
   async def click(x,y):return await call('user_mouse_input',{'datamodel_type':'Client','actions':[{'action':'mouseButtonClick','mouse_button':'left','x':x,'y':y}]})
   async def state():
    return await call('execute_luau',{'datamodel_type':'Client','code':'local g=game.Players.LocalPlayer.PlayerGui.VillageDialogueGui;local p=g.MainContainer;return game:GetService("HttpService"):JSONEncode({enabled=g.Enabled,text=p.DialoguePanel.DialogueText.Text,questions=p.QuestionsContainer.Visible,back=p.Return.Visible})'})
   log=[]
   for i,y in enumerate([509,558,607],1):
    await click(920,y);await asyncio.sleep(.6)
    log.append({'question':i,'response':await state()})
    await click(660,653);await asyncio.sleep(.4)
    log.append({'return':i,'state':await state()})
   await click(1215,653);await asyncio.sleep(.4)
   log.append({'close':await state()})
   (ROOT/'10_Quality_Assurance'/'DIALOGUE_RUNTIME_TEST.json').write_text(json.dumps(log,indent=2,ensure_ascii=False),encoding='utf-8')
   print(json.dumps(log,ensure_ascii=True))
try:asyncio.run(asyncio.wait_for(run(),timeout=25))
except Exception as e:print(repr(e))
