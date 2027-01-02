# 窗外雨巷：先算成一張圖再弄糊（手機上貼在窗外）。python3 window.py → tex/alley.png
import re
s=open('room.py').read();i=s.index("if CAM!='seat':")
s=s[:i]+'''
for o in C.objects:
    if o.location.x>XL-.5 and o.type!='LIGHT' and o.parent is None:o.hide_render=True
for o in C.objects:
    if o.type=='MESH' and o.data.materials and o.data.materials[0].name.startswith('onor'):o.hide_render=True
cam.type='ORTHO';cam.ortho_scale=6.4;cam.dof.use_dof=False;co.location=(XL-.75,1.35,zc+.1);co.rotation_euler=(math.pi/2,0,math.pi/2);asp=2
W,SPP,OUT=1024,24,'/tmp/alley.png';arg=['seat',W_,SPP_,OUT_,'.2'];W_=1024
'''+s[s.index("exec(compile(TAIL_"):]
import sys;sys.argv=['room.py','1024','24','/tmp/alley.png'];__file__='/home/claude/game/after-hours-seating/room.py'
exec(compile(s,'w','exec'))
from PIL import Image,ImageFilter
im=Image.open('/tmp/alley.png').convert('RGB');import numpy as np;a=np.asarray(im).astype(float);g=np.linspace(1,.55,a.shape[0])[:,None,None]*np.array([30,40,62.]);im=Image.fromarray(np.uint8(np.clip(a+g*(1-a/255),0,255)));im.filter(ImageFilter.GaussianBlur(7)).save('tex/alley.png')
