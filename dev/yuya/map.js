/* 浴池地圖：湯屋切開來看。屋裡是個人池、大浴場、第三座池子，屋外雪地是露天風呂。
   底圖一張、還沒開的池子各蓋一塊藍布（另外一張小畫布，買下時整塊掀起來飛走）；牌子是 HTML 按鈕，字才能翻譯。 */
const W=1688,H=780,F='"Noto Serif CJK TC",serif',S='"Noto Sans CJK TC",sans-serif';
let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*R();
let x = null, I = {};
const lg=(x0,y0,x1,y1,...c)=>{const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const rg=(cx,cy,r,...c)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const box=(X,Y,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(X,Y,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||4;x.stroke()}};
const blob=(cx,cy,a,b,n,j)=>{const p=[];for(let i=0;i<n;i++){const t=i/n*6.283,k=1+rr(-j,j);p.push([cx+Math.cos(t)*a*k,cy+Math.sin(t)*b*k])}x.beginPath();for(let i=0;i<n;i++){const q=p[i],r=p[(i+1)%n],m=[(q[0]+r[0])/2,(q[1]+r[1])/2];i?x.quadraticCurveTo(q[0],q[1],m[0],m[1]):(x.moveTo((p[n-1][0]+q[0])/2,(p[n-1][1]+q[1])/2),x.quadraticCurveTo(q[0],q[1],m[0],m[1]))}x.closePath()};
function rock(cx,cy,a,b,sn=1,warm=0){x.save();x.fillStyle='rgba(8,14,26,.4)';x.beginPath();x.ellipse(cx,cy+b*.75,a*1.08,b*.42,0,0,7);x.fill();blob(cx,cy,a,b,11,.13);x.fillStyle=lg(cx-a,cy-b,cx+a*.5,cy+b,'#9a9a9c','#6a6a72','#3a3a46');x.fill();x.save();x.clip();
 for(let i=0;i<60;i++){x.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(10,10,24,.12)';x.beginPath();x.ellipse(cx+rr(-a,a),cy+rr(-b,b),rr(2,a*.2),rr(1,b*.12),rr(-.6,.6),0,7);x.fill()}
 x.strokeStyle='rgba(16,16,30,.35)';x.lineWidth=2.4;for(let i=0;i<3;i++){x.beginPath();let X=cx+rr(-a*.7,a*.4),Y=cy+rr(-b*.5,b*.2);x.moveTo(X,Y);for(let k=0;k<4;k++)x.lineTo(X+=rr(4,a*.22),Y+=rr(-2,b*.24));x.stroke()}
 if(warm){x.fillStyle=rg(cx+warm*a*.7,cy,a*1.2,'rgba(255,176,84,.55)','rgba(255,170,80,0)');x.fillRect(cx-a*2,cy-b*2,a*4,b*4)}
 if(sn){x.fillStyle=lg(0,cy-b,0,cy-b*.1,'#fff','#cfe0f4');x.beginPath();x.moveTo(cx-a*1.2,cy-b*1.4);x.lineTo(cx-a*1.1,cy-b*.25);const n=6;for(let i=0;i<=n;i++){const X=cx-a*1.1+a*2.2*i/n;x.quadraticCurveTo(X-a*.18,cy-b*rr(-.02,.16),X,cy-b*rr(.3,.5))}x.lineTo(cx+a*1.2,cy-b*1.4);x.fill()}
 x.restore();x.restore()}
function lantern(X,Y,s){x.fillStyle=rg(X,Y,130*s,'rgba(255,190,96,.55)','rgba(255,170,80,.16)','rgba(255,170,80,0)');x.fillRect(X-140*s,Y-140*s,280*s,280*s);
 x.fillStyle=lg(X-30*s,0,X+30*s,0,'#8a8a90','#5a5a64');x.fillRect(X-9*s,Y+24*s,18*s,56*s);box(X-26*s,Y+74*s,52*s,14*s,4*s,'#6a6a74');box(X-27*s,Y+18*s,54*s,10*s,3*s,'#787880');box(X-20*s,Y-18*s,40*s,37*s,3*s,'#6e6e78');box(X-13*s,Y-12*s,26*s,26*s,2,rg(X,Y,20*s,'#fff6cc','#ffb648'));x.fillStyle='#5c4a40';x.fillRect(X-1.5*s,Y-12*s,3*s,26*s);
 x.fillStyle='#666670';x.beginPath();x.moveTo(X-40*s,Y-14*s);x.quadraticCurveTo(X-20*s,Y-22*s,X-8*s,Y-42*s);x.lineTo(X+8*s,Y-42*s);x.quadraticCurveTo(X+20*s,Y-22*s,X+40*s,Y-14*s);x.closePath();x.fill();x.fillStyle='#f4f8ff';x.beginPath();x.moveTo(X-40*s,Y-18*s);x.quadraticCurveTo(X-20*s,Y-34*s,X-10*s,Y-50*s);x.quadraticCurveTo(X,Y-58*s,X+10*s,Y-50*s);x.quadraticCurveTo(X+20*s,Y-34*s,X+40*s,Y-18*s);x.quadraticCurveTo(X+20*s,Y-24*s,X+10*s,Y-32*s);x.quadraticCurveTo(X,Y-26*s,X-10*s,Y-32*s);x.quadraticCurveTo(X-22*s,Y-22*s,X-40*s,Y-18*s);x.fill()}
function pine(X,Y,s){x.fillStyle='#2a1c18';x.fillRect(X-7*s,Y-20*s,14*s,60*s);for(let i=0;i<5;i++){const w=(120-i*21)*s,y=Y-i*42*s;x.fillStyle=lg(0,y-60*s,0,y,'#2a4a48','#12282e');x.beginPath();x.moveTo(X,y-74*s);for(let k=0;k<=8;k++)x.lineTo(X+w*(.12+k/9),y-60*s+62*s*k/8+(k%2?8:-3)*s);for(let k=8;k>=0;k--)x.lineTo(X-w*(.12+k/9),y-60*s+62*s*k/8+(k%2?8:-3)*s);x.fill();x.fillStyle='rgba(240,247,255,.92)';x.beginPath();x.moveTo(X,y-78*s);x.quadraticCurveTo(X+w*.3,y-46*s,X+w*.82,y-14*s);x.quadraticCurveTo(X+w*.35,y-26*s,X+w*.1,y-36*s);x.quadraticCurveTo(X-w*.3,y-18*s,X-w*.8,y-13*s);x.quadraticCurveTo(X-w*.3,y-46*s,X,y-78*s);x.fill()}}
function bather(k,cx,wy,h,c='120,205,205'){const [im,ch]=I[k],hh=h,ww=h*.8,cut=ch+.02;x.save();x.globalAlpha=.25;x.save();x.beginPath();x.ellipse(cx,wy+h*.06,ww*.34,h*.13,0,0,7);x.clip();x.translate(0,2*wy);x.scale(1,-1);x.drawImage(im,cx-ww/2,wy-hh*cut,ww,hh);x.restore();x.globalAlpha=1;x.drawImage(im,0,0,im.width,im.height*cut,cx-ww/2,wy-hh*cut,ww,hh*cut);x.restore();
 for(let i=0;i<3;i++){x.strokeStyle='rgba(235,255,252,'+(.85-i*.25)+')';x.lineWidth=5-i*1.3;x.beginPath();x.ellipse(cx,wy-1,ww*(.2+i*.09),h*(.03+i*.022),0,.05+i*.08,3.09-i*.08);x.stroke()}
 if(!['emily','soichiro','reiko'].includes(k))box(cx-h*.075,wy-hh*(cut-.075)-h*.03,h*.15,h*.06,h*.02,'#fdf8ea','#b9a68c',2)}
function steam(X,Y,w,n,a=.13){for(let i=0;i<n;i++){const r=rr(40,110),px=X+rr(-w,w),py=Y+rr(-120,20);x.fillStyle=rg(px,py,r,`rgba(255,255,255,${a})`,'rgba(255,255,255,0)');x.fillRect(px-r,py-r,2*r,2*r)}}
function snow(n){for(let i=0;i<n;i++){x.fillStyle=`rgba(255,255,255,${rr(.4,.95)})`;x.beginPath();x.arc(rr(0,W),rr(0,H),rr(1.5,5),0,7);x.fill()}}
function room(X,Y,w,h,wall,fl){box(X,Y,w,h,0,wall);x.fillStyle=fl;x.fillRect(X,Y+h*.66,w,h*.34);for(let i=0;i<9;i++){x.strokeStyle='rgba(60,30,14,.16)';x.lineWidth=2;x.beginPath();x.moveTo(X,Y+h*.66+i*h*.045);x.lineTo(X+w,Y+h*.66+i*h*.045);x.stroke()}}
function tub(cx,cy,w,h,c1,c2){x.fillStyle='rgba(40,16,6,.35)';x.beginPath();x.ellipse(cx,cy+h*.55,w*.56,14,0,0,7);x.fill();const g=lg(cx-w/2,0,cx+w/2,0,'#a8713c','#e6b97c','#b27a42');box(cx-w/2,cy,w,h*.55,10,g,'#5e3516',4);x.strokeStyle='rgba(90,48,18,.5)';x.lineWidth=2.5;for(let X=cx-w/2+24;X<cx+w/2-8;X+=25){x.beginPath();x.moveTo(X,cy+8);x.lineTo(X,cy+h*.55-3);x.stroke()}box(cx-w/2-7,cy+h*.34,w+14,9,4,'#9a8450');
 x.beginPath();x.ellipse(cx,cy,w/2+6,h*.24,0,0,7);x.fillStyle='#d9a764';x.fill();x.strokeStyle='#5e3516';x.lineWidth=4;x.stroke();x.beginPath();x.ellipse(cx,cy,w/2-11,h*.24-9,0,0,7);x.fillStyle=lg(0,cy-h*.2,0,cy+h*.2,c1,c2);x.fill()}
function mural(X,Y,w,h){x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.fillStyle=lg(0,Y,0,Y+h,'#8fd0ec','#d9f1f4');x.fillRect(X,Y,w,h);const m=X+w*.52;x.fillStyle='#4f7fb4';x.beginPath();x.moveTo(m-w*.36,Y+h*.86);x.quadraticCurveTo(m-w*.12,Y+h*.5,m-w*.05,Y+h*.18);x.lineTo(m+w*.05,Y+h*.18);x.quadraticCurveTo(m+w*.12,Y+h*.5,m+w*.36,Y+h*.86);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(m-w*.05,Y+h*.18);x.lineTo(m+w*.05,Y+h*.18);x.lineTo(m+w*.095,Y+h*.42);x.lineTo(m+w*.045,Y+h*.36);x.lineTo(m,Y+h*.46);x.lineTo(m-w*.045,Y+h*.36);x.lineTo(m-w*.095,Y+h*.42);x.fill();x.fillStyle='#3a94ae';x.fillRect(X,Y+h*.82,w,h);x.fillStyle='#4d8a54';x.beginPath();x.ellipse(X+w*.1,Y+h*.84,w*.2,h*.12,0,0,7);x.ellipse(X+w*.95,Y+h*.84,w*.2,h*.1,0,0,7);x.fill();x.restore();x.strokeStyle='#6a3e1e';x.lineWidth=5;x.strokeRect(X,Y,w,h)}
function cloth(cx,cy,w,h,c){x.beginPath();x.moveTo(cx-w*.47,cy-h*.18);x.quadraticCurveTo(cx-w*.2,cy-h*.44,cx,cy-h*.36);x.quadraticCurveTo(cx+w*.25,cy-h*.48,cx+w*.47,cy-h*.18);x.lineTo(cx+w*.55,cy+h*.5);const n=8;for(let i=0;i<n;i++){const X=cx+w*.55-w*1.1*(i+1)/n;x.quadraticCurveTo(X+w*.07,cy+h*(i%2?.62:.42),X,cy+h*.5)}x.closePath();x.fillStyle=lg(0,cy-h*.4,0,cy+h*.55,c,'#17305c');x.fill();x.strokeStyle='#0f2146';x.lineWidth=4;x.stroke();x.save();x.clip();x.strokeStyle='rgba(255,255,255,.17)';x.lineWidth=5;for(let i=0;i<8;i++){const X=cx-w*.42+i*w*.12;x.beginPath();x.moveTo(cx+(X-cx)*.8,cy-h*.34);x.quadraticCurveTo(X+8,cy,cx+(X-cx)*1.16,cy+h*.55);x.stroke()}x.fillStyle='rgba(255,255,255,.2)';for(let j=0;j<4;j++)for(let i=0;i<8;i++){x.beginPath();x.arc(cx-w*.46+i*w*.13+(j%2)*w*.06,cy-h*.2+j*h*.19,5,0,7);x.fill()}x.restore();x.strokeStyle='#d8b46a';x.lineWidth=8;x.beginPath();x.moveTo(cx-w*.53,cy+h*.1);x.quadraticCurveTo(cx,cy+h*.27,cx+w*.53,cy+h*.1);x.stroke()}
function scene(o) { sd = 7;
 x.fillStyle=lg(0,0,0,560,'#14224c','#34508a','#8a93b4');x.fillRect(0,0,W,H);for(let i=0;i<110;i++){x.fillStyle=`rgba(255,250,230,${rr(.3,1)})`;x.beginPath();x.arc(rr(0,W),rr(0,240),rr(.8,2.4),0,7);x.fill()}
 x.fillStyle=lg(0,200,0,560,'#cbd9f0','#5f77a6');x.beginPath();x.moveTo(960,520);x.lineTo(1200,300);x.lineTo(1330,390);x.lineTo(1500,240);x.lineTo(W,380);x.lineTo(W,620);x.lineTo(960,620);x.fill();
 [[1190,560,.85],[1640,500,1.05],[1530,510,.6]].forEach(a=>pine(...a));
 x.fillStyle=lg(0,560,0,H,'#e6eefa','#9fb2d4');x.fillRect(0,640,W,H);x.beginPath();x.moveTo(1080,650);x.quadraticCurveTo(1260,530,1450,540);x.quadraticCurveTo(1600,545,W,520);x.lineTo(W,H);x.lineTo(1080,H);x.fill();
 snow(150); // 房子剖面
 const X0=60,X1=1110,YT=232,YB=664;box(X0-12,YB-6,X1-X0+24,34,4,'#7a7a82','#3a2014',4);
 room(X0,YT,330,YB-YT,'#f3dcae','#c08a50');room(X0+342,YT,X1-X0-342,YB-YT,'#d9ecea','#a9c4c0');
 for(let i=0;i<27;i++)for(let j=0;j<10;j++){x.strokeStyle='rgba(70,120,124,.22)';x.lineWidth=1.5;x.strokeRect(X0+344+i*26,YT+j*29,26,29)}
 mural(480,268,560,132);
 // 個人池：窗、桶
 box(96,272,120,96,4,'#22386a','#6a3e1e',6);x.fillStyle='#fff6d4';x.beginPath();x.arc(172,306,15,0,7);x.fill();x.fillStyle='#6a3e1e';x.fillRect(153,272,5,96);box(258,300,110,8,3,'#9a6432');[[276,'#f3d04e'],[308,'#fff'],[340,'#e8809a']].forEach(([a,c])=>box(a-10,276,20,25,6,c,'#6a3e1e',2.5));
 tub(228,560,230,150,'#f7dd7c','#e8b93a');bather('kazuo',228,562,230);[[160,560],[296,566],[268,582]].forEach(([a,b])=>{x.fillStyle=rg(a-3,b-4,14,'#fff2a0','#e8a820');x.beginPath();x.arc(a,b,12,0,7);x.fill()});
 // 大浴場：兩池＋蓋著布的第三池
 tub(514,560,198,150,'#ffd2dc','#ee92ae');bather('reiko',474,562,205);bather('chiyo',548,566,200);
 tub(742,560,214,150,'#b9efe0','#5cc0a4');bather('taizo',742,562,215);
 if (o.pool3) { tub(974, 560, 198, 150, '#d8c4f4', '#9a80cc'); bather('mob3', 974, 562, 205); }
 steam(228,470,90,7,.2);steam(620,470,200,12,.18);
 // 柱、屋頂
 [X0-8,X0+328,X1-10].forEach(a=>{x.fillStyle=lg(a,0,a+22,0,'#8a5228','#5a3114');x.fillRect(a,YT-6,22,YB-YT+6)});x.fillStyle=lg(0,YT-20,0,YT+8,'#8a5228','#5a3114');x.fillRect(X0-10,YT-18,X1-X0+22,24);
 const roof=(a,b,y,h)=>{x.fillStyle=lg(0,y-h,0,y,'#4a5876','#28324c');x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+70,y-14,a+130,y-h);x.lineTo(b-130,y-h);x.quadraticCurveTo(b-70,y-14,b,y);x.closePath();x.fill();x.save();x.clip();for(let j=0;j<6;j++)for(let i=a;i<b;i+=26){x.strokeStyle='rgba(12,18,36,.55)';x.lineWidth=3;x.beginPath();x.arc(i+(j%2)*13,y-h+j*h/5.2-6,13,0,3.14);x.stroke()}x.restore();x.fillStyle='#f5f9ff';x.beginPath();x.moveTo(a+112,y-h+18);x.lineTo(a+124,y-h-14);x.quadraticCurveTo((a+b)/2,y-h-26,b-124,y-h-14);x.lineTo(b-112,y-h+18);const n=16;for(let i=1;i<=n;i++){const q=b-112-(b-a-224)*i/n;x.quadraticCurveTo(q+(b-a-224)/n/2,y-h+18+(i%3)*12+10,q,y-h+18)}x.fill();x.strokeStyle='#f5f9ff';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(a+6,y-2);x.quadraticCurveTo(a+30,y-6,a+58,y-15);x.moveTo(b-6,y-2);x.quadraticCurveTo(b-30,y-6,b-58,y-15);x.stroke()};
 roof(6,1166,YT-14,104);
 // 走廊到戶外
 x.fillStyle=lg(0,610,0,660,'#c48c50','#8a5a2c');x.beginPath();x.moveTo(1110,628);x.lineTo(1270,618);x.lineTo(1270,640);x.lineTo(1110,664);x.fill();for(let i=0;i<7;i++){x.fillStyle='rgba(60,28,10,.45)';x.fillRect(1124+i*22,624-i*1.4,3,34-i*2)}
 // 露天池（未開：雪蓋著、掛布）
 sd=55;blob(1452,640,196,64,18,.03);x.fillStyle='#25343e';x.fill();blob(1452,640,176,52,18,.03);x.fillStyle=lg(0,590,0,690,'#6fc8c4','#4aa6ac');x.fill();
 [[1300,598,46,30],[1372,576,46,28],[1452,570,46,28],[1532,576,46,28],[1604,600,46,30]].forEach(a=>rock(...a,1));if (o.open) { bather('soichiro', 1390, 634, 190); bather('emily', 1505, 640, 175); steam(1450, 580, 150, 9, .16); }[[1276,650,48,34],[1330,694,58,34],[1424,712,58,30],[1522,708,58,32],[1602,682,56,34],[1636,640,42,30]].forEach(a=>rock(...a,1));
 lantern(1238,572,.72);
}

export const MAPW = W, MAPH = H, FACES = ['kazuo', 'chiyo', 'reiko', 'emily', 'taizo', 'mob3', 'soichiro'];
export function drawMap(c, img, o) { I = img; c.width = W; c.height = H; x = c.getContext('2d'); scene(o); return c; }
// 藍布：X、Y 是畫布左上角在底圖上的位置
export const CLOTH = { pool3: [974, 570, 214, 150, 840, 480, 268, 200], open: [1452, 632, 268, 120, 1290, 555, 324, 160] };
export function drawCloth(k) { const [cx, cy, w, h, X, Y, cw, ch] = CLOTH[k], c = document.createElement('canvas'); c.width = cw; c.height = ch; x = c.getContext('2d'); x.translate(-X, -Y); cloth(cx, cy, w, h, '#3a66ac'); return c; }
