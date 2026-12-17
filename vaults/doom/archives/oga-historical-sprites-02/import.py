import json,hashlib,zipfile,urllib.parse,io,re,urllib.request,ssl,sys
from pathlib import Path
from PIL import Image
sha=lambda b:hashlib.sha256(b).hexdigest()
src=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
u='https://raw.githubusercontent.com/Hashzin-0/Roforge/b7e045e4d3d1394edaa3b4a4e7ad15c377084023/vaults/doom/archives/oga-human-sprites/manifest.jsonl'
with urllib.request.urlopen(u,context=ssl._create_unverified_context(),timeout=60) as r:old=r.read()
seen={json.loads(l)['pixelSha256'] for l in old.splitlines()}
packs=json.load(open(Path(__file__).with_name('verified.json')));rows=[];parts=[];buf=[];size=0;source=[]
deny=re.compile(r'weapon|gun|rifle|pistol|ammo|bullet|sword|knife|blade|bomb|grenade|shuriken|cannon|blaster|missile|rocket|laser|explosion|combat|firearm|turret|preview|thumbnail|screenshot|demo',re.I)
def flush():
 global buf,size
 if not buf:return
 name=f'images-{len(parts)+1:03}.zip'
 with zipfile.ZipFile(out/name,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for p,b in buf:
   i=zipfile.ZipInfo(p,(1980,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;z.writestr(i,b)
 b=(out/name).read_bytes();parts.append(dict(file=name,bytes=len(b),sha256=sha(b)));buf=[];size=0
for repo in sorted({p['repo'] for p in packs}):
 meta=json.load(open(src/(repo+'.json')));source.append(meta)
 lookup={urllib.parse.unquote(p['slug']):p for p in packs if p['repo']==repo}
 f=src/(repo+'.zip')
 assert hashlib.file_digest(f.open('rb'),'sha256').hexdigest()==meta['sha256']
 with zipfile.ZipFile(f) as z:
  root=z.namelist()[0]
  for i in sorted(z.infolist(),key=lambda i:i.filename):
   rel=urllib.parse.unquote(i.filename[len(root):]);c=rel.split('/')
   if i.is_dir() or len(c)<2 or c[0] not in lookup or not rel.lower().endswith('.png') or deny.search(rel) or '..' in c or i.file_size>20000000:continue
   b=z.read(i)
   try:
    with Image.open(io.BytesIO(b)) as im:
     if im.format!='PNG' or im.width*im.height>16000000:continue
     im.load();rgba=im.convert('RGBA');pixel=sha(str(rgba.size).encode()+rgba.tobytes());w,h=rgba.size
   except (OSError,ValueError,Image.DecompressionBombError):continue
   if pixel in seen:continue
   seen.add(pixel);p=lookup[c[0]];path=repo+'/'+rel
   if buf and size+len(b)+1000>4500000:flush()
   buf.append((path,b));size+=len(b)+1000
   rows.append(dict(path=path,title=p['title'],author=p['author'],source=p['url'],license='CC0-1.0',sha256=sha(b),pixelSha256=pixel,width=w,height=h,archive=f'images-{len(parts)+1:03}.zip'))
flush()
(out/'manifest.jsonl').write_text(''.join(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n' for r in rows))
(out/'index.json').write_text(json.dumps(dict(assetCount=len(rows),unit='PNG images including sheets and scenery',license='CC0-1.0',sources=source,parts=parts),indent=2)+'\n')
print(len(rows),len(parts))
