import zipfile,hashlib,json,re,urllib.parse,sys
from pathlib import Path
src=Path(sys.argv[1])
sha=lambda b:hashlib.sha256(b).hexdigest()
assert sha(src.read_bytes())=='5f9b817f74ea7f20bfd8c3e28406aee6435c82593f9af7618c5a617a2f6fefe9'
packs={k:k for k in ['animated-fish','animated-human-low-poly','lowpoly-animated-monsters','lowpoly-medieval-village-pack','lowpoly-modular-street-pack','lowpoly-modular-dungeon-pack','low-poly-rpg-pack','lowpoly-survival-pack','lowpoly-rpg-characters','lowpoly-posed-humans']}

out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
z=zipfile.ZipFile(src);root=z.namelist()[0]
rows=[];parts=[];buf={};size=0
licensed=set()
for info in z.infolist():
 rel=urllib.parse.unquote(info.filename[len(root):]);pack=rel.split('/')[0]
 if pack in packs and rel.lower().endswith('.txt') and b'publicdomain/zero/1.0' in z.read(info):licensed.add(pack)
assert licensed==set(packs),licensed

def flush():
 global buf,size
 if not buf:return
 name=f'models-{len(parts)+1:03}.zip'
 with zipfile.ZipFile(out/name,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as f:
  for p,b in sorted(buf.items()):
   i=zipfile.ZipInfo(p,(1980,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;f.writestr(i,b)
 b=(out/name).read_bytes();parts.append(dict(file=name,bytes=len(b),sha256=sha(b)));buf={};size=0
for i in sorted(z.infolist(),key=lambda i:i.filename):
 p=urllib.parse.unquote(i.filename[len(root):]);c=p.split('/')
 if i.is_dir() or c[0] not in packs or not p.lower().endswith('.fbx'):continue
 if re.search(r'weapon|gun|rifle|pistol|sword|knife|blade|bomb|grenade|shuriken|axe|cannon|blaster|missile|rocket|laser|combat|firearm|turret',p,re.I):continue
 b=z.read(i)
 if not b.startswith(b'Kaydara FBX Binary'):continue
 if size+len(b)>5_500_000:flush()
 buf[p]=b;size+=len(b)+100
 rows.append(dict(path=p,pack=c[0],author='Quaternius',license='CC0-1.0',source='https://opengameart.org/content/'+packs[c[0]],sha256=sha(b),archive=f'models-{len(parts)+1:03}.zip'))
flush()
(out/'manifest.jsonl').write_text(''.join(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n' for r in rows))
(out/'index.json').write_text(json.dumps(dict(assetCount=len(rows),license='CC0-1.0',sourceRepository='zuujis-cc0/opengameart-quaternius-3d-art',revision='dda1b40070b1a3a40711713a373caf404405108d',sourceZipSha256=sha(src.read_bytes()),parts=parts),indent=2)+'\n')
print(len(rows),len(parts))
