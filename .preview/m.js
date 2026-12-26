/* 量格數用：開在 privacy.html，示範島，不讀寫玩家存檔 */
window.PV=async(js,search)=>{Storage.prototype.setItem=function(){};Storage.prototype.removeItem=function(){};history.replaceState(0,'',location.pathname+search);
document.body.innerHTML='<div id="tw" style="position:fixed;inset:0;background:#000"><canvas class="twcv" style="width:100%;height:100%;display:block"></canvas></div>';document.querySelectorAll('style,link[rel=stylesheet]').forEach(s=>s.remove());
await new Promise((r,j)=>{const s=document.createElement('script');s.src=js;s.onload=r;s.onerror=j;document.head.appendChild(s)});const tw=document.getElementById('tw'),d=Home3D.demoHome();if(!d.home)d.home=Home3D.freshHomeInterior();window.D=0;
window.I=Home3D.island({ld:{set(){},done(){window.D=1},fail(e){window.D='fail '+e}},cv:tw.querySelector('canvas'),root:tw,own:false,data:d,guests:[],me:{src:'',name:'t',av:null},owner:{name:'t'},walk:{},css:Home3D.H3CSS,spawn:'front',houseName:'t',cb:{coins:()=>0,today:()=>0}})};
window.W8=ms=>new Promise(r=>setTimeout(r,ms));
window.FP=async(h,ms=5000)=>{I.setHour(h);I.teleport(0,9.5);await W8(1500);const ts=[];let l=performance.now(),t0=l;await new Promise(r=>{const g=t=>{ts.push(t-l);l=t;I.camSet(.25,9,(t-t0)*.0012);t-t0<ms?requestAnimationFrame(g):r()};requestAnimationFrame(g)});const q=ts.slice(3).sort((a,b)=>a-b);return (1000*q.length/q.reduce((a,b)=>a+b)).toFixed(1)+' p95 '+q[q.length*.95|0].toFixed(0)};
window.GO=async(js,search)=>{await PV(js,search);for(let i=0;i<120&&!D;i++)await W8(250);await W8(3000)};
