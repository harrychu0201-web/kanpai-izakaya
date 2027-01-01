# 把效果圖用的色調（AgX Medium High Contrast、曝光 0.55）存成 32³ 對照表，手機端直接查表。用法：python3 lut.py <輸出資料夾>
import bpy,numpy as np,sys
N=32;g=2.**np.linspace(-10,4,N);r,gg,b=np.meshgrid(g,g,g,indexing='ij')
a=np.ones((N*N,N,4),np.float32)               # 列：b*N+g、行：r
for bi in range(N):
    for gi in range(N):a[bi*N+gi,:,0]=g;a[bi*N+gi,:,1]=g[gi];a[bi*N+gi,:,2]=g[bi]
im=bpy.data.images.new('l',N,N*N,float_buffer=True,alpha=False);im.colorspace_settings.name='Linear Rec.709';im.pixels.foreach_set(a.ravel())
S=bpy.context.scene;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.55
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGB';im.save_render('/tmp/lut.png',scene=S)
from PIL import Image
q=np.asarray(Image.open('/tmp/lut.png').convert('RGB'))[::-1];print(q.shape,q[0,0],q[-1,-1],q[16*N+16,16]);open(sys.argv[1]+'/lut.bin','wb').write(q.tobytes())
