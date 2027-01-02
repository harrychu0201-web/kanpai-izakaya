# 只看空間：沒有人。python3 room.py W SPP OUT [seat|bar|...] 依照片改燈、木紋、牆、雜物
import sys,os
HERE='/home/claude/game/after-hours-seating';W_,SPP_,OUT_=sys.argv[1:4];CAM=sys.argv[4] if len(sys.argv)>4 else 'seat'
src=open(HERE+'/scene.py').read();i=src.index('# ---------- 光 ----------');j=src.index("S.render.engine='CYCLES'")
head=src[:i];TAIL_=src[j:]
exec(compile(open(HERE+'/roomify.py').read(),'roomify','exec'))
sys.argv=['scene.py','seat',W_,SPP_,OUT_];__file__=HERE+'/scene.py'
exec(compile(head,'h','exec'))
for o in list(C.objects):
    if o.type=='LIGHT':bpy.data.objects.remove(o)
bpy.data.objects.remove(e)
import numpy as np
T=.72;Q=random.Random(5);BULBS=[]
p=open(HERE+'/props.py').read();DET=[0]
exec(compile(open(HERE+'/room_add.py').read(),'add','exec'))
if CAM!='seat':
    a,b,f={'bar':((1.35,1.9,1.5),(1.5,8,1.15),74),'walk':((1.3,-1.9,1.55),(.9,4,1.15),80),'wall':((1.2,2.4,1.45),(-1.6,4.4,1.45),74),'right':((1.2,-.9,1.55),(6.9,3.4,1.15),78)}[CAM]
    co.location=a;co.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('-Z','Y').to_euler();cam.angle=math.radians(f);cam.dof.use_dof=False
W,SPP,OUT=int(W_),int(SPP_),OUT_;arg=['seat',W_,SPP_,OUT_,os.environ.get('EV','.5')]
exec(compile(TAIL_,'r','exec'))
