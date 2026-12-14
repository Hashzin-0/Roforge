---
name: "textura-pintada-anime"
description: "Use ao texturizar qualquer modelo do jogo Roblox do usuário no Blender: estilo anime pintado à mão (luz nas quinas, sombras em manchas de pincel) e levar ao Roblox."
---

# Textura pintada anime (padrão do jogo)

Estilo oficial de todos os modelos do jogo. Referência: tutorial DatBoiEle "How to Make Stylized Terrain [Texture Painting]" (YouTube 26bcI5_Sfy8), adaptado. Primeiro modelo feito assim: Mecha (`Downloads\mecha_textura.blend`; scripts salvos nos Text blocks `mecha_paint_build`, `mecha_bake_obj`, `mecha_rbx_atlas`).

## Visual alvo
- Cor base chapada + sombra pintada em **manchas de pincel** (bordas suaves, irregulares), tom de sombra levemente frio/azulado.
- **Luz nas quinas** e na borda de cima das formas, traço quebrado tipo pincel seco. É o detalhe que o usuário mais valoriza.
- Granulado de tinta sutil.
- Metal: brilho limpo e suave nas faces mais viradas pra luz. NUNCA manchas de brilho com borda dura (parecem lascas/fragmentos).
- Rosto/partes de destaque: versão **limpa** (pouca mancha, sem tom mais escuro, sem pincelada esticada).
- Material final no Blender: Image Texture → Emission (sem luz dinâmica = aspecto 2D). Contorno (solidify invertido) continua.

## Pipeline Blender (via execute_blender_code)
1. **Trabalhe numa cópia** do .blend (save_as `<nome>_textura.blend`).
2. Cores: para cada material toon, `B` = tom claro, `S` = tom de sombra (pegar do ColorRamp/BSDF existente). `metal` 0.4–1.2 (borracha/juntas baixo, broca/aço alto).
3. UV por objeto: layer `PaintUV`, `smart_project(angle 55°, island_margin=0.05)`.
   - Objetos com **Mirror**: escale u para caber em [0, 0.47] (NÃO 0.5) e ligue `use_mirror_u`. Sem esse vão no centro um lado vaza no outro → riscos/fragmentos.
4. Material de bake por cor (código abaixo) → `bpy.ops.object.bake(type='EMIT', margin=28)`, `margin_type='EXTEND'`, Cycles GPU 24 samples, 1024px por objeto. Antes de bakear: armature em `REST`, **desligar solidify (contorno)** e trocar todos os slots pelo material de bake (contorno vira Toon_Dark).
5. Material final por objeto `PNT_<obj>`: UVMap(PaintUV) → Image (extension EXTEND) → Emission. Salvar PNGs em `<pasta do modelo>\Texturas_Pintadas\`.
6. Bakear em **lotes de ~15–20 objetos por chamada** e salvar entre lotes (chamada longa trava/derruba o Blender).
7. Conferir com render OpenGL salvo em arquivo + `device_stage_files` (screenshot de área do Blender MCP fica desatualizado). Comparar com o modelo original (toon) pra distinguir bug de textura de detalhe de geometria.

### Material de bake (núcleo)
```python
# P normal: blob=0.5 blob2=0.2 stroke=0.08 sheen=0.55 grain=(0.95,1.04) crev=1.0 aow=0.4 deep=True
# P limpo (rosto): blob=0.22 blob2=0.06 stroke=0 sheen=0.35 grain=(0.99,1.01) crev=0.12 aow=0.15 deep=False
shade = maprange(dot(Normal, (-0.35,-0.55,0.76)), -1,1)          # luz frente-esquerda-cima
ao  = AO(dist 0.15, only_local = not deep)   # rosto: só a própria peça (senão peças internas viram manchas)
aol = AO(dist 0.06, only_local=True)
nA=noise(Object,3,det3,dist2.6); nA2=noise(9,2,1.5); nB=noise(30,6,0,rough0.7)
nS=noise(Mapping(Object, scale(1,1,0.12), rot(0.6,0.3,0.4)), 22,3,0.6)  # pincelada
s = shade*(1-aow) + ao*aow + (nA-.5)*blob + (nA2-.5)*blob2 + (nS-.5)*stroke
ColorRamp LINEAR: 0-.26 deep | .31-.46 sh | .51-.70 B | .75-1 li
  sh=S*(0.9,0.94,1.15); deep=S*0.55*(0.8,0.88,1.35) (ou =sh se limpo); li=B*1.25+0.008
col *= maprange(nB*.5+nS*.5, .3,.7 -> grain)               # granulado
col = mix(maprange(aol,.3,.6,1,0)*crev, col, deep*0.55)     # reentrâncias
col = mix(maprange(shade,.84,.9)*maprange(nA2,.3,.5,.55,1)*sheen*metal, col, B*1.6+0.12)  # brilho metal LIMPO
edge = max(maprange(dist(Bevel(r0.035).Normal, Normal), .14,.26),
           maprange(N.z,.3,.37)*maprange(N.z,.52,.44)*maprange(nA2,.35,.6,.4,1))   # quina + borda de cima
e = edge * maprange(aol,.5,.8) * maprange(nA2*.75+nS*.35,.36,.5) * maprange(shade,.1,.55,.6,1)
col = mix(e, col, B*1.75+0.035*(1,.92,.8))                 # luz da quina (saturada, não branca)
-> Emission -> Output ; Image node 'BAKE_TARGET' ativo
```
Código completo: Text block `mecha_paint_build` no `mecha_textura.blend`.

## Levar pro Roblox
Peças do Roblox (ex.: coleção `RBX_Export`, uma peça por osso+material, sem UV) precisam de UV nova + atlas:
1. Distribuir peças em ~6 atlas 1024 balanceando área; UV `RbxUV` com smart_project multi-objeto por atlas (margin 0.01).
2. Bake **selected-to-active** EMIT (samples 1, cage_extrusion 0.01, max_ray 0.025, margin 6), na pose REST, contorno desligado. Fontes = só objetos que **se sobrepõem à peça E têm o mesmo material original** (senão vaza cor de vizinho). Um atlas por chamada; salvar.
3. Exportar FBX das peças (-Z forward, Y up, apply_unit_scale) → `open_cloud_invoke POST /assets/v1/assets` assetType Model; PNGs como Decal. A pasta dos arquivos precisa estar aprovada em Assistant Settings → MCP Permissions (pedir ao usuário; não copiar arquivo pra contornar).
4. No Studio: InsertService:LoadAsset(modelo); pegar `Decal.Texture` de cada decal (é o image id). Trocar cada MeshPart antiga por clone da nova mantendo nome, CFrame, Size (tamanho do import vem em outra escala), flags, atributos; `Color=branco`, `TextureID` do atlas. Backup do modelo antigo em ServerStorage. Usar ChangeHistoryService.
5. Verificar no jogo (Play: TextureID replicado + PreloadAsync Success, screen_capture) ANTES de dizer que está feito. Depois `save_place`.

## Armadilhas já vistas
- Brilho de metal por noise com threshold duro → "fragmentos". Use brilho por `shade`.
- Pincelada esticada forte → listras verticais "sujas" no rosto.
- AO não-local no rosto → peça interna (ex.: bola do torso) vira mancha simétrica.
- Mirror UV colado em 0.5 → marcas/riscos nas peças espelhadas.
- Conferir se nenhuma malha se deslocou (comparar vértices com o .blend original via libraries.load) quando algo "some".
- Respostas curtas; não repetir a mesma correção sem verificar com render.
- FBX com 2 UV layers (UVMap + PaintUV): o Roblox usa só a primeira → gutter preto. Apagar `UVMap` antes de exportar; checar se `PaintUV` não está degenerado.
- Folhas/grama: sem traço de contorno no atlas; preencher RGB dos pixels transparentes com a cor da folha.
- Objeto composto (árvore, lanterna) = Model próprio dentro de Folders (1 clique = 1 objeto).

## Pintar pensando no objeto 3D inteiro (pedido do usuário)
Referência aprovada: `Inno's_Stylized_Asset_Pack` (pedras/árvores) no mapa "zangetsu". NUNCA textura que "cola por cima de tudo" nem tile procedural (placas/voronoi = "azulejo", ele odiou). Cada faceta pintada separadamente:
- Atributos por face (Python antes do bake): `ftone` (tom aleatório por faceta) e `fdir` (direção da pincelada no plano da face, inclinada pra baixo). Pinceladas = noise em coords da face (u ao longo de fdir esticado, v perpendicular, deslocado por ftone).
- Valor = luz (True Normal + 35% Normal suave) + altura no objeto todo (topo mais claro) + tom da faceta + pinceladas. AO curto e fraco (faces internas não podem ficar escuras).
- Quinas: bevel estreito+largo; convexo = luz pintada em degradê; côncavo = vale mais escuro (não preto).
- Musgo escorrendo: 0.45·Nz + 1.0·altura + 1.7·(ruído esticado na VERTICAL −0.5) + manchas, threshold 0.92 → cobre o topo e desce em línguas pelas laterais. Nunca "tampa" só no topo.
- Bake EMIT (cor) + NORMAL (bump: quinas arredondadas + pinceladas + musgo). Escalar tudo pelo tamanho S do objeto. Shader: Text block `pedra_build3` em lobby_assets_madeira.blend.
- Bakes longos (>140s) estouram a chamada: enfileirar com `bpy.app.timers` e acompanhar pelos PNGs (device_list_dir).
- Preview antes de subir: Principled com cor+normal, sol, EEVEE, view_transform Standard.
- Roblox: SurfaceAppearance (ColorMap + NormalMap + RoughnessMap fosco) e tint `SA.Color` ≈ (215,218,226).
