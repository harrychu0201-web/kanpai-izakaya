#!/usr/bin/env python3
"""特殊客人（節日客 7 位、神祕訪客 6 位）的立繪：現有客人換色，加上畫的帽子、披風、道具。
貓和雪人整隻用畫的。沒有用 AI 生圖。改了跑：python3 dev/guests/build.py <輸出資料夾>
輸出 13 位 × 5 種（ok/happy/worry/angry/walk）= 360×530 webp 到 img/sg-*.webp，並印出 SPX 要用的檔名表。
座標跟原圖一樣是 360×450，上面多留 80 給帽子（viewBox 從 -80 開始）。前四種表情的頭都在同一個位置；walk 是朝右的側面，另外擺。"""
import json,re,sys,os,hashlib,base64,io,glob
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(HERE,'..','..')
M=['ok','happy','worry','angry','walk']
Y,X=np.mgrid[0:450,0:360]
SRC=open(os.path.join(ROOT,'index.html'),encoding='utf8').read()
def base(n,m):
    t=re.search(r'[{,]'+n+r':(\{ok:[^}]*\})',SRC).group(1);p=dict(re.findall(r"(\w+):'([^']+)'",t));return np.array(Image.open(os.path.join(ROOT,p.get(m,p['ok']))).convert('RGBA')).astype(float)
EMO={}
def base2(n,m,x0=236,at=(288,116)):
    a=base(n,m)
    if m in('worry','angry'):
        o=base(n,'ok');k=(X>x0)&(Y<142);a[k]=o[k]
        EMO['s']=anger(*at) if m=='angry' else G(P(SWEAT,'#8fd0ff')+S('M-6 8q0 8 6 9-10 0-6-9z','#fff'),f'translate({at[0]} {at[1]})')
    return a
def hsv(a):
    c=np.array(Image.fromarray(a[...,:3].clip(0,255).astype('uint8')).convert('HSV')).astype(float);return c[...,0]/255*360,c[...,1]/255,c[...,2]/255
def tint(a,m,lo,hi,g0,g1):
    l=(a[...,:3]@[.3,.59,.11])/255;t=((l-g0)/(g1-g0)).clip(0,1)[...,None]
    a[...,:3]=np.where(m[...,None],np.array(lo)*(1-t)+np.array(hi)*t,a[...,:3])
OUT='stroke="#3a1c1c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'
def P(d,f,x=''): return f'<path {OUT} fill="{f}" d="{d}" {x}/>'
def S(d,f,x=''): return f'<path fill="{f}" d="{d}" {x}/>'
def Ln(d,c='#33191a',w=3.4,x=''): return f'<path fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" d="{d}" {x}/>'
def G(s,t): return f'<g transform="{t}">{s}</g>'
FLIP=lambda s,cx=180:G(s,f'translate({2*cx} 0) scale(-1 1)')

# ---------- 聖誕老人（和男） ----------
def santa(m):
    a=base('kazuo',m);h,s,v=hsv(a)
    arms=(Y>140)&((X<118)|(X>244)) if m=='worry' else (Y>205)&(X<118) if m=='happy' else False
    k=((Y>(225 if m=='walk' else 250))|arms)&(s>.38)&(v<.78)&(Y<360)&(h<45);tint(a,k,(60,14,14),(236,62,50),.12,.55)
    k=(Y>(368 if m=='walk' else 345))&(Y<418)&(X>104)&(X<256)&(v>.35)&(h>24)&(h<60);tint(a,k,(60,14,14),(226,56,46),.12,.78)
    hat=(P('M88 74C96 18 150-30 214-26c52 4 92 40 98 92 2 14-20 18-26 6-6-18-14-26-26-30 6 14 8 24 8 34z','#d8322c')
      +S('M262 44c-16-22-40-34-62-36 24 12 42 34 50 62l16 2c0-10-1-18-4-28z','#a91f22')+S('M112 58c8-32 36-58 74-66-24 16-42 38-48 66z','#f26a55','opacity=".8"')
      +P('M80 78c-10-16 6-32 20-26 6-14 26-16 34-6 10-10 28-8 34 2 10-10 28-8 34 2 12-10 28-4 32 6 14-8 30 0 30 14 10 14-2 30-16 26-10 10-26 8-32 0-10 8-26 8-34-2-10 8-26 6-34-2-10 8-26 6-32-2-12 6-30 4-36-12z','#fdfbf5')
      +S('M88 84c8 10 20 8 28 4 6 8 24 10 34 2 8 10 24 10 34 2 8 10 24 10 34 2 8 6 22 8 30 0 10 2 18-4 20-12 2 14-8 20-18 16-10 10-26 8-32 0-10 8-26 8-34-2-10 8-26 6-34-2-10 8-26 6-32-2-10 4-24 2-30-8z','#d9d5e3')
      +f'<circle {OUT} cx="302" cy="82" r="19" fill="#fdfbf5"/>'+S('M288 90a16 16 0 0 0 30-4 18 18 0 0 1-30 4z','#d9d5e3'))
    if m=='walk':
        belt=P('M130 318q56 10 110 0v15q-54 10-110 0z','#2b1a18')+P('M130 334q-6 26 2 40 54 10 104 0 8-14 3-40-54 10-109 0z','#d8322c')+P('M126 362q-5 10 1 16 60 12 114 0 6-7 1-16-56 10-116 0z','#fdfbf5')+f'<circle {OUT} cx="176" cy="352" r="11" fill="#fdfbf5"/>'+P('M204 314h26v24h-26z','#f3c34a')+S('M211 321h12v10h-12z','#2b1a18')
        return a,'',FLIP(hat,180)+belt
    dy=20 if m=='angry' else 0
    belt=P('M106 338q-6 12 2 18 72 14 144 0 8-6 2-18-72 14-148 0z','#fdfbf5')+S('M108 350q72 14 144 0v5q-72 13-142 1z','#d9d5e3')+P('M112 322q68 12 136 0v14q-68 13-136 0z','#2b1a18')+P('M164 318h32v26h-32z','#f3c34a')+S('M173 326h14v10h-14z','#2b1a18')
    return a,'',G(hat,f'translate(0 {dy})')+belt

# ---------- 魔女（黑髮路人） ----------
def witch(m):
    a=base2('mob0',m);h,s,v=hsv(a)
    k=(Y>205)&(s>.3)&(h>195)&(h<260);tint(a,k,(30,14,46),(150,88,190),.08,.42)
    k=(Y<264)&(s>.05)&(v<.55)&(h>200)&(h<290);tint(a,k,(38,20,60),(158,110,205),.1,.55)
    hat=(P('M36 74c10-22 76-30 146-30s136 10 144 32c6 20-52 26-144 24C92 100 30 96 36 74z','#3d2359')+S('M50 82c30 10 80 12 132 12s104-4 132-14c-10 14-60 18-132 17S62 96 50 82z','#29163f')
      +P('M96 66C110 30 128-20 150-50c16-22 52-30 78-14 14 8 10 22-4 20-14-4-22 2-20 14 8 34 30 66 50 96-46 16-112 16-158 0z','#4b2a6b')+S('M112 60c14-36 28-76 48-98 4 30-8 68-14 102z','#6f45a0')+Ln('M206 6q14 6 24 0M214 28q12 6 24 2','#33194c',3)
      +P('M99 52q80 22 148 0l8 16q-82 24-160 0z','#e8842c')+P('M158 52h30v26h-30z','#f3c34a')+S('M166 60h14v10h-14z','#7a3d12'))
    if m=='walk':
        back=P('M160 226C108 280 84 350 74 404q20-10 32 4 20-14 38 2 18-14 34 0l22-150z','#4b2a6b')+Ln('M140 276q-26 50-34 118M164 292q-14 50-18 106','#33194c',3)
        fr=P('M146 224q-18 20-20 42 38 18 92 4 2-22-14-44-30 14-58-2z','#5d3585')+f'<circle {OUT} cx="208" cy="256" r="9" fill="#f3c34a"/>'
        return a,back,fr+FLIP(hat,184)
    back=P('M110 232C70 290 62 350 66 402q22-10 34 4 20-14 40 2 20-14 40 0 20-14 40 0 18-14 40-2 12-14 34-4c4-60-4-120-44-172z','#4b2a6b')+Ln('M96 290q-14 50-12 104M262 290q16 50 14 104','#33194c',3)
    fr=P('M112 226q-14 22-14 40 40 22 78 18l4-26 6 26q40 2 76-18 0-20-14-40-30 22-66 26-38-4-70-26z','#5d3585')+f'<circle {OUT} cx="181" cy="258" r="11" fill="#f3c34a"/><circle cx="178" cy="254" r="3.5" fill="#fff6d0"/>'
    return a,back,fr+hat

# ---------- 吸血鬼（蓮） ----------
def vamp(m):
    a=base('ren',m);h,s,v=hsv(a)
    k=(Y>148)&(Y<192)&(X>100)&(X<256)&(h>195)&(h<245)&(s>.25);tint(a,k,(70,6,14),(255,90,80),.1,.62)
    sk=(h<40)&(s>.06)&(s<.32)&(v>.8);a[...,:3]=np.where(sk[...,None],a[...,:3]*.35+np.array([226,220,238])*.65*(v[...,None]**.8),a[...,:3])
    k=(Y>222)&(h>195)&(h<250)&(s>.25);tint(a,k,(16,12,20),(86,76,100),.08,.5)
    if m=='walk':
        back=P('M176 222C150 206 116 176 98 136c-6 44 0 80 20 108-28 56-46 104-50 160q24-12 38 2 20-14 40 0l40-120z','#1d1420')+S('M172 232C148 212 122 186 106 156c0 34 8 60 26 86-24 50-42 98-48 148q14-4 22 4c12-60 34-114 66-162z','#b3202c')
        fr=P('M160 218q-10 10-8 24l40 12 26-20q-34-2-58-16z','#1d1420')+f'<circle {OUT} cx="206" cy="240" r="8" fill="#e0303a"/>'+S('M214 200l3 8 4-7z','#fff','stroke="#33191a" stroke-width="1.6"')
        return a,back,fr
    back=(P('M126 222C100 200 72 170 58 128c-8 44 0 84 16 116-22 60-28 118-24 164q26-12 42 2 22-14 44 0h88q22-14 44 0 16-14 42-2c4-46-2-104-24-164 16-32 24-72 16-116-14 42-42 72-68 94z','#1d1420')
      +S('M128 232C104 214 80 186 66 150c-2 40 6 68 20 92-18 54-24 104-22 150q20-6 30 4c4-60 16-116 44-150zM234 232c24-18 48-46 62-82 2 40-6 68-20 92 18 54 24 104 22 150q-20-6-30 4c-4-60-16-116-44-150z','#b3202c')
      +Ln('M96 262q-16 60-16 124M264 262q16 60 16 124','#7d1420',3))
    fr=P('M130 222q-20 8-24 26l40 14 30-30q-26 2-46-10zM230 222q20 8 24 26l-40 14-30-30q26 2 46-10z','#1d1420')+f'<circle {OUT} cx="180" cy="238" r="9" fill="#e0303a"/><circle cx="177" cy="235" r="3" fill="#ffb0a8"/>'
    fg=lambda d:S(d,'#fff','stroke="#33191a" stroke-width="1.6" stroke-linejoin="round"')
    fr+={'ok':fg('M172 205l3 7 4-6zM183 206l4 6 3-7z')+Ln('M166 202q15 8 30 0','#5a2a2a',2.6),'happy':fg('M163 196l4 9 4-8zM184 197l4 8 4-9z'),'worry':fg('M171 204l3 7 4-7zM184 204l3 7 4-7z'),'angry':fg('M185 202l3 7 4-6z')}[m]
    return a,back,fr

# ---------- 殭屍（中村課長） ----------
def zomb(m):
    a=base('nakamura',m);h,s,v=hsv(a)
    sk=((h<42)|(h>345))&(s>.12)&(s<(.62))&(v>.5);
    if m=='angry': sk&=~((X>250)&(Y<80))
    tint(a,sk,(52,80,48),(176,212,142),.2,.9)
    st=Ln('M122 62l34 26M126 78l12-14M138 88l12-14','#33502c')
    ck=Ln('M208 158l24 12M213 168l5-11M223 173l5-11','#33502c')
    band=G(P('M214 55h38q10 0 10 11t-10 11h-38q-10 0-10-11t10-11z','#e9cf9f')+S('M222 57h22v18h-22z','#d4b27c')+Ln('M228 62v.1M238 62v.1M228 70v.1M238 70v.1','#a8834e',3),'translate(-10 10) rotate(38 232 66) translate(35 10) scale(.85)')
    if m=='walk':
        return a,'',G(band,'translate(-22 -4)')+G(st,'translate(66 -8)')+G(ck,'translate(-32 6)')
    bags=S('M118 152q22 24 48 4-20 22-48-4zM186 156q26 18 48-4-22 28-48 4z','#4f6b46','opacity=".45"') if m!='happy' else ''
    th=S('M180 189l5 10 5-9z','#fffdf0','stroke="#33191a" stroke-width="2.5" stroke-linejoin="round"') if m in('ok','angry') else ''
    return a,'',bags+st+ck+band+th

# ---------- 狐仙（美咲） ----------
def fox(m):
    a=(base2('misaki',m,238,(284,128)) if m=='angry' else base('misaki',m));h,s,v=hsv(a)
    k=((h>318)|(h<4))&(s>.42)&(Y<290);tint(a,k,(110,40,14),(255,190,92),.1,.62)
    k=(Y>200)&(s<.25)&(v<.62)&(v>.2)&(Y<395)&(X>62)&(X<298);tint(a,k,(90,14,22),(214,50,52),.12,.5)
    tail=P('M230 330c60 10 100-30 92-86-4-26-20-40-34-34 8 40-20 70-62 84z','#f0a045')+P('M322 244c-4-26-20-40-34-34 4 18 0 34-8 48 18 8 34 2 42-14z','#fff6e6')+Ln('M250 318q36-6 48-36','#c26e22',3)
    ear=lambda:P('M104 84C92 40 92 6 104-14c26 10 46 32 54 58-22 6-40 20-54 40z','#f0a045')+S('M112 62c-6-26-6-44-2-58 16 8 28 22 34 36-14 6-24 12-32 22z','#fff1dc')+S('M101-2q0-10 3-16 16 6 28 18-16-6-31-2z','#5a2a1a')
    mask=(P('M-34-28l8-26 18 16h16l18-16 8 26c6 26-8 52-34 64-26-12-40-38-34-64z','#fffaf0')+S('M-24-34l4-10 8 8zM24-34l-4-10-8 8z','#d8322c')+Ln('M-24-8q10-8 16 4M24-8q-10-8-16 4')
      +Ln('M-30 6q10 0 16 4M-28 14q8 0 12 3M30 6q-10 0-16 4M28 14q-8 0-12 3M0-26v12','#d8322c')+S('M-5 20h10l-5 6z','#33191a'))
    if m=='walk':
        return a,G(FLIP(tail,180),'translate(28 10)'),G(ear(),'translate(20 2)')+G(G(ear(),'translate(360 0) scale(-1 1)'),'translate(-28 4)')+G(mask,'translate(128 92) rotate(-12) scale(.8)')
    flame=S('M172 118q8-14 8-22 0 8 8 22-8 6-16 0z','#e0524a')
    return a,tail,ear()+FLIP(ear())+(G(mask,'translate(96 92) rotate(-24) scale(.92)') if m in('worry','angry') else G(mask,'translate(262 92) rotate(24) scale(.92)'))+flame

# ---------- 落單的情侶（橘髮路人穿白西裝，捧一束玫瑰） ----------
def rose(x,y,r,c='#d2283a'): return G(f'<circle r="15" fill="{c}" {OUT}/>'+Ln('M-8-3q8-10 15-2 2 8-6 9-7-1-5-6','#7d1020',3)+S('M-9 6q8 9 18 0-8 5-18 0z','#ff8a8a','opacity=".5"'),f'translate({x} {y}) scale({r})')
def bouquet(): return (P('M-26 88L-50 0Q0 26 50 0L26 88Q0 100-26 88z','#fff6ec')+S('M-14 88L-24 14Q0 22 24 14L14 88Q0 94-14 88z','#f5c9cf')+P('M-26 58q26 12 52 0l2 14q-28 12-56 0z','#d8455c')
      +P('M-44 4q-14-8-12-24 14 2 18 16zM44 4q14-8 12-24-14 2-18 16z','#4f9a55')+rose(-28,-2,1.02)+rose(28,-2,1.02)+rose(0,4,1.05,'#e23a4a')+rose(-15,-24,1,'#e23a4a')+rose(16,-24,1.02))
def lover(m):
    a=base2('mob4',m);h,s,v=hsv(a)
    k=(Y>206)&(Y<330)&(s<.5)&(v>.3)&(X>92)&(X<268)&~(((Y>308)&(s>.3)));tint(a,k,(96,92,120),(252,250,255),.25,.8)
    k=(Y>318)&(Y<408)&(v>.2)&(s>.2)&(v<.62);tint(a,k,(96,92,120),(238,236,246),.12,.42)
    if m=='walk': return a,'',P('M206 212l18-7 2 16zM224 205l14 4-8 14z','#d8322c')+G(bouquet(),'translate(256 236) rotate(12) scale(.9)')+P('M200 300q24-6 40 4 2 16-14 18-20 0-28-8z','#fbd9b8')
    fr=Ln('M150 214l28 62 32-62','#8a86a6',3)+S('M156 214l23 50 25-50q-22 8-48 0z','#33191a')+P('M178 226l-24-11v25zM182 226l24-11v25z','#d8322c')+f'<circle {OUT} cx="180" cy="227" r="7" fill="#e8564a"/>'
    fl={'worry':rose(228,214,.01),'angry':''}.get(m,'')
    pet=S('M306 262q12 2 10 14-14 2-10-14zM318 236q10 0 11 10-12 3-11-10z','#d2283a','stroke="#33191a" stroke-width="2.5"') if m in('worry','angry') else ''
    return a,'',fr+G(bouquet(),'translate(276 214) rotate(16)' if m not in('worry','angry') else 'translate(264 218) rotate(42)')+P('M236 270q20-8 34 4 4 16-12 20-20 2-28-8z','#fbd9b8')+pet

# ---------- 送巧克力的少女（日向換髮色） ----------
def choco(m):
    a=base('hinata',m);h,s,v=hsv(a)
    org=((h<42)|(h>345))&(s>.52)
    star=(X>215)&(X<272)&(Y>88)&(Y<140)&(h>42)
    face=(Y>138)&(Y<196)&(((X>128)&(X<168))|((X>192)&(X<234)) if m!='walk' else (X>206)&(X<244))&(h>14)&(s>.6)  # 眼睛保留原色
    red=(m=='angry')&(X>222)&(Y<100)&((h<6)|(h>350))
    hair=org&(Y<232)&~star&~red&~face;
    if m=='walk': hair&=~((Y>206)&(X>120)&(h>24)&(s>.8))
    tint(a,hair,(44,20,16),(178,112,82),.12,.72)
    k=org&(Y>(214 if m!='walk' else 208))&(Y<352)&(h>20)&(s>.62);tint(a,k,(140,40,80),(255,166,196),.2,.68)
    bow=P('M0 0C-20-26-50-24-48-4c-2 20 26 24 48 4zM0 0C20-26 50-24 48-4c2 20-26 24-48 4z','#e8476a')+S('M-40-6q14-8 30 2-16-2-30-2zM40-6q-14-8-30 2 16-2 30-2z','#ff9db3')+f'<circle {OUT} r="10" fill="#f56f8c"/>'
    box=(P('M0 60C-62 22-60-34-26-38-10-40-2-28 0-20 2-28 10-40 26-38 60-34 62 22 0 60z','#c42a4a')+S('M-44-12c0-14 10-20 18-20-10 6-12 16-10 30-6-2-8-6-8-10z','#ff8aa0')
      +Ln('M-50 2Q0 18 50 2M0-20V56','#f7c948',8)+G(P('M0 0C-10-22-34-24-34-8c0 14 20 14 34 8zM0 0C10-22 34-24 34-8c0 14-20 14-34 8zM-3 2l-14 24 10-2zM3 2l14 24-10-2z','#f7c948')+f'<circle {OUT} r="7" fill="#ffe69a"/>','translate(0 8)'))
    if m=='walk': return a,'',G(bow,'translate(132 62) rotate(-20) scale(.95)')+G(box,'translate(272 236) rotate(8) scale(.72)')
    hands=P('M222 262q14-22 34-22 16 2 14 16-14 22-38 26z','#ffa9c4')+P('M250 236q14-10 28 0 4 12-8 18-14 2-20-8z','#ffe3cf')+Ln('M262 236l4 7M270 237l2 6','#c98a72',2.5)
    return a,'',G(bow,'translate(124 66) rotate(-18) scale(.92)')+G(box,'translate(270 200) rotate(-4) scale(.86)')+hands

# ---------- 最後一位客人（灰髮路人變幽靈） ----------
def ghost(m):
    a=base2('mob6',m);l=(a[...,:3]@[.3,.59,.11])[...,None]/255
    c=np.array([34,42,82])*(1-l)+np.array([232,244,255])*l;a[...,:3]=c*.92+a[...,:3]*.08
    a[...,3]*=np.clip(1-(Y-262)/130,.0,1)*.94
    fl=lambda x,y,k,r=0:G('<g opacity=".92">'+P('M0 26c-20 0-26-18-16-32 6-10 4-20-2-30 20 4 38 24 34 44-2 12-8 18-16 18z','#6fb6ff')+S('M0 20c-10 0-14-10-8-18 4-6 5-10 4-16 10 6 16 16 14 24-1 6-4 10-10 10z','#e4f5ff')+'</g>',f'translate({x} {y}) rotate({r}) scale({k})')
    if m=='walk': return a,fl(74,150,.95,-10),P('M196 96l34-44 26 50q-32 8-60-6z','#fffdf8')+Ln('M196 96q-46-12-84-6','#fffdf8',7)+fl(306,206,.7,8)
    cloth=Ln('M100 108q80-26 160 0','#33191a',14)+Ln('M100 108q80-26 160 0','#fffdf8',8)+P('M144 98l36-56 36 56q-36-10-72 0z','#fffdf8')+S('M180 48l30 44q-14-4-24-4z','#d5dcef')
    return a,fl(56,134,1.05,-10)+(fl(312,196,.8,10)),cloth

# ---------- 前任老闆（白髮路人穿法被、綁頭巾） ----------
def elder(m):
    a=base2('mob7',m);h,s,v=hsv(a)
    k=(Y>200)&(Y<345)&(h>27)&(h<70)&(s>.17)&(v<.72)&((X<152)|(X>206)|(m=='walk'));tint(a,k,(14,24,60),(70,106,176),.1,.48)
    head=(P('M92 92q88-40 176 0l-2 24q-86-36-172 0z','#fdfbf2')+Ln('M112 84l14 20M142 76l12 22M172 73l10 24M202 74l6 24M230 80l0 22','#3f6fb5',6)
      +P('M262 100q22-22 30-6 2 14-22 18 22 6 14 20-14 8-26-16z','#fdfbf2')+Ln('M274 102l8-6M272 118l8 8','#3f6fb5',4))
    if m=='walk': return a,'',G(FLIP(head,180),'translate(6 0) scale(1 1)')+P('M190 214l14 2 8 94-16 0z','#fdfbf2')
    col=P('M128 214l22-6 14 104h-22zM232 214l-22-6-14 104h22z','#fdfbf2')+f'<text x="144" y="250" font-size="17" font-weight="900" font-family="Noto Sans CJK TC,Noto Sans TC,sans-serif" fill="#b8302a">乾</text><text x="146" y="271" font-size="17" font-weight="900" font-family="Noto Sans CJK TC,sans-serif" fill="#b8302a">杯</text>'
    return a,'',col+head

# ---------- 財神爺（黑髮路人） ----------
def god(m):
    a=base2('mob3',m);h,s,v=hsv(a)
    k=(h>75)&(h<165)&(s>.2)&(Y>195);tint(a,k,(92,12,16),(232,62,46),.12,.5)
    ing=P('M-46-6q8 34 46 34t46-34q-14 6-24 2-6-22-22-22T-22-4q-10 4-24-2z','#f6c53a')+S('M-34 8q10 14 34 14t34-14q-12 8-34 8t-34-8z','#d08f1c')+S('M-10-14q10-8 20 0-10-2-20 0z','#fff2b0')
    wing=lambda:P('M258 60q40-20 72 0 12 14 0 26-34 12-74-6z','#2a1a2a')+Ln('M268 68q28-10 54 2','#f3c34a',4)+f'<circle {OUT} cx="326" cy="73" r="8" fill="#f3c34a"/>'
    cap=(P('M92 84q-4-62 32-84 56-26 112 0 36 22 32 84-88 26-176 0z','#c62a26')+P('M132 34q-4-44 48-58 52 14 48 58-48 12-96 0z','#d93a30')+S('M146 26q0-28 26-40-12 20-10 44z','#f47a62')
      +P('M88 70q92 26 184 0l2 22q-94 28-188 0z','#f3c34a')+S('M94 86q86 24 172 0v5q-86 24-172 0z','#c98a1c')+f'<circle {OUT} cx="180" cy="52" r="15" fill="#46b08a"/><circle cx="175" cy="47" r="4" fill="#c9f5e2"/>'+Ln('M136 56q12-14 24-4M224 56q-12-14-24-4','#f3c34a',5))
    if m=='walk':
        return a,'',G(cap,'translate(14 2) scale(.94 1)')+G(wing(),'translate(-226 6)')+P('M150 214q42 16 74 0 26 60 30 172-66 18-122 0 0-110 18-172z','#d8342c')+S('M156 224q-20 60-20 158 14 6 26 6-10-90 8-158z','#a91f22','opacity=".6"')+Ln('M133 380q58 18 120 0','#f3c34a',7)+P('M136 306q56 14 110 0v16q-56 14-111 0z','#f3c34a')+P('M160 236q28 0 40 24l54 0q4 14-4 30l-62 2q-32-14-28-56z','#e8463a')+Ln('M250 262q4 12-2 26','#f3c34a',6)+P('M232 196q20 2 26 26-10-4-14-8 0 14-10 24-8-20-2-42z','#241a20')+G(ing,'translate(262 262) scale(.8)')
    st={'ok':0,'happy':14,'worry':8,'angry':8}[m]
    be=P('M178 184q-22-10-42 8-6 12-14 14 20 8 38-4 12-6 18-14zM182 184q22-10 42 8 6 12 14 14-20 8-38-4-12-6-18-14z','#241a20',f'transform="translate(0 {-2 if m=="happy" else 0}) "')+P('M168 206q12 6 24 0 2 24-12 40-14-16-12-40z','#241a20',f'transform="translate(0 {st//2})"')
    robe=(P('M136 216q44 18 88 0 34 14 44 78 6 60 12 98-100 26-200 0 6-50 12-98 10-64 44-78z','#d8342c')+S('M118 250q-20 60-24 142 16 6 34 8-16-80-10-150zM262 300q8 50 10 92l-22 6q10-50 12-98z','#a91f22','opacity=".55"')
      +Ln('M84 384q96 24 192 0','#f3c34a',8)+Ln('M180 246v146','#f3c34a',7)+P('M94 304q86 24 172 0l2 18q-88 24-176 0z','#f3c34a')+f'<rect {OUT} x="164" y="306" width="32" height="26" rx="5" fill="#46b08a"/>'
      +P('M120 226q-44 22-50 92 22 16 46 4 12-40 18-70z','#e8463a')+Ln('M74 312q20 14 42 4','#f3c34a',6)+S('M82 324q12 6 22 1l0 10q-12 6-22-2z','#f2c49b','stroke="#33191a" stroke-width="3"')
      +P('M232 224q36 8 58-6 18 14 22 40-18 26-52 28-28-6-34-30z','#e8463a')+Ln('M290 220q16 14 20 38','#f3c34a',6)
      +''.join(f'<g transform="translate({x} {y})">'+Ln('M-10 0a10 10 0 1 1 20 0M-5 2a5 5 0 1 1 10 0','#f3c34a',3)+'</g>' for x,y in((140,276),(220,276),(130,358),(228,358))))
    col=robe+P('M146 218q34 24 68 0l8 12q-42 30-84 0z','#f3c34a')
    return a,FLIP(wing())+wing(),col+be+cap+G(ing,'translate(304 190) rotate(6) scale(.92)')+P('M284 212q18 10 40 0 6 12-4 20-18 8-34 0-8-10-2-20z','#f2c49b')

# ---------- 流浪歌手（棕髮路人，背吉他、戴毛呢帽） ----------
def singer(m):
    a=base2('mob1',m);h,s,v=hsv(a)
    k=(Y>200)&(Y<345)&(s<.2)&(v>.25)&(X>85)&(X<280)&((X<243)|(Y>215));tint(a,k,(38,44,40),(120,146,112),.12,.7)
    hat=(P('M58 70q14-18 60-22h124q48 4 60 24-4 20-122 20T58 70z','#5a4032')+S('M70 76q30 12 110 12t112-12q-10 12-112 12T70 76z','#3d2a20')+P('M106 60q-4-58 24-70 22-8 50 2 28-10 50-2 28 12 24 70-74 16-148 0z','#6f5140')
      +S('M120 48q-2-40 18-52-8 26-6 54z','#957059')+P('M105 44q75 18 150 0v18q-75 18-150 0z','#c8452e')+P('M236 48q30-44 44-46 4 26-30 54z','#f0d9a4')+Ln('M242 48q14-22 30-38','#a3834a',3))
    neck=G(P('M-9-150h18v170h-18z','#8a5230')+Ln('M-4-146v160M4-146v160','#f4e6c4',1.6)+Ln('M-9-120h18M-9-96h18M-9-72h18M-9-48h18M-9-24h18','#d9c28a',2.5)+P('M-13-190h26l-4 42h-18z','#5a3018')+Ln('M-17-180h-6M-17-166h-6M17-180h6M17-166h6','#33191a',7)+Ln('M-17-180h-5M-17-166h-5M17-180h5M17-166h5','#e9dfc8',3),'translate(236 290) rotate(26)')
    body=G(P('M0-62c26 0 34 16 26 34-6 12 0 16 8 24 20 24 6 62-34 62S-54 20-34-4c8-8 14-12 8-24-8-18 0-34 26-34z','#d98a3c')+S('M-36 14c-6 24 10 38 30 38-14-6-24-18-22-40z','#f2b56a')+f'<circle {OUT} cy="8" r="13" fill="#3a2012"/>'+P('M-16 34h32v8h-32z','#5a3018')+Ln('M-4-60v94M4-60v94','#f4e6c4',1.6),'translate(192 316) rotate(58) scale(.92)')
    scarf=P('M122 214q58 32 116 0 12 14 2 28-60 26-120 0-10-14 2-28z','#c8452e')+Ln('M136 224l-4 22M158 232l-2 22M202 232l2 22M224 224l4 22','#f0d9a4',5)
    if m=='walk':
        g=G(P('M0-62c26 0 34 16 26 34-6 12 0 16 8 24 20 24 6 62-34 62S-54 20-34-4c8-8 14-12 8-24-8-18 0-34 26-34z','#d98a3c')+P('M-8-150h16v92h-16z','#8a5230')+P('M-12-186h24l-4 38h-16z','#5a3018'),'translate(108 306) rotate(-18) scale(.95)')
        return a,g,Ln('M150 226q46 20 76 70','#3a2012',8)+G(P('M100 214q50 24 100 0 10 14 2 26-52 22-104 0-8-14 2-26z','#c8452e')+Ln('M116 224l-2 20M140 230l-1 22M166 229l3 21M188 222l5 18','#f0d9a4',5),'translate(34 -2)')+G(hat,'translate(4 2)')
    return a,neck,scarf+Ln('M128 250l96 96','#3a2012',9)+body+hat

# ---------- 雪人（整隻畫） ----------
DEF='<defs><radialGradient id="sn" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f4f8ff"/><stop offset="1" stop-color="#b9cdea"/></radialGradient><radialGradient id="wc" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#fffefa"/><stop offset=".7" stop-color="#fbf4e8"/><stop offset="1" stop-color="#e3d0bd"/></radialGradient></defs>'
SWEAT='M0-20q-14 20-14 28a14 14 0 0 0 28 0q0-8-14-28z'
def anger(x,y): return G(Ln('M-14-5q8 1 9-9M14-5q-8 1-9-9M-14 5q8-1 9 9M14 5q-8-1-9 9','#33191a',10)+Ln('M-14-5q8 1 9-9M14-5q-8 1-9-9M-14 5q8-1 9 9M14 5q-8-1-9 9','#e5463c',5.5),f'translate({x} {y})')
def snow(m):
    arm='M96 290L40 250M58 262l-20 2M56 262l-4-22M264 290l56-40M302 262l20 2M304 262l4-22' if m not in('happy','angry') else 'M96 284L42 222M60 242l-20-6M58 240l2-22M264 284l54-62M300 242l20-6M302 240l-2-22'
    s=DEF+Ln(arm,'#33191a',11)+Ln(arm,'#8f5b36',5)
    s+=f'<path {OUT} fill="url(#sn)" d="M180 226c58-1 101 44 100 100-1 60-44 106-101 106S80 386 79 326c0-56 44-99 101-100z"/>'
    s+=S('M90 356q24 46 90 46t90-48q-16 74-90 76-70-2-90-74z','#a9c0e2','opacity=".5"')
    s+=f'<path {OUT} fill="url(#sn)" d="M180 40c58-1 101 44 100 100-1 58-44 100-100 100S81 198 80 140c-1-56 44-99 100-100z"/>'
    s+=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/><path d="M{x-r} {y+1}a{r} {r} 0 0 0 {2*r} 0" fill="#c9d8ee"/>' for x,y,r in((120,300,5),(238,384,6)))
    e={'ok':'<ellipse cx="138" cy="140" rx="12" ry="16" fill="#33191a"/><ellipse cx="222" cy="140" rx="12" ry="16" fill="#33191a"/><circle cx="142" cy="133" r="5" fill="#fff"/><circle cx="226" cy="133" r="5" fill="#fff"/>'+Ln('M124 112q12-8 24-2M212 110q12-6 24 2')+Ln('M146 192q30 22 60 2')}
    e['walk']=e['ok']
    e['happy']=Ln('M122 144q16-20 32 0M206 144q16-20 32 0','#33191a',6)+P('M144 188q36 10 66-2-4 34-32 34t-34-32z','#8a2430')+S('M156 208q20-12 40 0-8 11-20 11t-20-11z','#ff8a8a')
    e['worry']='<ellipse cx="138" cy="144" rx="11" ry="14" fill="#33191a"/><ellipse cx="222" cy="144" rx="11" ry="14" fill="#33191a"/><circle cx="141" cy="138" r="4.5" fill="#fff"/><circle cx="225" cy="138" r="4.5" fill="#fff"/>'+Ln('M122 120q12-4 22-14M216 106q10 10 22 14')+Ln('M148 200q8-10 16 0t16 0 16 0 12-2')+G(P(SWEAT,'#8fd0ff')+S('M-6 8q0 8 6 9-10 0-6-9z','#fff'),'translate(266 96)')
    e['angry']='<ellipse cx="138" cy="146" rx="11" ry="13" fill="#33191a"/><ellipse cx="222" cy="146" rx="11" ry="13" fill="#33191a"/><circle cx="141" cy="141" r="4" fill="#fff"/><circle cx="225" cy="141" r="4" fill="#fff"/>'+Ln('M118 114l34 16M242 114l-34 16','#33191a',7)+Ln('M150 204q28-18 54 0')+anger(262,92)
    s+='<ellipse cx="112" cy="172" rx="16" ry="9" fill="#f7a8a8" opacity=".75"/><ellipse cx="248" cy="172" rx="16" ry="9" fill="#f7a8a8" opacity=".75"/>'+e[m]
    s+=P('M172 150c10-6 20-2 22 6 24 8 40 12 50 20-20 2-44 2-62-4-12 0-20-14-10-22z','#f0862c')+S('M176 152q10-4 14 6 26 8 40 13-24-3-46-10-8-2-8-9z','#ffb566')+Ln('M196 160l-2 8M212 166l-2 7','#b85c14',3)
    s+=P('M98 218c40 28 124 28 164 0 12 8 12 24 2 32-46 28-122 28-168 0-10-8-10-24 2-32z','#d8322c')+S('M96 240q80 34 168 0 4 6-2 11-46 26-164 0z','#a91f22','opacity=".6"')+P('M216 256l34-10c12 26 16 52 14 80l-34 4c0-28-4-52-14-74z','#d8322c')+Ln('M126 236l-4 26M160 243l-2 26M200 243l2 26M234 236l4 24M226 282l32-8M231 304l33-6','#fff3e0',7)+Ln('M232 332l-2 12M242 331v12M254 329l2 12')
    s+=''.join(f'<circle cx="170" cy="{y}" r="9" fill="#33191a"/><circle cx="167" cy="{y-3}" r="2.6" fill="#8a7a78"/>' for y in(300,340))
    s+=P('M92 66c-2-60 40-96 88-96s92 36 88 96z','#4a9a5a')+S('M106 58c2-40 24-66 54-76-16 18-26 44-26 72z','#74bd7e')+Ln('M150 60c0-34 4-60 14-84M210 60c0-34-4-60-14-84M240 60c-2-30-10-52-24-70M122 60c2-30 8-48 20-64','#2f7040',4)
    s+=P('M84 50q96-22 192 0 8 16 0 32-96-22-192 0-8-16 0-32z','#fff3e0')+Ln('M108 50v24M134 45v24M160 43v23M186 42v24M212 44v24M238 48v24M260 51v24','#d9c4a4',4)+P('M160-34q-8-14 4-22 2-12 16-10 12-8 20 2 14 2 12 16 6 12-6 18-6 10-18 6-14 6-20-4-8 0-8-6z','#fff3e0')+Ln('M172-44l8 4M190-52l-2 8M196-36l-8 0','#d9c4a4',3)
    return None,'',s

# ---------- 喬裝的招財貓（整隻畫：風衣、墨鏡、假鬍子） ----------
def cat(m):
    fur='url(#wc)';s=DEF
    s+=P('M250 376q60 0 56-54-2-22-18-18 4 30-46 40z','#fbf4e8')+Ln('M292 310q8 2 12 10M286 340q12-2 18-8','#c9b6a4',3)
    s+=P('M112 262q-28 60-20 146 88 26 176 0 8-86-20-146z','#c79a5e')+S('M112 270q-20 60-14 130 20 8 34 10-10-70 0-140z','#e0bb80')+Ln('M182 280v136','#8a6234',4)+P('M98 334q82 22 164 0v20q-82 20-164 0z','#a87a42')+P('M166 336h30v26h-30z','#e8c98a')
    s+=''.join(f'<circle cx="{x}" cy="{y}" r="5.5" fill="#6b4622"/>' for x,y in((160,292),(204,292),(158,386),(206,386)))
    s+=P('M120 408q18-10 40 0 0 22-20 22t-20-22zM200 408q22-10 40 0 0 22-20 22t-20-22z',fur)
    up=m in('ok','happy','walk')
    s+=(P('M246 300q34-20 30-80 10-20 30-12 18 12 6 36-2 60-40 92z','#c79a5e')+P('M270 232q-10-34 18-42 32-2 32 28-2 24-26 28-18 0-24-14z',fur)+Ln('M284 196v12M300 195v12','#c9b6a4',4) if up else P('M248 290q28 10 30 48 0 24-20 26-18-2-16-22z','#c79a5e')+P('M236 352q0-14 20-12 20 2 18 18-4 16-22 14-16-4-16-20z',fur))
    s+=P('M112 290q-28 10-30 48 0 24 20 26 18-2 16-22z','#c79a5e')+P('M84 352q0-14 20-12 20 2 18 18-4 16-22 14-16-4-16-20z',fur)
    s+=P('M92 96C82 60 84 30 94 14c26 8 46 26 58 48zM268 96c10-36 8-66-2-82-26 8-46 26-58 48z',fur)+S('M102 70c-4-18-4-30 0-40 14 6 24 16 32 28zM258 70c4-18 4-30 0-40-14 6-24 16-32 28z','#f2a0a0')
    s+=f'<path {OUT} fill="{fur}" d="M180 50c66 0 108 40 108 98 0 62-46 98-108 98S72 210 72 148c0-58 42-98 108-98z"/>'
    s+=S('M214 54q44 14 62 52-26 10-46-6-18-18-16-46z','#e8a04c')+S('M80 128q-6 26 4 48 16-8 14-26-2-16-18-22z','#4a3a38')
    s+=P('M116 238q64 22 128 0l18 26q-30 18-62 20l-20-22-20 22q-34-2-62-20z','#b5874c')+f'<circle {OUT} cx="180" cy="262" r="13" fill="#f3c34a"/>'+Ln('M170 260h20M180 264v8')
    sh=P('M96 128q42-10 74 2l-4 22q-6 20-30 20-34 0-40-44zM264 128q-42-10-74 2l4 22q6 20 30 20 34 0 40-44z','#2a2430')+S('M108 136l16-3-12 24q-6-10-4-21zM202 138l16-4-14 24q-4-10-2-20z','#8f88a4')+Ln('M168 134q12-6 24 0','#33191a',6)
    peek={'ok':G(sh,'translate(0 -2)'),'walk':G(sh,'translate(4 -2)'),
      'happy':Ln('M112 138q18-20 36 0M212 138q18-20 36 0','#33191a',6)+G(sh,'translate(0 -52) '),
      'worry':'<circle cx="134" cy="140" r="15" fill="#f6d04a" stroke="#33191a" stroke-width="4"/><circle cx="226" cy="140" r="15" fill="#f6d04a" stroke="#33191a" stroke-width="4"/><ellipse cx="134" cy="142" rx="4" ry="8" fill="#33191a"/><ellipse cx="226" cy="142" rx="4" ry="8" fill="#33191a"/>'+G(sh,'translate(0 34) rotate(8 180 150)')+G(P(SWEAT,'#8fd0ff'),'translate(276 96)'),
      'angry':sh+Ln('M108 112l42 12M252 112l-42 12','#33191a',7)+anger(270,84)}[m]
    nose=P('M172 178q8-4 16 0-2 9-8 10-6-1-8-10z','#ef8a8a')
    mus=P('M180 192q-14-10-30 0-10 10-26 6 10 18 32 14 16-4 24-12 8 8 24 12 22 4 32-14-16 4-26-6-16-10-30 0z','#5a3a24')+S('M150 196q12-6 24 2-14-2-24-2z','#8a6242')
    mo={'ok':'','walk':'','happy':P('M160 208q20 10 40 0-2 24-20 24t-20-24z','#8a2430'),'worry':Ln('M160 222q7-8 13 0t14 0 13 0'),'angry':Ln('M164 224q16-12 32 0')}[m]
    wh=Ln('M68 172l-22-5M68 186l-22 5M292 172l22-5M292 186l22 5','#33191a',3)
    if m=='worry': mus=G(mus,'translate(8 10) rotate(16 180 200)')
    s+=wh+(nose+mo+mus+peek if m!='worry' else peek+nose+mo+mus)
    return None,'',s

G13={'v1':lover,'v2':choco,'h1':zomb,'h2':vamp,'h3':witch,'x1':santa,'x2':snow,'cat':cat,'ghost':ghost,'fox':fox,'elder':elder,'god':god,'singer':singer}
if __name__=='__main__':
    out=sys.argv[1] if len(sys.argv)>1 else os.path.join(ROOT,'img');os.makedirs(out,exist_ok=True)
    for f in glob.glob(os.path.join(out,'sg-*.webp')): os.remove(f)
    tab={};tot=0
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport=dict(width=360,height=530),device_scale_factor=2)
        for k,f in G13.items():
            tab[k]={}
            for m in M:
                EMO.clear();a,back,front=f(m);front+=EMO.get('s','');im=''
                if a is not None:
                    bio=io.BytesIO();Image.fromarray(a.clip(0,255).astype('uint8')).save(bio,'png');im=f'<image href="data:image/png;base64,{base64.b64encode(bio.getvalue()).decode()}" width="360" height="450"/>'
                pg.set_content(f'<style>body{{margin:0;background:transparent}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" width="360" height="530" viewBox="0 -80 360 530">{back}{im}{front}</svg>')
                pg.wait_for_timeout(60)
                r=Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA').resize((360,530),Image.LANCZOS)
                bio=io.BytesIO();r.save(bio,'webp',quality=88,method=6);d=bio.getvalue();n=f'sg-{k}-{m}-{hashlib.md5(d).hexdigest()[:8]}.webp'
                open(os.path.join(out,n),'wb').write(d);tab[k][m]='img/'+n;tot+=len(d)
        b.close()
    print('const SPX={'+','.join(k+':{'+','.join(f"{m}:'{v}'" for m,v in t.items())+'}' for k,t in tab.items())+'};');print(f'65 張共 {tot//1024} KB',file=sys.stderr)
