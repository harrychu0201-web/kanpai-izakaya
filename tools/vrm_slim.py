#!/usr/bin/env python3
"""把 VRoid 匯出的 VRM 壓小，給我的島的捏角色零件庫用（2026/11/29）。
用法：python3 tools/vrm_slim.py in.vrm out.vrm [--tex 512]
做的事：
  1. 貼圖縮到最長邊 --tex（臉 1.5 倍），沒有透明的轉 JPEG
  2. 法線、高光貼圖換成 4x4 小圖（Q 版很小，看不出差別）；縮圖換成 4x4
  3. 臉部表情 morph 只留眨眼、笑（Fcl_EYE_Close*、Fcl_ALL_Joy、Fcl_ALL_Fun、Fcl_MTH_A），其他刪掉，表情設定同步改
  4. 沒被用到的 accessor / bufferView 全部清掉、重新打包
VRM 的擴充資料（VRMC_vrm、MToon、spring bone）原樣保留。"""
import json, struct, io, sys
from PIL import Image

KEEP_MORPH = ('Fcl_EYE_Close', 'Fcl_ALL_Joy', 'Fcl_ALL_Fun', 'Fcl_MTH_A')

def main(src, dst, tex=512):
    b = open(src, 'rb').read()
    assert b[:4] == b'glTF'
    jl = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + jl])
    p = 20 + jl
    bl = struct.unpack('<I', b[p:p + 4])[0]
    BIN = b[p + 8:p + 8 + bl]
    views = j['bufferViews']
    def vdata(i):
        v = views[i]; o = v.get('byteOffset', 0); return BIN[o:o + v['byteLength']]
    newdata = {}  # bufferView -> replacement bytes (images)
    # ---- images ----
    for im in j.get('images', []):
        if 'bufferView' not in im: continue
        nm = (im.get('name') or '').lower()
        I = Image.open(io.BytesIO(vdata(im['bufferView'])))
        tiny = nm.endswith('_nml') or nm.endswith('_spe') or nm == 'thumbnail' or nm.endswith('_outline')
        if tiny:
            col = (128, 128, 255) if nm.endswith('_nml') else (0, 0, 0) if nm.endswith('_spe') else (255, 255, 255)
            I = Image.new('RGB', (4, 4), col if not nm.endswith('_outline') else (255, 255, 255))
        else:
            lim = int(tex * 1.5) if nm.startswith(('face', 'eye')) else tex
            if max(I.size) > lim:
                r = lim / max(I.size); I = I.resize((max(4, round(I.width * r)), max(4, round(I.height * r))), Image.LANCZOS)
        alpha = I.mode in ('RGBA', 'LA', 'P') and I.convert('RGBA').getextrema()[3][0] < 255
        out = io.BytesIO()
        if alpha:
            I.convert('RGBA').save(out, 'PNG', optimize=True); im['mimeType'] = 'image/png'
        else:
            I.convert('RGB').save(out, 'JPEG', quality=86, optimize=True); im['mimeType'] = 'image/jpeg'
        newdata[im['bufferView']] = out.getvalue()
    # ---- morph targets ----
    vrm = j.get('extensions', {}).get('VRMC_vrm') or {}
    vrm0 = j.get('extensions', {}).get('VRM') or {}
    remap_by_mesh = {}
    for mi, m in enumerate(j['meshes']):
        names = (m.get('extras') or {}).get('targetNames') or (m['primitives'][0].get('extras') or {}).get('targetNames')
        n = len(m['primitives'][0].get('targets', []))
        if not n: continue
        if not names: names = [str(i) for i in range(n)]
        keep = [i for i, s in enumerate(names) if any(k in s for k in KEEP_MORPH)]
        remap = {o: k for k, o in enumerate(keep)}; remap_by_mesh[mi] = remap
        for pr in m['primitives']:
            pr['targets'] = [pr['targets'][i] for i in keep]
            if pr.get('extras', {}).get('targetNames'): pr['extras']['targetNames'] = [names[i] for i in keep]
        if 'weights' in m: m['weights'] = [m['weights'][i] for i in keep]
        if (m.get('extras') or {}).get('targetNames'): m['extras']['targetNames'] = [names[i] for i in keep]
    node_mesh = {i: n.get('mesh') for i, n in enumerate(j['nodes'])}
    def fix_binds(binds, nodekey):
        out = []
        for bd in binds:
            mi = node_mesh.get(bd[nodekey]) if nodekey == 'node' else bd[nodekey]
            r = remap_by_mesh.get(mi)
            if r is None: out.append(bd); continue
            if bd['index'] in r: bd['index'] = r[bd['index']]; out.append(bd)
        return out
    if vrm.get('expressions'):
        for grp in ('preset', 'custom'):
            for k, e in list((vrm['expressions'].get(grp) or {}).items()):
                if 'morphTargetBinds' in e: e['morphTargetBinds'] = fix_binds(e['morphTargetBinds'], 'node')
    for g in (vrm0.get('blendShapeMaster') or {}).get('blendShapeGroups', []):
        g['binds'] = fix_binds(g.get('binds', []), 'mesh')
    # ---- GC accessors / bufferViews ----
    used_acc = set()
    def acc(i):
        if i is not None: used_acc.add(i)
    for m in j['meshes']:
        for pr in m['primitives']:
            for v in pr['attributes'].values(): acc(v)
            acc(pr.get('indices'))
            for t in pr.get('targets', []):
                for v in t.values(): acc(v)
    for s in j.get('skins', []): acc(s.get('inverseBindMatrices'))
    for a in j.get('animations', []):
        for sm in a['samplers']: acc(sm['input']); acc(sm['output'])
    acc_list = sorted(used_acc); amap = {o: n for n, o in enumerate(acc_list)}
    used_v = set()
    for i in acc_list:
        a = j['accessors'][i]
        if 'bufferView' in a: used_v.add(a['bufferView'])
        sp = a.get('sparse')
        if sp: used_v.add(sp['indices']['bufferView']); used_v.add(sp['values']['bufferView'])
    for im in j.get('images', []):
        if 'bufferView' in im: used_v.add(im['bufferView'])
    v_list = sorted(used_v); vmap = {o: n for n, o in enumerate(v_list)}
    nb = bytearray(); nviews = []
    for o in v_list:
        d = newdata.get(o, vdata(o)); v = dict(views[o]); 
        while len(nb) % 4: nb.append(0)
        v['byteOffset'] = len(nb); v['byteLength'] = len(d); v['buffer'] = 0; nb += d; nviews.append(v)
    while len(nb) % 4: nb.append(0)
    naccs = []
    for i in acc_list:
        a = dict(j['accessors'][i])
        if 'bufferView' in a: a['bufferView'] = vmap[a['bufferView']]
        if a.get('sparse'):
            sp = json.loads(json.dumps(a['sparse'])); sp['indices']['bufferView'] = vmap[sp['indices']['bufferView']]; sp['values']['bufferView'] = vmap[sp['values']['bufferView']]; a['sparse'] = sp
        naccs.append(a)
    def ra(i): return amap[i]
    for m in j['meshes']:
        for pr in m['primitives']:
            pr['attributes'] = {k: ra(v) for k, v in pr['attributes'].items()}
            if 'indices' in pr: pr['indices'] = ra(pr['indices'])
            pr['targets'] = [{k: ra(v) for k, v in t.items()} for t in pr.get('targets', [])]
            if not pr['targets']: del pr['targets']
    for s in j.get('skins', []):
        if 'inverseBindMatrices' in s: s['inverseBindMatrices'] = ra(s['inverseBindMatrices'])
    for a in j.get('animations', []):
        for sm in a['samplers']: sm['input'] = ra(sm['input']); sm['output'] = ra(sm['output'])
    for im in j.get('images', []):
        if 'bufferView' in im: im['bufferView'] = vmap[im['bufferView']]
    j['accessors'] = naccs; j['bufferViews'] = nviews; j['buffers'] = [{'byteLength': len(nb)}]
    js = json.dumps(j, ensure_ascii=False, separators=(',', ':')).encode('utf8')
    while len(js) % 4: js += b' '
    out = b'glTF' + struct.pack('<II', 2, 12 + 8 + len(js) + 8 + len(nb)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(nb)) + b'BIN\x00' + bytes(nb)
    open(dst, 'wb').write(out)
    print(f'{src}: {len(b)/1e6:.2f} MB -> {dst}: {len(out)/1e6:.2f} MB')

if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    tex = 512
    if '--tex' in sys.argv: tex = int(sys.argv[sys.argv.index('--tex') + 1]); a = [x for x in a if x != str(tex)]
    main(a[0], a[1], tex)
