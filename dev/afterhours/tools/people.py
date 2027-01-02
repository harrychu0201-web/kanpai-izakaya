# 服務員、廚師的立繪動作（現有客人的頭＋重畫的制服）和熟客圖集 → data/p_staff.webp、data/p_guests.webp
# 用法：python3 dev/afterhours/tools/people.py（照編號排，編號用在 service.js 的 show()）
import sys,os,base64,io,numpy as np
RT=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..');sys.path.insert(0,RT+'/dev/guests');OD=RT+'/dev/afterhours/data/'
from build import *
def hand(x,y,r=13,t='#f8cfae'): return f'<circle {OUT} cx="{x}" cy="{y}" r="{r}" fill="{t}"/>'+Ln(f'M{x-5} {y-5}q6-2 9 3M{x-6} {y+2}q6-2 9 3','#a8604a',2)
def mugs(x,y): # 啤酒杯
    return G(P('M30 12q20 0 20 16t-20 16','none')+P('M30 17q14 0 14 11t-14 11','none')+P('M-2 2h34l-3 52q-14 5-28 0z','#f0a92c')+S('M3 12h6l1 38h-5z','#ffd879')+P('M-5 4q-2-12 9-12 4-9 14-5 12-4 15 5 9 4 3 13-20 7-41-1z','#fffaf0'),f'translate({x} {y})')

DF='<defs><linearGradient id="hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#44434f"/><stop offset="1" stop-color="#2e2d3b"/></linearGradient></defs>'
SK='#fbd6ba';U='#27345c';SHOE='#1b1820';TR='#2a2732';AP='#b53a2c'
def flegs(st,c=TR,w=0): # 正面／背面的腳：0 站好、1 左腳抬、2 右腳抬
    def leg(x,up):return P(f'M{x} {372-up}h{36+w}v{42}h-{36+w}z',c)+P(f'M{x-5} {410-up}h{46+w}v{18 if up else 16}q-{23+w//2} 7-{46+w} 0z',SHOE)
    return leg(139,11 if st==1 else 0)+leg(185-w,11 if st==2 else 0)
def note(x,y):return G(P('M-20-16l36-4 6 40-36 5z','#fff8e6')+P('M-20-16l36-4 1 8-36 4z','#8a4b26')+Ln('M-10 4l20-2M-8 13l20-2','#b9a98c',2.5),f'translate({x} {y})')
def TRAY(x0=78,x1=282,y=292):
    w=x1-x0;return P(f'M{x0} {y}q{w/2} 14 {w} 0l-6 15q-{w/2-6} 13-{w-12} 0z','#8a4b26')+S(f'M{x0+8} {y+5}q{w/2-8} 12 {w-16} 0l-1 4q-{w/2-9} 11-{w-18} 0z','#c07a42')
def wfront(head,st,hold):
    a=base('mob0',head);a[...,3]=np.where((Y>219)|(((X<112)|(X>248))&(Y>190)),0,a[...,3])
    body=(flegs(st)+S('M166 200h28v30h-28z',SK)+P('M128 224q24-10 52-10t52 10q12 60 10 120h-124q-2-60 10-120z',U)
      +P('M160 214l20 36 20-36-8-4-12 20-12-20z','#fffaf0')+Ln('M180 250l-22 50','#141c36',3)
      +P('M116 306q64 14 128 0l10 82q-74 18-148 0z',AP)+P('M114 298q66 16 132 0v16q-66 16-132 0z','#8f2a20')+S('M122 322q-4 30-6 56 6 2 12 3 0-30 2-56z','#d05a45')
      +'<text x="180" y="372" text-anchor="middle" font-size="34" font-weight="900" font-family="Noto Sans CJK TC,Noto Sans CJK JP" fill="#fff3dc">酒</text>')
    up=P('M130 226q-32 10-42 46l34 20q10-20 16-34z',U)+P('M230 226q32 10 42 46l-34 20q-10-20-16-34z',U)
    if hold=='tray':arms=up+P('M92 274l28 16 10 2-6 24q-24 0-40-16-4-10 8-26z',SK)+P('M268 274l-28 16-10 2 6 24q24 0 40-16 4-10-8-26z',SK)+TRAY()+hand(98,308,13,SK)+hand(262,308,13,SK)
    else:arms=up+P('M92 274l28 18 30-4 2 20q-38 10-62-8-4-10 2-26z',SK)+P('M268 274l-28 18-22-16-8 18q26 24 54 6 8-10 4-26z',SK)+note(166,284)+hand(154,300,12,SK)+Ln('M196 292l-16-14','#33191a',7)+Ln('M196 292l-16-14','#e0a040',3.5)+hand(206,288,12,SK)
    lock=(P('M90 150q-10 44 0 84 8 14 20 8 14-18 12-52-2-26-4-40-14 4-28 0z','url(#hair)')+P('M270 150q10 44 0 84-8 14-20 8-14-18-12-52 2-26 4-40 14 4 28 0z','url(#hair)')
      +Ln('M102 168q-6 34 0 60M258 168q6 34 0 60','#5b5a70',2.6)+P('M88 222q14 8 30 2l-1 11q-14 6-28-2zM272 222q-14 8-30 2l1 11q14 6 28-2z',AP))
    band=DF+P('M94 92q86-46 172 0l-4 26q-82-40-164 0z',AP)+S('M104 96q76-36 152 0l-1 6q-76-34-150 0z','#d8604c')+P('M264 96q20-16 30-4 0 14-20 16 18 8 10 20-14 4-24-20z',AP)
    return a,body,lock+arms+band
def wside(st,hold):
    a=base('mob0','walk');h,s_,v=hsv(a);a[...,3]=np.where((Y>262)|((Y>214)&(X>150)),0,a[...,3])
    def leg(x,d,up,c):return P(f'M{x} 366h32l{d} {46-up}h-28z',c)+P(f'M{x+d} {408-up}h34q16 2 20 16-26 8-54 2z',SHOE)
    lg={0:leg(150,-20,8,'#211f29')+leg(164,20,0,TR),1:leg(158,8,10,'#211f29')+leg(158,-2,0,TR)}[st]
    body=(lg+P('M150 222q30-14 54 2 16 60 12 128h-70q-8-70 4-130z',U)+P('M196 220q10 12 12 30l-10 6q-8-16-14-34z','#fffaf0')
      +P('M146 302q36 8 72-2l8 84q-44 12-86 2z',AP)+P('M144 296q36 10 76 0v15q-38 10-77 2z','#8f2a20')+P('M146 300q-26-4-26 10 4 10 24 4-14 10-8 24 12 2 16-24z','#8f2a20'))
    sl=P('M160 232q-16 24-12 52l34 10q12-26 10-50-10-20-32-12z',U)
    if hold=='tray':arm=P('M168 288l14 8 62-2 2 20-70 4q-18-6-8-30z',SK)+TRAY(196,330,290)+hand(252,309,12,SK)
    else:arm=P('M164 284l20 8 34-8 4 20-46 10q-20-8-12-30z',SK)+note(238,284)+hand(226,298,12,SK)
    band=P('M100 96q84-54 176-4l-2 26q-90-44-176 6z',AP)+S('M110 98q78-44 158-3l-1 6q-80-38-156 4z','#d8604c')+P('M102 100q-26-12-32 2 4 12 24 12-18 12-8 22 16 2 20-24z',AP)
    return a,body+sl,arm+band
def wback(st):
    body=(flegs(st)+P('M128 224q24-10 52-10t52 10q12 60 10 120h-124q-2-60 10-120z',U)+P('M130 226q-32 10-42 46l34 20q10-20 16-34z',U)+P('M230 226q32 10 42 46l-34 20q-10-20-16-34z',U)
      +P('M92 274l30 16-2 20q-18 0-30-14-4-8 2-22z',SK)+P('M268 274l-30 16 2 20q18 0 30-14 4-8-2-22z',SK)
      +P('M116 306q64 14 128 0l8 70-30 8-18-60h-48l-18 60-30-8z',AP)+P('M114 298q66 16 132 0v14q-66 16-132 0z','#8f2a20')+P('M180 308q-34-22-44-6 2 20 42 12zM180 308q34-22 44-6-2 20-42 12z',AP)+P('M176 314l-12 44 12 2 8-40zM184 314l14 40-12 4-10-40z',AP)+hand(180,310,7,'#8f2a20').split('<path')[0])
    hair=(DF+P('M88 150q-4-112 92-116 96 4 92 116 8 60 0 96-20 22-44 8-24 14-48 4-24 10-48-4-24 14-44-8-8-36 0-96z','url(#hair)')+Ln('M130 150q-10 50-4 92M180 140v108M230 150q10 50 4 92M110 90q20-36 54-42','#5b5a70',2.8)
      +P('M90 96q90 34 180 0l2 26q-92 34-184 0z',AP)+S('M98 104q82 28 164 0l1 6q-82 28-166 0z','#d8604c')+P('M180 116q-28-18-34-2 4 18 32 10zM180 116q28-18 34-2-4 18-32 10z',AP)+P('M176 120l-14 34 12 2 10-30zM184 120l16 32-12 4-10-30z',AP))
    return None,body,hair
CS='#f6c8a4';CW='#fbf7ee'
def chef(head,pose):
    a=base('mob3',head);g=(Y>205)&(a[...,1]>a[...,0]+6);a[...,3]=np.where((Y>224)|g|((Y>214)&((X<128)|(X>232))),0,a[...,3])
    body=(flegs(0,'#33303c',4)+S('M160 206h40v30h-40z',CS)
      +P('M118 228q28-12 62-12t62 12q16 60 12 120-74 16-148 0-4-60 12-120z',CW)+S('M222 236q16 50 12 108 10-2 18-4 2-58-12-110z','#d9d2c6')
      +P('M152 216l28 46 28-46-9-4-19 28-19-28z','#2c4a86')+Ln('M180 262l-26 44','#a89e90',3)
      +P('M108 312q72 14 144 0l4 72q-76 18-152 0z','#2c3f70')+P('M106 304q74 16 148 0v15q-74 16-148 0z','#1e2c54')+Ln('M130 340q0 24-2 44M232 340q0 24 2 44','#22335f',3))
    L=P('M122 230q-36 12-44 52l38 18q10-20 16-36z',CW);Rr=P('M238 230q36 12 44 52l-38 18q-10-20-16-36z',CW)
    lf=P('M80 280l34 18 20 0 0 24q-34 6-58-14-6-12 4-28z',CS);rf=P('M280 280l-34 18-24-8-4 22q34 12 60-4 6-12 2-28z',CS)
    def sk(x,y,rot):return G(Ln('M0 30L0-74','#33191a',7)+Ln('M0 30L0-74','#e3bd80',4)+''.join(G(P('M-15-11q15-8 30 0 5 11 0 22-15 7-30 0-5-11 0-22z',c)+S('M-9-6q9-4 16-1-8 1-14 5z','#ffcf8a'),f'translate(0 {q})') for q,c in((-66,'#a8501f'),(-43,'#7fa33e'),(-20,'#a8501f'))),f'translate({x} {y}) rotate({rot})')
    if pose=='hold':top=L+Rr+lf+rf+sk(126,306,-12)+hand(132,312,14,CS)+hand(216,306,14,CS)
    elif pose=='fan0' or pose=='fan1':
        r=8 if pose=='fan0' else -26
        fan=G(P('M-4 10L-4 44h9l-1-34z','#c79a5e')+P('M0 14q-44-6-46-44 8-36 46-36t46 36q-2 38-46 44z','#f4e6c8')+''.join(Ln(f'M0 12L{x} {y}','#d2b888',2) for x,y in((-34,-38),(-18,-56),(0,-60),(18,-56),(34,-38)))+'<text x="0" y="-14" text-anchor="middle" font-size="36" font-weight="900" font-family="Noto Sans CJK TC,Noto Sans CJK JP" fill="#b53a2c">炭</text>',f'translate(262 250) rotate({r}) scale(.92)')
        top=L+lf+sk(126,306,-4)+hand(132,312,14,CS)+fan+P('M238 230q34 8 46 34l-30 26q-16-12-26-26z',CW)+P('M280 262q6 14-4 26l-22 6-8-14z',CS)+hand(262,286,14,CS)
    else: # 揮手招呼
        top=L+lf+hand(132,312,14,CS)+P('M238 230q36-10 52-32l24 26q-26 36-62 46z',CW)+P('M288 202l8-40 22 2 2 44-10 16z',CS)+P('M296 166q-10-18 0-26 6-2 8 10 0-18 10-18 8 2 6 20 6-8 12-2 2 14-10 26-12 8-26-10z',CS)
    band=P('M92 98q88-42 176 0l-3 25q-85-38-170 0z',CW)+S('M170 78h20v22h-20z','#c8362a')+P('M264 102q22-18 32-4 0 14-22 17 20 8 12 20-16 4-26-20z',CW)
    return a,body,top+band
FR=[('wf0n',wfront('ok',0,'note')),('wf1n',wfront('ok',1,'note')),('wf2n',wfront('ok',2,'note')),('wtn',wfront('happy',0,'note')),
 ('wf0t',wfront('ok',0,'tray')),('wf1t',wfront('ok',1,'tray')),('wf2t',wfront('ok',2,'tray')),('wtt',wfront('happy',0,'tray')),
 ('ws0n',wside(0,'note')),('ws1n',wside(1,'note')),('ws0t',wside(0,'tray')),('ws1t',wside(1,'tray')),('wb1',wback(1)),('wb2',wback(2)),
 ('chold',chef('ok','hold')),('cfan0',chef('ok','fan0')),('cfan1',chef('ok','fan1')),('ctalk',chef('happy','hold')),('cwave',chef('happy','wave'))]
if __name__=='__main__':
    import json
    CWd,CH,N=450,562,7
    rows=-(-len(FR)//N);W=Image.new('RGBA',(CWd*N,CH*rows),(0,0,0,0))
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox']);pg=b.new_page(viewport=dict(width=360,height=450),device_scale_factor=2.5)
        for i,(n,(a,body,top)) in enumerate(FR):
            im=''
            if a is not None:
                bio=io.BytesIO();Image.fromarray(a.clip(0,255).astype('uint8')).resize((1080,1350),Image.LANCZOS).save(bio,'png');im=f'<image href="data:image/png;base64,{base64.b64encode(bio.getvalue()).decode()}" width="360" height="450"/>'
            pg.set_content(f'<style>body{{margin:0;background:transparent}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" width="360" height="450" viewBox="0 0 360 450">{DF}{body}{im}{top}</svg>');pg.wait_for_timeout(120)
            W.paste(Image.open(io.BytesIO(pg.screenshot(omit_background=True))).resize((CWd,CH),Image.LANCZOS),(i%N*CWd,i//N*CH))
        b.close()
    W.save(OD+'p_staff.webp',quality=88,method=6)
    # 熟客：正面、笑、側面
    who=['nakamura','mob2','mob4','mob1','misaki','ren','w11','kazuo','mob5','taizo']
    K=RT+'/img/';Q=Image.new('RGBA',(360*len(who),1350),(0,0,0,0))
    for i,n in enumerate(who):
        for j,m in enumerate(('ok','happy','walk')):
            f=glob.glob(f'{K}{n}-{m}-*.webp') or glob.glob(f'{K}{n}-walk-*.webp');Q.paste(Image.open(f[0]).convert('RGBA').resize((360,450)),(i*360,j*450))
    Q.save(OD+'p_guests.webp',quality=84,method=6)
    print(W.size,Q.size,os.path.getsize(OD+'p_staff.webp'),os.path.getsize(OD+'p_guests.webp'))
    V=Image.new('RGB',W.size,(112,88,70));V.paste(W,(0,0),W);V.resize((W.width//2,W.height//2)).save('/tmp/staff_sheet.png')
