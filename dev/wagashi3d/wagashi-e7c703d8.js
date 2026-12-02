var Wagashi3D=(()=>{var vo=Object.defineProperty;var $h=Object.getOwnPropertyDescriptor;var Jh=Object.getOwnPropertyNames;var Kh=Object.prototype.hasOwnProperty;var Qh=(i,t)=>{for(var e in t)vo(i,e,{get:t[e],enumerable:!0})},tu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Jh(t))!Kh.call(i,s)&&s!==e&&vo(i,s,{get:()=>t[s],enumerable:!(n=$h(t,s))||n.enumerable});return i};var eu=i=>tu(vo({},"__esModule",{value:!0}),i);var Xg={};Qh(Xg,{L:()=>kt,LANGS:()=>Vl,STAFF:()=>go,UPG:()=>Wl,pickLang:()=>Xh,start:()=>Gg});var Ec=0,Zo=1,Tc=2;var tr=1,Sa=2,hs=3,mi=0,Ye=1,He=2,Ti=0,us=1,$o=2,Jo=3,Ko=4,wc=5;var wi=100,Ac=101,Rc=102,Cc=103,Pc=104,Ic=200,Lc=201,Dc=202,Nc=203,Qo=204,tl=205,Uc=206,Fc=207,Oc=208,kc=209,Bc=210,zc=211,Hc=212,Gc=213,Vc=214,qr=0,Yr=1,jr=2,Zi=3,Zr=4,$r=5,Jr=6,Kr=7,er=0,Wc=1,Xc=2,Hn=0,el=1,nl=2,il=3,sl=4,rl=5,al=6,ol=7;var ll=300,Ai=301,ds=302,ba=303,Ea=304,Qr=1e3,Nn=1001,ta=1002,Fe=1003,qc=1004;var nr=1005;var nn=1006,Ta=1007;var Qn=1008;var hn=1009,cl=1010,hl=1011,fs=1012,wa=1013,An=1014,Rn=1015,Cn=1016,Aa=1017,Ra=1018,Ri=1020,ul=35902,dl=35899,fl=1021,pl=1022,Pn=1023,Jn=1026,ti=1027,ir=1028,Ca=1029,gi=1030,Pa=1031;var Ia=1033,sr=33776,rr=33777,ar=33778,or=33779,La=35840,Da=35841,Na=35842,Ua=35843,Fa=36196,Oa=37492,ka=37496,Ba=37488,za=37489,lr=37490,Ha=37491,Ga=37808,Va=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,ja=37814,Za=37815,$a=37816,Ja=37817,Ka=37818,Qa=37819,to=37820,eo=37821,no=36492,io=36494,so=36495,ro=36283,ao=36284,cr=36285,oo=36286;var Ds=2300,ea=2301,Vr=2302,Ho=2303,Go=2400,Vo=2401,Wo=2402;var Yc=3200;var ps=0,jc=1,ei="",We="srgb",Ns="srgb-linear",Us="linear",de="srgb";var Wr=7680;var Zc=519,$c=512,Jc=513,Kc=514,ml=515,Qc=516,th=517,gl=518,_l=519,eh=35044;var xl="300 es",Mn=2e3,$i=2001;function nu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function iu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nh(){let i=Ji("canvas");return i.style.display="block",i}var Jl={},Ki=null;function yl(...i){let t="THREE."+i.shift();Ki?Ki("log",t,...i):console.log(t,...i)}function ih(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=ih(i);let t="THREE."+i.shift();if(Ki)Ki("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=ih(i);let t="THREE."+i.shift();if(Ki)Ki("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ps(...i){let t=i.join(" ");t in Jl||(Jl[t]=!0,Vt(...i))}function sh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rh={[qr]:qr,[jr]:Jr,[Zr]:Zr,[Zi]:$r,[Yr]:Yr,[Jr]:jr,[Kr]:Kr,[$r]:Zi},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=1234567,Is=Math.PI/180,Qi=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function vl(i,t){return(i%t+t)%t}function su(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ru(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function au(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function ou(i,t=1){return t-Math.abs(vl(i,t*2)-t)}function lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function uu(i,t){return i+Math.random()*(t-i)}function du(i){return i*(.5-Math.random())}function fu(i){i!==void 0&&(Kl=i);let t=Kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pu(i){return i*Is}function mu(i){return i*Qi}function gu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ml(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xu(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),d=a((t+n)/2),_=r((t-n)/2),f=a((t-n)/2),g=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*d,l*_,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*_,o*c);break;case"ZXZ":i.set(l*_,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*y,l*g,o*c);break;case"YXY":i.set(l*g,o*d,l*y,o*c);break;case"ZYZ":i.set(l*y,l*g,o*d,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function oh(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bl={DEG2RAD:Is,RAD2DEG:Qi,generateUUID:ms,clamp:ne,euclideanModulo:vl,mapLinear:su,inverseLerp:ru,lerp:Ls,damp:au,pingpong:ou,smoothstep:lu,smootherstep:cu,randInt:hu,randFloat:uu,randFloatSpread:du,seededRandom:fu,degToRad:pu,radToDeg:mu,isPowerOfTwo:gu,ceilPowerOfTwo:_u,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:xu,normalize:oh,denormalize:ah},Rl=class Rl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rl.prototype.isVector2=!0;var jt=Rl,On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],_=n[s+3],f=r[a+0],g=r[a+1],y=r[a+2],T=r[a+3];if(_!==T||l!==f||c!==g||d!==y){let x=l*f+c*g+d*y+_*T;x<0&&(f=-f,g=-g,y=-y,T=-T,x=-x);let u=1-o;if(x<.9995){let b=Math.acos(x),P=Math.sin(b);u=Math.sin(u*b)/P,o=Math.sin(o*b)/P,l=l*u+f*o,c=c*u+g*o,d=d*u+y*o,_=_*u+T*o}else{l=l*u+f*o,c=c*u+g*o,d=d*u+y*o,_=_*u+T*o;let b=1/Math.sqrt(l*l+c*c+d*d+_*_);l*=b,c*=b,d*=b,_*=b}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],_=r[a],f=r[a+1],g=r[a+2],y=r[a+3];return t[e]=o*y+d*_+l*g-c*f,t[e+1]=l*y+d*f+c*_-o*g,t[e+2]=c*y+d*g+o*f-l*_,t[e+3]=d*y-o*_-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),_=o(r/2),f=l(n/2),g=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=f*d*_+c*g*y,this._y=c*g*_-f*d*y,this._z=c*d*y+f*g*_,this._w=c*d*_-f*g*y;break;case"YXZ":this._x=f*d*_+c*g*y,this._y=c*g*_-f*d*y,this._z=c*d*y-f*g*_,this._w=c*d*_+f*g*y;break;case"ZXY":this._x=f*d*_-c*g*y,this._y=c*g*_+f*d*y,this._z=c*d*y+f*g*_,this._w=c*d*_-f*g*y;break;case"ZYX":this._x=f*d*_-c*g*y,this._y=c*g*_+f*d*y,this._z=c*d*y-f*g*_,this._w=c*d*_+f*g*y;break;case"YZX":this._x=f*d*_+c*g*y,this._y=c*g*_+f*d*y,this._z=c*d*y-f*g*_,this._w=c*d*_-f*g*y;break;case"XZY":this._x=f*d*_-c*g*y,this._y=c*g*_-f*d*y,this._z=c*d*y+f*g*_,this._w=c*d*_+f*g*y;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],_=e[10],f=n+o+_;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>_){let g=2*Math.sqrt(1+n-o-_);this._w=(d-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>_){let g=2*Math.sqrt(1+o-n-_);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+_-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cl=class Cl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),_=2*(r*n-a*e);return this.x=e+l*c+a*_-o*d,this.y=n+l*d+o*c-r*_,this.z=s+l*_+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cl.prototype.isVector3=!0;var O=Cl,Mo=new O,Ql=new On,Pl=class Pl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],_=n[7],f=n[2],g=n[5],y=n[8],T=s[0],x=s[3],u=s[6],b=s[1],P=s[4],S=s[7],C=s[2],A=s[5],m=s[8];return r[0]=a*T+o*b+l*C,r[3]=a*x+o*P+l*A,r[6]=a*u+o*S+l*m,r[1]=c*T+d*b+_*C,r[4]=c*x+d*P+_*A,r[7]=c*u+d*S+_*m,r[2]=f*T+g*b+y*C,r[5]=f*x+g*P+y*A,r[8]=f*u+g*S+y*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],_=d*a-o*c,f=o*l-d*r,g=c*r-a*l,y=e*_+n*f+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=_*T,t[1]=(s*c-d*n)*T,t[2]=(o*n-s*a)*T,t[3]=f*T,t[4]=(d*e-s*l)*T,t[5]=(s*r-o*e)*T,t[6]=g*T,t[7]=(n*l-c*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(t,e)),this}rotate(t){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-t)),this}translate(t,e){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pl.prototype.isMatrix3=!0;var Zt=Pl,So=new Zt,tc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yu(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:de,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var se=yu();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=Ji("canvas")),Ni.width=t.width,Ni.height=t.height;let s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vu=0,ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Mu=0,Eo=new O,Qe=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=nn,a=Qn,o=Pn,l=hn,c=i.DEFAULT_ANISOTROPY,d=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ms(),this.name="",this.source=new ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qr:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qr:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=ll;Qe.DEFAULT_ANISOTROPY=1;var Il=class Il{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],_=l[8],f=l[1],g=l[5],y=l[9],T=l[2],x=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(_-T)<.01&&Math.abs(y-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(_+T)<.1&&Math.abs(y+x)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,S=(g+1)/2,C=(u+1)/2,A=(d+f)/4,m=(_+T)/4,w=(y+x)/4;return P>S&&P>C?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=A/n,r=m/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=w/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-y)*(x-y)+(_-T)*(_-T)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(x-y)/b,this.y=(_-T)/b,this.z=(f-d)/b,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;var Te=Il,ia=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fs=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ma=class Ma{constructor(t,e,n,s,r,a,o,l,c,d,_,f,g,y,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,_,f,g,y,T,x)}set(t,e,n,s,r,a,o,l,c,d,_,f,g,y,T,x){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=_,u[14]=f,u[3]=g,u[7]=y,u[11]=T,u[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let f=a*d,g=a*_,y=o*d,T=o*_;e[0]=l*d,e[4]=-l*_,e[8]=c,e[1]=g+y*c,e[5]=f-T*c,e[9]=-o*l,e[2]=T-f*c,e[6]=y+g*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,g=l*_,y=c*d,T=c*_;e[0]=f+T*o,e[4]=y*o-g,e[8]=a*c,e[1]=a*_,e[5]=a*d,e[9]=-o,e[2]=g*o-y,e[6]=T+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,g=l*_,y=c*d,T=c*_;e[0]=f-T*o,e[4]=-a*_,e[8]=y+g*o,e[1]=g+y*o,e[5]=a*d,e[9]=T-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,g=a*_,y=o*d,T=o*_;e[0]=l*d,e[4]=y*c-g,e[8]=f*c+T,e[1]=l*_,e[5]=T*c+f,e[9]=g*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,g=a*c,y=o*l,T=o*c;e[0]=l*d,e[4]=T-f*_,e[8]=y*_+g,e[1]=_,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=g*_+y,e[10]=f-T*_}else if(t.order==="XZY"){let f=a*l,g=a*c,y=o*l,T=o*c;e[0]=l*d,e[4]=-_,e[8]=c*d,e[1]=f*_+T,e[5]=a*d,e[9]=g*_-y,e[2]=y*_-g,e[6]=o*d,e[10]=T*_+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,bu)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),si.crossVectors(n,pn),si.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),si.crossVectors(n,pn)),si.normalize(),br.crossVectors(pn,si),s[0]=si.x,s[4]=br.x,s[8]=pn.x,s[1]=si.y,s[5]=br.y,s[9]=pn.y,s[2]=si.z,s[6]=br.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],_=n[5],f=n[9],g=n[13],y=n[2],T=n[6],x=n[10],u=n[14],b=n[3],P=n[7],S=n[11],C=n[15],A=s[0],m=s[4],w=s[8],H=s[12],F=s[1],B=s[5],V=s[9],J=s[13],D=s[2],Z=s[6],tt=s[10],j=s[14],ut=s[3],K=s[7],at=s[11],ct=s[15];return r[0]=a*A+o*F+l*D+c*ut,r[4]=a*m+o*B+l*Z+c*K,r[8]=a*w+o*V+l*tt+c*at,r[12]=a*H+o*J+l*j+c*ct,r[1]=d*A+_*F+f*D+g*ut,r[5]=d*m+_*B+f*Z+g*K,r[9]=d*w+_*V+f*tt+g*at,r[13]=d*H+_*J+f*j+g*ct,r[2]=y*A+T*F+x*D+u*ut,r[6]=y*m+T*B+x*Z+u*K,r[10]=y*w+T*V+x*tt+u*at,r[14]=y*H+T*J+x*j+u*ct,r[3]=b*A+P*F+S*D+C*ut,r[7]=b*m+P*B+S*Z+C*K,r[11]=b*w+P*V+S*tt+C*at,r[15]=b*H+P*J+S*j+C*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],_=t[6],f=t[10],g=t[14],y=t[3],T=t[7],x=t[11],u=t[15],b=l*g-c*f,P=o*g-c*_,S=o*f-l*_,C=a*g-c*d,A=a*f-l*d,m=a*_-o*d;return e*(T*b-x*P+u*S)-n*(y*b-x*C+u*A)+s*(y*P-T*C+u*m)-r*(y*S-T*A+x*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],_=t[9],f=t[10],g=t[11],y=t[12],T=t[13],x=t[14],u=t[15],b=e*o-n*a,P=e*l-s*a,S=e*c-r*a,C=n*l-s*o,A=n*c-r*o,m=s*c-r*l,w=d*T-_*y,H=d*x-f*y,F=d*u-g*y,B=_*x-f*T,V=_*u-g*T,J=f*u-g*x,D=b*J-P*V+S*B+C*F-A*H+m*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/D;return t[0]=(o*J-l*V+c*B)*Z,t[1]=(s*V-n*J-r*B)*Z,t[2]=(T*m-x*A+u*C)*Z,t[3]=(f*A-_*m-g*C)*Z,t[4]=(l*F-a*J-c*H)*Z,t[5]=(e*J-s*F+r*H)*Z,t[6]=(x*S-y*m-u*P)*Z,t[7]=(d*m-f*S+g*P)*Z,t[8]=(a*V-o*F+c*w)*Z,t[9]=(n*F-e*V-r*w)*Z,t[10]=(y*A-T*S+u*b)*Z,t[11]=(_*S-d*A-g*b)*Z,t[12]=(o*H-a*B-l*w)*Z,t[13]=(e*B-n*H+s*w)*Z,t[14]=(T*P-y*C-x*b)*Z,t[15]=(d*C-_*P+f*b)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,_=o+o,f=r*c,g=r*d,y=r*_,T=a*d,x=a*_,u=o*_,b=l*c,P=l*d,S=l*_,C=n.x,A=n.y,m=n.z;return s[0]=(1-(T+u))*C,s[1]=(g+S)*C,s[2]=(y-P)*C,s[3]=0,s[4]=(g-S)*A,s[5]=(1-(f+u))*A,s[6]=(x+b)*A,s[7]=0,s[8]=(y+P)*m,s[9]=(x-b)*m,s[10]=(1-(f+T))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let c=1/a,d=1/o,_=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=_,Sn.elements[9]*=_,Sn.elements[10]*=_,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Mn,l=!1){let c=this.elements,d=2*r/(e-t),_=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),y,T;if(l)y=r/(a-r),T=a*r/(a-r);else if(o===Mn)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===$i)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=_,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mn,l=!1){let c=this.elements,d=2/(e-t),_=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),y,T;if(l)y=1/(a-r),T=a/(a-r);else if(o===Mn)y=-2/(a-r),T=-(a+r)/(a-r);else if(o===$i)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=_,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ma.prototype.isMatrix4=!0;var ve=Ma,Ui=new O,Sn=new ve,Su=new O(0,0,0),bu=new O(1,1,1),si=new O,br=new O,pn=new O,nc=new ve,ic=new On,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],_=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eu=0,sc=new O,Fi=new On,Xn=new ve,Er=new O,ws=new O,Tu=new O,wu=new On,rc=new O(1,0,0),ac=new O(0,1,0),oc=new O(0,0,1),lc={type:"added"},Au={type:"removed"},Oi={type:"childadded",child:null},To={type:"childremoved",child:null},tn=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new kn,n=new On,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Zt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(rc,t)}rotateY(t){return this.rotateOnAxis(ac,t)}rotateZ(t){return this.rotateOnAxis(oc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rc,t)}translateY(t){return this.translateOnAxis(ac,t)}translateZ(t){return this.translateOnAxis(oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(ws,Er,this.up):Xn.lookAt(Er,ws,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Au),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let _=l[c];r(t.shapes,_)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),_=a(t.shapes),f=a(t.skeletons),g=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),_.length>0&&(n.shapes=_),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new O(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ie=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ru={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let T of t.hand.values()){let x=e.getJointPose(T,n),u=this._getHandJoint(c,T);x!==null&&(u.matrix.fromArray(x.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=x.radius),u.visible=x!==null}let d=c.joints["index-finger-tip"],_=c.joints["thumb-tip"],f=d.position.distanceTo(_.position),g=.02,y=.005;c.inputState.pinching&&f>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=vl(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wo(a,r,t+1/3),this.g=wo(a,r,t),this.b=wo(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return se.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let _=a-o;switch(c=d<=.5?_/(a+o):_/(2-a-o),a){case n:l=(s-r)/_+(s<r?6:0);break;case s:l=(r-n)/_+2;break;case r:l=(n-s)/_+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=We){se.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Tr);let n=Ls(ri.h,Tr.h,e),s=Ls(ri.s,Tr.s,e),r=Ls(ri.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new zt;zt.NAMES=lh;var is=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new O,qn=new O,Ao=new O,Yn=new O,ki=new O,Bi=new O,cc=new O,Ro=new O,Co=new O,Po=new O,Io=new Te,Lo=new Te,Do=new Te,ci=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),qn.subVectors(n,e),Ao.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(qn),l=bn.dot(Ao),c=qn.dot(qn),d=qn.dot(Ao),_=a*c-o*o;if(_===0)return r.set(0,0,0),null;let f=1/_,g=(c*l-o*d)*f,y=(a*d-o*l)*f;return r.set(1-g-y,y,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Io.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Io.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,n),Do.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),qn.subVectors(t,e),bn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),bn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Bi.subVectors(r,n),Ro.subVectors(t,n);let l=ki.dot(Ro),c=Bi.dot(Ro);if(l<=0&&c<=0)return e.copy(n);Co.subVectors(t,s);let d=ki.dot(Co),_=Bi.dot(Co);if(d>=0&&_<=d)return e.copy(s);let f=l*_-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(ki,a);Po.subVectors(t,r);let g=ki.dot(Po),y=Bi.dot(Po);if(y>=0&&g<=y)return e.copy(r);let T=g*c-l*y;if(T<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(Bi,o);let x=d*y-g*_;if(x<=0&&_-d>=0&&g-y>=0)return cc.subVectors(r,s),o=(_-d)/(_-d+(g-y)),e.copy(s).addScaledVector(cc,o);let u=1/(x+T+f);return a=T*u,o=f*u,e.copy(n).addScaledVector(ki,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(As),Ar.subVectors(this.max,As),zi.subVectors(t.a,As),Hi.subVectors(t.b,As),Gi.subVectors(t.c,As),ai.subVectors(Hi,zi),oi.subVectors(Gi,Hi),yi.subVectors(zi,Gi);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-yi.z,yi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,yi.z,0,-yi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-yi.y,yi.x,0];return!No(e,zi,Hi,Gi,Ar)||(e=[1,0,0,0,1,0,0,0,1],!No(e,zi,Hi,Gi,Ar))?!1:(Rr.crossVectors(ai,oi),e=[Rr.x,Rr.y,Rr.z],No(e,zi,Hi,Gi,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new O,new O,new O,new O,new O,new O,new O,new O],En=new O,wr=new wn,zi=new O,Hi=new O,Gi=new O,ai=new O,oi=new O,yi=new O,As=new O,Ar=new O,Rr=new O,vi=new O;function No(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),d=n.dot(vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ue=new O,Cr=new jt,Cu=0,Un=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ah(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):oh(t,this.array)}};var Os=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ks=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pu=new wn,Rs=new O,Uo=new O,ss=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let e=Rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(Uo)),this.expandByPoint(Rs.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Iu=0,vn=new ve,Fo=new tn,Vi=new O,mn=new wn,Cs=new wn,ze=new O,gn=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?ks:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(mn.min,Cs.min),mn.expandByPoint(ze),ze.addVectors(mn.max,Cs.max),mn.expandByPoint(ze)):(mn.expandByPoint(Cs.min),mn.expandByPoint(Cs.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ze.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(t,c),ze.add(Vi)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new O,l[H]=new O;let d=new O,_=new O,f=new O,g=new jt,y=new jt,T=new jt,x=new O,u=new O;function b(H,F,B){c[H]=c[F]=c[B]=1,d.fromBufferAttribute(n,H),_.fromBufferAttribute(n,F),f.fromBufferAttribute(n,B),g.fromBufferAttribute(r,H),y.fromBufferAttribute(r,F),T.fromBufferAttribute(r,B),_.sub(d),f.sub(d),y.sub(g),T.sub(g);let V=1/(y.x*T.y-T.x*y.y);isFinite(V)&&(x.copy(_).multiplyScalar(T.y).addScaledVector(f,-y.y).multiplyScalar(V),u.copy(f).multiplyScalar(y.x).addScaledVector(_,-T.x).multiplyScalar(V),o[H].add(x),o[F].add(x),o[B].add(x),l[H].add(u),l[F].add(u),l[B].add(u))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let H=0,F=P.length;H<F;++H){let B=P[H],V=B.start,J=B.count;for(let D=V,Z=V+J;D<Z;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new O,C=new O,A=new O,m=new O;function w(H){A.fromBufferAttribute(s,H),m.copy(A);let F=o[H];S.copy(F),S.sub(A.multiplyScalar(A.dot(F))).normalize(),C.crossVectors(m,F);let V=C.dot(l[H])<0?-1:1;a.setXYZW(H,S.x,S.y,S.z,V)}for(let H=0,F=n.count;H<F;++H)c[H]&&w(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,d=new O,_=new O;if(t)for(let f=0,g=t.count;f<g;f+=3){let y=t.getX(f+0),T=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,x),d.subVectors(a,r),_.subVectors(s,r),d.cross(_),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,x),o.add(d),l.add(d),c.add(d),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),_.subVectors(s,r),d.cross(_),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,_=o.normalized,f=new c.constructor(l.length*d),g=0,y=0;for(let T=0,x=l.length;T<x;T++){o.isInterleavedBufferAttribute?g=l[T]*o.data.stride+o.offset:g=l[T]*d;for(let u=0;u<d;u++)f[y++]=c[g++]}return new Un(f,d,_)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,_=c.length;d<_;d++){let f=c[d],g=t(f,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let _=0,f=c.length;_<f;_++){let g=c[_];d.push(g.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],_=r[c];for(let f=0,g=_.length;f<g;f++)d.push(_[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let _=a[c];this.addGroup(_.start,_.count,_.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=new O,Lu=new O,Du=new Zt,Tn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oo.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Du.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nu=0,Bn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=us,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=tl,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zn=new O,ko=new O,Pr=new O,Ir=new O,Bs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ko.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),Ir.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pr),o=Ir.dot(this.direction),l=-Ir.dot(Pr),c=Ir.lengthSq(),d=Math.abs(1-a*a),_,f,g,y;if(d>0)if(_=a*l-o,f=a*o-l,y=r*d,_>=0)if(f>=-y)if(f<=y){let T=1/d;_*=T,f*=T,g=_*(_+a*f+2*o)+f*(a*_+f+2*l)+c}else f=r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;else f=-r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;else f<=-y?(_=Math.max(0,-(-a*r+o)),f=_>0?-r:Math.min(Math.max(-r,-l),r),g=-_*_+f*(f+2*l)+c):f<=y?(_=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(_=Math.max(0,-(a*r+o)),f=_>0?r:Math.min(Math.max(-r,-l),r),g=-_*_+f*(f+2*l)+c);else f=a>0?-r:r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(ko).addScaledVector(Pr,f),g}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,_=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(t.min.z-f.z)*_,l=(t.max.z-f.z)*_):(o=(t.max.z-f.z)*_,l=(t.min.z-f.z)*_),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,_=t.x-a.x,f=t.y-a.y,g=t.z-a.z,y=e.x-a.x,T=e.y-a.y,x=e.z-a.z,u=n.x-a.x,b=n.y-a.y,P=n.z-a.z,S=Math.abs(l),C=Math.abs(c),A=Math.abs(d),m,w,H,F,B,V,J,D,Z,tt,j,ut;if(S>=C&&S>=A?(H=l,V=_,Z=y,ut=u,l>=0?(m=c,w=d,F=f,B=g,J=T,D=x,tt=b,j=P):(m=d,w=c,F=g,B=f,J=x,D=T,tt=P,j=b)):C>=A?(H=c,V=f,Z=T,ut=b,c>=0?(m=d,w=l,F=g,B=_,J=x,D=y,tt=P,j=u):(m=l,w=d,F=_,B=g,J=y,D=x,tt=u,j=P)):(H=d,V=g,Z=x,ut=P,d>=0?(m=l,w=c,F=_,B=f,J=y,D=T,tt=u,j=b):(m=c,w=l,F=f,B=_,J=T,D=y,tt=b,j=u)),H===0)return null;let K=m/H,at=w/H,ct=1/H,Lt=F-K*V,qt=B-at*V,it=J-K*Z,St=D-at*Z,Dt=tt-K*ut,wt=j-at*ut,bt=Dt*St-wt*it,Ht=Lt*wt-qt*Dt,Se=it*qt-St*Lt;if(s){if(bt<0||Ht<0||Se<0)return null}else if((bt<0||Ht<0||Se<0)&&(bt>0||Ht>0||Se>0))return null;let Bt=bt+Ht+Se;if(Bt===0)return null;let re=ct*(bt*V+Ht*Z+Se*ut);return(Bt>0?re<0:re>0)?null:this.at(re/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hc=new ve,Mi=new Bs,Lr=new ss,uc=new O,Dr=new O,Nr=new O,Ur=new O,Bo=new O,Fr=new O,dc=new O,Or=new O,Ce=class extends tn{constructor(t=new gn,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],_=r[l];d!==0&&(Bo.fromBufferAttribute(_,t),a?Fr.addScaledVector(Bo,d):Fr.addScaledVector(Bo.sub(e),d))}e.add(Fr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Lr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Lr,uc)===null||Mi.origin.distanceToSquared(uc)>(t.far-t.near)**2))&&(hc.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,_=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,T=f.length;y<T;y++){let x=f[y],u=a[x.materialIndex],b=Math.max(x.start,g.start),P=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let S=b,C=P;S<C;S+=3){let A=o.getX(S),m=o.getX(S+1),w=o.getX(S+2);s=kr(this,u,t,n,c,d,_,A,m,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),T=Math.min(o.count,g.start+g.count);for(let x=y,u=T;x<u;x+=3){let b=o.getX(x),P=o.getX(x+1),S=o.getX(x+2);s=kr(this,a,t,n,c,d,_,b,P,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,T=f.length;y<T;y++){let x=f[y],u=a[x.materialIndex],b=Math.max(x.start,g.start),P=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let S=b,C=P;S<C;S+=3){let A=S,m=S+1,w=S+2;s=kr(this,u,t,n,c,d,_,A,m,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let x=y,u=T;x<u;x+=3){let b=x,P=x+1,S=x+2;s=kr(this,a,t,n,c,d,_,b,P,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Uu(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:i}}function kr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Ur);let d=Uu(i,t,e,n,Dr,Nr,Ur,dc);if(d){let _=new O;ci.getBarycoord(dc,Dr,Nr,Ur,_),s&&(d.uv=ci.getInterpolatedAttribute(s,o,l,c,_,new jt)),r&&(d.uv1=ci.getInterpolatedAttribute(r,o,l,c,_,new jt)),a&&(d.normal=ci.getInterpolatedAttribute(a,o,l,c,_,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};ci.getNormal(Dr,Nr,Ur,f.normal),d.face=f,d.barycoord=_}return d}var rs=class extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,d=Fe,_,f){super(null,a,o,l,c,d,s,r,_,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=new ss,Fu=new jt(.5,.5),Br=new O,hi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],_=r[5],f=r[6],g=r[7],y=r[8],T=r[9],x=r[10],u=r[11],b=r[12],P=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-a,g-d,u-y,C-b).normalize(),s[1].setComponents(c+a,g+d,u+y,C+b).normalize(),s[2].setComponents(c+o,g+_,u+T,C+P).normalize(),s[3].setComponents(c-o,g-_,u-T,C-P).normalize(),n)s[4].setComponents(l,f,x,S).normalize(),s[5].setComponents(c-l,g-f,u-x,C-S).normalize();else if(s[4].setComponents(c-l,g-f,u-x,C-S).normalize(),e===Mn)s[5].setComponents(c+l,g+f,u+x,C+S).normalize();else if(e===$i)s[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);let e=Fu.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new ve,ra=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zs=class extends Qe{constructor(t=[],e=Ai,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends Qe{constructor(t,e,n=An,s,r,a,o=Fe,l=Fe,c,d=Jn,_=1){if(d!==Jn&&d!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:_};super(f,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gs=class extends Kn{constructor(t,e=An,n=Ai,s,r,a=Fe,o=Fe,l,c=Jn){let d={width:t,height:t,depth:1},_=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vs=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],_=[],f=0,g=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(_,2));function y(T,x,u,b,P,S,C,A,m,w,H){let F=S/m,B=C/w,V=S/2,J=C/2,D=A/2,Z=m+1,tt=w+1,j=0,ut=0,K=new O;for(let at=0;at<tt;at++){let ct=at*B-J;for(let Lt=0;Lt<Z;Lt++){let qt=Lt*F-V;K[T]=qt*b,K[x]=ct*P,K[u]=D,c.push(K.x,K.y,K.z),K[T]=0,K[x]=0,K[u]=A>0?1:-1,d.push(K.x,K.y,K.z),_.push(Lt/m),_.push(1-at/w),j+=1}}for(let at=0;at<w;at++)for(let ct=0;ct<m;ct++){let Lt=f+ct+Z*at,qt=f+ct+Z*(at+1),it=f+(ct+1)+Z*(at+1),St=f+(ct+1)+Z*at;l.push(Lt,qt,St),l.push(qt,it,St),ut+=6}o.addGroup(g,ut,H),g+=ut,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bi=class i extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,d=new jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let _=0,f=3;_<=e;_++,f+=3){let g=n+_/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/t+1)/2,d.y=(a[f+1]/t+1)/2,l.push(d.x,d.y)}for(let _=1;_<=e;_++)r.push(_,_+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Me=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],_=[],f=[],g=[],y=0,T=[],x=n/2,u=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new _e(_,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(g,2));function b(){let S=new O,C=new O,A=0,m=(e-t)/n;for(let w=0;w<=r;w++){let H=[],F=w/r,B=F*(e-t)+t;for(let V=0;V<=s;V++){let J=V/s,D=J*l+o,Z=Math.sin(D),tt=Math.cos(D);C.x=B*Z,C.y=-F*n+x,C.z=B*tt,_.push(C.x,C.y,C.z),S.set(Z,m,tt).normalize(),f.push(S.x,S.y,S.z),g.push(J,1-F),H.push(y++)}T.push(H)}for(let w=0;w<s;w++)for(let H=0;H<r;H++){let F=T[H][w],B=T[H+1][w],V=T[H+1][w+1],J=T[H][w+1];(t>0||H!==0)&&(d.push(F,B,J),A+=3),(e>0||H!==r-1)&&(d.push(B,V,J),A+=3)}c.addGroup(u,A,0),u+=A}function P(S){let C=y,A=new jt,m=new O,w=0,H=S===!0?t:e,F=S===!0?1:-1;for(let V=1;V<=s;V++)_.push(0,x*F,0),f.push(0,F,0),g.push(.5,.5),y++;let B=y;for(let V=0;V<=s;V++){let D=V/s*l+o,Z=Math.cos(D),tt=Math.sin(D);m.x=H*tt,m.y=x*F,m.z=H*Z,_.push(m.x,m.y,m.z),f.push(0,F,0),A.x=Z*.5+.5,A.y=tt*.5*F+.5,g.push(A.x,A.y),y++}for(let V=0;V<s;V++){let J=C+V,D=B+V;S===!0?d.push(D,D+1,J):d.push(D+1,D,J),w+=3}c.addGroup(u,w,S===!0?1:2),u+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends Me{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xs=class i extends gn{constructor(t=[new jt(0,-.5),new jt(.5,0),new jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,_=new O,f=new jt,g=new O,y=new O,T=new O,x=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,g.x=u*1,g.y=-x,g.z=u*0,T.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:x=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,g.x=u*1,g.y=-x,g.z=u*0,y.copy(g),g.x+=T.x,g.y+=T.y,g.z+=T.z,g.normalize(),l.push(g.x,g.y,g.z),T.copy(y)}for(let b=0;b<=e;b++){let P=n+b*d*s,S=Math.sin(P),C=Math.cos(P);for(let A=0;A<=t.length-1;A++){_.x=t[A].x*S,_.y=t[A].y,_.z=t[A].x*C,a.push(_.x,_.y,_.z),f.x=b/e,f.y=A/(t.length-1),o.push(f.x,f.y);let m=l[3*A+0]*S,w=l[3*A+1],H=l[3*A+0]*C;c.push(m,w,H)}}for(let b=0;b<e;b++)for(let P=0;P<t.length-1;P++){let S=P+b*t.length,C=S,A=S+t.length,m=S+t.length+1,w=S+1;r.push(C,A,w),r.push(m,w,A)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xe=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,_=t/o,f=e/l,g=[],y=[],T=[],x=[];for(let u=0;u<d;u++){let b=u*f-a;for(let P=0;P<c;P++){let S=P*_-r;y.push(S,-b,0),T.push(0,0,1),x.push(P/o),x.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let P=b+c*u,S=b+c*(u+1),C=b+1+c*(u+1),A=b+1+c*u;g.push(P,S,A),g.push(S,C,A)}this.setIndex(g),this.setAttribute("position",new _e(y,3)),this.setAttribute("normal",new _e(T,3)),this.setAttribute("uv",new _e(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qe=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],_=new O,f=new O,g=[],y=[],T=[],x=[];for(let u=0;u<=n;u++){let b=[],P=u/n,S=a+P*o,C=t*Math.cos(S),A=Math.sqrt(t*t-C*C),m=0;u===0&&a===0?m=.5/e:u===n&&l===Math.PI&&(m=-.5/e);for(let w=0;w<=e;w++){let H=w/e,F=s+H*r;_.x=-A*Math.cos(F),_.y=C,_.z=A*Math.sin(F),y.push(_.x,_.y,_.z),f.copy(_).normalize(),T.push(f.x,f.y,f.z),x.push(H+m,1-P),b.push(c++)}d.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let P=d[u][b+1],S=d[u][b],C=d[u+1][b],A=d[u+1][b+1];(u!==0||a>0)&&g.push(P,S,A),(u!==n-1||l<Math.PI)&&g.push(S,C,A)}this.setIndex(g),this.setAttribute("position",new _e(y,3)),this.setAttribute("normal",new _e(T,3)),this.setAttribute("uv",new _e(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class i extends gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],_=[],f=new O,g=new O,y=new O;for(let T=0;T<=n;T++){let x=a+T/n*o;for(let u=0;u<=s;u++){let b=u/s*r;g.x=(t+e*Math.cos(x))*Math.cos(b),g.y=(t+e*Math.cos(x))*Math.sin(b),g.z=e*Math.sin(x),c.push(g.x,g.y,g.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),y.subVectors(g,f).normalize(),d.push(y.x,y.y,y.z),_.push(u/s),_.push(T/n)}}for(let T=1;T<=n;T++)for(let x=1;x<=s;x++){let u=(s+1)*T+x-1,b=(s+1)*(T-1)+x-1,P=(s+1)*(T-1)+x,S=(s+1)*T+x;l.push(u,b,S),l.push(b,P,S)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pc(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ou(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function El(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var ch={clone:Ci,merge:en},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},aa=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ys=class extends Bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=er,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ui=class extends Bn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ei=class extends Bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=er,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oa=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},la=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vo:r=t,o=2*e-n;break;case Wo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vo:a=t,l=2*n-e;break;case Wo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,_=this._offsetNext,f=this._weightPrev,g=this._weightNext,y=(n-e)/(s-e),T=y*y,x=T*y,u=-f*x+2*f*T-f*y,b=(1+f)*x+(-1.5-2*f)*T+(-.5+f)*y+1,P=(-1-g)*x+(1.5+g)*T+.5*y,S=g*x-g*T;for(let C=0;C!==o;++C)r[C]=u*a[d+C]+b*a[c+C]+P*a[l+C]+S*a[_+C];return r}},ha=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),_=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*d;return r}},ua=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},da=class extends di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,_=this.outTangents;if(!d||!_){let y=(n-e)/(s-e),T=1-y;for(let x=0;x!==o;++x)r[x]=a[c+x]*T+a[l+x]*y;return r}let f=o*2,g=t-1;for(let y=0;y!==o;++y){let T=a[c+y],x=a[l+y],u=g*f+y*2,b=_[u],P=_[u+1],S=t*f+y*2,C=d[S],A=d[S+1],m=Hu(n,e,b,C,s);r[y]=hh(m,T,P,A,x)}return r}};function hh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wi(e,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wi(t.times,Array),values:Wi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zr(t.settings)&&(n.settings={inTangents:Wi(t.settings.inTangents,Array),outTangents:Wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ds:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Vr:e=this.InterpolantFactoryMethodSmooth;break;case Ho:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zr(this.settings)&&(mc(this.settings.inTangents,t),mc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zr(this.settings)&&(gc(this.settings.inTangents,t),gc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&iu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let _=o*n,f=_-n,g=_+n;for(let y=0;y!==n;++y){let T=e[_+y];if(T!==e[f+y]||T!==e[g+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let _=o*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[_+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ea;var fi=class extends _n{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ds;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},js=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends _n{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ds;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="vector";var Xr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(_c(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!_c(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _c(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _a=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,_){return c.push(d,_),this},this.removeHandler=function(d){let _=c.indexOf(d);return _!==-1&&c.splice(_,2),this},this.getHandler=function(d){for(let _=0,f=c.length;_<f;_+=2){let g=c[_],y=c[_+1];if(g.global&&(g.lastIndex=0),g.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uh=new _a,as=class{constructor(t){this.manager=t!==void 0?t:uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,xa=class extends as{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let _=Xi.get(a);_===void 0&&(_=[],Xi.set(a,_)),_.push({onLoad:e,onError:s})}return a}let o=Ji("img");function l(){d(),e&&e(this);let _=Xi.get(this)||[];for(let f=0;f<_.length;f++){let g=_[f];g.onLoad&&g.onLoad(this)}Xi.delete(this),r.manager.itemEnd(t)}function c(_){d(),s&&s(_),Xr.remove(`image:${t}`);let f=Xi.get(this)||[];for(let g=0;g<f.length;g++){let y=f[g];y.onError&&y.onError(_)}Xi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Zs=class extends as{constructor(t){super(t)}load(t,e,n,s){let r=new Qe,a=new xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},$s=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},os=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zo=new ve,xc=new O,yc=new O,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$i||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hr=new O,Gr=new On,Dn=new O,Js=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hr,Gr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Hr,Gr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new O,vc=new jt,Mc=new jt,Ke=class extends Js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,vc,Mc),e.subVectors(Mc,vc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends Js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xo=class extends ya{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Xo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qi=-90,Yi=1,cs=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(qi,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Ke(qi,Yi,t,e);r.layers=this.layers,this.add(r);let a=new Ke(qi,Yi,t,e);a.layers=this.layers,this.add(a);let o=new Ke(qi,Yi,t,e);o.layers=this.layers,this.add(o);let l=new Ke(qi,Yi,t,e);l.layers=this.layers,this.add(l);let c=new Ke(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,_=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(_,f,g),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},va=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tl="\\[\\]\\.:\\/",Gu=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",Vu="[^"+Tl.replace("\\.","")+"]",Wu=/((?:WC+[\/:])*)/.source.replace("WC",wl),Xu=/(WCOD+)?/.source.replace("WCOD",Vu),qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),Yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),ju=new RegExp("^"+Wu+Xu+qu+Yu+"$"),Zu=["material","materials","bones","map"],qo=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gu,"")}static parseTrackName(t){let e=ju.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=qo;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var Sc=new ve,Qs=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(t,e=!0,n=[]){return Yo(t,this,n,e),n.sort(bc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yo(t[s],this,n,e);return n.sort(bc),n}};function bc(i,t){return i.distance-t.distance}function Yo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yo(r[a],t,e,!0)}}var Ll=class Ll{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ll.prototype.isMatrix2=!0;var jo=Ll;function Al(i,t,e,n){let s=$u(n);switch(e){case fl:return i*t;case ir:return i*t/s.components*s.byteLength;case Ca:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case Pa:return i*t*2/s.components*s.byteLength;case pl:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Ia:return i*t*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(t,8)/4;case La:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case Oa:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case lr:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ro:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cr:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $u(i){switch(i){case hn:case cl:return{byteLength:1,components:1};case fs:case hl:case Cn:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case An:case wa:case Rn:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ku(i){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,_=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:_}}function n(o,l,c){let d=l.array,_=l.updateRanges;if(i.bindBuffer(c,o),_.length===0)i.bufferSubData(c,0,d);else{_.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<_.length;g++){let y=_[f],T=_[g];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++f,_[f]=T)}_.length=f+1;for(let g=0,y=_.length;g<y;g++){let T=_[g];i.bufferSubData(c,T.start*d.BYTES_PER_ELEMENT,d,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Wd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$d=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,If=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ap=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,op=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ep=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ip=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Qu,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:fd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:yd,color_pars_vertex:vd,color_vertex:Md,common:Sd,defaultnormal_vertex:bd,displacementmap_pars_vertex:Ed,displacementmap_vertex:Td,emissivemap_fragment:wd,emissivemap_pars_fragment:Ad,colorspace_fragment:Rd,colorspace_pars_fragment:Cd,envmap_fragment:Pd,envmap_common_pars_fragment:Id,envmap_pars_fragment:Ld,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Wd,envmap_vertex:Nd,fog_vertex:Ud,fog_pars_vertex:Fd,fog_fragment:Od,fog_pars_fragment:kd,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:zd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Vd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:Yd,lights_phong_pars_fragment:jd,lights_physical_fragment:Zd,lights_physical_pars_fragment:$d,lights_fragment_begin:Jd,lights_fragment_maps:Kd,lights_fragment_end:Qd,lightprobes_pars_fragment:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:df,morphcolor_vertex:ff,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:yf,normal_pars_vertex:vf,normal_vertex:Mf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:wf,opaque_fragment:Af,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:Pf,dithering_fragment:If,dithering_pars_fragment:Lf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:kf,skinbase_vertex:Bf,skinning_pars_vertex:zf,skinning_vertex:Hf,skinnormal_vertex:Gf,specularmap_fragment:Vf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:jf,uv_pars_fragment:Zf,uv_pars_vertex:$f,uv_vertex:Jf,worldpos_vertex:Kf,background_vert:Qf,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:ap,distance_vert:op,distance_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:_p,meshmatcap_frag:xp,meshnormal_vert:yp,meshnormal_frag:vp,meshphong_vert:Mp,meshphong_frag:Sp,meshphysical_vert:bp,meshphysical_frag:Ep,meshtoon_vert:Tp,meshtoon_frag:wp,points_vert:Ap,points_frag:Rp,shadow_vert:Cp,shadow_frag:Pp,sprite_vert:Ip,sprite_frag:Lp},Tt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Vn={basic:{uniforms:en([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:en([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:en([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:en([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:en([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:en([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:en([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:en([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:en([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:en([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:en([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:en([Tt.common,Tt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:en([Tt.lights,Tt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Vn.physical={uniforms:en([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var lo={r:0,b:0,g:0},Dp=new ve,Nh=new Zt;Nh.set(-1,0,0,0,1,0,0,0,1);function Np(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,d=null,_=0,f=null;function g(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){let S=b.backgroundBlurriness>0;P=t.get(P,S)}return P}function y(b){let P=!1,S=g(b);S===null?x(a,o):S&&S.isColor&&(x(S,1),P=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(b,P){let S=g(P);S&&S.isCubeTexture?(c===void 0&&(c=new Ce(new an(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ci(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(P.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nh),c.material.toneMapped=se.getTransfer(S.colorSpace)!==de,(d!==S||_!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,_=S.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ce(new Xe(2,2),new zn({name:"BackgroundMaterial",uniforms:Ci(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=se.getTransfer(S.colorSpace)!==de,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||_!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,_=S.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,P){b.getRGB(lo,El(i)),e.buffers.color.setClear(lo.r,lo.g,lo.b,P,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,P=1){a.set(b),o=P,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:y,addToRenderList:T,dispose:u}}function Up(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(B,V,J,D,Z){let tt=!1,j=_(B,D,J,V);r!==j&&(r=j,c(r.object)),tt=g(B,D,J,Z),tt&&y(B,D,J,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,S(B,V,J,D),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function d(B){return i.deleteVertexArray(B)}function _(B,V,J,D){let Z=D.wireframe===!0,tt=n[V.id];tt===void 0&&(tt={},n[V.id]=tt);let j=B.isInstancedMesh===!0?B.id:0,ut=tt[j];ut===void 0&&(ut={},tt[j]=ut);let K=ut[J.id];K===void 0&&(K={},ut[J.id]=K);let at=K[Z];return at===void 0&&(at=f(l()),K[Z]=at),at}function f(B){let V=[],J=[],D=[];for(let Z=0;Z<e;Z++)V[Z]=0,J[Z]=0,D[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:D,object:B,attributes:{},index:null}}function g(B,V,J,D){let Z=r.attributes,tt=V.attributes,j=0,ut=J.getAttributes();for(let K in ut)if(ut[K].location>=0){let ct=Z[K],Lt=tt[K];if(Lt===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Lt=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Lt=B.instanceColor)),ct===void 0||ct.attribute!==Lt||Lt&&ct.data!==Lt.data)return!0;j++}return r.attributesNum!==j||r.index!==D}function y(B,V,J,D){let Z={},tt=V.attributes,j=0,ut=J.getAttributes();for(let K in ut)if(ut[K].location>=0){let ct=tt[K];ct===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(ct=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(ct=B.instanceColor));let Lt={};Lt.attribute=ct,ct&&ct.data&&(Lt.data=ct.data),Z[K]=Lt,j++}r.attributes=Z,r.attributesNum=j,r.index=D}function T(){let B=r.newAttributes;for(let V=0,J=B.length;V<J;V++)B[V]=0}function x(B){u(B,0)}function u(B,V){let J=r.newAttributes,D=r.enabledAttributes,Z=r.attributeDivisors;J[B]=1,D[B]===0&&(i.enableVertexAttribArray(B),D[B]=1),Z[B]!==V&&(i.vertexAttribDivisor(B,V),Z[B]=V)}function b(){let B=r.newAttributes,V=r.enabledAttributes;for(let J=0,D=V.length;J<D;J++)V[J]!==B[J]&&(i.disableVertexAttribArray(J),V[J]=0)}function P(B,V,J,D,Z,tt,j){j===!0?i.vertexAttribIPointer(B,V,J,Z,tt):i.vertexAttribPointer(B,V,J,D,Z,tt)}function S(B,V,J,D){T();let Z=D.attributes,tt=J.getAttributes(),j=V.defaultAttributeValues;for(let ut in tt){let K=tt[ut];if(K.location>=0){let at=Z[ut];if(at===void 0&&(ut==="instanceMatrix"&&B.instanceMatrix&&(at=B.instanceMatrix),ut==="instanceColor"&&B.instanceColor&&(at=B.instanceColor)),at!==void 0){let ct=at.normalized,Lt=at.itemSize,qt=t.get(at);if(qt===void 0)continue;let it=qt.buffer,St=qt.type,Dt=qt.bytesPerElement,wt=St===i.INT||St===i.UNSIGNED_INT||at.gpuType===wa;if(at.isInterleavedBufferAttribute){let bt=at.data,Ht=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Se=at.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Bt=0;Bt<K.locationSize;Bt++)u(K.location+Bt,bt.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Bt=0;Bt<K.locationSize;Bt++)x(K.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Bt=0;Bt<K.locationSize;Bt++)P(K.location+Bt,Lt/K.locationSize,St,ct,Ht*Dt,(Se+Lt/K.locationSize*Bt)*Dt,wt)}else{if(at.isInstancedBufferAttribute){for(let bt=0;bt<K.locationSize;bt++)u(K.location+bt,at.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let bt=0;bt<K.locationSize;bt++)x(K.location+bt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let bt=0;bt<K.locationSize;bt++)P(K.location+bt,Lt/K.locationSize,St,ct,Lt*Dt,Lt/K.locationSize*bt*Dt,wt)}}else if(j!==void 0){let ct=j[ut];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(K.location,ct);break;case 3:i.vertexAttrib3fv(K.location,ct);break;case 4:i.vertexAttrib4fv(K.location,ct);break;default:i.vertexAttrib1fv(K.location,ct)}}}}b()}function C(){H();for(let B in n){let V=n[B];for(let J in V){let D=V[J];for(let Z in D){let tt=D[Z];for(let j in tt)d(tt[j].object),delete tt[j];delete D[Z]}}delete n[B]}}function A(B){if(n[B.id]===void 0)return;let V=n[B.id];for(let J in V){let D=V[J];for(let Z in D){let tt=D[Z];for(let j in tt)d(tt[j].object),delete tt[j];delete D[Z]}}delete n[B.id]}function m(B){for(let V in n){let J=n[V];for(let D in J){let Z=J[D];if(Z[B.id]===void 0)continue;let tt=Z[B.id];for(let j in tt)d(tt[j].object),delete tt[j];delete Z[B.id]}}}function w(B){for(let V in n){let J=n[V],D=B.isInstancedMesh===!0?B.id:0,Z=J[D];if(Z!==void 0){for(let tt in Z){let j=Z[tt];for(let ut in j)d(j[ut].object),delete j[ut];delete Z[tt]}delete J[D],Object.keys(J).length===0&&delete n[V]}}}function H(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:F,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:x,disableUnusedAttributes:b}}function Fp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Pn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==hn&&m!==Rn&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Vt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:x,maxAttributes:u,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:S,maxSamples:C,samples:A}}function kp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(_,f){let g=_.length!==0||f||n!==0||s;return s=f,n=_.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,f){e=d(_,f,0)},this.setState=function(_,f,g){let y=_.clippingPlanes,T=_.clipIntersection,x=_.clipShadows,u=i.get(_);if(!s||y===null||y.length===0||r&&!x)r?d(null):c();else{let b=r?0:n,P=b*4,S=u.clippingState||null;l.value=S,S=d(y,f,P,g);for(let C=0;C!==P;++C)S[C]=e[C];u.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(_,f,g,y){let T=_!==null?_.length:0,x=null;if(T!==0){if(x=l.value,y!==!0||x===null){let u=g+T*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<u)&&(x=new Float32Array(u));for(let P=0,S=g;P!==T;++P,S+=4)a.copy(_[P]).applyMatrix4(b,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,x}}var dr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new an(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ti});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=nn),new cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},dh=256,Bp=3,zp=20,Uh=256,Fh=16,Hp=3,Gp=new O,Vp=new zt,ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cs(1,10,null),this._boxMesh=new Ce(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let _=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(Vp));let x=new cs(n,s,d);return x.position.copy(o),x.update(l,t),l.autoClear=_,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=y,t.background=T,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dh,Ml(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===ds?this._setSize(t.image.length===0?dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fh(t,!1,!1),n=Math.log2(t)-Bp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ai||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ph()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wp(),this._integrationMaterial=Xp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function fh(i,t,e){return new dr(i,{minFilter:Qn,generateMipmaps:t,type:Cn,colorSpace:Ns,depthBuffer:e})}function fr(i,t,e){return new zn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ye,blending:Ti,depthTest:!1,depthWrite:!1})}function Wp(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xp(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qp(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ph(){return fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mh(){return fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===ba||g===Ea)if(t.has(f)){let y=t.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let T=new dr(y.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",c),o(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,y=g===ba||g===Ea,T=g===Ai||g===ds;if(y||T){let x=e.get(f),u=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new ho(i)),x=y?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return y&&b&&b.height>0||T&&b&&l(b)?(n===null&&(n=new ho(i)),x=y?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,g){return g===ba?f.mapping=Ai:g===Ea&&(f.mapping=ds),f}function l(f){let g=0,y=6;for(let T=0;T<y;T++)f[T]!==void 0&&g++;return g===y}function c(f){let g=f.target;g.removeEventListener("dispose",c);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function d(f){let g=f.target;g.removeEventListener("dispose",d);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function jp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function d(y){let T=y.attributes;for(let x in T)t.update(T[x],i.ARRAY_BUFFER)}function _(y){let T=y.index,x=y.attributes.position,u=0;if(x===void 0)return;let b=T!==null?T.array.length:x.array.length/3-1,P=x.count>=65535?ks:Os,S=new P(Math.ceil(b/3)*6,1),C=S.array;if(T!==null){let m=T.array;u=T.version;for(let w=0,H=0;w<b;w+=3){let F=m[w+0],B=m[w+1],V=m[w+2];C[H++]=F,C[H++]=B,C[H++]=B,C[H++]=V,C[H++]=V,C[H++]=F}}else{u=x.version;for(let m=0,w=0;m<b;m+=3){let H=m+0,F=m+1,B=m+2;C[w++]=H,C[w++]=F,C[w++]=F,C[w++]=B,C[w++]=B,C[w++]=H}}S.version=u;let A=r.get(y);A&&t.remove(A),r.set(y,S)}function f(y){let T=r.get(y);if(T){let x=y.index;x!==null&&T.version<x.version&&_(y)}else _(y);return r.get(y)}function g(){for(let y in s){let T=s[y].deref();T!==void 0&&l(T)}}return{get:c,update:d,getWireframeAttribute:f,dispose:g}}function $p(i,t,e){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function l(_,f){i.drawElements(n,f,r,_*a),e.update(f,n,1)}function c(_,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,_*a,g),e.update(f,n,g))}function d(_,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,_,0,g);let T=0;for(let x=0;x<g;x++)T+=f[x];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Jp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kp(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==_){let H=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],P=0;g===!0&&(P=1),y===!0&&(P=2),T===!0&&(P=3);let S=o.attributes.position.count*P,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*C*4*_),m=new Fs(A,S,C,_);m.type=Rn,m.needsUpdate=!0;let w=P*4;for(let F=0;F<_;F++){let B=x[F],V=u[F],J=b[F],D=S*C*4*F;for(let Z=0;Z<B.count;Z++){let tt=Z*w;g===!0&&(s.fromBufferAttribute(B,Z),A[D+tt+0]=s.x,A[D+tt+1]=s.y,A[D+tt+2]=s.z,A[D+tt+3]=0),y===!0&&(s.fromBufferAttribute(V,Z),A[D+tt+4]=s.x,A[D+tt+5]=s.y,A[D+tt+6]=s.z,A[D+tt+7]=0),T===!0&&(s.fromBufferAttribute(J,Z),A[D+tt+8]=s.x,A[D+tt+9]=s.y,A[D+tt+10]=s.z,A[D+tt+11]=J.itemSize===4?s.w:1)}}f={count:_,texture:m,size:new jt(S,C)},n.set(o,f),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let T=0;T<c.length;T++)g+=c[T];let y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qp(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,_=c.geometry,f=t.get(c,_);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var tm={[el]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function em(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new gn;d.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new _e([0,2,0,0,2,0],2));let _=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(d,_),g=new Ks(-1,1,1,-1,0,1),y=null,T=null,x=!1,u,b=null,P=[],S=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),l!==null&&l.setSize(C,A);for(let m=0;m<P.length;m++){let w=P[m];w.setSize&&w.setSize(C,A)}},this.setEffects=function(C){P=C,S=P.length>0&&P[0].isRenderPass===!0;let A=a.width,m=a.height;P.length>0&&o===null&&(o=new sn(A,m,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(A,m,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&P.some(H=>H.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Kn(A,m),r===!0&&(c.format=ti,c.type=Ri)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let H=0;H<P.length;H++){let F=P[H];F.setSize&&F.setSize(A,m),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(C,A){if(x||C.toneMapping===Hn&&P.length===0)return!1;if(b=A,A!==null){let m=A.width,w=A.height;(a.width!==m||a.height!==w)&&this.setSize(m,w)}return S===!1&&C.setRenderTarget(a),u=C.toneMapping,C.toneMapping=Hn,!0},this.hasRenderPass=function(){return S},this.end=function(C,A){C.toneMapping=u,x=!0;let m=a,w=o;for(let H=0;H<P.length;H++){let F=P[H];F.enabled!==!1&&(F.render(C,w,m,A),F.needsSwap!==!1&&(m=w,w=w===o?l:o))}if(y!==C.outputColorSpace||T!==C.toneMapping){y=C.outputColorSpace,T=C.toneMapping,_.defines={},se.getTransfer(y)===de&&(_.defines.SRGB_TRANSFER="");let H=tm[T];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=m.texture,C.setRenderTarget(b),C.render(f,g),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),_.dispose()}}var Oh=new Qe,kh=new Kn(1,1),Bh=new Gs(1),zh=new Fs,Hh=new sa,Gh=new zs,gh=[],_h=[],xh=new Float32Array(16),yh=new Float32Array(9),vh=new Float32Array(4);function _s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),ke(e,n)}}function om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),ke(e,n)}}function lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),ke(e,n)}}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function po(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=po(kh):r=Oh,e.setTexture2D(t||r,s)}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hh,s)}function ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=po(Bh):r=Gh,e.setTextureCube(t||r,s)}function vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zh,s)}function Mm(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return am;case 35675:return om;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return vm}}function Sm(i,t){i.uniform1fv(this.addr,t)}function bm(i,t){let e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function Em(i,t){let e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function Tm(i,t){let e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function wm(i,t){let e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Am(i,t){let e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rm(i,t){let e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cm(i,t){i.uniform1iv(this.addr,t)}function Pm(i,t){i.uniform2iv(this.addr,t)}function Im(i,t){i.uniform3iv(this.addr,t)}function Lm(i,t){i.uniform4iv(this.addr,t)}function Dm(i,t){i.uniform1uiv(this.addr,t)}function Nm(i,t){i.uniform2uiv(this.addr,t)}function Um(i,t){i.uniform3uiv(this.addr,t)}function Fm(i,t){i.uniform4uiv(this.addr,t)}function Om(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=po(kh):a=Oh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function km(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hh,r[a])}function Bm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=po(Bh):a=Gh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zh,r[a])}function Hm(i){switch(i){case 5126:return Sm;case 35664:return bm;case 35665:return Em;case 35666:return Tm;case 35674:return wm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Pm;case 35668:case 35672:return Im;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Nm;case 36295:return Um;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mm(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hm(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function Mh(i,t){i.seq.push(t),i.map[t.id]=t}function Gm(i,t,e){let n=i.name,s=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),a=Dl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mh(e,c===void 0?new Ul(o,i,t):new Fl(o,i,t));break}else{let _=e.map[o];_===void 0&&(_=new Ol(o),Mh(e,_)),e=_}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vm=37297,Wm=0;function Xm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bh=new Zt;function qm(i){se._getMatrix(bh,se.workingColorSpace,i);let t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xm(i.getShaderSource(t),o)}else return r}function Ym(i,t){let e=qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jm={[el]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[sl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function Zm(i,t){let e=jm[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var co=new O;function $m(){se.getLuminanceCoefficients(co);let i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Km(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ur(i){return i!==""}function Th(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(tg,eg)}function eg(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kl(e)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(ng,ig)}function ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sg={[tr]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function rg(i){return sg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ag={[ds]:"ENVMAP_MODE_REFRACTION"};function og(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ag[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lg={[er]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[Xc]:"ENVMAP_BLENDING_ADD"};function cg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lg[i.combine]||"ENVMAP_BLENDING_NONE"}function hg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=og(e),_=cg(e),f=Jm(e),g=Km(r),y=s.createProgram(),T,x,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),x.length>0&&(x+=`
`)):(T=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),x=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?te.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Ym("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),a=kl(a),a=Th(a,e),a=wh(a,e),o=kl(o),o=Th(o,e),o=wh(o,e),a=Ah(a),o=Ah(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=u+T+a,P=u+x+o,S=Sh(s,s.VERTEX_SHADER,b),C=Sh(s,s.FRAGMENT_SHADER,P);s.attachShader(y,S),s.attachShader(y,C),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(F){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(S)||"",J=s.getShaderInfoLog(C)||"",D=B.trim(),Z=V.trim(),tt=J.trim(),j=!0,ut=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,C);else{let K=Eh(s,S,"vertex"),at=Eh(s,C,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+K+`
`+at)}else D!==""?Vt("WebGLProgram: Program Info Log:",D):(Z===""||tt==="")&&(ut=!1);ut&&(F.diagnostics={runnable:j,programLog:D,vertexShader:{log:Z,prefix:T},fragmentShader:{log:tt,prefix:x}})}s.deleteShader(S),s.deleteShader(C),m=new gs(s,y),w=Qm(s,y)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(y,Vm)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=C,this}var ug=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=ug++,this.code=t,this.usedTimes=0}};function dg(i){return i===gi||i===lr||i===cr}function fg(i,t,e,n,s,r){let a=new es,o=new Bl,l=new Set,c=[],d=new Map,_=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,w,H,F,B,V){let J=F.fog,D=B.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?F.environment:null,tt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,j=t.get(m.envMap||Z,tt),ut=f[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&Vt("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let at=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=at!==void 0?at.length:0,Lt=0;D.morphAttributes.position!==void 0&&(Lt=1),D.morphAttributes.normal!==void 0&&(Lt=2),D.morphAttributes.color!==void 0&&(Lt=3);let qt,it,St,Dt;if(ut){let mt=Vn[ut];qt=mt.vertexShader,it=mt.fragmentShader}else{qt=m.vertexShader,it=m.fragmentShader;let mt=o.getVertexShaderStage(m),ae=o.getFragmentShaderStage(m);o.update(m,mt,ae),St=mt.id,Dt=ae.id}let wt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ht=B.isInstancedMesh===!0,Se=B.isBatchedMesh===!0,Bt=!!m.map,re=!!m.matcap,he=!!j,$t=he&&j.isPMREMTexture===!0,we=!!m.aoMap,be=!!m.lightMap,me=!!m.bumpMap&&m.wireframe===!1,Ct=!!m.normalMap,on=!!m.displacementMap,Pe=!!m.emissiveMap,Ge=!!m.metalnessMap,ln=!!m.roughnessMap,je=m.anisotropy>0,k=m.clearcoat>0,cn=m.diffuseRoughness>0,N=m.dispersion>0,fe=m.retroreflectivity>0,xt=m.iridescence>0,ce=m.sheen>0,Ft=m.transmission>0,Wt=je&&!!m.anisotropyMap,R=k&&!!m.clearcoatMap,v=k&&!!m.clearcoatNormalMap,W=k&&!!m.clearcoatRoughnessMap,ht=cn&&!!m.diffuseRoughnessMap,st=xt&&!!m.iridescenceMap,pt=xt&&!!m.iridescenceThicknessMap,dt=ce&&!!m.sheenColorMap,Q=ce&&!!m.sheenRoughnessMap,nt=!!m.specularMap,Mt=!!m.specularColorMap,I=!!m.specularIntensityMap,et=Ft&&!!m.transmissionMap,$=Ft&&!!m.thicknessMap,gt=!!m.gradientMap,ft=!!m.alphaMap,yt=m.alphaTest>0,Ut=!!m.alphaHash,Jt=!!m.extensions,ot=Hn;m.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ot=$t?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Yt={shaderID:ut,shaderType:m.type,shaderName:m.name,vertexShader:qt,fragmentShader:it,defines:m.defines,customVertexShaderID:St,customFragmentShaderID:Dt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:Se,batchingColor:Se&&B._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&B.instanceColor!==null,instancingMorph:Ht&&B.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Bt,matcap:re,envMap:he,envMapMode:he&&j.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ot.length-1:null,envMapSize:$t?Ot[0].width:null,aoMap:we,lightMap:be,bumpMap:me,normalMap:Ct,displacementMap:on,emissiveMap:Pe,normalMapObjectSpace:Ct&&m.normalMapType===jc,normalMapTangentSpace:Ct&&m.normalMapType===ps,packedNormalMap:Ct&&m.normalMapType===ps&&dg(m.normalMap.format),metalnessMap:Ge,roughnessMap:ln,anisotropy:je,anisotropyMap:Wt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:cn,diffuseRoughnessMap:ht,dispersion:N,retroreflection:fe,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:ce,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:Mt,specularIntensityMap:I,transmission:Ft,transmissionMap:et,thicknessMap:$,gradientMap:gt,opaque:m.transparent===!1&&m.blending===us&&m.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:Ut,combine:m.combine,mapUv:Bt&&g(m.map.channel),aoMapUv:we&&g(m.aoMap.channel),lightMapUv:be&&g(m.lightMap.channel),bumpMapUv:me&&g(m.bumpMap.channel),normalMapUv:Ct&&g(m.normalMap.channel),displacementMapUv:on&&g(m.displacementMap.channel),emissiveMapUv:Pe&&g(m.emissiveMap.channel),metalnessMapUv:Ge&&g(m.metalnessMap.channel),roughnessMapUv:ln&&g(m.roughnessMap.channel),anisotropyMapUv:Wt&&g(m.anisotropyMap.channel),clearcoatMapUv:R&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(m.sheenRoughnessMap.channel),specularMapUv:nt&&g(m.specularMap.channel),specularColorMapUv:Mt&&g(m.specularColorMap.channel),specularIntensityMapUv:I&&g(m.specularIntensityMap.channel),transmissionMapUv:et&&g(m.transmissionMap.channel),thicknessMapUv:$&&g(m.thicknessMap.channel),alphaMapUv:ft&&g(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ct||je),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(Bt||ft),fog:!!J,useFog:m.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Ct===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Bt&&m.map.isVideoTexture===!0&&se.getTransfer(m.map.colorSpace)===de,decodeVideoTextureEmissive:Pe&&m.emissiveMap.isVideoTexture===!0&&se.getTransfer(m.emissiveMap.colorSpace)===de,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===He,flipSided:m.side===Ye,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Jt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&m.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function T(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let H in m.defines)w.push(H),w.push(m.defines[H]);return m.isRawShaderMaterial===!1&&(x(w,m),u(w,m),w.push(i.outputColorSpace)),w.push(m.customProgramCacheKey),w.join()}function x(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbes),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function u(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let w=f[m.type],H;if(w){let F=Vn[w];H=ch.clone(F.uniforms)}else H=m.uniforms;return H}function P(m,w){let H=d.get(w);return H!==void 0?++H.usedTimes:(H=new hg(i,w,m,s),c.push(H),d.set(w,H)),H}function S(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:b,acquireProgram:P,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:A}}function pg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ph(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,y,T,x,u){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:g,material:y,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:x,group:u},i[t]=b):(b.id=f.id,b.object=f,b.geometry=g,b.material=y,b.materialVariant=a(f),b.groupOrder=T,b.renderOrder=f.renderOrder,b.z=x,b.group=u),t++,b}function l(f,g,y,T,x,u,b){b.reversedDepth===!0&&(x=-x);let P=o(f,g,y,T,x,u);y.transmission>0?n.push(P):y.transparent===!0?s.push(P):e.push(P)}function c(f,g,y,T,x,u){let b=o(f,g,y,T,x,u);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):e.unshift(b)}function d(f,g){e.length>1&&e.sort(f||mg),n.length>1&&n.sort(g||Ch),s.length>1&&s.sort(g||Ch)}function _(){for(let f=t,g=i.length;f<g;f++){let y=i[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:_,sort:d}}function gg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ph,i.set(n,[a])):s>=r.length?(a=new Ph,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new zt};break;case"SpotLight":e={position:new O,direction:new O,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yg=0;function vg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mg(i){let t=new _g,e=xg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ve,a=new ve;function o(c){let d=0,_=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let g=0,y=0,T=0,x=0,u=0,b=0,P=0,S=0,C=0,A=0,m=0,w=0,H=0,F=0;c.sort(vg);for(let V=0,J=c.length;V<J;V++){let D=c[V],Z=D.color,tt=D.intensity,j=D.distance,ut=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?ut=D.shadow.map.texture:ut=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=Z.r*tt,_+=Z.g*tt,f+=Z.b*tt;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],tt);F++}else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let at=D.shadow,ct=e.get(D);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[y]=ct,n.sunShadowMap[y]=ut;let Lt=at.getViewportCount();for(let qt=0;qt<Lt;qt++)n.sunShadowMatrix[T+qt]=at.getMatrix(qt),n.sunShadowCascade[T+qt]=at._cascadeData[qt];T+=Lt,y++}n.sun[g]=K,g++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let at=D.shadow,ct=e.get(D);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,n.directionalShadow[x]=ct,n.directionalShadowMap[x]=ut,n.directionalShadowMatrix[x]=D.shadow.matrix,C++}n.directional[x]=K,x++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(Z).multiplyScalar(tt),K.distance=j,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[b]=K;let at=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,at.updateMatrices(D),D.castShadow&&H++),n.spotLightMatrix[b]=at.matrix,D.castShadow){let ct=e.get(D);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,n.spotShadow[b]=ct,n.spotShadowMap[b]=ut,m++}b++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(Z).multiplyScalar(tt),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[P]=K,P++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let at=D.shadow,ct=e.get(D);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,ct.shadowCameraNear=at.camera.near,ct.shadowCameraFar=at.camera.far,n.pointShadow[u]=ct,n.pointShadowMap[u]=ut,n.pointShadowMatrix[u]=D.shadow.matrix,A++}n.point[u]=K,u++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(tt),K.groundColor.copy(D.groundColor).multiplyScalar(tt),n.hemi[S]=K,S++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=_,n.ambient[2]=f;let B=n.hash;(B.sunLength!==g||B.directionalLength!==x||B.pointLength!==u||B.spotLength!==b||B.rectAreaLength!==P||B.hemiLength!==S||B.numSunShadows!==y||B.numDirectionalShadows!==C||B.numPointShadows!==A||B.numSpotShadows!==m||B.numSpotMaps!==w||B.numLightProbes!==F)&&(n.sun.length=g,n.directional.length=x,n.spot.length=b,n.rectArea.length=P,n.point.length=u,n.hemi.length=S,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-H,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=F,B.sunLength=g,B.directionalLength=x,B.pointLength=u,B.spotLength=b,B.rectAreaLength=P,B.hemiLength=S,B.numSunShadows=y,B.numDirectionalShadows=C,B.numPointShadows=A,B.numSpotShadows=m,B.numSpotMaps=w,B.numLightProbes=F,n.version=yg++)}function l(c,d){let _=0,f=0,g=0,y=0,T=0,x=0,u=d.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let S=c[b];if(S.isSunLight){let C=n.sun[_];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(u),_++}else if(S.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),f++}else if(S.isSpotLight){let C=n.spot[y];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),y++}else if(S.isRectAreaLight){let C=n.rectArea[T];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),T++}else if(S.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),g++}else if(S.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(u),x++}}}return{setup:o,setupView:l,state:n}}function Ih(i){let t=new Mg(i),e=[],n=[],s=[];function r(_){d.camera=_,e.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):e.push(_)}function o(_){n.push(_)}function l(){t.setup(e),s.sort((_,f)=>_.priority-f.priority||_.id-f.id)}function c(_){t.setupView(e,_)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ih(i),t.set(s,[o])):r>=a.length?(o=new Ih(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],wg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Lh=new ve,hr=new O,Nl=new O;function Ag(i,t,e){let n=new hi,s=new jt,r=new jt,a=new Te,o=new oa,l=new la,c={},d=e.maxTextureSize,_={[mi]:Ye,[Ye]:mi,[He]:He},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:bg,fragmentShader:Eg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new gn;y.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Ce(y,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let u=this.type;this.render=function(A,m,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Sa&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let H=i.getRenderTarget(),F=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ti),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=u!==this.type;J&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Z=>Z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Z=A.length;D<Z;D++){let tt=A[D],j=tt.shadow;if(j===void 0){Vt("WebGLShadowMap:",tt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ut=j.getFrameExtents();s.multiply(ut),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ut.x),s.x=r.x*ut.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ut.y),s.y=r.y*ut.y,j.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||J===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===hs){if(tt.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new sn(s.x,s.y,{format:gi,type:Cn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),j.map.texture.name=tt.name+".shadowMap",j.map.depthTexture=new Kn(s.x,s.y,Rn),j.map.depthTexture.name=tt.name+".shadowMapDepth",j.map.depthTexture.format=Jn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Fe,j.map.depthTexture.magFilter=Fe}else tt.isPointLight?(j.map=new dr(s.x),j.map.depthTexture=new Gs(s.x,An)):(j.map=new sn(s.x,s.y),j.map.depthTexture=new Kn(s.x,s.y,An)),j.map.depthTexture.name=tt.name+".shadowMap",j.map.depthTexture.format=Jn,this.type===tr?(j.map.depthTexture.compareFunction=K?gl:ml,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Fe,j.map.depthTexture.magFilter=Fe);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let at=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();tt.isPointLight!==!0&&j.updateMatrices(tt,w);let ct=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let Lt=0;Lt<at;Lt++){let qt=j.getCamera(Lt);if(tt.isPointLight){let it=j.camera,St=j.matrix,Dt=tt.distance||it.far;Dt!==it.far&&(it.far=Dt,it.updateProjectionMatrix()),hr.setFromMatrixPosition(tt.matrixWorld),it.position.copy(hr),Nl.copy(it.position),Nl.add(Tg[Lt]),it.up.copy(wg[Lt]),it.lookAt(Nl),it.updateMatrixWorld(),St.makeTranslation(-hr.x,-hr.y,-hr.z),Lh.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Lh,it.coordinateSystem,it.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(j.map),i.clear());let it=j.getViewport(Lt);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),V.viewport(a)}n=j.getFrustum(Lt),S(m,w,qt,tt,ct,this.type)}j.isPointLightShadow!==!0&&this.type===hs&&b(j,w),j.needsUpdate=!1}u=this.type,x.needsUpdate=!1,i.setRenderTarget(H,F,B)};function b(A,m){let w=t.update(T);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new sn(s.x,s.y,{format:gi,type:Cn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,w,f,T,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,w,g,T,null)}function P(A,m,w,H){let F=null,B=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)F=B;else if(F=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=F.uuid,J=m.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let Z=D[J];Z===void 0&&(Z=F.clone(),D[J]=Z,m.addEventListener("dispose",C)),F=Z}if(F.visible=m.visible,F.wireframe=m.wireframe,H===hs?F.side=m.shadowSide!==null?m.shadowSide:m.side:F.side=m.shadowSide!==null?m.shadowSide:_[m.side],F.alphaMap=m.alphaMap,F.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,F.map=m.map,F.clipShadows=m.clipShadows,F.clippingPlanes=m.clippingPlanes,F.clipIntersection=m.clipIntersection,F.displacementMap=m.displacementMap,F.displacementScale=m.displacementScale,F.displacementBias=m.displacementBias,F.wireframeLinewidth=m.wireframeLinewidth,F.linewidth=m.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let V=i.properties.get(F);V.light=w}return F}function S(A,m,w,H,F,B){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===hs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let D=t.update(A),Z=A.material;if(Array.isArray(Z)){let tt=D.groups;for(let j=0,ut=tt.length;j<ut;j++){let K=tt[j],at=Z[K.materialIndex];if(at&&at.visible){let ct=P(A,at,H,B);A.onBeforeShadow(i,A,m,w,D,ct,K),i.renderBufferDirect(w,null,D,ct,A,K),A.onAfterShadow(i,A,m,w,D,ct,K)}}}else if(Z.visible){let tt=P(A,Z,H,B);A.onBeforeShadow(i,A,m,w,D,tt,null),i.renderBufferDirect(w,null,D,tt,A,null),A.onAfterShadow(i,A,m,w,D,tt,null)}}let J=A.children;for(let D=0,Z=J.length;D<Z;D++)S(J[D],m,w,H,F,B)}function C(A){A.target.removeEventListener("dispose",C);for(let w in c){let H=c[w],F=A.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function Rg(i,t){function e(){let I=!1,et=new Te,$=null,gt=new Te(0,0,0,0);return{setMask:function(ft){$!==ft&&!I&&(i.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){I=ft},setClear:function(ft,yt,Ut,Jt,ot){ot===!0&&(ft*=Jt,yt*=Jt,Ut*=Jt),et.set(ft,yt,Ut,Jt),gt.equals(et)===!1&&(i.clearColor(ft,yt,Ut,Jt),gt.copy(et))},reset:function(){I=!1,$=null,gt.set(-1,0,0,0)}}}function n(){let I=!1,et=!1,$=null,gt=null,ft=null;return{setReversed:function(yt){if(et!==yt){let Ut=t.get("EXT_clip_control");yt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),et=yt;let Jt=ft;ft=null,this.setClear(Jt)}},getReversed:function(){return et},setTest:function(yt){yt?bt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(yt){$!==yt&&!I&&(i.depthMask(yt),$=yt)},setFunc:function(yt){if(et&&(yt=rh[yt]),gt!==yt){switch(yt){case qr:i.depthFunc(i.NEVER);break;case Yr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case $r:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=yt}},setLocked:function(yt){I=yt},setClear:function(yt){ft!==yt&&(ft=yt,et&&(yt=1-yt),i.clearDepth(yt))},reset:function(){I=!1,$=null,gt=null,ft=null,et=!1}}}function s(){let I=!1,et=null,$=null,gt=null,ft=null,yt=null,Ut=null,Jt=null,ot=null;return{setTest:function(Ot){I||(Ot?bt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!I&&(i.stencilMask(Ot),et=Ot)},setFunc:function(Ot,Yt,mt){($!==Ot||gt!==Yt||ft!==mt)&&(i.stencilFunc(Ot,Yt,mt),$=Ot,gt=Yt,ft=mt)},setOp:function(Ot,Yt,mt){(yt!==Ot||Ut!==Yt||Jt!==mt)&&(i.stencilOp(Ot,Yt,mt),yt=Ot,Ut=Yt,Jt=mt)},setLocked:function(Ot){I=Ot},setClear:function(Ot){ot!==Ot&&(i.clearStencil(Ot),ot=Ot)},reset:function(){I=!1,et=null,$=null,gt=null,ft=null,yt=null,Ut=null,Jt=null,ot=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},_={},f={},g=new WeakMap,y=[],T=null,x=!1,u=null,b=null,P=null,S=null,C=null,A=null,m=null,w=new zt(0,0,0),H=0,F=!1,B=null,V=null,J=null,D=null,Z=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ut=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=ut>=1):K.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=ut>=2);let at=null,ct={},Lt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),it=new Te().fromArray(Lt),St=new Te().fromArray(qt);function Dt(I,et,$,gt){let ft=new Uint8Array(4),yt=i.createTexture();i.bindTexture(I,yt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<$;Ut++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(et+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return yt}let wt={};wt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Zi),me(!1),Ct(Zo),bt(i.CULL_FACE),we(Ti);function bt(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Ht(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function Se(I,et){return f[I]!==et?(i.bindFramebuffer(I,et),f[I]=et,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=et),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Bt(I,et){let $=y,gt=!1;if(I){$=g.get(et),$===void 0&&($=[],g.set(et,$));let ft=I.textures;if($.length!==ft.length||$[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ut=ft.length;yt<Ut;yt++)$[yt]=i.COLOR_ATTACHMENT0+yt;$.length=ft.length,gt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,gt=!0);gt&&i.drawBuffers($)}function re(I){return T!==I?(i.useProgram(I),T=I,!0):!1}let he={[wi]:i.FUNC_ADD,[Ac]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};he[Cc]=i.MIN,he[Pc]=i.MAX;let $t={[Ic]:i.ZERO,[Lc]:i.ONE,[Dc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Oc]:i.DST_COLOR,[Uc]:i.DST_ALPHA,[Nc]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Fc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[Hc]:i.ONE_MINUS_CONSTANT_COLOR,[Gc]:i.CONSTANT_ALPHA,[Vc]:i.ONE_MINUS_CONSTANT_ALPHA};function we(I,et,$,gt,ft,yt,Ut,Jt,ot,Ot){if(I===Ti){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(bt(i.BLEND),x=!0),I!==wc){if(I!==u||Ot!==F){if((b!==wi||C!==wi)&&(i.blendEquation(i.FUNC_ADD),b=wi,C=wi),Ot)switch(I){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",I);break}else switch(I){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jo:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",I);break}P=null,S=null,A=null,m=null,w.set(0,0,0),H=0,u=I,F=Ot}return}ft=ft||et,yt=yt||$,Ut=Ut||gt,(et!==b||ft!==C)&&(i.blendEquationSeparate(he[et],he[ft]),b=et,C=ft),($!==P||gt!==S||yt!==A||Ut!==m)&&(i.blendFuncSeparate($t[$],$t[gt],$t[yt],$t[Ut]),P=$,S=gt,A=yt,m=Ut),(Jt.equals(w)===!1||ot!==H)&&(i.blendColor(Jt.r,Jt.g,Jt.b,ot),w.copy(Jt),H=ot),u=I,F=!1}function be(I,et){I.side===He?Ht(i.CULL_FACE):bt(i.CULL_FACE);let $=I.side===Ye;et&&($=!$),me($),I.blending===us&&I.transparent===!1?we(Ti):we(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let gt=I.stencilWrite;o.setTest(gt),gt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Pe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function Ct(I){I!==Ec?(bt(i.CULL_FACE),I!==V&&(I===Zo?i.cullFace(i.BACK):I===Tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),V=I}function on(I){I!==J&&(j&&i.lineWidth(I),J=I)}function Pe(I,et,$){I?(bt(i.POLYGON_OFFSET_FILL),(D!==et||Z!==$)&&(D=et,Z=$,a.getReversed()&&(et=-et,$=-$),i.polygonOffset(et,$))):Ht(i.POLYGON_OFFSET_FILL)}function Ge(I){I?bt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function ln(I){I===void 0&&(I=i.TEXTURE0+tt-1),at!==I&&(i.activeTexture(I),at=I)}function je(I,et,$){$===void 0&&(at===null?$=i.TEXTURE0+tt-1:$=at);let gt=ct[$];gt===void 0&&(gt={type:void 0,texture:void 0},ct[$]=gt),(gt.type!==I||gt.texture!==et)&&(at!==$&&(i.activeTexture($),at=$),i.bindTexture(I,et||wt[I]),gt.type=I,gt.texture=et)}function k(){let I=ct[at];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function fe(){try{i.texSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Wt(){try{i.texStorage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function ht(I){return _[I]!==void 0?_[I]:i.getParameter(I)}function st(I,et){_[I]!==et&&(i.pixelStorei(I,et),_[I]=et)}function pt(I){it.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),it.copy(I))}function dt(I){St.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function Q(I,et){let $=c.get(et);$===void 0&&($=new WeakMap,c.set(et,$));let gt=$.get(I);gt===void 0&&(gt=i.getUniformBlockIndex(et,I.name),i.uniformBlockBinding(et,gt,gt),$.set(I,gt))}function nt(I,et,$){let ft=c.get(et).get(I);l[ft]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,$),l[ft]=$)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},_={},at=null,ct={},f={},l={},g=new WeakMap,y=[],T=null,x=!1,u=null,b=null,P=null,S=null,C=null,A=null,m=null,w=new zt(0,0,0),H=0,F=!1,B=null,V=null,J=null,D=null,Z=null,it.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Ht,bindFramebuffer:Se,drawBuffers:Bt,useProgram:re,setBlending:we,setMaterial:be,setFlipSided:me,setCullFace:Ct,setLineWidth:on,setPolygonOffset:Pe,setScissorTest:Ge,activeTexture:ln,bindTexture:je,unbindTexture:k,compressedTexImage2D:cn,compressedTexImage3D:N,texImage2D:v,texImage3D:W,pixelStorei:st,getParameter:ht,updateUBOMapping:Q,uniformBlockBinding:nt,texStorage2D:Wt,texStorage3D:R,texSubImage2D:fe,texSubImage3D:xt,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ft,scissor:pt,viewport:dt,reset:Mt}}function Cg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,d=new WeakMap,_=new Set,f,g=new WeakMap,y=new Set,T=new FinalizationRegistry(R=>y.delete(R)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,v){return x?new OffscreenCanvas(R,v):Ji("canvas")}function b(R,v,W){let ht=1,st=Wt(R);if((st.width>W||st.height>W)&&(ht=W/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let pt=Math.floor(ht*st.width),dt=Math.floor(ht*st.height);f===void 0&&(f=u(pt,dt));let Q=v?u(pt,dt):f;return Q.width=pt,Q.height=dt,Q.getContext("2d").drawImage(R,0,0,pt,dt),Vt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+dt+")."),Q}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function P(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,v,W,ht,st,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;ht&&(dt=t.get("EXT_texture_norm16"),dt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),W===i.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),v===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),W===i.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(W===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),W===i.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let nt=pt?Us:se.getTransfer(st);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=nt===de?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),W===i.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function m(R,v){let W;return R?v===null||v===An||v===Ri?W=i.DEPTH24_STENCIL8:v===Rn?W=i.DEPTH32F_STENCIL8:v===fs&&(W=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===An||v===Ri?W=i.DEPTH_COMPONENT24:v===Rn?W=i.DEPTH_COMPONENT32F:v===fs&&(W=i.DEPTH_COMPONENT16),W}function w(R,v){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function H(R){let v=new WeakRef(R);n.get(R).__ref=v,y.add(v),T.register(R,v,v)}function F(R){let v=n.get(R).__ref;v!==void 0&&(y.delete(v),T.unregister(v))}function B(R){J(R.target)}function V(R){D(R.target)}function J(R){R.removeEventListener("dispose",B),F(R),tt(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&_.delete(R)}function D(R){R.removeEventListener("dispose",V),F(R),ut(R)}function Z(){for(let R of y){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):J(v))}y.clear(),_.clear()}function tt(R){let v=n.get(R);if(v.__webglInit===void 0)return;let W=R.source,ht=g.get(W);if(ht){let st=ht[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&j(R),Object.keys(ht).length===0&&g.delete(W)}n.remove(R)}function j(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let W=R.source,ht=g.get(W);delete ht[v.__cacheKey],a.memory.textures--}function ut(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&J(W),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let pt=0;pt<v.__webglFramebuffer[st].length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[st][pt]);else i.deleteFramebuffer(v.__webglFramebuffer[st]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)i.deleteFramebuffer(v.__webglFramebuffer[st]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let st=0;st<v.__webglColorRenderbuffer.length;st++)v.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[st]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ht=R.textures;for(let st=0,pt=ht.length;st<pt;st++){let dt=n.get(ht[st]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(ht[st])}n.remove(R)}let K=0;function at(){K=0}function ct(){return K}function Lt(R){K=R}function qt(){let R=K;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function it(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function St(R,v){let W=n.get(R);if(R.isVideoTexture&&ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ht=R.image;if(ht===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(W,R,v);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function Dt(R,v){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){be(W,R,v);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function wt(R,v){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){be(W,R,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function bt(R,v){let W=n.get(R);if(R.version>0&&W.__version!==R.version){me(W,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}let Ht={[Qr]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},Se={[Fe]:i.NEAREST,[qc]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Bt={[$c]:i.NEVER,[_l]:i.ALWAYS,[Jc]:i.LESS,[ml]:i.LEQUAL,[Kc]:i.EQUAL,[gl]:i.GEQUAL,[Qc]:i.GREATER,[th]:i.NOTEQUAL};function re(R,v){if(v.type===Rn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===Ta||v.magFilter===nr||v.magFilter===Qn||v.minFilter===nn||v.minFilter===Ta||v.minFilter===nr||v.minFilter===Qn)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ht[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ht[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ht[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Se[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Se[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Fe||v.minFilter!==nr&&v.minFilter!==Qn||v.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function he(R,v){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",B),H(v));let ht=v.source,st=g.get(ht);st===void 0&&(st={},g.set(ht,st));let pt=it(v);if(pt!==R.__cacheKey){st[pt]===void 0&&(st[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[pt].usedTimes++;let dt=st[R.__cacheKey];dt!==void 0&&(st[R.__cacheKey].usedTimes--,dt.usedTimes===0&&j(v)),R.__cacheKey=pt,R.__webglTexture=st[pt].texture}return W}function $t(R,v,W){return Math.floor(Math.floor(R/W)/v)}function we(R,v,W,ht){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,W,ht,v.data);else{pt.sort((I,et)=>I.start-et.start);let dt=0;for(let I=1;I<pt.length;I++){let et=pt[dt],$=pt[I],gt=et.start+et.count,ft=$t($.start,v.width,4),yt=$t(et.start,v.width,4);$.start<=gt+1&&ft===yt&&$t($.start+$.count-1,v.width,4)===ft?et.count=Math.max(et.count,$.start+$.count-et.start):(++dt,pt[dt]=$)}pt.length=dt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,et=pt.length;I<et;I++){let $=pt[I],gt=Math.floor($.start/4),ft=Math.ceil($.count/4),yt=gt%v.width,Ut=Math.floor(gt/v.width),Jt=ft,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,yt,Ut,Jt,ot,W,ht,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function be(R,v,W){let ht=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ht=i.TEXTURE_3D);let st=he(R,v),pt=v.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+W);let dt=n.get(pt);if(pt.version!==dt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let ot=se.getPrimaries(se.workingColorSpace),Ot=v.colorSpace===ei?null:se.getPrimaries(v.colorSpace),Yt=v.colorSpace===ei||ot===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let nt=b(v.image,!1,s.maxTextureSize);nt=Ft(v,nt);let Mt=r.convert(v.format,v.colorSpace),I=r.convert(v.type),et=A(v.internalFormat,Mt,I,v.normalized,v.colorSpace,v.isVideoTexture);re(ht,v);let $,gt=v.mipmaps,ft=v.isVideoTexture!==!0,yt=dt.__version===void 0||st===!0,Ut=pt.dataReady,Jt=w(v,nt);if(v.isDepthTexture)et=m(v.format===ti,v.type),yt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,et,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,et,nt.width,nt.height,0,Mt,I,null));else if(v.isDataTexture)if(gt.length>0){ft&&yt&&e.texStorage2D(i.TEXTURE_2D,Jt,et,gt[0].width,gt[0].height);for(let ot=0,Ot=gt.length;ot<Ot;ot++)$=gt[ot],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,Mt,I,$.data):e.texImage2D(i.TEXTURE_2D,ot,et,$.width,$.height,0,Mt,I,$.data);v.generateMipmaps=!1}else ft?(yt&&e.texStorage2D(i.TEXTURE_2D,Jt,et,nt.width,nt.height),Ut&&we(v,nt,Mt,I)):e.texImage2D(i.TEXTURE_2D,0,et,nt.width,nt.height,0,Mt,I,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ft&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,et,gt[0].width,gt[0].height,nt.depth);for(let ot=0,Ot=gt.length;ot<Ot;ot++)if($=gt[ot],v.format!==Pn)if(Mt!==null)if(ft){if(Ut)if(v.layerUpdates.size>0){let Yt=Al($.width,$.height,v.format,v.type);for(let mt of v.layerUpdates){let ae=$.data.subarray(mt*Yt/$.data.BYTES_PER_ELEMENT,(mt+1)*Yt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,mt,$.width,$.height,1,Mt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,nt.depth,Mt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,et,$.width,$.height,nt.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,nt.depth,Mt,I,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,et,$.width,$.height,nt.depth,0,Mt,I,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ft&&yt&&e.texStorage2D(i.TEXTURE_2D,Jt,et,gt[0].width,gt[0].height);for(let ot=0,Ot=gt.length;ot<Ot;ot++)$=gt[ot],v.format!==Pn?Mt!==null?ft?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,Mt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,et,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,Mt,I,$.data):e.texImage2D(i.TEXTURE_2D,ot,et,$.width,$.height,0,Mt,I,$.data)}else if(v.isDataArrayTexture)if(ft){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,et,nt.width,nt.height,nt.depth),Ut)if(v.layerUpdates.size>0){let ot=Al(nt.width,nt.height,v.format,v.type);for(let Ot of v.layerUpdates){let Yt=nt.data.subarray(Ot*ot/nt.data.BYTES_PER_ELEMENT,(Ot+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,nt.width,nt.height,1,Mt,I,Yt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,I,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,nt.width,nt.height,nt.depth,0,Mt,I,nt.data);else if(v.isData3DTexture)ft?(yt&&e.texStorage3D(i.TEXTURE_3D,Jt,et,nt.width,nt.height,nt.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,I,nt.data)):e.texImage3D(i.TEXTURE_3D,0,et,nt.width,nt.height,nt.depth,0,Mt,I,nt.data);else if(v.isFramebufferTexture){if(yt)if(ft)e.texStorage2D(i.TEXTURE_2D,Jt,et,nt.width,nt.height);else{let ot=nt.width,Ot=nt.height;for(let Yt=0;Yt<Jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,et,ot,Ot,0,Mt,I,null),ot>>=1,Ot>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),nt.parentNode!==ot){ot.appendChild(nt),_.add(v),ot.onpaint=Ot=>{let Yt=Ot.changedElements;for(let mt of _)Yt.includes(mt.image)&&(mt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Yt=i.RGBA,mt=i.RGBA,ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,mt,ae,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ft&&yt){let ot=Wt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,et,ot.width,ot.height)}for(let ot=0,Ot=gt.length;ot<Ot;ot++)$=gt[ot],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Mt,I,$):e.texImage2D(i.TEXTURE_2D,ot,et,Mt,I,$);v.generateMipmaps=!1}else if(ft){if(yt){let ot=Wt(nt);e.texStorage2D(i.TEXTURE_2D,Jt,et,ot.width,ot.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,I,nt)}else e.texImage2D(i.TEXTURE_2D,0,et,Mt,I,nt);P(v)&&v.mipmapsAutoUpdate===!0&&S(ht),dt.__version=pt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function me(R,v,W){if(v.image.length!==6)return;let ht=he(R,v),st=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let pt=n.get(st);if(st.version!==pt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let dt=se.getPrimaries(se.workingColorSpace),Q=v.colorSpace===ei?null:se.getPrimaries(v.colorSpace),nt=v.colorSpace===ei||dt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,et=[];for(let mt=0;mt<6;mt++)!Mt&&!I?et[mt]=b(v.image[mt],!0,s.maxCubemapSize):et[mt]=I?v.image[mt].image:v.image[mt],et[mt]=Ft(v,et[mt]);let $=et[0],gt=r.convert(v.format,v.colorSpace),ft=r.convert(v.type),yt=A(v.internalFormat,gt,ft,v.normalized,v.colorSpace),Ut=v.isVideoTexture!==!0,Jt=pt.__version===void 0||ht===!0,ot=st.dataReady,Ot=w(v,$);re(i.TEXTURE_CUBE_MAP,v);let Yt;if(v.isDepthTexture){if(yt=m(v.format===ti,v.type),Jt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,yt,$.width,$.height,0,gt,ft,null)}else if(Mt){Ut&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,yt,$.width,$.height);for(let mt=0;mt<6;mt++){Yt=et[mt].mipmaps;for(let ae=0;ae<Yt.length;ae++){let Le=Yt[ae];v.format!==Pn?gt!==null?Ut?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae,0,0,Le.width,Le.height,gt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae,yt,Le.width,Le.height,0,Le.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae,0,0,Le.width,Le.height,gt,ft,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae,yt,Le.width,Le.height,0,gt,ft,Le.data)}}}else{if(Yt=v.mipmaps,Ut&&Jt){Yt.length>0&&Ot++;let mt=Wt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,yt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(I){Ut?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et[mt].width,et[mt].height,gt,ft,et[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,yt,et[mt].width,et[mt].height,0,gt,ft,et[mt].data);for(let ae=0;ae<Yt.length;ae++){let dn=Yt[ae].image[mt].image;Ut?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae+1,0,0,dn.width,dn.height,gt,ft,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae+1,yt,dn.width,dn.height,0,gt,ft,dn.data)}}else{Ut?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,gt,ft,et[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,yt,gt,ft,et[mt]);for(let ae=0;ae<Yt.length;ae++){let Le=Yt[ae];Ut?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae+1,0,0,gt,ft,Le.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ae+1,yt,gt,ft,Le.image[mt])}}}P(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pt.__version=st.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ct(R,v,W,ht,st,pt){let dt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),nt=A(W.internalFormat,dt,Q,W.normalized,W.colorSpace),Mt=n.get(v),I=n.get(W);if(I.__renderTarget=v,!Mt.__hasExternalTextures){let et=Math.max(1,v.width>>pt),$=Math.max(1,v.height>>pt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,nt,et,$,v.depth,0,dt,Q,null):e.texImage2D(st,pt,nt,et,$,0,dt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,st,I.__webglTexture,0,fe(v)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,st,I.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(R,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let ht=v.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,pt=m(v.stencilBuffer,st),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(v),pt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(v),pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let ht=v.textures;for(let st=0;st<ht.length;st++){let pt=ht[st],dt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),nt=A(pt.internalFormat,dt,Q,pt.normalized,pt.colorSpace);xt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(v),nt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(v),nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,v,W){let ht=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(v.depthTexture);st.__renderTarget=v;let pt=ht?v.depthTexture.image[0]:v.depthTexture.image;(!st.__webglTexture||pt.width!==v.width||pt.height!==v.height)&&(pt.width=v.width,pt.height=v.height,v.depthTexture.needsUpdate=!0),ht?bt(v.depthTexture,0):St(v.depthTexture,0);let dt=st.__webglTexture,Q=fe(v),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Mt=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Jn)xt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,nt,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,nt,dt,0);else if(v.depthTexture.format===ti)xt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,nt,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,nt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){let v=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ht){let st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=ht}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)Pe(v.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Pe(v.__webglFramebuffer[0],R,0):Pe(v.__webglFramebuffer,R,0);else if(W){v.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ht]),v.__webglDepthbuffer[ht]===void 0)v.__webglDepthbuffer[ht]=i.createRenderbuffer(),on(v.__webglDepthbuffer[ht],R,!1);else{let st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),on(v.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(R,v,W){let ht=n.get(R);v!==void 0&&Ct(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ge(R)}function je(R){let v=R.texture,W=n.get(R),ht=n.get(v);R.addEventListener("dispose",V),H(R);let st=R.textures,pt=R.isWebGLCubeRenderTarget===!0,dt=st.length>1;if(dt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=v.version,a.memory.textures++),pt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let nt=0;nt<v.mipmaps.length;nt++)W.__webglFramebuffer[Q][nt]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Q=0,nt=st.length;Q<nt;Q++){let Mt=n.get(st[Q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){let nt=st[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let Mt=r.convert(nt.format,nt.colorSpace),I=r.convert(nt.type),et=A(nt.internalFormat,Mt,I,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),$=fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),on(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),re(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Ct(W.__webglFramebuffer[Q][nt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else Ct(W.__webglFramebuffer[Q],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);P(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,nt=st.length;Q<nt;Q++){let Mt=st[Q],I=n.get(Mt),et=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,I.__webglTexture),re(et,Mt),Ct(W.__webglFramebuffer,R,Mt,i.COLOR_ATTACHMENT0+Q,et,0),P(Mt)&&S(et)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ht.__webglTexture),re(Q,v),v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Ct(W.__webglFramebuffer[nt],R,v,i.COLOR_ATTACHMENT0,Q,nt);else Ct(W.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,Q,0);P(v)?S(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ge(R)}function k(R){let v=R.textures;for(let W=0,ht=v.length;W<ht;W++){let st=v[W];if(P(st)&&st.mipmapsAutoUpdate===!0){let pt=C(R),dt=n.get(st).__webglTexture;e.bindTexture(pt,dt),S(pt),e.unbindTexture()}}}let cn=[];function N(R){if(R.samples>0){if(xt(R)===!1){let v=R.textures,W=R.width,ht=R.height,st=i.COLOR_BUFFER_BIT,pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),Q=v.length>1;if(Q)for(let Mt=0;Mt<v.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Mt=0;Mt<v.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Mt]);let I=n.get(v[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,st,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Mt=0;Mt<v.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Mt]);let I=n.get(v[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ce(R){let v=a.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function Ft(R,v){let W=R.colorSpace,ht=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ns&&W!==ei&&(se.getTransfer(W)===de?(ht!==Pn||st!==hn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",W)),v}function Wt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=at,this.getTextureUnits=ct,this.setTextureUnits=Lt,this.setTexture2D=St,this.setTexture2DArray=Dt,this.setTexture3D=wt,this.setTextureCube=bt,this.rebindTextures=ln,this.setupRenderTarget=je,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=xt,this.dispose=Z}function Pg(i,t){function e(n,s=ei){let r,a=se.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===Pn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===ir)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Pa)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===sr||n===rr||n===ar||n===or)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===ka||n===Ba||n===za||n===lr||n===Ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lr)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===ja||n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ao||n===cr||n===oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Ig,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,_=null,f=null,g=null,y=null,T=typeof XRWebGLBinding!="undefined",x=new Hl,u={},b=e.getContextAttributes(),P=null,S=null,C=[],A=[],m=new jt,w=null,H=null,F=new Ke;F.viewport=new Te;let B=new Ke;B.viewport=new Te;let V=[F,B],J=new va,D=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let St=C[it];return St===void 0&&(St=new ns,C[it]=St),St.getTargetRaySpace()},this.getControllerGrip=function(it){let St=C[it];return St===void 0&&(St=new ns,C[it]=St),St.getGripSpace()},this.getHand=function(it){let St=C[it];return St===void 0&&(St=new ns,C[it]=St),St.getHandSpace()};function tt(it){let St=A.indexOf(it.inputSource);if(St===-1)return;let Dt=C[St];Dt!==void 0&&(Dt.update(it.inputSource,it.frame,c||a),Dt.dispatchEvent({type:it.type,data:it.inputSource}))}function j(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ut);for(let it=0;it<C.length;it++){let St=A[it];St!==null&&(A[it]=null,C[it].disconnect(St))}D=null,Z=null,x.reset();for(let it in u)delete u[it];if(t.setRenderTarget(P),g=null,f=null,_=null,s=null,S=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(m.width,m.height,!1),H!==null){let it=H.camera;it.fov=H.fov,it.zoom=H.zoom,it.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return _===null&&T&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ut),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,wt=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=b.stencil?ti:Jn,wt=b.stencil?Ri:An);let Ht={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};_=this.getBinding(),f=_.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new sn(f.textureWidth,f.textureHeight,{format:Pn,type:hn,depthTexture:new Kn(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new sn(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut(it){for(let St=0;St<it.removed.length;St++){let Dt=it.removed[St],wt=A.indexOf(Dt);wt>=0&&(A[wt]=null,C[wt].disconnect(Dt))}for(let St=0;St<it.added.length;St++){let Dt=it.added[St],wt=A.indexOf(Dt);if(wt===-1){for(let Ht=0;Ht<C.length;Ht++)if(Ht>=A.length){A.push(Dt),wt=Ht;break}else if(A[Ht]===null){A[Ht]=Dt,wt=Ht;break}if(wt===-1)break}let bt=C[wt];bt&&bt.connect(Dt)}}function K(it,St){St===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(St.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let St=it.near,Dt=it.far;x.texture!==null&&(x.depthNear>0&&(St=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),J.near=B.near=F.near=St,J.far=B.far=F.far=Dt,(D!==J.near||Z!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),D=J.near,Z=J.far),J.layers.mask=it.layers.mask|6,F.layers.mask=J.layers.mask&-5,B.layers.mask=J.layers.mask&-3;let wt=it.parent,bt=J.cameras;K(J,wt);for(let Ht=0;Ht<bt.length;Ht++)K(bt[Ht],wt);J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&it.isPerspectiveCamera&&(H={camera:it,fov:it.fov,zoom:it.zoom}),at(it,J,wt)};function at(it,St,Dt){Dt===null?it.matrix.copy(St.matrixWorld):(it.matrix.copy(Dt.matrixWorld),it.matrix.invert(),it.matrix.multiply(St.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(St.projectionMatrix),it.projectionMatrixInverse.copy(St.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Qi*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(it){return u[it]};let ct=null;function Lt(it,St){if(d=St.getViewerPose(c||a),y=St,d!==null){let Dt=d.views;g!==null&&(t.setRenderTargetFramebuffer(S,g.framebuffer),t.setRenderTarget(S));let wt=!1;Dt.length!==J.cameras.length&&(J.cameras.length=0,wt=!0);for(let Bt=0;Bt<Dt.length;Bt++){let re=Dt[Bt],he=null;if(g!==null)he=g.getViewport(re);else{let we=_.getViewSubImage(f,re);he=we.viewport,Bt===0&&(t.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(S))}let $t=V[Bt];$t===void 0&&($t=new Ke,$t.layers.enable(Bt),$t.viewport=new Te,V[Bt]=$t),$t.matrix.fromArray(re.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(re.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(he.x,he.y,he.width,he.height),Bt===0&&(J.matrix.copy($t.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),wt===!0&&J.cameras.push($t)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){_=n.getBinding();let Bt=_.getDepthInformation(Dt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(Bt,s.renderState)}if(bt&&bt.includes("camera-access")&&T){t.state.unbindTexture(),_=n.getBinding();for(let Bt=0;Bt<Dt.length;Bt++){let re=Dt[Bt].camera;if(re){let he=u[re];he||(he=new Vs,u[re]=he);let $t=_.getCameraImage(re);he.sourceTexture=$t}}}}for(let Dt=0;Dt<C.length;Dt++){let wt=A[Dt],bt=C[Dt];wt!==null&&bt!==void 0&&bt.update(wt,St,c||a)}ct&&ct(it,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),y=null}let qt=new Dh;qt.setAnimationLoop(Lt),this.setAnimationLoop=function(it){ct=it},this.dispose=function(){}}},Dg=new ve,Vh=new Zt;Vh.set(-1,0,0,0,1,0,0,0,1);function Ng(i,t){function e(x,u){x.matrixAutoUpdate===!0&&x.updateMatrix(),u.value.copy(x.matrix)}function n(x,u){u.color.getRGB(x.fogColor.value,El(i)),u.isFog?(x.fogNear.value=u.near,x.fogFar.value=u.far):u.isFogExp2&&(x.fogDensity.value=u.density)}function s(x,u,b,P,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(x,u):u.isMeshLambertMaterial?(r(x,u),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(x,u),_(x,u)):u.isMeshPhongMaterial?(r(x,u),d(x,u),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(x,u),f(x,u),u.isMeshPhysicalMaterial&&g(x,u,S)):u.isMeshMatcapMaterial?(r(x,u),y(x,u)):u.isMeshDepthMaterial?r(x,u):u.isMeshDistanceMaterial?(r(x,u),T(x,u)):u.isMeshNormalMaterial?r(x,u):u.isLineBasicMaterial?(a(x,u),u.isLineDashedMaterial&&o(x,u)):u.isPointsMaterial?l(x,u,b,P):u.isSpriteMaterial?c(x,u):u.isShadowMaterial?(x.color.value.copy(u.color),x.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(x,u){x.opacity.value=u.opacity,u.color&&x.diffuse.value.copy(u.color),u.emissive&&x.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.bumpMap&&(x.bumpMap.value=u.bumpMap,e(u.bumpMap,x.bumpMapTransform),x.bumpScale.value=u.bumpScale,u.side===Ye&&(x.bumpScale.value*=-1)),u.normalMap&&(x.normalMap.value=u.normalMap,e(u.normalMap,x.normalMapTransform),x.normalScale.value.copy(u.normalScale),u.side===Ye&&x.normalScale.value.negate()),u.displacementMap&&(x.displacementMap.value=u.displacementMap,e(u.displacementMap,x.displacementMapTransform),x.displacementScale.value=u.displacementScale,x.displacementBias.value=u.displacementBias),u.emissiveMap&&(x.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,x.emissiveMapTransform)),u.specularMap&&(x.specularMap.value=u.specularMap,e(u.specularMap,x.specularMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest);let b=t.get(u),P=b.envMap,S=b.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(S)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Vh),x.reflectivity.value=u.reflectivity,x.ior.value=u.ior,x.refractionRatio.value=u.refractionRatio),u.lightMap&&(x.lightMap.value=u.lightMap,x.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,x.lightMapTransform)),u.aoMap&&(x.aoMap.value=u.aoMap,x.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,x.aoMapTransform))}function a(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform))}function o(x,u){x.dashSize.value=u.dashSize,x.totalSize.value=u.dashSize+u.gapSize,x.scale.value=u.scale}function l(x,u,b,P){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.size.value=u.size*b,x.scale.value=P*.5,u.map&&(x.map.value=u.map,e(u.map,x.uvTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function c(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.rotation.value=u.rotation,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function d(x,u){x.specular.value.copy(u.specular),x.shininess.value=Math.max(u.shininess,1e-4)}function _(x,u){u.gradientMap&&(x.gradientMap.value=u.gradientMap)}function f(x,u){x.metalness.value=u.metalness,u.metalnessMap&&(x.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,x.metalnessMapTransform)),x.roughness.value=u.roughness,u.roughnessMap&&(x.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,x.roughnessMapTransform)),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)}function g(x,u,b){x.ior.value=u.ior,u.diffuseRoughness>0&&(x.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),u.sheen>0&&(x.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),x.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(x.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,x.sheenColorMapTransform)),u.sheenRoughnessMap&&(x.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,x.sheenRoughnessMapTransform))),u.clearcoat>0&&(x.clearcoat.value=u.clearcoat,x.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(x.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,x.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(x.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ye&&x.clearcoatNormalScale.value.negate())),u.dispersion>0&&(x.dispersion.value=u.dispersion),u.retroreflectivity>0&&(x.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(x.iridescence.value=u.iridescence,x.iridescenceIOR.value=u.iridescenceIOR,x.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(x.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,x.iridescenceMapTransform)),u.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),u.transmission>0&&(x.transmission.value=u.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(x.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,x.transmissionMapTransform)),x.thickness.value=u.thickness,u.thicknessMap&&(x.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=u.attenuationDistance,x.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(x.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(x.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=u.specularIntensity,x.specularColor.value.copy(u.specularColor),u.specularColorMap&&(x.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,x.specularColorMapTransform)),u.specularIntensityMap&&(x.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,u){u.matcap&&(x.matcap.value=u.matcap)}function T(x,u){let b=t.get(u).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,t,e,n){let s={},r={};function a(b,P){let S=P.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,P){let S=s[b.id];S===void 0&&(y(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",x));let C=P.program;n.updateUBOMapping(b,C);let A=t.render.frame;r[b.id]!==A&&(c(b),r[b.id]=A)}function l(b){let P=i.createBuffer(),S=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],S=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let A=0,m=S.length;A<m;A++){let w=S[A];if(Array.isArray(w))for(let H=0,F=w.length;H<F;H++)d(w[H],A,H,C);else d(w,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,P,S,C){if(f(b,P,S,C)===!0){let A=b.__offset,m=b.value;if(Array.isArray(m)){let w=0;for(let H=0;H<m.length;H++){let F=m[H],B=T(F,!0);_(F,b.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else _(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,b.__data)}}function _(b,P,S){typeof b=="number"||typeof b=="boolean"?P[S]=b:b.isMatrix3?(P[S]=b.elements[0],P[S+1]=b.elements[1],P[S+2]=b.elements[2],P[S+3]=0,P[S+4]=b.elements[3],P[S+5]=b.elements[4],P[S+6]=b.elements[5],P[S+7]=0,P[S+8]=b.elements[6],P[S+9]=b.elements[7],P[S+10]=b.elements[8],P[S+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-S),S):b.toArray(P,S)}function f(b,P,S,C){let A=b.value,m=P+"_"+S;if(Array.isArray(A)){C[m]===void 0&&(C[m]=[]);let w=C[m],H=!1;for(let F=0;F<A.length;F++)g(A[F],w,F)===!0&&(H=!0);return H}return g(A,C,m)}function g(b,P,S){if(P[S]===void 0)return typeof b=="number"||typeof b=="boolean"?P[S]=b:ArrayBuffer.isView(b)?P[S]=b.slice():P[S]=b.clone(),!0;{let C=P[S];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return P[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function y(b){let P=b.uniforms,S=0,C=16;for(let m=0,w=P.length;m<w;m++){let H=Array.isArray(P[m])?P[m]:[P[m]];for(let F=0,B=H.length;F<B;F++){let V=H[F],J=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(P[m])||Array.isArray(V.value),Z=S;for(let j=0,ut=J.length;j<ut;j++){let K=J[j],at=T(K,D),ct=S%C,Lt=ct%at.boundary,qt=ct+Lt;S+=Lt,qt!==0&&C-qt<at.storage&&(S+=C-qt),j===0&&(Z=S),S+=at.storage}let tt=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new tt((S-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let A=S%C;return A>0&&(S+=C-A),b.__size=S,b.__cache={},this}function T(b,P){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(b){let P=b.target;P.removeEventListener("dispose",x),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:u}}var Fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Og(){return Gn===null&&(Gn=new rs(Fg,16,16,gi,Cn),Gn.name="DFG_LUT",Gn.minFilter=nn,Gn.magFilter=nn,Gn.wrapS=Nn,Gn.wrapT=Nn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var uo=class{constructor(t={}){let{canvas:e=nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:f=!1,outputBufferType:g=hn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=g,x=new Set([Ia,Pa,Ca]),u=new Set([hn,An,fs,Ri,Aa,Ra]),b=new Uint32Array(4),P=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,A=null,m=[],w=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,B=!1,V=null,J=null,D=null,Z=null;this._outputColorSpace=We;let tt=0,j=0,ut=null,K=-1,at=null,ct=new Te,Lt=new Te,qt=null,it=new zt(0),St=0,Dt=e.width,wt=e.height,bt=1,Ht=null,Se=null,Bt=new Te(0,0,Dt,wt),re=new Te(0,0,Dt,wt),he=!1,$t=new hi,we=new ra,be=!1,me=!1,Ct=new ve,on=new O,Pe=new Te,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function je(){return ut===null?bt:1}let k=n;function cn(M,U){return e.getContext(M,U)}let N,fe,xt,ce,Ft,Wt,R,v,W,ht,st,pt,dt,Q,nt,Mt,I,et,$,gt,ft,yt,Ut;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let U="webgl2";if(k=cn(U,M),k===null)throw cn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(M){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Xt("WebGLRenderer: "+M.message),M}function Jt(){N=new jp(k),N.init(),ft=new Pg(k,N),fe=new Op(k,N,t,ft),xt=new Rg(k,N),fe.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),J=k.createFramebuffer(),D=k.createFramebuffer(),Z=k.createFramebuffer(),ce=new Jp(k),Ft=new pg,Wt=new Cg(k,N,xt,Ft,fe,ft,ce),R=new Yp(F),v=new Ku(k),yt=new Up(k,v),W=new Zp(k,v,ce,yt),ht=new Qp(k,W,v,yt,ce),et=new Kp(k,fe,Wt),nt=new kp(Ft),st=new fg(F,R,N,fe,yt,nt),pt=new Ng(F,Ft),dt=new gg,Q=new Sg(N),I=new Np(F,R,xt,ht,y,l),Mt=new Ag(F,ht,fe),Ut=new Ug(k,ce,fe,xt),$=new Fp(k,N,ce),gt=new $p(k,N,ce),ce.programs=st.programs,F.capabilities=fe,F.extensions=N,F.properties=Ft,F.renderLists=dt,F.shadowMap=Mt,F.state=xt,F.info=ce}T!==hn&&(H=new em(T,e.width,e.height,o,s,r));let ot=new Gl(F,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=N.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=N.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(M){M!==void 0&&(bt=M,this.setSize(Dt,wt,!1))},this.getSize=function(M){return M.set(Dt,wt)},this.setSize=function(M,U,Y=!0){if(ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=M,wt=U,e.width=Math.floor(M*bt),e.height=Math.floor(U*bt),Y===!0&&(e.style.width=M+"px",e.style.height=U+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Dt*bt,wt*bt).floor()},this.setDrawingBufferSize=function(M,U,Y){Dt=M,wt=U,bt=Y,e.width=Math.floor(M*Y),e.height=Math.floor(U*Y),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(T===hn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ct)},this.getViewport=function(M){return M.copy(Bt)},this.setViewport=function(M,U,Y,G){M.isVector4?Bt.set(M.x,M.y,M.z,M.w):Bt.set(M,U,Y,G),xt.viewport(ct.copy(Bt).multiplyScalar(je()).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,U,Y,G){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,U,Y,G),xt.scissor(Lt.copy(re).multiplyScalar(je()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){xt.setScissorTest(he=M)},this.setOpaqueSort=function(M){Ht=M},this.setTransparentSort=function(M){Se=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,Y=!0){let G=0;if(M){let X=!1;if(ut!==null){let vt=ut.texture.format;X=x.has(vt)}if(X){let vt=ut.texture.type,Nt=u.has(vt),_t=I.getClearColor(),Et=I.getClearAlpha(),At=_t.r,Gt=_t.g,Kt=_t.b;Nt?(b[0]=At,b[1]=Gt,b[2]=Kt,b[3]=Et,k.clearBufferuiv(k.COLOR,0,b)):(P[0]=At,P[1]=Gt,P[2]=Kt,P[3]=Et,k.clearBufferiv(k.COLOR,0,P))}else G|=k.COLOR_BUFFER_BIT}U&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),I.dispose(),dt.dispose(),Q.dispose(),Wt.dispose(),Ft.dispose(),R.dispose(),ht.dispose(),W.dispose(),yt.dispose(),Ut.dispose(),st.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",xr),ot.removeEventListener("sessionend",ys),Ze.stop()};function Ot(M){M.preventDefault(),yl("WebGLRenderer: Context Lost."),B=!0}function Yt(){yl("WebGLRenderer: Context Restored."),B=!1;let M=ce.autoReset,U=Mt.enabled,Y=Mt.autoUpdate,G=Mt.needsUpdate,X=Mt.type;Jt(),ce.autoReset=M,Mt.enabled=U,Mt.autoUpdate=Y,Mt.needsUpdate=G,Mt.type=X}function mt(M){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ae(M){let U=M.target;U.removeEventListener("dispose",ae),Le(U)}function Le(M){dn(M),Ft.remove(M)}function dn(M){let U=Ft.get(M).programs;U!==void 0&&(U.forEach(function(Y){st.releaseProgram(Y)}),M.isShaderMaterial&&st.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,Y,G,X,vt){U===null&&(U=Ge);let Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=vr(M,U,Y,G,X);xt.setMaterial(G,Nt);let Et=Y.index,At=1;if(G.wireframe===!0){if(Et=W.getWireframeAttribute(Y),Et===void 0)return;At=2}let Gt=Y.drawRange,Kt=Y.attributes.position,Rt=Gt.start*At,ee=(Gt.start+Gt.count)*At;vt!==null&&(Rt=Math.max(Rt,vt.start*At),ee=Math.min(ee,(vt.start+vt.count)*At)),Et!==null?(Rt=Math.max(Rt,0),ee=Math.min(ee,Et.count)):Kt!=null&&(Rt=Math.max(Rt,0),ee=Math.min(ee,Kt.count));let xe=ee-Rt;if(xe<0||xe===1/0)return;yt.setup(X,G,_t,Y,Et);let pe,ue=$;if(Et!==null&&(pe=v.get(Et),ue=gt,ue.setIndex(pe)),X.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*je()),ue.setMode(k.LINES)):ue.setMode(k.TRIANGLES);else if(X.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),xt.setLineWidth(Ae*je()),X.isLineSegments?ue.setMode(k.LINES):X.isLineLoop?ue.setMode(k.LINE_LOOP):ue.setMode(k.LINE_STRIP)}else X.isPoints?ue.setMode(k.POINTS):X.isSprite&&ue.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(N.get("WEBGL_multi_draw"))ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ae=X._multiDrawStarts,Pt=X._multiDrawCounts,Be=X._multiDrawCount,oe=Et?v.get(Et).bytesPerElement:1,Ln=Ft.get(G).currentProgram.getUniforms();for(let Re=0;Re<Be;Re++)Ln.setValue(k,"_gl_DrawID",Re),ue.render(Ae[Re]/oe,Pt[Re])}else if(X.isInstancedMesh)ue.renderInstances(Rt,xe,X.count);else if(Y.isInstancedBufferGeometry){let Ae=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,Ae);ue.renderInstances(Rt,xe,Pt)}else ue.render(Rt,xe)};function gr(M,U,Y,G){V!==null&&M.isNodeMaterial&&V.setObject(G,M),be===!0&&nt.setState(M,Y,!1),M.transparent===!0&&M.side===He&&M.forceSinglePass===!1?(M.side=Ye,M.needsUpdate=!0,ii(M,U,G),M.side=mi,M.needsUpdate=!0,ii(M,U,G),M.side=He):ii(M,U,G)}this.compile=function(M,U,Y=null){Y===null&&(Y=M),V!==null&&V.renderStart(M,U,Y),A=Q.get(Y),A.init(U),w.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),me=this.localClippingEnabled,be=nt.init(this.clippingPlanes,me),be===!0&&nt.setGlobalState(this.clippingPlanes,U),V!==null&&Mt.render(A.state.shadowsArray,Y,U);let G=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let _t=vt[Nt];gr(_t,Y,U,X),G.add(_t)}else gr(vt,Y,U,X),G.add(vt)}),A=w.pop(),V!==null&&V.renderEnd(),G},this.compileAsync=function(M,U,Y=null){let G=this.compile(M,U,Y);return new Promise(X=>{function vt(){if(G.forEach(function(Nt){let Et=Ft.get(Nt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Nt)}),G.size===0){X(M);return}setTimeout(vt,10)}N.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ni=null;function _r(M){ni&&ni(M)}function xr(){Ze.stop()}function ys(){Ze.start()}let Ze=new Dh;Ze.setAnimationLoop(_r),typeof self!="undefined"&&Ze.setContext(self),this.setAnimationLoop=function(M){ni=M,ot.setAnimationLoop(M),M===null?Ze.stop():Ze.start()},ot.addEventListener("sessionstart",xr),ot.addEventListener("sessionend",ys),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(M,U);let Y=ot.enabled===!0&&ot.isPresenting===!0,G=H!==null&&(ut===null||Y)&&H.begin(F,ut);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(F,M,U,ut),A=Q.get(M,w.length),A.init(U),A.state.textureUnits=Wt.getTextureUnits(),w.push(A),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?we.setFromArrayCamera(U):$t.setFromProjectionMatrix(Ct,Mn,U.reversedDepth),me=this.localClippingEnabled,be=nt.init(this.clippingPlanes,me),C=dt.get(M,m.length),C.init(),m.push(C),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Nt=F.xr.getDepthSensingMesh();Nt!==null&&Pi(Nt,U,-1/0,F.sortObjects)}Pi(M,U,0,F.sortObjects),C.finish(),V!==null&&V.updateLights(A.state.lightsArray),F.sortObjects===!0&&C.sort(Ht,Se),ln=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ln&&I.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&nt.beginShadows();let X=A.state.shadowsArray;if(Mt.render(X,M,U),be===!0&&nt.endShadows(),(G&&H.hasRenderPass())===!1){let Nt=C.opaque,_t=C.transmissive;if(A.setupLights(),U.isArrayCamera){let Et=U.cameras;if(_t.length>0)for(let At=0,Gt=Et.length;At<Gt;At++){let Kt=Et[At];vs(Nt,_t,M,Kt)}ln&&I.render(M);for(let At=0,Gt=Et.length;At<Gt;At++){let Kt=Et[At];Ii(C,M,Kt,Kt.viewport)}}else _t.length>0&&vs(Nt,_t,M,U),ln&&I.render(M),Ii(C,M,U)}ut!==null&&j===0&&(Wt.updateMultisampleRenderTarget(ut),Wt.updateRenderTargetMipmap(ut)),G&&H.end(F),M.isScene===!0&&M.onAfterRender(F,M,U),yt.resetDefaultState(),K=-1,at=null,w.pop(),w.length>0?(A=w[w.length-1],Wt.setTextureUnits(A.state.textureUnits),be===!0&&nt.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,V!==null&&V.renderEnd()};function Pi(M,U,Y,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let Nt=U.isArrayCamera?we:$t;if(!M.frustumCulled||M.intersectsFrustum(Nt)){G&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);let _t=ht.update(M),Et=M.material;Et.visible&&C.push(M,_t,Et,Y,Pe.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Nt=U.isArrayCamera?we:$t;if(!M.frustumCulled||M.intersectsFrustum(Nt)){let _t=ht.update(M),Et=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Pe.copy(_t.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(Et)){let At=_t.groups;for(let Gt=0,Kt=At.length;Gt<Kt;Gt++){let Rt=At[Gt],ee=Et[Rt.materialIndex];ee&&ee.visible&&C.push(M,_t,ee,Y,Pe.z,Rt,U)}}else Et.visible&&C.push(M,_t,Et,Y,Pe.z,null,U)}}}let vt=M.children;for(let Nt=0,_t=vt.length;Nt<_t;Nt++)Pi(vt[Nt],U,Y,G)}function Ii(M,U,Y,G){let{opaque:X,transmissive:vt,transparent:Nt}=M;A.setupLightsView(Y),be===!0&&nt.setGlobalState(F.clippingPlanes,Y),G&&xt.viewport(ct.copy(G)),X.length>0&&Li(X,U,Y),vt.length>0&&Li(vt,U,Y),Nt.length>0&&Li(Nt,U,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function vs(M,U,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Rt=N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new sn(1,1,{generateMipmaps:!0,type:Rt?Cn:hn,minFilter:Qn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let vt=A.state.transmissionRenderTarget[G.id],Nt=G.viewport||ct;vt.setSize(Nt.z*F.transmissionResolutionScale,Nt.w*F.transmissionResolutionScale);let _t=F.getRenderTarget(),Et=F.getActiveCubeFace(),At=F.getActiveMipmapLevel();F.setRenderTarget(vt),F.getClearColor(it),St=F.getClearAlpha(),St<1&&F.setClearColor(16777215,.5),F.clear(),ln&&I.render(Y);let Gt=F.toneMapping;F.toneMapping=Hn;let Kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),be===!0&&nt.setGlobalState(F.clippingPlanes,G),Li(M,Y,G),Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt),N.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ee=0,xe=U.length;ee<xe;ee++){let pe=U[ee],{object:ue,geometry:Ae,material:Pt,group:Be}=pe;if(Pt.side===He&&ue.layers.test(G.layers)){let oe=Pt.side;Pt.side=Ye,Pt.needsUpdate=!0,Ms(ue,Y,G,Ae,Pt,Be),Pt.side=oe,Pt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt))}F.setRenderTarget(_t,Et,At),F.setClearColor(it,St),Kt!==void 0&&(G.viewport=Kt),F.toneMapping=Gt}function Li(M,U,Y){let G=U.isScene===!0?U.overrideMaterial:null;for(let X=0,vt=M.length;X<vt;X++){let Nt=M[X],{object:_t,geometry:Et,group:At}=Nt,Gt=Nt.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),_t.layers.test(Y.layers)&&Ms(_t,U,Y,Et,Gt,At)}}function Ms(M,U,Y,G,X,vt){V!==null&&X.isNodeMaterial&&V.setObject(M,X),M.onBeforeRender(F,U,Y,G,X,vt),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(F,U,Y,G,M,vt),X.transparent===!0&&X.side===He&&X.forceSinglePass===!1?(X.side=Ye,X.needsUpdate=!0,F.renderBufferDirect(Y,U,G,X,M,vt),X.side=mi,X.needsUpdate=!0,F.renderBufferDirect(Y,U,G,X,M,vt),X.side=He):F.renderBufferDirect(Y,U,G,X,M,vt),M.onAfterRender(F,U,Y,G,X,vt)}function Ss(M){let U=0;for(let Y of M)Y.texture!==null&&U++;return U}function ii(M,U,Y){U.isScene!==!0&&(U=Ge);let G=Ft.get(M),X=A.state.lights,vt=A.state.shadowsArray,Nt=X.state.version,_t=st.getParameters(M,X.state,vt,U,Y,A.state.lightProbeGridArray),Et=st.getProgramCacheKey(_t),At=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Gt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=R.get(M.envMap||G.environment,Gt),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",ae),At=new Map,G.programs=At,G.programVariants=new Map);let Kt=At.get(Et);if(Kt!==void 0){if(G.currentProgram===Kt&&G.lightsStateVersion===Nt)return bs(M,_t),Kt}else _t.uniforms=st.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,Y,_t),M.onBeforeCompile(_t,F),Kt=st.acquireProgram(_t,Et),At.set(Et,Kt),G.uniforms=_t.uniforms;let Rt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=nt.uniform),bs(M,_t),G.needsLights=Ve(M),G.lightsStateVersion=Nt,G.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Ss(A.state.lightProbeGridArray),G.currentProgram=Kt,G.uniformsList=null,Kt}function In(M,U,Y,G,X){let vt=Ft.get(M),Nt=vt.currentProgram.id+","+G+","+X,_t=vt.programVariants.get(Nt);return _t===void 0?(_t=ii(M,U,Y),vt.programVariants.set(Nt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=X),_t}function yr(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function bs(M,U){let Y=Ft.get(M);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function vr(M,U,Y,G,X){U.isScene!==!0&&(U=Ge),Wt.resetTextureUnits();let vt=U.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,_t=ut===null?F.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:se.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,At=R.get(G.envMap||Nt,Et),Gt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color,pe=Hn;G.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(pe=F.toneMapping);let ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ae=ue!==void 0?ue.length:0,Pt=Ft.get(G),Be=A.state.lights;if(be===!0&&(me===!0||M!==at)){let le=M===at&&G.id===K;nt.setState(G,M,le)}let oe=!1,Ln=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Be.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==At||G.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==nt.numPlanes||Pt.numIntersection!==nt.numIntersection)||Pt.vertexAlphas!==Gt||Pt.vertexTangents!==Kt||Pt.morphTargets!==Rt||Pt.morphNormals!==ee||Pt.morphColors!==xe||Pt.morphTargetsCount!==Ae||Pt.numLightProbeGrids!==Ss(A.state.lightProbeGridArray)?oe=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==pe)&&(Ln=!0):(oe=!0,Pt.__version=G.version);let Re=Pt.currentProgram;(oe===!0||Ln===!0)&&(Re=Ln===!0?In(G,U,X,_t,pe):ii(G,U,X),V&&G.isNodeMaterial&&V.onUpdateProgram(G,Re,Pt));let Di=!1,xn=!1,Wn=!1,ie=Re.getUniforms(),De=Pt.uniforms;if(xt.useProgram(Re.program)&&(Di=!0,xn=!0,Wn=!0),G.id!==K&&(K=G.id,xn=!0),Di||at!==M){xt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ie.setValue(k,"projectionMatrix",M.projectionMatrix),ie.setValue(k,"viewMatrix",M.matrixWorldInverse);let Ne=ie.map.cameraPosition;Ne!==void 0&&Ne.setValue(k,on.setFromMatrixPosition(M.matrixWorld)),fe.logarithmicDepthBuffer&&ie.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ie.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),at!==M&&(at=M,xn=!0,Wn=!0)}if(Pt.needsLights&&(Be.state.sunShadowMap.length>0&&ie.setValue(k,"sunShadowMap",Be.state.sunShadowMap,Wt),Be.state.directionalShadowMap.length>0&&ie.setValue(k,"directionalShadowMap",Be.state.directionalShadowMap,Wt),Be.state.spotShadowMap.length>0&&ie.setValue(k,"spotShadowMap",Be.state.spotShadowMap,Wt),Be.state.pointShadowMap.length>0&&ie.setValue(k,"pointShadowMap",Be.state.pointShadowMap,Wt)),X.isSkinnedMesh){ie.setOptional(k,X,"bindMatrix"),ie.setOptional(k,X,"bindMatrixInverse");let le=X.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),ie.setValue(k,"boneTexture",le.boneTexture,Wt))}X.isBatchedMesh&&(ie.setOptional(k,X,"batchingTexture"),ie.setValue(k,"batchingTexture",X._matricesTexture,Wt),ie.setOptional(k,X,"batchingIdTexture"),ie.setValue(k,"batchingIdTexture",X._indirectTexture,Wt),ie.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ie.setValue(k,"batchingColorTexture",X._colorsTexture,Wt));let fn=Y.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&et.update(X,Y,Re),(xn||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,ie.setValue(k,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(De.envMapIntensity.value=U.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Og()),xn){if(ie.setValue(k,"toneMappingExposure",F.toneMappingExposure),Pt.needsLights&&_o(De,Wn),vt&&G.fog===!0&&pt.refreshFogUniforms(De,vt),pt.refreshMaterialUniforms(De,G,bt,wt,A.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let le=S,Ne=0;for(let yn of A.state.lightProbeGridArray)yn.texture!==null&&(le.textures[Ne]=yn.texture,le.min[Ne]=yn.boundingBox.min,le.max[Ne]=yn.boundingBox.max,le.resolution[Ne]=yn.resolution,Ne++);for(let yn in le)le[yn].length=Ne;De.probesSH.value=le.textures,De.probesMin.value=le.min,De.probesMax.value=le.max,De.probesResolution.value=le.resolution}gs.upload(k,yr(Pt),De,Wt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(gs.upload(k,yr(Pt),De,Wt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ie.setValue(k,"center",X.center),ie.setValue(k,"modelViewMatrix",X.modelViewMatrix),ie.setValue(k,"normalMatrix",X.normalMatrix),ie.setValue(k,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let le=G.uniformsGroups;for(let Ne=0,yn=le.length;Ne<yn;Ne++){let xo=le[Ne];Ut.update(xo,Re),Ut.bind(xo,Re)}}return Re}function _o(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ve(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(M,U,Y){let G=Ft.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ft.get(M.texture).__webglTexture=U,Ft.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let Y=Ft.get(M);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,Y=0){ut=M,tt=U,j=Y;let G=null,X=!1,vt=!1;if(M){let _t=Ft.get(M);if(_t.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(k.FRAMEBUFFER,_t.__webglFramebuffer),ct.copy(M.viewport),Lt.copy(M.scissor),qt=M.scissorTest,xt.viewport(ct),xt.scissor(Lt),xt.setScissorTest(qt),K=-1;return}else if(_t.__webglFramebuffer===void 0)Wt.setupRenderTarget(M);else if(_t.__hasExternalTextures)Wt.rebindTextures(M,Ft.get(M.texture).__webglTexture,Ft.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Gt=M.depthTexture;if(_t.__boundDepthTexture!==Gt){if(Gt!==null&&Ft.has(Gt)&&(M.width!==Gt.image.width||M.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(M)}}let Et=M.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let At=Ft.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(At[U])?G=At[U][Y]:G=At[U],X=!0):M.samples>0&&Wt.useMultisampledRTT(M)===!1?G=Ft.get(M).__webglMultisampledFramebuffer:Array.isArray(At)?G=At[Y]:G=At,ct.copy(M.viewport),Lt.copy(M.scissor),qt=M.scissorTest}else ct.copy(Bt).multiplyScalar(bt).floor(),Lt.copy(re).multiplyScalar(bt).floor(),qt=he;if(Y!==0&&(G=J),xt.bindFramebuffer(k.FRAMEBUFFER,G)&&xt.drawBuffers(M,G),xt.viewport(ct),xt.scissor(Lt),xt.setScissorTest(qt),X){let _t=Ft.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,Y)}else if(vt){let _t=U;for(let Et=0;Et<M.textures.length;Et++){let At=Ft.get(M.textures[Et]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Et,At.__webglTexture,Y,_t)}}else if(M!==null&&Y!==0){let _t=Ft.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,Y)}K=-1};function Mr(M){let U=Ft.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=fe.textureFormatReadable(M.format),U.__typeReadable=fe.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,Y,G,X,vt,Nt,_t=0){if(!(M&&M.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt],Array.isArray(Et)&&(Et=Et[0])),Et){xt.bindFramebuffer(k.FRAMEBUFFER,Et);try{let At=M.textures[_t],Gt=At.format,Kt=At.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let Rt=Mr(At);if(Rt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&Y>=0&&Y<=M.height-X&&k.readPixels(U,Y,G,X,ft.convert(Gt),ft.convert(Kt),vt)}finally{let At=ut!==null?Ft.get(ut).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,U,Y,G,X,vt,Nt,_t=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=M.width-G&&Y>=0&&Y<=M.height-X){xt.bindFramebuffer(k.FRAMEBUFFER,Et);let At=M.textures[_t],Gt=At.format,Kt=At.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let Rt=Mr(At);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(U,Y,G,X,ft.convert(Gt),ft.convert(Kt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let xe=ut!==null?Ft.get(ut).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,xe);let pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sh(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ee),k.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(M.image.width*G),vt=Math.floor(M.image.height*G),Nt=U!==null?U.x:0,_t=U!==null?U.y:0;Wt.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Nt,_t,X,vt),xt.unbindTexture()},this.copyTextureToTexture=function(M,U,Y=null,G=null,X=0,vt=0){let Nt,_t,Et,At,Gt,Kt,Rt,ee,xe,pe=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(Y!==null)Nt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,At=Y.min.x,Gt=Y.min.y,Kt=Y.isBox3?Y.min.z:0;else{let ie=Math.pow(2,-X);Nt=Math.floor(pe.width*ie),_t=Math.floor(pe.height*ie),M.isDataArrayTexture?Et=pe.depth:M.isData3DTexture?Et=Math.floor(pe.depth*ie):Et=1,At=0,Gt=0,Kt=0}G!==null?(Rt=G.x,ee=G.y,xe=G.z):(Rt=0,ee=0,xe=0);let ue=ft.convert(U.format),Ae=ft.convert(U.type),Pt;U.isData3DTexture?(Wt.setTexture3D(U,0),Pt=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Wt.setTexture2DArray(U,0),Pt=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(U,0),Pt=k.TEXTURE_2D),xt.activeTexture(k.TEXTURE0),xt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),xt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xt.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Be=xt.getParameter(k.UNPACK_ROW_LENGTH),oe=xt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ln=xt.getParameter(k.UNPACK_SKIP_PIXELS),Re=xt.getParameter(k.UNPACK_SKIP_ROWS),Di=xt.getParameter(k.UNPACK_SKIP_IMAGES);xt.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,At),xt.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let xn=M.isDataArrayTexture||M.isData3DTexture,Wn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let ie=Ft.get(M),De=Ft.get(U),fn=Ft.get(ie.__renderTarget),le=Ft.get(De.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,fn.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ne=0;Ne<Et;Ne++)xn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(M).__webglTexture,X,Kt+Ne),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,vt,xe+Ne)),k.blitFramebuffer(At,Gt,At+Nt,Gt+_t,Rt,ee,Rt+Nt,ee+_t,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ft.has(M)){let ie=Ft.get(M),De=Ft.get(U);xt.bindFramebuffer(k.READ_FRAMEBUFFER,D),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z);for(let fn=0;fn<Et;fn++)xn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ie.__webglTexture,X,Kt+fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ie.__webglTexture,X),Wn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.__webglTexture,vt,xe+fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,vt),X!==0?k.blitFramebuffer(At,Gt,At+Nt,Gt+_t,Rt,ee,Rt+Nt,ee+_t,k.COLOR_BUFFER_BIT,k.NEAREST):Wn?k.copyTexSubImage3D(Pt,vt,Rt,ee,xe+fn,At,Gt,Nt,_t):k.copyTexSubImage2D(Pt,vt,Rt,ee,At,Gt,Nt,_t);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Wn?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Pt,vt,Rt,ee,xe,Nt,_t,Et,ue,Ae,pe.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,vt,Rt,ee,xe,Nt,_t,Et,ue,pe.data):k.texSubImage3D(Pt,vt,Rt,ee,xe,Nt,_t,Et,ue,Ae,pe):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Rt,ee,Nt,_t,ue,Ae,pe.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Rt,ee,pe.width,pe.height,ue,pe.data):k.texSubImage2D(k.TEXTURE_2D,vt,Rt,ee,Nt,_t,ue,Ae,pe);xt.pixelStorei(k.UNPACK_ROW_LENGTH,Be),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ln),xt.pixelStorei(k.UNPACK_SKIP_ROWS,Re),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,Di),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Pt),xt.unbindTexture()},this.initRenderTarget=function(M){Ft.get(M).__webglFramebuffer===void 0&&Wt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Wt.setTextureCube(M,0):M.isData3DTexture?Wt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Wt.setTexture2DArray(M,0):Wt.setTexture2D(M,0),xt.unbindTexture()},this.resetState=function(){tt=0,j=0,ut=null,xt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Wh={\u4E09\u8272\u7CF0\u5B50:{"zh-Hans":"\u4E09\u8272\u56E2\u5B50",en:"Tricolor Dango",ja:"\u4E09\u8272\u56E3\u5B50",ko:"\uC0BC\uC0C9 \uB2F9\uACE0",id:"Dango Tiga Warna"},\u91AC\u6CB9\u7CF0\u5B50:{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50",en:"Mitarashi Dango",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0",id:"Dango Mitarashi"},\u8349\u8393\u5927\u798F:{"zh-Hans":"\u8349\u8393\u5927\u798F",en:"Strawberry Daifuku",ja:"\u3044\u3061\u3054\u5927\u798F",ko:"\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Stroberi"},\u62B9\u8336:{"zh-Hans":"\u62B9\u8336",en:"Matcha",ja:"\u62B9\u8336",ko:"\uB9D0\uCC28",id:"Matcha"},"\u96A8\u4FBF\u505A\uFF01":{"zh-Hans":"\u968F\u4FBF\u505A\uFF01",en:"Surprise me!",ja:"\u304A\u307E\u304B\u305B\uFF01",ko:"\uC544\uBB34\uAC70\uB098!",id:"Terserah!"},\u5275\u4F5C\u548C\u83D3\u5B50:{"zh-Hans":"\u521B\u4F5C\u548C\u83D3\u5B50",en:"Original Creation",ja:"\u5275\u4F5C\u548C\u83D3\u5B50",ko:"\uCC3D\uC791 \uD654\uACFC\uC790",id:"Kreasi Wagashi"},\u795E\u79D8\u5927\u798F:{"zh-Hans":"\u795E\u79D8\u5927\u798F",en:"Mystery Daifuku",ja:"\u30CA\u30BE\u5927\u798F",ko:"\uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Misteri"},\u5C55\u793A\u6AC3\u52A0\u5927:{"zh-Hans":"\u5C55\u793A\u67DC\u52A0\u5927",en:"Bigger Display Case",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u62E1\u5F35",ko:"\uC9C4\uC5F4\uC7A5 \uD655\uC7A5",id:"Etalase Lebih Besar"},"\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C":{"zh-Hans":"\u5C55\u793A\u67DC\u4ECE 6 \u683C\u53D8 8 \u683C",en:"Display case goes from 6 to 8 slots",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C6\u67A0\u304B\u30898\u67A0\u306B",ko:"\uC9C4\uC5F4\uC7A5\uC774 6\uCE78\uC5D0\uC11C 8\uCE78\uC73C\uB85C",id:"Etalase dari 6 jadi 8 slot"},\u9577\u70AD\u706B:{"zh-Hans":"\u957F\u70AD\u706B",en:"Long Grill",ja:"\u9577\u3044\u70AD\u706B\u53F0",ko:"\uAE34 \uC22F\uBD88",id:"Panggangan Panjang"},"\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32":{"zh-Hans":"\u70AD\u706B\u53EF\u4EE5\u540C\u65F6\u70E4 3 \u4E32",en:"Grill 3 skewers at once",ja:"\u4E00\u5EA6\u306B3\u672C\u713C\u3051\u308B",ko:"\uD55C \uBC88\uC5D0 \uAF2C\uCE58 3\uAC1C \uAD7D\uAE30",id:"Bisa memanggang 3 tusuk sekaligus"},\u4FDD\u9BAE\u73BB\u7483\u6AC3:{"zh-Hans":"\u4FDD\u9C9C\u73BB\u7483\u67DC",en:"Fresh-Keeping Case",ja:"\u4FDD\u51B7\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9",ko:"\uC2E0\uC120 \uC9C4\uC5F4\uC7A5",id:"Etalase Penjaga Kesegaran"},"\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC":{"zh-Hans":"\u9EBB\u7CEC\u66F4\u665A\u53D8\u786C\u3001\u62B9\u8336\u66F4\u665A\u53D8\u51C9",en:"Mochi hardens later, matcha cools later",ja:"\u9905\u304C\u56FA\u304F\u306A\u308A\u306B\u304F\u304F\u3001\u62B9\u8336\u304C\u51B7\u3081\u306B\u304F\u3044",ko:"\uB5A1\uC774 \uB2A6\uAC8C \uAD73\uACE0 \uB9D0\uCC28\uAC00 \uB2A6\uAC8C \uC2DD\uC74C",id:"Mochi lebih lama mengeras, matcha lebih lama dingin"},\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577:{"zh-Hans":"\u4FDD\u9C9C\u65F6\u95F4\u518D\u52A0\u957F",en:"Stays fresh even longer",ja:"\u3055\u3089\u306B\u9577\u6301\u3061",ko:"\uC2E0\uC120\uD568\uC774 \uB354 \uC624\uB798 \uAC10",id:"Tetap segar lebih lama lagi"},\u7B49\u5019\u9577\u6905:{"zh-Hans":"\u7B49\u5019\u957F\u6905",en:"Waiting Bench",ja:"\u5F85\u5408\u30D9\u30F3\u30C1",ko:"\uB300\uAE30 \uBCA4\uCE58",id:"Bangku Tunggu"},"\u5BA2\u4EBA\u8010\u5FC3 +20%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +20%",en:"Customer patience +20%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +20%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +20%",id:"Kesabaran pelanggan +20%"},"\u5BA2\u4EBA\u8010\u5FC3 +40%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +40%",en:"Customer patience +40%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +40%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +40%",id:"Kesabaran pelanggan +40%"},\u624B\u5BEB\u62DB\u724C:{"zh-Hans":"\u624B\u5199\u62DB\u724C",en:"Handwritten Sign",ja:"\u624B\u66F8\u304D\u306E\u770B\u677F",ko:"\uC190\uAE00\uC528 \uAC04\uD310",id:"Papan Nama Tulisan Tangan"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +15%",en:"Wagashi sell for +15%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +15%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +15%",id:"Harga wagashi +15%"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +30%",en:"Wagashi sell for +30%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +30%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +30%",id:"Harga wagashi +30%"},\u62DB\u8CA1\u8C93:{"zh-Hans":"\u62DB\u8D22\u732B",en:"Lucky Cat",ja:"\u62DB\u304D\u732B",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54",id:"Kucing Keberuntungan"},"\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322":{"zh-Hans":"\u732B\u54AA\u6765\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8D22\u732B\u6253\u62DB\u547C\uFF0C\u8FD8\u4F1A\u7559\u4E0B\u9999\u6CB9\u94B1",en:"Visiting cats greet the lucky cat instead of stealing, and leave a coin",ja:"\u732B\u304C\u3064\u307E\u307F\u98DF\u3044\u305B\u305A\u62DB\u304D\u732B\u306B\u3042\u3044\u3055\u3064\u3057\u3066\u3001\u304A\u8CFD\u92AD\u3092\u7F6E\u3044\u3066\u3044\u304F",ko:"\uACE0\uC591\uC774\uAC00 \uD6D4\uCCD0 \uBA39\uC9C0 \uC54A\uACE0 \uB9C8\uB124\uD0A4\uB124\uCF54\uC5D0\uAC8C \uC778\uC0AC\uD558\uACE0 \uB3D9\uC804\uC744 \uB450\uACE0 \uAC10",id:"Kucing tidak mencuri, malah menyapa kucing keberuntungan dan meninggalkan koin"},\u5C0F\u6625:{"zh-Hans":"\u5C0F\u6625",en:"Koharu",ja:"\u5C0F\u6625",ko:"\uCF54\uD558\uB8E8",id:"Koharu"},\u770B\u5E97:{"zh-Hans":"\u770B\u5E97",en:"Shopkeeper",ja:"\u5E97\u756A",ko:"\uAC00\uAC8C \uB2F4\uB2F9",id:"Penjaga Toko"},"\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93":{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u4F1A\u8D76\u8D70\u5077\u5403\u7684\u732B",en:"Hands display-case wagashi to the customers who ordered them, and chases off cats",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3057\u3001\u3064\u307E\u307F\u98DF\u3044\u732B\u3082\u8FFD\u3044\u6255\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uACE0, \uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774\uB3C4 \uCAD3\uC544\uB0C4",id:"Memberikan wagashi di etalase ke pelanggan yang memesan, dan mengusir kucing"},\u624B\u8173\u66F4\u5FEB:{"zh-Hans":"\u624B\u811A\u66F4\u5FEB",en:"Works faster",ja:"\u3082\u3063\u3068\u7D20\u65E9\u304F",ko:"\uB354 \uBE68\uB77C\uC9D0",id:"Lebih cepat"},\u963F\u8AA0:{"zh-Hans":"\u963F\u8BDA",en:"Makoto",ja:"\u8AA0",ko:"\uB9C8\uCF54\uD1A0",id:"Makoto"},\u8077\u4EBA:{"zh-Hans":"\u804C\u4EBA",en:"Craftsman",ja:"\u8077\u4EBA",ko:"\uC7A5\uC778",id:"Pengrajin"},"\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B":{"zh-Hans":"\u5BA2\u4EBA\u70B9\u7684\u4E09\u8272\u56E2\u5B50\u3001\u9171\u6CB9\u56E2\u5B50\u3001\u8349\u8393\u5927\u798F\u67DC\u5B50\u91CC\u6CA1\u6709\u65F6\uFF0C\u5E2E\u5FD9\u505A\u4E00\u4E2A",en:"Makes a Tricolor Dango, Mitarashi Dango or Strawberry Daifuku when a customer orders one that is not in the case",ja:"\u6CE8\u6587\u3055\u308C\u305F\u4E09\u8272\u56E3\u5B50\u30FB\u307F\u305F\u3089\u3057\u56E3\u5B50\u30FB\u3044\u3061\u3054\u5927\u798F\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u306A\u3044\u3068\u304D\u3001\u4F5C\u3063\u3066\u304F\u308C\u308B",ko:"\uC8FC\uBB38\uD55C \uC0BC\uC0C9 \uB2F9\uACE0, \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0, \uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0\uAC00 \uC9C4\uC5F4\uC7A5\uC5D0 \uC5C6\uC73C\uBA74 \uD558\uB098 \uB9CC\uB4E4\uC5B4 \uC90C",id:"Membuat Dango Tiga Warna, Dango Mitarashi, atau Daifuku Stroberi yang dipesan tapi tidak ada di etalase"},\u505A\u5F97\u66F4\u5FEB:{"zh-Hans":"\u505A\u5F97\u66F4\u5FEB",en:"Makes them faster",ja:"\u3082\u3063\u3068\u65E9\u304F\u4F5C\u308B",ko:"\uB354 \uBE68\uB9AC \uB9CC\uB4E6",id:"Membuat lebih cepat"},"\u2190 \u56DE\u904A\u6232":{"zh-Hans":"\u2190 \u56DE\u6E38\u620F",en:"\u2190 Back to game",ja:"\u2190 \u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\u2190 \uAC8C\uC784\uC73C\uB85C",id:"\u2190 Kembali ke game"},"\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411":{"zh-Hans":"\u{1F4F1} \u8BF7\u628A\u624B\u673A\u8F6C\u6210\u6A2A\u5411",en:"\u{1F4F1} Please rotate your phone to landscape",ja:"\u{1F4F1} \u30B9\u30DE\u30DB\u3092\u6A2A\u5411\u304D\u306B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\u{1F4F1} \uD734\uB300\uD3F0\uC744 \uAC00\uB85C\uB85C \uB3CC\uB824 \uC8FC\uC138\uC694",id:"\u{1F4F1} Putar ponsel ke mode lanskap"},\u548C\u679C\u5B50\u5C4B:{"zh-Hans":"\u548C\u679C\u5B50\u5C4B",en:"Wagashi Shop",ja:"\u548C\u83D3\u5B50\u5C4B",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C",id:"Toko Wagashi"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B",en:"Kanpai! Izakaya",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C",id:"Kanpai! Izakaya"},\u7C89\u767D\u7389:{"zh-Hans":"\u7C89\u767D\u7389",en:"Pink Mochi",ja:"\u30D4\u30F3\u30AF\u767D\u7389",ko:"\uBD84\uD64D \uACBD\uB2E8",id:"Mochi Pink"},\u767D\u767D\u7389:{"zh-Hans":"\u767D\u767D\u7389",en:"White Mochi",ja:"\u767D\u3044\u767D\u7389",ko:"\uD770 \uACBD\uB2E8",id:"Mochi Putih"},\u7DA0\u767D\u7389:{"zh-Hans":"\u7EFF\u767D\u7389",en:"Green Mochi",ja:"\u7DD1\u306E\u767D\u7389",ko:"\uCD08\uB85D \uACBD\uB2E8",id:"Mochi Hijau"},\u7AF9\u7C64:{"zh-Hans":"\u7AF9\u7B7E",en:"Skewer",ja:"\u7AF9\u4E32",ko:"\uAF2C\uCE58",id:"Tusuk Sate"},\u9905\u76AE:{"zh-Hans":"\u997C\u76AE",en:"Mochi Wrap",ja:"\u9905\u306E\u76AE",ko:"\uB5A1\uD53C",id:"Kulit Mochi"},\u7D05\u8C46\u9921:{"zh-Hans":"\u7EA2\u8C46\u9985",en:"Red Bean",ja:"\u3042\u3093\u3053",ko:"\uD325\uC18C",id:"Pasta Kacang Merah"},\u8349\u8393:{"zh-Hans":"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054",ko:"\uB538\uAE30",id:"Stroberi"},\u62B9\u8336\u7C89:{"zh-Hans":"\u62B9\u8336\u7C89",en:"Matcha Powder",ja:"\u62B9\u8336\u7C89",ko:"\uB9D0\uCC28 \uAC00\uB8E8",id:"Bubuk Matcha"},\u71B1\u6C34:{"zh-Hans":"\u70ED\u6C34",en:"Hot Water",ja:"\u304A\u6E6F",ko:"\uB728\uAC70\uC6B4 \uBB3C",id:"Air Panas"},\u70AD\u706B:{"zh-Hans":"\u70AD\u706B",en:"Charcoal Grill",ja:"\u70AD\u706B",ko:"\uC22F\uBD88",id:"Panggangan"},\u4F5C\u696D\u677F:{"zh-Hans":"\u4F5C\u4E1A\u677F",en:"Work Board",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uD310",id:"Papan Kerja"},\u91AC\u6C41:{"zh-Hans":"\u9171\u6C41",en:"Sauce",ja:"\u305F\u308C",ko:"\uC18C\uC2A4",id:"Saus"},\u8336\u5E2D:{"zh-Hans":"\u8336\u5E2D",en:"Tea Mat",ja:"\u8336\u5E2D",ko:"\uB2E4\uC11D",id:"Tikar Teh"},\u4E1F\u6389:{"zh-Hans":"\u4E22\u6389",en:"Trash",ja:"\u6368\u3066\u308B",ko:"\uBC84\uB9AC\uAE30",id:"Buang"},\u505A\u6CD5:{"zh-Hans":"\u505A\u6CD5",en:"Recipes",ja:"\u4F5C\u308A\u65B9",ko:"\uB9CC\uB4DC\uB294 \uBC95",id:"Resep"},"<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"<b>\u4E09\u8272\u56E2\u5B50</b>\uFF1A\u70B9\u7AF9\u7B7E \u2192 \u4F9D\u5E8F\u70B9\u7C89\u30FB\u767D\u30FB\u7EFF \u2192 \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"<b>Tricolor Dango</b>: tap Skewer \u2192 Pink, White, Green in order \u2192 tap the Work Board",ja:"<b>\u4E09\u8272\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u30D4\u30F3\u30AF\u30FB\u767D\u30FB\u7DD1\u306E\u9806\u306B \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"<b>\uC0BC\uC0C9 \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uBD84\uD64D\xB7\uD770\xB7\uCD08\uB85D \uC21C\uC11C\uB85C \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD558\uBA74 \uC644\uC131",id:"<b>Dango Tiga Warna</b>: ketuk Tusuk Sate \u2192 Pink, Putih, Hijau berurutan \u2192 ketuk Papan Kerja"},"<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210":{"zh-Hans":"<b>\u9171\u6CB9\u56E2\u5B50</b>\uFF1A\u7AF9\u7B7E \u2192 \u767D\u767D\u767D \u2192 \u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC4\uFF08\u95EA\u5149\uFF09\u65F6\u70B9\u5B83\uFF0C\u6CBE\u9171\u5B8C\u6210",en:"<b>Mitarashi Dango</b>: Skewer \u2192 White \xD73 \u2192 tap the Work Board to put it on the grill \u2192 tap it when golden (sparkling) to dip in sauce",ja:"<b>\u307F\u305F\u3089\u3057\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u767D\xD73 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u70AD\u706B\u3078 \u2192 \u3053\u3093\u304C\u308A\uFF08\u30AD\u30E9\u30C3\uFF09\u3057\u305F\u3089\u30BF\u30C3\u30D7\u3001\u305F\u308C\u3092\u4ED8\u3051\u3066\u5B8C\u6210",ko:"<b>\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uD770\uC0C9 \xD73 \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC22F\uBD88\uC5D0 \uC62C\uB9AC\uAE30 \u2192 \uB178\uB987\uD574\uC9C0\uBA74(\uBC18\uC9DD) \uD0ED\uD574\uC11C \uC18C\uC2A4 \uBB3B\uD788\uAE30",id:"<b>Dango Mitarashi</b>: Tusuk Sate \u2192 Putih \xD73 \u2192 ketuk Papan Kerja untuk dipanggang \u2192 ketuk saat keemasan (berkilau) untuk dicelup saus"},"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86":{"zh-Hans":"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u70B9\u997C\u76AE \u2192 \u7EA2\u8C46\u9985 \u2192 \u8349\u8393 \u2192 \u8FDE\u70B9\u4F5C\u4E1A\u677F 3 \u4E0B\u5305\u8D77\u6765",en:"<b>Strawberry Daifuku</b>: Mochi Wrap \u2192 Red Bean Paste \u2192 Strawberry \u2192 tap the Work Board 3 times to wrap it",ja:"<b>\u3044\u3061\u3054\u5927\u798F</b>\uFF1A\u9905\u306E\u76AE \u2192 \u3042\u3093\u3053 \u2192 \u3044\u3061\u3054 \u2192 \u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\u3067\u5305\u3080",ko:"<b>\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0</b>: \uB5A1\uD53C \u2192 \uD325\uC18C \u2192 \uB538\uAE30 \u2192 \uC791\uC5C5\uD310\uC744 3\uBC88 \uD0ED\uD574\uC11C \uAC10\uC2F8\uAE30",id:"<b>Daifuku Stroberi</b>: Kulit Mochi \u2192 Pasta Kacang Merah \u2192 Stroberi \u2192 ketuk Papan Kerja 3 kali untuk membungkus"},"<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1":{"zh-Hans":"<b>\u62B9\u8336</b>\uFF1A\u70B9\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u70ED\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u6765\u56DE\u5237</b>\u5230\u8D77\u6CE1",en:"<b>Matcha</b>: tap the Tea Mat for a bowl \u2192 Matcha Powder \u2192 Hot Water \u2192 <b>swipe left and right</b> over the bowl until frothy",ja:"<b>\u62B9\u8336</b>\uFF1A\u8336\u5E2D\u306B\u8336\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u304A\u6E6F \u2192 \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092<b>\u5DE6\u53F3\u306B\u5F80\u5FA9</b>\u3057\u3066\u6CE1\u7ACB\u3066\u308B",ko:"<b>\uB9D0\uCC28</b>: \uB2E4\uC11D\uC744 \uD0ED\uD574 \uADF8\uB987 \uB193\uAE30 \u2192 \uB9D0\uCC28 \uAC00\uB8E8 \u2192 \uB728\uAC70\uC6B4 \uBB3C \u2192 \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 <b>\uC88C\uC6B0\uB85C \uC655\uBCF5</b>\uD574 \uAC70\uD488 \uB0B4\uAE30",id:"<b>Matcha</b>: ketuk Tikar Teh untuk mangkuk \u2192 Bubuk Matcha \u2192 Air Panas \u2192 <b>geser kiri-kanan</b> di atas mangkuk sampai berbusa"},"\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002":{"zh-Hans":"\u505A\u597D\u7684\u4F1A\u8FDB\u5C55\u793A\u67DC\uFF1B<b>\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u4F1A\u53D8\u786C\u3001\u62B9\u8336\u4F1A\u53D8\u51C9\uFF08\u53EA\u5356\u534A\u4EF7\uFF09\u3002",en:"Finished items go into the display case; <b>tap a wagashi in the case</b> to give it to the customer who ordered it. Left too long, mochi hardens and matcha cools (half price).",ja:"\u3067\u304D\u305F\u3082\u306E\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3078\u3002<b>\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u30BF\u30C3\u30D7</b>\u3059\u308B\u3068\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305B\u308B\u3002\u7F6E\u304D\u3059\u304E\u308B\u3068\u9905\u306F\u56FA\u304F\u3001\u62B9\u8336\u306F\u51B7\u3081\u308B\uFF08\u534A\u984D\uFF09\u3002",ko:"\uC644\uC131\uD488\uC740 \uC9C4\uC5F4\uC7A5\uC73C\uB85C \uAC11\uB2C8\uB2E4. <b>\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uD0ED</b>\uD558\uBA74 \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC804\uB2EC\uB3FC\uC694. \uB108\uBB34 \uC624\uB798 \uB450\uBA74 \uB5A1\uC740 \uAD73\uACE0 \uB9D0\uCC28\uB294 \uC2DD\uC5B4\uC694(\uBC18\uAC12).",id:"Yang sudah jadi masuk etalase; <b>ketuk wagashi di etalase</b> untuk memberikannya ke pemesan. Kalau terlalu lama, mochi mengeras dan matcha dingin (setengah harga)."},"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002":{"zh-Hans":"<b>\u81EA\u7531\u521B\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u4E1A\u677F\u4E0A\u53E0\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u7AF9\u7B7E\u60F3\u4E32\u591A\u957F\u5C31\u591A\u957F\uFF1B\u997C\u76AE\u5F00\u5934\u5305\u522B\u7684\u4E1C\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u521B\u4F5C\u54C1\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u5938\u5F20\u8D8A\u503C\u94B1\uFF09\uFF0C\u6CA1\u4EBA\u70B9\u5C31\u5F53\u62DB\u5F85\u9001\u7ED9\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8BA9\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002",en:'<b>Free creation</b>: stack any ingredient on the Work Board (the taller, the wobblier \u2014 too tall and it falls); skewers can be as long as you like; wrap anything in a Mochi Wrap for a Mystery Daifuku. Give creations to "Surprise me!" customers (the crazier, the pricier), or treat the customer who has waited longest so they wait a bit more.',ja:"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u3069\u3093\u306A\u98DF\u6750\u3082\u4F5C\u696D\u53F0\u306B\u7A4D\u3081\u308B\uFF08\u9AD8\u3044\u307B\u3069\u63FA\u308C\u3066\u3001\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u7AF9\u4E32\u306F\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B\u3002\u9905\u306E\u76AE\u3067\u4F55\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\u3002\u5275\u4F5C\u54C1\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u3078\uFF08\u6D3E\u624B\u306A\u307B\u3069\u9AD8\u3044\uFF09\u3002\u3044\u306A\u3051\u308C\u3070\u4E00\u756A\u5F85\u3063\u3066\u3044\u308B\u4EBA\u3078\u30B5\u30FC\u30D3\u30B9\u3059\u308B\u3068\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066\u304F\u308C\u308B\u3002",ko:'<b>\uC790\uC720 \uCC3D\uC791</b>: \uC5B4\uB5A4 \uC7AC\uB8CC\uB4E0 \uC791\uC5C5\uD310\uC5D0 \uC313\uC744 \uC218 \uC788\uC5B4\uC694(\uB192\uC744\uC218\uB85D \uD754\uB4E4\uB9AC\uACE0 \uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694). \uAF2C\uCE58\uB294 \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C, \uB5A1\uD53C\uB85C \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0. \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C(\uACFC\uD560\uC218\uB85D \uBE44\uC2F8\uC694), \uC5C6\uC73C\uBA74 \uAC00\uC7A5 \uC624\uB798 \uAE30\uB2E4\uB9B0 \uC190\uB2D8\uC5D0\uAC8C \uC11C\uBE44\uC2A4\uB85C \uC8FC\uBA74 \uC870\uAE08 \uB354 \uAE30\uB2E4\uB824 \uC918\uC694.',id:'<b>Kreasi bebas</b>: tumpuk bahan apa pun di Papan Kerja (makin tinggi makin goyang, terlalu tinggi bisa roboh); tusuk sate boleh sepanjang apa pun; bungkus apa saja dengan Kulit Mochi jadi Daifuku Misteri. Berikan kreasi ke pelanggan "Terserah!" (makin heboh makin mahal), atau jadikan bonus untuk pelanggan yang menunggu paling lama agar ia mau menunggu sedikit lagi.'},"\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01":{"zh-Hans":"\u5C0F\u5FC3\u5077\u5403\u7684\u732B\uFF0C\u770B\u5230\u5C31\u70B9\u7260\uFF01",en:"Watch out for the snack-stealing cat \u2014 tap it when you see it!",ja:"\u3064\u307E\u307F\u98DF\u3044\u732B\u306B\u6CE8\u610F\u3001\u898B\u3064\u3051\u305F\u3089\u30BF\u30C3\u30D7\uFF01",ko:"\uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774 \uC870\uC2EC, \uBCF4\uC774\uBA74 \uD0ED!",id:"Awas kucing pencuri camilan, ketuk kalau terlihat!"},\u77E5\u9053\u4E86:{"zh-Hans":"\u77E5\u9053\u4E86",en:"Got it",ja:"\u308F\u304B\u3063\u305F",ko:"\uC54C\uACA0\uC5B4\uC694",id:"Mengerti"},"\u7B2C {0} \u5929":{"zh-Hans":"\u7B2C {0} \u5929",en:"Day {0}",ja:"{0}\u65E5\u76EE",ko:"{0}\uC77C\uCC28",id:"Hari ke-{0}"},\u9322\u5305:{"zh-Hans":"\u94B1\u5305",en:"Wallet",ja:"\u8CA1\u5E03",ko:"\uC9C0\uAC11",id:"Dompet"},"\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002":{"zh-Hans":"\u5BA2\u4EBA\u5728\u5C55\u793A\u67DC\u540E\u9762\u70B9\u5355\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u4EB2\u624B\u505A\uFF1A\u4E32\u56E2\u5B50\u3001\u70E4\u9171\u6CB9\u56E2\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002",en:"Customers order behind the display case, and you make everything by hand at the counter: skewer dango, grill mitarashi, wrap daifuku, whisk matcha.",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5411\u3053\u3046\u3067\u6CE8\u6587\u3002\u3042\u306A\u305F\u306F\u4F5C\u696D\u53F0\u3067\u624B\u4F5C\u308A\uFF1A\u56E3\u5B50\u3092\u4E32\u306B\u523A\u3057\u3001\u307F\u305F\u3089\u3057\u3092\u713C\u304D\u3001\u5927\u798F\u3092\u5305\u307F\u3001\u62B9\u8336\u3092\u70B9\u3066\u308B\u3002",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0\uC11C \uC8FC\uBB38\uD558\uACE0, \uB2F9\uC2E0\uC740 \uC791\uC5C5\uB300\uC5D0\uC11C \uC9C1\uC811 \uB9CC\uB4E4\uC5B4\uC694: \uB2F9\uACE0 \uAF2C\uCE58, \uBBF8\uD0C0\uB77C\uC2DC \uAD7D\uAE30, \uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uAE30, \uB9D0\uCC28 \uC813\uAE30.",id:"Pelanggan memesan di balik etalase, dan kamu membuat semuanya dengan tangan: tusuk dango, panggang mitarashi, bungkus daifuku, kocok matcha."},"\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\u3002\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\uFF0C\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u5F53\u62DB\u5F85\u9001\u4EBA\uFF5E",en:'The Work Board is <b>free</b>: stack anything, skewer anything, wrap anything. Give your weird creations to "Surprise me!" customers, or hand them out as treats~',ja:"\u4F5C\u696D\u53F0\u306F<b>\u81EA\u7531</b>\uFF1A\u4F55\u3067\u3082\u7A4D\u3081\u308B\u3001\u4F55\u3067\u3082\u523A\u305B\u308B\u3001\u4F55\u3067\u3082\u5305\u3081\u308B\u3002\u3067\u304D\u305F\u5909\u306A\u3082\u306E\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u3059\u304B\u3001\u30B5\u30FC\u30D3\u30B9\u3067\u30D7\u30EC\u30BC\u30F3\u30C8\uFF5E",ko:'\uC791\uC5C5\uD310\uC740 <b>\uC790\uC720</b>\uC608\uC694: \uBB50\uB4E0 \uC313\uACE0, \uBB50\uB4E0 \uAFF0\uACE0, \uBB50\uB4E0 \uAC10\uC300 \uC218 \uC788\uC5B4\uC694. \uC774\uC0C1\uD55C \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAC70\uB098 \uC11C\uBE44\uC2A4\uB85C \uC8FC\uC138\uC694~',id:'Papan Kerja itu <b>bebas</b>: tumpuk apa saja, tusuk apa saja, bungkus apa saja. Kreasi anehmu bisa diberikan ke pelanggan "Terserah!" atau dijadikan bonus~'},\u958B\u5E97:{"zh-Hans":"\u5F00\u5E97",en:"Open shop",ja:"\u958B\u5E97",ko:"\uAC1C\uC810",id:"Buka toko"},\u5546\u5E97:{"zh-Hans":"\u5546\u5E97",en:"Shop",ja:"\u30B7\u30E7\u30C3\u30D7",ko:"\uC0C1\uC810",id:"Toko"},\u5347\u7D1A:{"zh-Hans":"\u5347\u7EA7",en:"Upgrades",ja:"\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9",ko:"\uC5C5\uADF8\uB808\uC774\uB4DC",id:"Peningkatan"},\u5E97\u54E1:{"zh-Hans":"\u5E97\u5458",en:"Staff",ja:"\u5E97\u54E1",ko:"\uC9C1\uC6D0",id:"Staf"},\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A:{"zh-Hans":"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7",en:"Already at max level",ja:"\u6700\u9AD8\u30EC\u30D9\u30EB\u3067\u3059",ko:"\uC774\uBBF8 \uCD5C\uACE0 \uB808\uBCA8",id:"Sudah level maksimum"},\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548:{"zh-Hans":"\u4E70\u4E86\u7684\u4E1C\u897F\u4E0B\u4E00\u6B21\u5F00\u5E97\u751F\u6548",en:"Purchases take effect the next time you open",ja:"\u8CFC\u5165\u3057\u305F\u3082\u306E\u306F\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4\uD55C \uAC83\uC740 \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Pembelian berlaku saat toko dibuka berikutnya"},\u95DC\u9589:{"zh-Hans":"\u5173\u95ED",en:"Close",ja:"\u9589\u3058\u308B",ko:"\uB2EB\uAE30",id:"Tutup"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u751F\u6548",en:"Bought! Takes effect next opening",ja:"\u8CFC\u5165\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Dibeli! Berlaku saat buka berikutnya"},"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED":{"zh-Hans":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u4F1A\u6765\u4E0A\u73ED",en:"Hired! They start next opening",ja:"\u96C7\u3063\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u51FA\u52E4",ko:"\uACE0\uC6A9 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uCD9C\uADFC",id:"Direkrut! Mulai kerja saat buka berikutnya"},"\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B":{"zh-Hans":"\u5C55\u793A\u67DC\u6EE1\u4E86\uFF01\u5148\u5356\u6389\u4E00\u4E9B",en:"The display case is full! Sell some first",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C\u3044\u3063\u3071\u3044\uFF01\u5148\u306B\u58F2\u308D\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC774 \uAF49 \uCC3C\uC5B4\uC694! \uBA3C\uC800 \uC880 \uD314\uC544\uC694",id:"Etalase penuh! Jual dulu sebagian"},"\u5B8C\u6210\uFF01{0}":{"zh-Hans":"\u5B8C\u6210\uFF01{0}",en:"Done! {0}",ja:"\u5B8C\u6210\uFF01{0}",ko:"\uC644\uC131! {0}",id:"Jadi! {0}"},"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09":{"zh-Hans":"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u70B9\u4F5C\u4E1A\u677F\uFF09",en:"Wrapping a daifuku \u2014 finish it first (tap the Work Board)",ja:"\u5927\u798F\u3092\u5305\u307F\u4E2D\u3001\u5148\u306B\u5305\u307F\u7D42\u3048\u3066\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uB294 \uC911, \uBA3C\uC800 \uB05D\uB0B4\uC694(\uC791\uC5C5\uD310 \uD0ED)",id:"Sedang membungkus daifuku, selesaikan dulu (ketuk Papan Kerja)"},"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB":{"zh-Hans":"\u5DF2\u7ECF\u6709\u7AF9\u7B7E\u4E86\uFF0C\u518D\u70B9\u767D\u7389\u3001\u7EA2\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB",en:"There is already a skewer \u2014 add mochi, red bean or strawberry",ja:"\u3082\u3046\u7AF9\u4E32\u304C\u3042\u308B\u3088\u3001\u767D\u7389\u30FB\u3042\u3093\u3053\u30FB\u3044\u3061\u3054\u3092\u523A\u305D\u3046",ko:"\uC774\uBBF8 \uAF2C\uCE58\uAC00 \uC788\uC5B4\uC694, \uACBD\uB2E8\xB7\uD325\xB7\uB538\uAE30\uB97C \uAFF0\uC5B4\uC694",id:"Sudah ada tusuk sate, tambahkan mochi, kacang merah, atau stroberi"},"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09":{"zh-Hans":"\u997C\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",en:"Mochi wrap won't go on a skewer (\xB4\u30FB\u03C9\u30FB`)",ja:"\u9905\u306E\u76AE\u306F\u4E32\u306B\u523A\u305B\u306A\u3044\u3088\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",ko:"\uB5A1\uD53C\uB294 \uAF2C\uCE58\uC5D0 \uC548 \uAFF0\uC838\uC694 (\xB4\u30FB\u03C9\u30FB`)",id:"Kulit mochi tidak bisa ditusuk (\xB4\u30FB\u03C9\u30FB`)"},"\u4E32\u597D\u9577\uFF01":{"zh-Hans":"\u4E32\u597D\u957F\uFF01",en:"So long!",ja:"\u9577\u3063\uFF01",ko:"\uC5C4\uCCAD \uAE38\uB2E4!",id:"Panjang banget!"},"\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09":{"zh-Hans":"\u8FD9\u4E32\u5DF2\u7ECF\u6BD4\u4F5C\u4E1A\u677F\u957F\u4E86\uFF08\u7B11\uFF09",en:"This skewer is longer than the board now (lol)",ja:"\u4F5C\u696D\u53F0\u3088\u308A\u9577\u304F\u306A\u3063\u305F\uFF08\u7B11\uFF09",ko:"\uC791\uC5C5\uD310\uBCF4\uB2E4 \uAE38\uC5B4\uC84C\uC5B4\uC694 (\u314B\u314B)",id:"Tusuknya sudah lebih panjang dari papan (wkwk)"},"\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427":{"zh-Hans":"\u2026\u53EF\u4EE5\u62FF\u53BB\u9493\u9C7C\u4E86\u5427",en:"\u2026you could go fishing with that",ja:"\u2026\u3082\u3046\u91E3\u308A\u306B\u4F7F\u3048\u308B\u3067\u3057\u3087",ko:"\u2026\uC774\uC81C \uB09A\uC2DC\uD574\uB3C4 \uB418\uACA0\uB294\uB370",id:"\u2026bisa dipakai mancing nih"},"\u758A\u597D\u9AD8\uFF01":{"zh-Hans":"\u53E0\u597D\u9AD8\uFF01",en:"So tall!",ja:"\u9AD8\u3063\uFF01",ko:"\uC5C4\uCCAD \uB192\uB2E4!",id:"Tinggi banget!"},"\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09":{"zh-Hans":"\u518D\u53E0\u4E0B\u53BB\u4F1A\u5012\u5594\u2026\uFF08\u8981\u8BD5\u8BD5\u770B\u5417\uFF09",en:"Any higher and it'll fall\u2026 (wanna try?)",ja:"\u3053\u308C\u4EE5\u4E0A\u7A4D\u3080\u3068\u5012\u308C\u308B\u3088\u2026\uFF08\u8A66\u3057\u3066\u307F\u308B\uFF1F\uFF09",ko:"\uB354 \uC313\uC73C\uBA74 \uBB34\uB108\uC9C8\uAC78\u2026(\uD574 \uBCFC\uB798?)",id:"Kalau ditambah bisa roboh\u2026 (mau coba?)"},"\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09":{"zh-Hans":"\u8F70\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",en:"CRASH \u2014 the tower fell (\xB4\uFF1B\u03C9\uFF1B`)",ja:"\u30AC\u30E9\u30AC\u30E9\u2014\u2014\u5854\u304C\u5012\u308C\u305F\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",ko:"\uC640\uB974\uB974 \u2014 \uD0D1\uC774 \uBB34\uB108\uC84C\uB2E4 (\xB4\uFF1B\u03C9\uFF1B`)",id:"BRUK \u2014 menaranya roboh (\xB4\uFF1B\u03C9\uFF1B`)"},\u54C8\u54C8\u54C8\u54C8\u54C8:{"zh-Hans":"\u54C8\u54C8\u54C8\u54C8\u54C8",en:"Hahahaha",ja:"\u3042\u306F\u306F\u306F\u306F\u306F",ko:"\u314B\u314B\u314B\u314B\u314B",id:"Wkwkwkwk"},"\u6211\u6709\u9304\u5230\uFF01":{"zh-Hans":"\u6211\u6709\u5F55\u5230\uFF01",en:"I got that on video!",ja:"\u64AE\u3063\u3061\u3083\u3063\u305F\uFF01",ko:"\uBC29\uAE08 \uCC0D\uC5C8\uC5B4!",id:"Aku rekam tadi!"},"\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u8001\u677F\u4F60\u8FD8\u597D\u5417\uFF08\u7B11\uFF09",en:"Boss, you okay? (lol)",ja:"\u5E97\u9577\u3001\u5927\u4E08\u592B\uFF1F\uFF08\u7B11\uFF09",ko:"\uC0AC\uC7A5\uB2D8 \uAD1C\uCC2E\uC544\uC694? (\u314B\u314B)",id:"Bos, kamu nggak apa-apa? (wkwk)"},"\u9019\u662F\u8868\u6F14\u55CE\uFF1F":{"zh-Hans":"\u8FD9\u662F\u8868\u6F14\u5417\uFF1F",en:"Is this a show?",ja:"\u3053\u308C\u3063\u3066\u30B7\u30E7\u30FC\uFF1F",ko:"\uC774\uAC70 \uACF5\uC5F0\uC774\uC5D0\uC694?",id:"Ini pertunjukan ya?"},"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F\u7A7A\u7684\uFF1A\u70B9\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u6765",en:"The Work Board is empty: tap any ingredient to put it on",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u3063\u307D\uFF1A\u597D\u304D\u306A\u98DF\u6750\u3092\u30BF\u30C3\u30D7\u3057\u3066\u8F09\u305B\u3088\u3046",ko:"\uC791\uC5C5\uD310\uC774 \uBE44\uC5C8\uC5B4\uC694: \uC544\uBB34 \uC7AC\uB8CC\uB098 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Papan Kerja kosong: ketuk bahan apa saja untuk menaruhnya"},\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F:{"zh-Hans":"\u7AF9\u7B7E\u4E0A\u8FD8\u6CA1\u6709\u4E1C\u897F",en:"Nothing on the skewer yet",ja:"\u7AF9\u4E32\u306B\u307E\u3060\u4F55\u3082\u306A\u3044",ko:"\uAF2C\uCE58\uC5D0 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC5B4\uC694",id:"Tusuk sate masih kosong"},"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u70AD\u706B\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The grill is full \u2014 take the ready ones off first",ja:"\u70AD\u706B\u304C\u3044\u3063\u3071\u3044\u3001\u713C\u3051\u305F\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uC22F\uBD88\uC774 \uAF49 \uCC3C\uC5B4\uC694, \uB2E4 \uAD6C\uC6B4 \uAC78 \uBA3C\uC800 \uAEBC\uB0B4\uC694",id:"Panggangan penuh, angkat yang sudah matang dulu"},"\u8D85\u9577\u4E32\uFF01":{"zh-Hans":"\u8D85\u957F\u4E32\uFF01",en:"Super-long skewer!",ja:"\u8D85\u30ED\u30F3\u30B0\u4E32\uFF01",ko:"\uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58!",id:"Tusuk super panjang!"},\u5275\u4F5C\u4E32:{"zh-Hans":"\u521B\u4F5C\u4E32",en:"Original Skewer",ja:"\u5275\u4F5C\u4E32",ko:"\uCC3D\uC791 \uAF2C\uCE58",id:"Tusuk Kreasi"},"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09":{"zh-Hans":"\u997C\u76AE\u4E0A\u653E\u70B9\u4E1C\u897F\u518D\u5305\uFF08\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09",en:"Put something on the wrap first (red bean \u2192 strawberry = Strawberry Daifuku)",ja:"\u76AE\u306B\u4F55\u304B\u8F09\u305B\u3066\u304B\u3089\u5305\u3082\u3046\uFF08\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\uFF09",ko:"\uB5A1\uD53C \uC704\uC5D0 \uBB54\uAC00 \uC62C\uB9AC\uACE0 \uAC10\uC2F8\uC694(\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0)",id:"Taruh sesuatu di kulit dulu (kacang merah \u2192 stroberi = Daifuku Stroberi)"},"{0} \u5C64\u9AD8\u5854\uFF01":{"zh-Hans":"{0} \u5C42\u9AD8\u5854\uFF01",en:"{0}-layer tower!",ja:"{0}\u6BB5\u30BF\u30EF\u30FC\uFF01",ko:"{0}\uCE35 \uD0D1!",id:"Menara {0} tingkat!"},"\u634F\uFF01":{"zh-Hans":"\u634F\uFF01",en:"Pinch!",ja:"\u3064\u307E\u3093\u3067\uFF01",ko:"\uAF2C\uC9D1\uACE0!",id:"Cubit!"},"\u5305\uFF01":{"zh-Hans":"\u5305\uFF01",en:"Wrap!",ja:"\u5305\u3093\u3067\uFF01",ko:"\uAC10\uC2F8\uACE0!",id:"Bungkus!"},"\u63C9\u5713\uFF01":{"zh-Hans":"\u63C9\u5706\uFF01",en:"Roll!",ja:"\u307E\u308B\u3081\u3066\uFF01",ko:"\uB3D9\uAE00\uAC8C!",id:"Bulatkan!"},"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":{"zh-Hans":"\u5DE8\u65E0\u9738\u795E\u79D8\u5927\u798F\uFF01",en:"Giant Mystery Daifuku!",ja:"\u5DE8\u5927\u30CA\u30BE\u5927\u798F\uFF01",ko:"\uCD08\uB300\uD615 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0!",id:"Daifuku Misteri Raksasa!"},"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":{"zh-Hans":"\u2026\u91CC\u9762\u4EC0\u4E48\u90FD\u6CA1\u6709",en:"\u2026there's nothing inside",ja:"\u2026\u4E2D\u306B\u4F55\u3082\u5165\u3063\u3066\u306A\u3044",ko:"\u2026\uC548\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uB124",id:"\u2026isinya kosong"},"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":{"zh-Hans":"\u54AC\u4E86\u4E09\u53E3\u8FD8\u6CA1\u54AC\u5230\u5E95\uFF01",en:"Three bites and I still haven't hit the bottom!",ja:"3\u53E3\u304B\u3058\u3063\u3066\u3082\u307E\u3060\u5E95\u306B\u5C4A\u304B\u306A\u3044\uFF01",ko:"\uC138 \uC785 \uBA39\uC5C8\uB294\uB370 \uC544\uC9C1 \uBC14\uB2E5\uC774 \uC548 \uBCF4\uC5EC!",id:"Sudah tiga gigitan belum sampai dasar!"},"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u53D1\uFF01",en:"One bite\u2026 strawberry explosion!",ja:"\u304B\u3058\u3063\u305F\u3089\u2026\u3044\u3061\u3054\u5927\u7206\u767A\uFF01",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 \uB538\uAE30 \uB300\uD3ED\uBC1C!",id:"Sekali gigit\u2026 ledakan stroberi!"},"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u5927\u798F\u91CC\u9762\u5305\u56E2\u5B50\uFF1F\uFF01\u5957\u5A03\u5417\uFF08\u7B11\uFF09",en:"Dango inside a daifuku?! Is this a nesting doll? (lol)",ja:"\u5927\u798F\u306E\u4E2D\u306B\u56E3\u5B50\uFF1F\uFF01\u30DE\u30C8\u30EA\u30E7\u30FC\u30B7\u30AB\uFF1F\uFF08\u7B11\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uC548\uC5D0 \uB2F9\uACE0?! \uB9C8\uD2B8\uB8CC\uC2DC\uCE74\uC57C? (\u314B\u314B)",id:"Dango di dalam daifuku?! Boneka matryoshka ya? (wkwk)"},"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u591A\u5230\u6EE1\u51FA\u6765\u4E86\uFF5E",en:"So much red bean it's spilling out~",ja:"\u3042\u3093\u3053\u304C\u3042\u3075\u308C\u305D\u3046\uFF5E",ko:"\uD325\uC774 \uB118\uCCD0\uD758\uB7EC~",id:"Kacang merahnya sampai tumpah~"},"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":{"zh-Hans":"\u54AC\u5F00\u8FD8\u6709\u4E00\u5C42\u76AE\u2026\u5343\u5C42\u5927\u798F\uFF1F",en:"Another wrap inside\u2026 a mille-feuille daifuku?",ja:"\u4E2D\u306B\u3082\u3046\u4E00\u679A\u76AE\u2026\u30DF\u30EB\u30D5\u30A3\u30FC\u30E6\u5927\u798F\uFF1F",ko:"\uC548\uC5D0 \uB610 \uB5A1\uD53C\uAC00\u2026 \uBC00\uD440\uC720 \uB2E4\uC774\uD6C4\uCFE0?",id:"Di dalamnya ada kulit lagi\u2026 daifuku mille-feuille?"},"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":{"zh-Hans":"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01",en:"Just strawberry? The refreshing kind!",ja:"\u3044\u3061\u3054\u3060\u3051\uFF1F\u3055\u3063\u3071\u308A\u6D3E\u3060\u306D\uFF01",ko:"\uB538\uAE30\uB9CC? \uC0C1\uD07C\uD30C\uAD6C\uB098!",id:"Cuma stroberi? Tipe segar!"},"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",en:"One bite\u2026 it's {0}! Didn't see that coming",ja:"\u304B\u3058\u3063\u305F\u3089\u2026{0}\uFF01\u610F\u5916\uFF5E",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 {0}! \uC758\uC678\uB124",id:"Sekali gigit\u2026 ternyata {0}! Tak terduga"},\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427:{"zh-Hans":"\u8FD9\u53EF\u4EE5\u5F53\u9493\u7AFF\u4E86\u5427",en:"You could use this as a fishing rod",ja:"\u3053\u308C\u91E3\u308A\u7AFF\u306B\u306A\u308B\u3067\u3057\u3087",ko:"\uC774\uAC70 \uB09A\uC2EF\uB300\uB85C \uC368\uB3C4 \uB418\uACA0\uB2E4",id:"Ini bisa jadi joran pancing"},"\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01":{"zh-Hans":"\u8FD9\u4E32\u6BD4\u6211\u7684\u624B\u8FD8\u957F\uFF01",en:"This skewer is longer than my arm!",ja:"\u3053\u306E\u4E32\u3001\u79C1\u306E\u8155\u3088\u308A\u9577\u3044\uFF01",ko:"\uC774 \uAF2C\uCE58 \uB0B4 \uD314\uBCF4\uB2E4 \uAE38\uC5B4!",id:"Tusuk ini lebih panjang dari lenganku!"},"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u597D\u957F\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u5417\uFF08\u7B11\uFF09",en:"Such a long skewer \u2014 can I finish it? (lol)",ja:"\u9577\u3044\u4E32\u3001\u98DF\u3079\u304D\u308C\u308B\u304B\u306A\uFF08\u7B11\uFF09",ko:"\uC5C4\uCCAD \uAE34 \uAF2C\uCE58, \uB2E4 \uBA39\uC744 \uC218 \uC788\uC744\uAE4C (\u314B\u314B)",id:"Panjang sekali, bisa habis nggak ya (wkwk)"},"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":{"zh-Hans":"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u9519\u8036",en:"A strawberry skewer?! Actually not bad",ja:"\u3044\u3061\u3054\u4E32\uFF1F\uFF01\u610F\u5916\u3068\u3044\u3044\u304B\u3082",ko:"\uB538\uAE30 \uAF2C\uCE58?! \uC758\uC678\uB85C \uAD1C\uCC2E\uC740\uB370",id:"Tusuk stroberi?! Lumayan juga"},"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u521B\u610F\uFF5E",en:"Red bean on a skewer? Creative~",ja:"\u3042\u3093\u3053\u3082\u523A\u305B\u308B\u306E\uFF1F\u72EC\u5275\u7684\uFF5E",ko:"\uD325\uB3C4 \uAFF8 \uC218 \uC788\uC5B4? \uCC3D\uC758\uC801\uC774\uB124~",id:"Kacang merah bisa ditusuk? Kreatif~"},"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":{"zh-Hans":"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01",en:"All one color! Jackpot!",ja:"\u5168\u90E8\u540C\u3058\u8272\uFF01\u3042\u304C\u308A\uFF01",ko:"\uC62C \uD55C \uC0C9\uAE54! \uB300\uBC15!",id:"Semua satu warna! Jackpot!"},"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":{"zh-Hans":"\u4E09\u8272\u56E2\u5B50\u2026\u5012\u8FC7\u6765\uFF1F",en:"Tricolor dango\u2026 upside down?",ja:"\u4E09\u8272\u56E3\u5B50\u2026\u9006\u3055\u307E\uFF1F",ko:"\uC0BC\uC0C9 \uB2F9\uACE0\u2026 \uAC70\uAFB8\uB85C?",id:"Dango tiga warna\u2026 terbalik?"},\u9019\u914D\u8272\u5F88\u6709\u500B\u6027:{"zh-Hans":"\u8FD9\u914D\u8272\u5F88\u6709\u4E2A\u6027",en:"What a bold color combo",ja:"\u500B\u6027\u7684\u306A\u914D\u8272\u3060\u306D",ko:"\uBC30\uC0C9\uC774 \uAC1C\uC131 \uC788\uB124",id:"Kombinasi warnanya unik"},\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594:{"zh-Hans":"\u8001\u677F\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594",en:"Boss is in a good mood today",ja:"\u5E97\u9577\u3001\u4ECA\u65E5\u306F\u3054\u6A5F\u5ACC\u3060\u306D",ko:"\uC0AC\uC7A5\uB2D8 \uC624\uB298 \uAE30\uBD84 \uC88B\uC73C\uC2DC\uB124",id:"Bos lagi senang hari ini ya"},"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":{"zh-Hans":"\u8FD9\u662F\u548C\u83D3\u5B50\u8FD8\u662F\u5EFA\u7B51\u7269\uFF1F",en:"Is this wagashi or architecture?",ja:"\u3053\u308C\u306F\u548C\u83D3\u5B50\uFF1F\u305D\u308C\u3068\u3082\u5EFA\u7BC9\uFF1F",ko:"\uC774\uAC74 \uD654\uACFC\uC790\uC57C, \uAC74\uCD95\uBB3C\uC774\uC57C?",id:"Ini wagashi atau bangunan?"},"\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09":{"zh-Hans":"\u8FD9\u8981\u4ECE\u54EA\u91CC\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09",en:"Where do I even start\u2026 (photo first)",ja:"\u3069\u3053\u304B\u3089\u98DF\u3079\u308C\u3070\u2026\uFF08\u307E\u305A\u5199\u771F\uFF09",ko:"\uC5B4\uB514\uBD80\uD130 \uBA39\uC5B4\uC57C \uD558\uC9C0\u2026(\uC0AC\uC9C4 \uBA3C\uC800)",id:"Mulai makan dari mana\u2026 (foto dulu)"},"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5":{"zh-Hans":"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u4F20\u9650\u52A8",en:"So tall! Posting this to my story",ja:"\u9AD8\u3044\uFF01\u30B9\u30C8\u30FC\u30EA\u30FC\u306B\u8F09\u305B\u3088\u3046",ko:"\uB192\uB2E4! \uC2A4\uD1A0\uB9AC\uC5D0 \uC62C\uB824\uC57C\uC9C0",id:"Tinggi! Mau aku unggah ke story"},"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":{"zh-Hans":"\u4E0A\u9762\u8FD8\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09",en:"There is even a flag on top (lol)",ja:"\u3066\u3063\u307A\u3093\u306B\u65D7\u307E\u3067\uFF08\u7B11\uFF09",ko:"\uC704\uC5D0 \uAE43\uBC1C\uAE4C\uC9C0 \uAF42\uD600 \uC788\uC5B4 (\u314B\u314B)",id:"Ada benderanya juga di atas (wkwk)"},"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":{"zh-Hans":"\u8349\u8393\u6D3E\u5BF9\uFF5E\uFF01",en:"Strawberry party~!",ja:"\u3044\u3061\u3054\u30D1\u30FC\u30C6\u30A3\u30FC\uFF5E\uFF01",ko:"\uB538\uAE30 \uD30C\uD2F0~!",id:"Pesta stroberi~!"},"\u5C31\u2026\u4E00\u9846{0}\uFF1F":{"zh-Hans":"\u5C31\u2026\u4E00\u9897{0}\uFF1F",en:"Just\u2026 one {0}?",ja:"\u2026{0}\u3072\u3068\u3064\u3060\u3051\uFF1F",ko:"\uADF8\uB0E5\u2026 {0} \uD558\uB098?",id:"Cuma\u2026 satu {0}?"},"\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027":{"zh-Hans":"\u770B\u8D77\u6765\u2026\u5F88\u6709\u4E2A\u6027",en:"It looks\u2026 very unique",ja:"\u898B\u305F\u76EE\u304C\u2026\u500B\u6027\u7684",ko:"\uBCF4\uAE30\uC5D0\u2026 \uAC1C\uC131 \uB118\uCE58\uB124",id:"Kelihatannya\u2026 unik sekali"},"\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86":{"zh-Hans":"\u8FD9\u662F\u827A\u672F\uFF0C\u6211\u6536\u4E0B\u4E86",en:"This is art. I'll take it",ja:"\u3053\u308C\u306F\u82B8\u8853\u3001\u3044\u305F\u3060\u304D\u307E\u3059",ko:"\uC774\uAC74 \uC608\uC220\uC774\uC57C, \uBC1B\uC744\uAC8C",id:"Ini seni, aku terima"},"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":{"zh-Hans":"\u6B38\uFF1F\u9001\u6211\u7684\u5417\uFF01",en:"Huh? For me?!",ja:"\u3048\uFF1F\u304F\u308C\u308B\u306E\uFF01",ko:"\uC5B4? \uB098 \uC8FC\uB294 \uAC70\uC57C!",id:"Eh? Buat aku?!"},"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA":{"zh-Hans":"\u60CA\u559C\uFF01\u5C31\u662F\u8FD9\u79CD\u611F\u89C9",en:"Surprise! That's exactly the vibe",ja:"\u30B5\u30D7\u30E9\u30A4\u30BA\uFF01\u3053\u3046\u3044\u3046\u306E\u3060\u3088",ko:"\uC11C\uD504\uB77C\uC774\uC988! \uBC14\uB85C \uC774 \uB290\uB08C",id:"Kejutan! Ini dia rasanya"},"\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u597D\uFF0C\u7B49\u5B83\u53D8\u91D1\u9EC4",en:"Not ready \u2014 wait until it turns golden",ja:"\u307E\u3060\u713C\u3051\u3066\u306A\u3044\u3001\u3053\u3093\u304C\u308A\u3059\u308B\u307E\u3067\u5F85\u3063\u3066",ko:"\uC544\uC9C1 \uB35C \uAD6C\uC6CC\uC84C\uC5B4\uC694, \uB178\uB987\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sampai keemasan"},"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86":{"zh-Hans":"\u8981\u5148\u4E32\u4E09\u9897\u767D\u56E2\u5B50\uFF0C\u518D\u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u6765",en:"Skewer three white mochi first, then tap the Work Board to put it here",ja:"\u767D\u3044\u56E3\u5B50\u30923\u3064\u4E32\u306B\u523A\u3057\u3066\u304B\u3089\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3053\u3053\u3078",ko:"\uD770 \uACBD\uB2E8 3\uAC1C\uB97C \uAFF0\uACE0 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Tusuk tiga mochi putih dulu, lalu ketuk Papan Kerja untuk menaruhnya"},"\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E4\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt, into the trash~",ja:"\u7126\u3052\u3061\u3083\u3063\u305F\u3001\u30DD\u30A4\uFF5E",ko:"\uD0D4\uB2E4, \uBC84\uB9AC\uC790~",id:"Gosong, buang~"},"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u70B9\u300C\u62B9\u8336\u7C89\u300D",en:'Tap "Matcha Powder"',ja:"\u300C\u62B9\u8336\u7C89\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uD0ED',id:'Ketuk "Bubuk Matcha"'},"\u9EDE\u300C\u71B1\u6C34\u300D":{"zh-Hans":"\u70B9\u300C\u70ED\u6C34\u300D",en:'Tap "Hot Water"',ja:"\u300C\u304A\u6E6F\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB728\uAC70\uC6B4 \uBB3C"\uC744 \uD0ED',id:'Ketuk "Air Panas"'},"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01":{"zh-Hans":"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF01",en:"Swipe left and right over the bowl!",ja:"\u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\uFF01",ko:"\uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C!",id:"Geser kiri-kanan di atas mangkuk!"},"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897":{"zh-Hans":"\u5148\u70B9\u300C\u8336\u5E2D\u300D\u653E\u7897",en:'Tap the "Tea Mat" for a bowl first',ja:"\u5148\u306B\u300C\u8336\u5E2D\u300D\u3067\u8336\u7897\u3092\u7F6E\u3053\u3046",ko:'\uBA3C\uC800 "\uB2E4\uC11D"\uC744 \uD0ED\uD574 \uADF8\uB987\uC744 \uB193\uC544\uC694',id:'Ketuk "Tikar Teh" dulu untuk mangkuk'},\u7C89\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7C89\u5DF2\u7ECF\u653E\u4E86",en:"Powder is already in",ja:"\u7C89\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uAC00\uB8E8\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Bubuknya sudah masuk"},"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D",en:'Add "Matcha Powder" first',ja:"\u5148\u306B\u300C\u62B9\u8336\u7C89\u300D\u3092\u5165\u308C\u3066",ko:'\uBA3C\uC800 "\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uB123\uC5B4\uC694',id:'Masukkan "Bubuk Matcha" dulu'},\u6C34\u5DF2\u7D93\u5012\u4E86:{"zh-Hans":"\u6C34\u5DF2\u7ECF\u5012\u4E86",en:"Water is already in",ja:"\u304A\u6E6F\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uBB3C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Airnya sudah dituang"},"\u8D77\u6CE1\u4E86\uFF01":{"zh-Hans":"\u8D77\u6CE1\u4E86\uFF01",en:"Frothy!",ja:"\u6CE1\u7ACB\u3063\u305F\uFF01",ko:"\uAC70\uD488 \uC644\uC131!",id:"Berbusa!"},\u9019\u683C\u662F\u7A7A\u7684:{"zh-Hans":"\u8FD9\u683C\u662F\u7A7A\u7684",en:"This slot is empty",ja:"\u3053\u306E\u67A0\u306F\u7A7A\u3063\u307D",ko:"\uC774 \uCE78\uC740 \uBE44\uC5B4 \uC788\uC5B4\uC694",id:"Slot ini kosong"},\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001:{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001",en:"No customer to give it to right now",ja:"\u4ECA\u306F\u6E21\u305B\u308B\u304A\u5BA2\u3055\u3093\u304C\u3044\u306A\u3044",ko:"\uC9C0\uAE08 \uC904 \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada pelanggan untuk diberi sekarang"},"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}":{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u70B9{0}",en:"Nobody ordered {0} right now",ja:"\u4ECA{0}\u3092\u983C\u3093\u3067\u3044\u308B\u304A\u5BA2\u3055\u3093\u306F\u3044\u306A\u3044",ko:"\uC9C0\uAE08 {0}\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada yang memesan {0} sekarang"},"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9":{"zh-Hans":"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u590D",en:"On the house! Patience restored",ja:"\u30B5\u30FC\u30D3\u30B9\uFF01\u6211\u6162\u304C\u56DE\u5FA9",ko:"\uC11C\uBE44\uC2A4! \uC778\uB0B4\uC2EC \uD68C\uBCF5",id:"Gratis! Kesabaran pulih"},"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u51C9\u4E86\uFF09+\xA5{0}",en:"(cold) +\xA5{0}",ja:"\uFF08\u51B7\u3081\u305F\uFF09+\xA5{0}",ko:"(\uC2DD\uC74C) +\xA5{0}",id:"(dingin) +\xA5{0}"},"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u53D8\u786C\uFF09+\xA5{0}",en:"(hardened) +\xA5{0}",ja:"\uFF08\u56FA\u304F\u306A\u3063\u305F\uFF09+\xA5{0}",ko:"(\uAD73\uC74C) +\xA5{0}",id:"(keras) +\xA5{0}"},"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01":{"zh-Hans":"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01",en:"Koharu: No snacking!",ja:"\u5C0F\u6625\uFF1A\u3064\u307E\u307F\u98DF\u3044\u30C0\u30E1\uFF01",ko:"\uCF54\uD558\uB8E8: \uD6D4\uCCD0 \uBA39\uC73C\uBA74 \uC548 \uB3FC!",id:"Koharu: Jangan mencuri!"},"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01":{"zh-Hans":"\u963F\u8BDA\uFF1A\u505A\u597D\u4E86\uFF01",en:"Makoto: Done!",ja:"\u8AA0\uFF1A\u3067\u304D\u305F\u3088\uFF01",ko:"\uB9C8\uCF54\uD1A0: \uB2E4 \uB410\uC5B4!",id:"Makoto: Sudah jadi!"},"\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01":{"zh-Hans":"\u6709\u53EA\u732B\u6E9C\u8FDB\u6765\u4E86\u2026\u5FEB\u70B9\u7260\uFF01",en:"A cat snuck in\u2026 tap it, quick!",ja:"\u732B\u304C\u5165\u3063\u3066\u304D\u305F\u2026\u65E9\u304F\u30BF\u30C3\u30D7\uFF01",ko:"\uACE0\uC591\uC774\uAC00 \uB4E4\uC5B4\uC654\uC5B4\u2026 \uBE68\uB9AC \uD0ED!",id:"Ada kucing masuk\u2026 cepat ketuk!"},"\u55B5\uFF5E":{"zh-Hans":"\u55B5\uFF5E",en:"Meow~",ja:"\u30CB\u30E3\uFF5E",ko:"\uC57C\uC639~",id:"Meong~"},"\u55B5\uFF01":{"zh-Hans":"\u55B5\uFF01",en:"Meow!",ja:"\u30CB\u30E3\u30C3\uFF01",ko:"\uC57C\uC639!",id:"Meong!"},"\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09":{"zh-Hans":"\u55B5\uFF5E\uFF08\u62DB\u8D22\u732B\u524D\u8F88\u597D\uFF09",en:"Meow~ (hello, Lucky Cat senpai)",ja:"\u30CB\u30E3\uFF5E\uFF08\u62DB\u304D\u732B\u5148\u8F29\u3053\u3093\u306B\u3061\u306F\uFF09",ko:"\uC57C\uC639~(\uB9C8\uB124\uD0A4\uB124\uCF54 \uC120\uBC30\uB2D8 \uC548\uB155\uD558\uC138\uC694)",id:"Meong~ (halo, senpai Kucing Keberuntungan)"},"\u9999\u6CB9\u9322 +\xA5{0}":{"zh-Hans":"\u9999\u6CB9\u94B1 +\xA5{0}",en:"Offering +\xA5{0}",ja:"\u304A\u8CFD\u92AD +\xA5{0}",ko:"\uC0C8\uC804 +\xA5{0}",id:"Koin persembahan +\xA5{0}"},"\u55B5\u266A":{"zh-Hans":"\u55B5\u266A",en:"Meow\u266A",ja:"\u30CB\u30E3\u266A",ko:"\uC57C\uC639\u266A",id:"Meong\u266A"},"\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09":{"zh-Hans":"\u88AB\u732B\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09",en:"The cat ate it (=\u2180\u03C9\u2180=)",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F\uFF08=\u2180\u03C9\u2180=\uFF09",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC5B4 \uBC84\uB838\uC5B4 (=\u2180\u03C9\u2180=)",id:"Dimakan kucing (=\u2180\u03C9\u2180=)"},"\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC":{"zh-Hans":"\u70E4\u597D\u7684\u9171\u6CB9\u56E2\u5B50\u70B9\u4E00\u4E0B\uFF0C\u4F1A\u81EA\u5DF1\u6CBE\u9171",en:"Tap a grilled mitarashi dango and it dips itself in sauce",ja:"\u713C\u3051\u305F\u307F\u305F\u3089\u3057\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u81EA\u52D5\u3067\u305F\u308C\u304C\u4ED8\u304F",ko:"\uB2E4 \uAD6C\uC6B4 \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uB97C \uD0ED\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC18C\uC2A4\uB97C \uBB3B\uD600\uC694",id:"Ketuk dango mitarashi yang matang, otomatis dicelup saus"},"\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E":{"zh-Hans":"\u597D\u4E0D\u5BB9\u6613\u53E0\u7684\u2026\u597D\u53EF\u60DC\uFF5E",en:"All that stacking\u2026 what a waste~",ja:"\u305B\u3063\u304B\u304F\u7A4D\u3093\u3060\u306E\u306B\u2026\u3082\u3063\u305F\u3044\u306A\u3044\uFF5E",ko:"\uD798\uB4E4\uAC8C \uC313\uC558\uB294\uB370\u2026 \uC544\uAE5D\uB2E4~",id:"Sudah susah payah ditumpuk\u2026 sayang sekali~"},\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F:{"zh-Hans":"\u6CA1\u6709\u8981\u4E22\u7684\u4E1C\u897F",en:"Nothing to throw away",ja:"\u6368\u3066\u308B\u3082\u306E\u304C\u306A\u3044",ko:"\uBC84\uB9B4 \uAC8C \uC5C6\uC5B4\uC694",id:"Tidak ada yang dibuang"},"\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70":{"zh-Hans":"\u{1F408} \u732B\u8981\u5077\u5403\u5C55\u793A\u67DC\uFF01\u70B9\u7260\u8D76\u8D70",en:"\u{1F408} The cat is going for the display case! Tap it to shoo it away",ja:"\u{1F408} \u732B\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3092\u72D9\u3063\u3066\u308B\uFF01\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u6255\u304A\u3046",ko:"\u{1F408} \uACE0\uC591\uC774\uAC00 \uC9C4\uC5F4\uC7A5\uC744 \uB178\uB824\uC694! \uD0ED\uD574\uC11C \uCAD3\uC544\uB0B4\uC694",id:"\u{1F408} Kucing mengincar etalase! Ketuk untuk mengusirnya"},"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1":{"zh-Hans":"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1",en:"\u{1F375} Swipe left and right over the bowl until it froths",ja:"\u{1F375} \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\u3001\u6CE1\u7ACB\u3064\u307E\u3067",ko:"\u{1F375} \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C, \uAC70\uD488\uC774 \uB0A0 \uB54C\uAE4C\uC9C0",id:"\u{1F375} Geser kiri-kanan di atas mangkuk sampai berbusa"},"\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09":{"zh-Hans":"\u{1F353} \u8FDE\u70B9\u4F5C\u4E1A\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u6765\uFF08{0}/3\uFF09",en:"\u{1F353} Keep tapping the Work Board to wrap the daifuku ({0}/3)",ja:"\u{1F353} \u4F5C\u696D\u53F0\u3092\u9023\u6253\u3057\u3066\u5927\u798F\u3092\u5305\u3082\u3046\uFF08{0}/3\uFF09",ko:"\u{1F353} \uC791\uC5C5\uD310\uC744 \uC5F0\uD0C0\uD574\uC11C \uB2E4\uC774\uD6C4\uCFE0\uB97C \uAC10\uC2F8\uC694({0}/3)",id:"\u{1F353} Ketuk Papan Kerja terus untuk membungkus daifuku ({0}/3)"},"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":{"zh-Hans":"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7EFF\u3001\u9171\u6CB9\u56E2\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u957F\u90FD\u53EF\u4EE5",en:"\u{1F361} Tricolor is Pink\u2192White\u2192Green, Mitarashi is White\xD73; skewer as long as you like",ja:"\u{1F361} \u4E09\u8272\u306F\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\u3001\u307F\u305F\u3089\u3057\u306F\u767D\u767D\u767D\u3002\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B",ko:"\u{1F361} \uC0BC\uC0C9\uC740 \uBD84\uD64D\u2192\uD770\u2192\uCD08\uB85D, \uBBF8\uD0C0\uB77C\uC2DC\uB294 \uD770\uD770\uD770; \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C",id:"\u{1F361} Tiga Warna: Pink\u2192Putih\u2192Hijau, Mitarashi: Putih\xD73; tusuk sepanjang apa pun"},"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32":{"zh-Hans":"\u{1F361} \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210\uFF0C\u6216\u7EE7\u7EED\u4E32\u6210\u8D85\u957F\u4E32",en:"\u{1F361} Tap the Work Board to finish, or keep going for a super-long skewer",ja:"\u{1F361} \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210\u3001\u7D9A\u3051\u3066\u8D85\u30ED\u30F3\u30B0\u4E32\u306B\u3057\u3066\u3082OK",ko:"\u{1F361} \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131\uD558\uAC70\uB098 \uACC4\uC18D \uAFF0\uC5B4 \uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58\uB85C",id:"\u{1F361} Ketuk Papan Kerja untuk selesai, atau lanjutkan jadi tusuk super panjang"},"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":{"zh-Hans":"\u{1F353} \u997C\u76AE\u2192\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u522B\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u70B9\u4F5C\u4E1A\u677F\u5305\uFF09",en:"\u{1F353} Wrap \u2192 Red Bean \u2192 Strawberry = Strawberry Daifuku; wrap anything else for a Mystery Daifuku (tap the Work Board to wrap)",ja:"\u{1F353} \u76AE\u2192\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\u3002\u307B\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5305\u3080\uFF09",ko:"\u{1F353} \uB5A1\uD53C\u2192\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0; \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0(\uC791\uC5C5\uD310 \uD0ED)",id:"\u{1F353} Kulit \u2192 Kacang Merah \u2192 Stroberi = Daifuku Stroberi; bungkus yang lain jadi Daifuku Misteri (ketuk Papan Kerja)"},"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"\u{1F5FC} \u60F3\u53E0\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"\u{1F5FC} Stack as high as you like (too high and it falls); tap the Work Board to finish",ja:"\u{1F5FC} \u3044\u304F\u3089\u3067\u3082\u7A4D\u3081\u308B\uFF08\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"\u{1F5FC} \uC6D0\uD558\uB294 \uB9CC\uD07C \uC313\uC544\uC694(\uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694); \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131",id:"\u{1F5FC} Tumpuk setinggi apa pun (terlalu tinggi bisa roboh); ketuk Papan Kerja untuk selesai"},"\u6C23\u8D70\u4E86\u2026":{"zh-Hans":"\u6C14\u8D70\u4E86\u2026",en:"Stormed off\u2026",ja:"\u6012\u3063\u3066\u5E30\u3063\u305F\u2026",ko:"\uD654\uB098\uC11C \uAC14\uC5B4\u2026",id:"Pergi dengan kesal\u2026"},"\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01":{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50\u70E4\u7126\u4E86\uFF01",en:"The mitarashi dango got burnt!",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50\u304C\u7126\u3052\u305F\uFF01",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uAC00 \uD0D4\uC5B4\uC694!",id:"Dango mitarashi gosong!"},\u6DBC\u6389\u4E86:{"zh-Hans":"\u51C9\u6389\u4E86",en:"Gone cold",ja:"\u51B7\u3081\u305F",ko:"\uC2DD\uC5C8\uC5B4\uC694",id:"Sudah dingin"},\u8B8A\u786C\u4E86:{"zh-Hans":"\u53D8\u786C\u4E86",en:"Hardened",ja:"\u56FA\u304F\u306A\u3063\u305F",ko:"\uAD73\uC5C8\uC5B4\uC694",id:"Mengeras"},"\u{1F3EE} \u6253\u70CA\u4E2D":{"zh-Hans":"\u{1F3EE} \u6253\u70CA\u4E2D",en:"\u{1F3EE} Closing",ja:"\u{1F3EE} \u9589\u5E97\u4E2D",ko:"\u{1F3EE} \uB9C8\uAC10 \uC911",id:"\u{1F3EE} Tutup"},"\u5012\u584C {0} \u6B21":{"zh-Hans":"\u5012\u584C {0} \u6B21",en:"{0} collapses",ja:"\u5012\u58CA {0} \u56DE",ko:"\uBD95\uAD34 {0}\uD68C",id:"Roboh {0} kali"},"\u8D95\u8D70\u8C93 {0} \u6B21":{"zh-Hans":"\u8D76\u8D70\u732B {0} \u6B21",en:"Shooed cats {0} times",ja:"\u732B\u3092\u8FFD\u3044\u6255\u3063\u305F {0} \u56DE",ko:"\uACE0\uC591\uC774 \uCAD3\uC544\uB0C4 {0}\uD68C",id:"Mengusir kucing {0} kali"},"\u88AB\u8C93\u5077\u5403 {0} \u500B":{"zh-Hans":"\u88AB\u732B\u5077\u5403 {0} \u4E2A",en:"{0} eaten by the cat",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F {0} \u500B",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC740 \uAC83 {0}\uAC1C",id:"{0} dimakan kucing"},"\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}":{"zh-Hans":"\u62DB\u8D22\u732B\u6536\u5230\u9999\u6CB9\u94B1 \xA5{0}",en:"Lucky-cat offerings \xA5{0}",ja:"\u62DB\u304D\u732B\u306E\u304A\u8CFD\u92AD \xA5{0}",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54 \uC0C8\uC804 \xA5{0}",id:"Koin kucing keberuntungan \xA5{0}"},\u6253\u70CA\u56C9:{"zh-Hans":"\u6253\u70CA\u5570",en:"Closing time",ja:"\u9589\u5E97\uFF5E",ko:"\uB9C8\uAC10~",id:"Tutup~"},"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>":{"zh-Hans":"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u94B1\u5305 <b>\xA5{1}</b>",en:"Today's income <b>\xA5{0}</b>\u3000Wallet <b>\xA5{1}</b>",ja:"\u4ECA\u65E5\u306E\u58F2\u4E0A <b>\xA5{0}</b>\u3000\u8CA1\u5E03 <b>\xA5{1}</b>",ko:"\uC624\uB298 \uC218\uC785 <b>\xA5{0}</b>\u3000\uC9C0\uAC11 <b>\xA5{1}</b>",id:"Pendapatan hari ini <b>\xA5{0}</b>\u3000Dompet <b>\xA5{1}</b>"},"\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D":{"zh-Hans":"\u5F00\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C14\u8D70 {1} \u4F4D",en:"{0} happy customers \xB7 {1} stormed off",ja:"\u6E80\u8DB3\u3057\u305F\u304A\u5BA2\u3055\u3093 {0} \u4EBA\u30FB\u6012\u3063\u3066\u5E30\u3063\u305F {1} \u4EBA",ko:"\uB9CC\uC871\uD55C \uC190\uB2D8 {0}\uBA85 \xB7 \uD654\uB098\uC11C \uAC04 \uC190\uB2D8 {1}\uBA85",id:"{0} pelanggan senang \xB7 {1} pergi kesal"},"\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64":{"zh-Hans":"\u521B\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u53E0\u4E86 {1} \u5C42",en:"{0} creations \xB7 tallest stack {1} layers",ja:"\u5275\u4F5C {0} \u500B\u30FB\u6700\u9AD8 {1} \u6BB5",ko:"\uCC3D\uC791 {0}\uAC1C \xB7 \uCD5C\uACE0 {1}\uCE35",id:"{0} kreasi \xB7 tumpukan tertinggi {1} tingkat"},\u958B\u4E0B\u4E00\u5929:{"zh-Hans":"\u5F00\u4E0B\u4E00\u5929",en:"Next day",ja:"\u6B21\u306E\u65E5\u3078",ko:"\uB2E4\uC74C \uB0A0",id:"Hari berikutnya"},\u66AB\u505C\u4E2D:{"zh-Hans":"\u6682\u505C\u4E2D",en:"Paused",ja:"\u4E00\u6642\u505C\u6B62\u4E2D",ko:"\uC77C\uC2DC\uC815\uC9C0",id:"Dijeda"},\u7E7C\u7E8C:{"zh-Hans":"\u7EE7\u7EED",en:"Resume",ja:"\u518D\u958B",ko:"\uACC4\uC18D",id:"Lanjut"},\u56DE\u904A\u6232:{"zh-Hans":"\u56DE\u6E38\u620F",en:"Back to game",ja:"\u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\uAC8C\uC784\uC73C\uB85C",id:"Kembali ke game"},"{0}\uFF08{1}\uFF09":{"zh-Hans":"{0}\uFF08{1}\uFF09",en:"{0} ({1})",ja:"{0}\uFF08{1}\uFF09",ko:"{0} ({1})",id:"{0} ({1})"},\u7E7C\u7E8C\u71DF\u696D:{"zh-Hans":"\u7EE7\u7EED\u8425\u4E1A",en:"Keep Open",ja:"\u55B6\u696D\u3092\u518D\u958B",ko:"\uC601\uC5C5 \uACC4\uC18D",id:"Lanjut Buka"},\u8A2D\u5B9A:{"zh-Hans":"\u8BBE\u7F6E",en:"Settings",ja:"\u8A2D\u5B9A",ko:"\uC124\uC815",id:"Pengaturan"},\u9280\u884C\u7A97\u53E3:{"zh-Hans":"\u94F6\u884C\u7A97\u53E3",en:"Bank Window",ja:"\u9280\u884C\u7A93\u53E3",ko:"\uC740\uD589 \uCC3D\uAD6C",id:"Loket Bank"},\u91CD\u65B0\u958B\u59CB:{"zh-Hans":"\u91CD\u65B0\u5F00\u59CB",en:"Restart",ja:"\u3084\u308A\u76F4\u3059",ko:"\uB2E4\uC2DC \uC2DC\uC791",id:"Mulai Ulang"},\u56DE\u5230\u4E3B\u9801:{"zh-Hans":"\u56DE\u5230\u4E3B\u9875",en:"Back to Home",ja:"\u30DB\u30FC\u30E0\u306B\u623B\u308B",ko:"\uD648\uC73C\uB85C",id:"Ke Beranda"}};var Vl=["zh-Hant","zh-Hans","en","ja","ko","id"],mr="zh-Hant";function Xh(i){if(i&&Vl.indexOf(i)>=0)return i;try{let e=localStorage.getItem("izakaya-lang");if(e&&Vl.indexOf(e)>=0)return e}catch{}let t=(navigator.language||"").toLowerCase();return/^zh-(tw|hk|mo|hant)/.test(t)?"zh-Hant":t.startsWith("zh")?"zh-Hans":t.startsWith("ja")?"ja":t.startsWith("ko")?"ko":t.startsWith("id")||t.startsWith("ms")?"id":t.startsWith("en")?"en":"zh-Hant"}function kt(i,...t){let e=i;if(mr!=="zh-Hant"){let n=Wh[i];n&&n[mr]&&(e=n[mr])}return t.length?e.replace(/\{(\d)\}/g,(n,s)=>t[s]):e}var Bg={sanshoku:120,mitarashi:140,daifuku:220,matcha:180},mo={sanshoku:"\u4E09\u8272\u7CF0\u5B50",mitarashi:"\u91AC\u6CB9\u7CF0\u5B50",daifuku:"\u8349\u8393\u5927\u798F",matcha:"\u62B9\u8336",omakase:"\u96A8\u4FBF\u505A\uFF01",sozo:"\u5275\u4F5C\u548C\u83D3\u5B50",nazo:"\u795E\u79D8\u5927\u798F"},xs=150,qh="izakaya-wagashi3d-v1";function zg(){let i=null;try{i=JSON.parse(localStorage.getItem(qh))}catch{}return i=i&&typeof i=="object"?i:{},i.v=1,i.day=Math.max(1,i.day|0),i.wallet=Math.max(0,+i.wallet||0),i.up=Object.assign({case:0,grill:0,fresh:0,seat:0,sign:0,maneki:0},i.up||{}),i.staff=Object.assign({girl:0,boy:0},i.staff||{}),i.best=Object.assign({tower:0,money:0},i.best||{}),i.tot=Object.assign({served:0,made:0,falls:0},i.tot||{}),i}var Wl=[{k:"case",e:"\u{1F5C4}\uFE0F",n:"\u5C55\u793A\u6AC3\u52A0\u5927",d:["\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C"],p:[2500]},{k:"grill",e:"\u{1F525}",n:"\u9577\u70AD\u706B",d:["\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32"],p:[1800]},{k:"fresh",e:"\u2744\uFE0F",n:"\u4FDD\u9BAE\u73BB\u7483\u6AC3",d:["\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC","\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577"],p:[1500,4e3]},{k:"seat",e:"\u{1FA91}",n:"\u7B49\u5019\u9577\u6905",d:["\u5BA2\u4EBA\u8010\u5FC3 +20%","\u5BA2\u4EBA\u8010\u5FC3 +40%"],p:[1200,3500]},{k:"sign",e:"\u{1F3EE}",n:"\u624B\u5BEB\u62DB\u724C",d:["\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%","\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%"],p:[3e3,7e3]},{k:"maneki",e:"\u{1F431}",n:"\u62DB\u8CA1\u8C93",d:["\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322"],p:[2e3]}],go=[{k:"girl",img:"staff-girl-2",n:"\u5C0F\u6625",role:"\u770B\u5E97",d:["\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93","\u624B\u8173\u66F4\u5FEB"],p:[3e3,6e3]},{k:"boy",img:"staff-boy-2",n:"\u963F\u8AA0",role:"\u8077\u4EBA",d:["\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B","\u505A\u5F97\u66F4\u5FEB"],p:[5e3,9e3]}],Hg=3810326,pr={pink:16165309,white:16512748,green:10471290};function Gg(i,t){t=t||{},mr=Xh(t.lang),document.documentElement.lang=mr;{let h=document.querySelector(".cback");h&&(h.textContent=kt("\u2190 \u56DE\u904A\u6232"));let p=document.getElementById("rot");p&&(p.textContent=kt("\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411")),document.title=kt("\u548C\u679C\u5B50\u5C4B")+"\uFF5C"+kt("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B")}let e=t.root||document.body;{let h=document.querySelector(".cback");h&&(h.style.display="none")}let n=t.chars||{},s=Object.keys(n).filter(h=>n[h].ok&&n[h].walk),r=t.test?Wg(7):Math.random,a=zg(),o=()=>{try{localStorage.setItem(qh,JSON.stringify(a))}catch{}},l=a.up,c={host(){try{return t.ingame&&parent!==window&&parent.wgWallet?parent.wgWallet:null}catch{return null}},get(){let h=this.host();return h?h.get():a.wallet},add(h){let p=this.host();p?p.add(h):(a.wallet=Math.max(0,a.wallet+h),o())}},d=l.case?8:6,_=48*[1,1.2,1.4][l.seat],f=[55,80,110][l.fresh],g=[28,42,60][l.fresh],y=[1,1.15,1.3][l.sign],T=l.grill?3:2,x=new uo({canvas:i,antialias:!0});x.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),x.outputColorSpace=We,x.shadowMap.enabled=!0,x.shadowMap.type=Sa;let u=new is;u.background=new zt(15983560);let b=new Ke(32,2,.1,60),P=(()=>{let h=new Uint8Array([90,170,255]),p=new rs(h,3,1,ir);return p.needsUpdate=!0,p.minFilter=p.magFilter=Fe,p})(),S=(h,p)=>new ui(Object.assign({color:h,gradientMap:P},p||{})),C=new rn({color:Hg,side:Ye});function A(h,p){let E=new Ce(h.geometry,C);return E.scale.setScalar(p||1.07),E.raycast=()=>{},h.add(E),h}function m(h,p,E){let L=new Ce(h,p);return E!==!1&&(L.castShadow=!0,L.receiveShadow=!0),L}function w(h,p,E){let L=document.createElement("canvas");L.width=h,L.height=p,E(L.getContext("2d"),h,p);let q=new Hs(L);return q.colorSpace=We,q.anisotropy=4,q}let H=(h,p,E)=>w(512,128,(L,q,rt)=>{L.fillStyle=h,L.fillRect(0,0,q,rt);for(let z=0;z<(E||40);z++){L.strokeStyle=p,L.globalAlpha=.15+Math.random()*.25,L.lineWidth=1+Math.random()*3,L.beginPath();let lt=Math.random()*rt;L.moveTo(0,lt);for(let It=0;It<=8;It++)L.lineTo(It*q/8,lt+Math.sin(It+z)*4);L.stroke()}L.globalAlpha=1}),F=new os(16774112,10122328,1.25);u.add(F);let B=new ls(16771012,1.6);B.position.set(-4,9,6),B.castShadow=!0,B.shadow.mapSize.set(1024,1024),Object.assign(B.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:1,far:25}),B.shadow.bias=-.0015,u.add(B);let V=m(new Xe(30,12),new Ei({map:H("#b98a5e","#6b4429",70)}));V.rotation.x=-Math.PI/2,V.position.set(0,0,-1),u.add(V);let J=w(1024,512,(h,p,E)=>{h.fillStyle="#efe2c8",h.fillRect(0,0,p,E),h.fillStyle="#fbf4e6";for(let L=0;L<8;L++)for(let q=0;q<4;q++)h.fillRect(L*p/8+6,q*E/4+6,p/8-12,E/4-12);h.fillStyle="#7a4f2e",h.fillRect(0,E-70,p,70),h.fillRect(0,0,p,16)}),D=m(new Xe(16,6),new Ei({map:J}),!1);D.position.set(0,3,-2.8),u.add(D);let Z=w(512,256,(h,p,E)=>{h.fillStyle="#3f4f86",h.fillRect(0,0,p,E),h.fillStyle="#2f3c6b";for(let L=1;L<4;L++)h.fillRect(L*p/4-3,40,6,E);h.fillStyle="#fff6e6",h.font='bold 96px "Hiragino Mincho ProN","Noto Serif TC",serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u548C \u83D3 \u5B50",p/2,E/2+6),h.beginPath(),h.arc(p/2,34,18,0,7),h.fill()}),tt=m(new Xe(3.6,.95),new Ei({map:Z,side:He}),!1);tt.position.set(0,3.42,-2.7),u.add(tt);let j=m(new Me(.05,.05,4,8),S(5978658));j.rotation.z=Math.PI/2,j.position.set(0,3.93,-2.68),u.add(j);function ut(h){let p=new Ie,E=A(m(new qe(.36,20,14),S(15223356,{emissive:8002058,emissiveIntensity:.6})),1.05);E.scale.y=1.25,p.add(E);let L=m(new Me(.2,.2,.08,14),S(2758672));L.position.y=.46,p.add(L);let q=L.clone();return q.position.y=-.46,p.add(q),p.position.set(h,3.4,-2.4),u.add(p),p}let K=[ut(-4.9),ut(4.9)],at=m(new an(3,.12,.5),S(8015662));at.position.set(-4.6,2.5,-2.55),u.add(at);for(let h=0;h<3;h++){let p=A(m(new Me(.18,.22,.42,16),S([6258511,13216110,9062970][h])),1.06);p.position.set(-5.4+h*.6,2.77,-2.5),u.add(p)}let ct=[-2.6,0,2.6],Lt=new Ie;u.add(Lt);let qt=m(new an(8.6,1,1.2),new ui({map:H("#9b6a42","#5a3820"),gradientMap:P}));qt.position.set(0,.5,-.45),Lt.add(qt);let it=m(new an(8.4,.06,1.05),S(16248801));it.position.set(0,1.03,-.45),Lt.add(it);let St=new Ce(new an(8.4,.75,1.05),new Ys({color:13625842,transparent:!0,opacity:.1,shininess:120,depthWrite:!1}));St.position.set(0,1.43,-.45),St.raycast=()=>{},Lt.add(St);let Dt=d===8?[-3.6,-2.57,-1.54,-.51,.51,1.54,2.57,3.6]:[-3.45,-2.1,-.75,.75,2.1,3.45],wt=Dt.map((h,p)=>{let E=A(m(new Me(d===8?.38:.42,d===8?.34:.38,.05,24),S(16644851)),1.04);return E.position.set(h,1.09,-.35),E.userData.act="case",E.userData.i=p,Lt.add(E),{plate:E,item:null}}),bt=m(new an(10.2,.3,2.8),new ui({map:H("#d9b07c","#9a6a3e",50),gradientMap:P}));bt.position.set(0,.85,1.95),u.add(bt);let Ht=1,Se=[];function Bt(h,p,E){return h.userData.act=p,Object.assign(h.userData,E||{}),Se.push(h),h}wt.forEach(h=>Se.push(h.plate));let re=[];function he(h,p,E,L,q){let rt=w(256,64,(lt,It,Qt)=>{lt.fillStyle="#fff8ea",Vg(lt,4,4,It-8,Qt-8,18),lt.fill(),lt.lineWidth=5,lt.strokeStyle="#3a2416",lt.stroke(),lt.fillStyle="#3a2416",lt.font='bold 44px "Noto Sans TC",sans-serif',lt.textAlign="center",lt.textBaseline="middle";let ge=kt(h);lt.font="bold "+Math.min(44,Math.floor(44*(It-30)/Math.max(1,lt.measureText(ge).width)))+'px "Noto Sans TC",sans-serif',lt.fillText(ge,It/2,Qt/2+2)}),z=new Ce(new Xe(L||.8,(L||.8)/4),new rn({map:rt,transparent:!0}));return q?(z.rotation.x=-.35,z.position.set(p,Ht+.62,E)):(re.push(z),z.rotation.x=-1.05,z.position.set(p,Ht+.14,E)),z.raycast=()=>{},u.add(z),z}let $t=.98,we=2.35;function be(h,p){let E=[];for(let q=0;q<=10;q++){let rt=q/10*Math.PI/2;E.push(new jt(Math.sin(rt)*(p||.34)+.02,-Math.cos(rt)*(p||.34)*.7))}let L=m(new Xs(E,28),S(h,{side:He}));return A(L,1.05)}function me(h,p,E,L,q){let rt=new Ie;return rt.position.set(p,Ht,E),L(rt),u.add(rt),Bt(rt,h),q&&(rt.userData.lbl=E>1.5?he(q,p,E+.62,.86):he(q,p,E-.47,.74,!0)),rt.userData.base=rt.position.clone(),rt}let Ct={};Ct.skewer=me("skewer",-4.35,$t,h=>{let p=A(m(new Me(.2,.17,.4,16),S(7311194)),1.06);p.position.y=.2,h.add(p);for(let E=0;E<6;E++){let L=m(new Me(.012,.012,.3,5),S(15257498));L.position.set((E%3-1)*.06,.4,(E/3|0)*.06-.03),L.rotation.z=(E-2.5)*.06,h.add(L)}},"\u7AF9\u7C64");for(let[h,p,E]of[["pink",-3.62,"\u7C89"],["white",-2.92,"\u767D"],["green",-2.22,"\u7DA0"]])Ct[h]=me("dough",p,$t,L=>{let q=be(14273461,.33);q.position.y=.24,L.add(q);for(let rt=0;rt<5;rt++){let z=A(m(new qe(.11,16,12),S(pr[h])),1.08),lt=rt*1.3;z.position.set(Math.cos(lt)*.14*(rt?1:0),.2+(rt?0:.06),Math.sin(lt)*.12*(rt?1:0)),z.scale.y=.85,L.add(z)}},E+"\u767D\u7389"),Ct[h].userData.c=h;Ct.skin=me("skin",.3,$t,h=>{for(let p=0;p<4;p++){let E=A(m(new Me(.3,.3,.035,26),S(16645110)),1.05);E.position.y=.03+p*.045,E.rotation.y=p,h.add(E)}},"\u9905\u76AE"),Ct.anko=me("anko",1.08,$t,h=>{let p=be(3090986,.32);p.position.y=.23,h.add(p);let E=m(new qe(.27,20,12,0,Math.PI*2,0,Math.PI/2),S(5908002));E.scale.y=.4,E.position.y=.2,h.add(E)},"\u7D05\u8C46\u9921"),Ct.berry=me("berry",1.86,$t,h=>{let p=A(m(new Me(.34,.28,.2,8),S(13214823)),1.05);p.position.y=.1,h.add(p);for(let E=0;E<5;E++){let L=on();L.position.set(Math.cos(E*1.3)*.15*(E?1:0),.28,Math.sin(E*1.3)*.12*(E?1:0)),L.rotation.z=(E-2)*.4,h.add(L)}},"\u8349\u8393"),Ct.tin=me("tin",3.05,$t,h=>{let p=A(m(new Me(.2,.2,.44,18),S(4025146)),1.06);p.position.y=.22,h.add(p);let E=m(new Me(.21,.21,.07,18),S(13149007));E.position.y=.47,h.add(E)},"\u62B9\u8336\u7C89"),Ct.kettle=me("kettle",3.85,$t,h=>{let p=A(m(new qe(.3,20,14),S(4209206)),1.05);p.scale.y=.8,p.position.y=.26,h.add(p);let E=m(new Me(.035,.06,.32,8),S(4209206));E.position.set(.32,.36,0),E.rotation.z=-.9,h.add(E);let L=m(new qs(.18,.025,6,16,Math.PI),S(9071162));L.position.y=.5,h.add(L)},"\u71B1\u6C34"),Ct.grill=me("grill",-3.25,we,h=>{let p=A(m(new an(1.55,.32,.7),S(4867394)),1.03);p.position.y=.16,h.add(p);let E=m(new an(1.35,.04,.5),S(16742970,{emissive:16730640,emissiveIntensity:.9}),!1);E.position.y=.31,h.add(E),h.userData.coal=E;for(let L=0;L<7;L++){let q=m(new Me(.012,.012,.62,4),S(2762278),!1);q.rotation.x=Math.PI/2,q.position.set(-.6+L*.2,.36,0),h.add(q)}},"\u70AD\u706B"),Ct.board=me("board",-.95,we,h=>{let p=m(new an(1.9,.1,.95),new ui({map:H("#f0d7a8","#c39b62",30),gradientMap:P}));p.position.y=.05,h.add(p),A(p,1.02)},"\u4F5C\u696D\u677F"),Ct.sauce=me("sauce",.75,we,h=>{let p=be(7027234,.3);p.position.y=.21,h.add(p);let E=m(new bi(.28,24),S(12088366));E.rotation.x=-Math.PI/2,E.position.y=.17,h.add(E)},"\u91AC\u6C41"),Ct.tea=me("tea",2.2,we,h=>{let p=m(new Me(.55,.55,.02,30),S(9058874));p.position.y=.01,h.add(p)},"\u8336\u5E2D"),Ct.trash=me("trash",3.5,we,h=>{let p=A(m(new Me(.3,.25,.5,16,1,!0),S(9075306,{side:He})),1.05);p.position.y=.25,h.add(p)},"\u4E1F\u6389");function on(){let h=new Ie,p=A(m(new qe(.1,14,10),S(14823997)),1.08);p.scale.set(1,1.25,1),h.add(p);let E=p.geometry,L=E.attributes.position;for(let rt=0;rt<L.count;rt++){let z=L.getY(rt);z<0&&(L.setX(rt,L.getX(rt)*(1+z*4)),L.setZ(rt,L.getZ(rt)*(1+z*4)))}L.needsUpdate=!0,E.computeVertexNormals();let q=m(new Ws(.09,.06,6),S(5216828));return q.position.y=.13,q.rotation.x=Math.PI,h.add(q),h}function Pe(h){let p=A(m(new qe(.15,20,14),S(pr[h])),1.07);return p.scale.set(1,.92,1),p}function Ge(h){let p=new Ie,E=m(new Me(.018,.018,1.25,6),S(15257498));return E.rotation.z=Math.PI/2,E.position.x=.1,p.add(E),p.userData.balls=[],(h||[]).forEach((L,q)=>ln(p,L,q)),p}function ln(h,p,E){let L=Pe(p);return L.position.set(-.32+E*.3,0,0),h.add(L),h.userData.balls.push(L),ce(L),L}function je(){let h=new Ie,p=A(m(new qe(.33,28,18),S(16644852)),1.05);p.scale.set(1,.72,1),p.position.y=.2,h.add(p);let E=on();E.position.set(.02,.43,.02),E.scale.setScalar(1.15),h.add(E);for(let L=0;L<9;L++){let q=m(new qe(.018,5,4),S(16777215),!1),rt=L*.7;q.position.set(Math.cos(rt)*.22,.34+L%3*.02,Math.sin(rt)*.2),h.add(q)}return h}function k(){let h=new Ie,p=be(3099194,.36);p.position.y=.26,h.add(p);let E=m(new Me(.15,.16,.06,18),S(3099194));E.position.y=.03,h.add(E);let L=m(new bi(.33,28),S(10189392));L.rotation.x=-Math.PI/2,L.position.y=.2,L.visible=!1,h.add(L),h.userData.surf=L;let q=new Ie;h.add(q),h.userData.foam=q;for(let rt=0;rt<26;rt++){let z=m(new qe(.03+rt%3*.008,6,5),S(14281384),!1),lt=rt*2.4,It=Math.sqrt(rt/26)*.28;z.position.set(Math.cos(lt)*It,.21,Math.sin(lt)*It),z.scale.y=.5,z.visible=!1,q.add(z)}return h}function cn(){let h=new Ie,p=A(m(new Me(.045,.05,.45,10),S(14205066)),1.08);p.position.y=.42,h.add(p);let E=m(new Me(.13,.05,.22,14,1,!0),S(15654064,{side:He}));return E.position.y=.1,h.add(E),h}let N={t:0,money:0,served:0,angry:0,over:!1,paused:!1,started:!1,board:null,grill:T===3?[null,null,null]:[null,null],tea:null,cust:[null,null,null],nextCust:2,combo:0,maxTower:0,falls:0,made:0,treats:0,shoo:0,catAte:0,nextCat:35,lucky:0};window.__wg3=N,N._resize=()=>yo(),N._lblMinY=()=>Math.min(...re.map(h=>new wn().setFromObject(h).min.y)),N._lblN=()=>re.length,N._sv=a,N._nslots=()=>wt.length,N._end=()=>{N.t=xs,N.cust.forEach(h=>{h&&(h.st="done")})},N._case=()=>wt.filter(h=>h.item).map(h=>h.item.kind),N._clearCase=()=>wt.forEach(h=>{h.item&&(u.remove(h.item.o),h.item=null)});let fe=[];function xt(h,p,E){fe.push({t:0,dur:h,fn:p,done:E})}function ce(h){let p=h.scale.clone();xt(.22,E=>{let L=1+Math.sin(E*Math.PI)*.35;h.scale.set(p.x*L,p.y*(2-L)*1,p.z*L)},()=>h.scale.copy(p))}function Ft(h,p,E,L,q){let rt=h.position.clone(),z=q==null?.8:q;xt(E||.35,lt=>{h.position.lerpVectors(rt,p,lt),h.position.y+=Math.sin(lt*Math.PI)*z},L)}function Wt(h){let p=h.position.clone();xt(.3,E=>{h.position.x=p.x+Math.sin(E*30)*.06*(1-E)},()=>h.position.copy(p))}let R=un("div","wg-hud",e);R.innerHTML='<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';let v=un("div","wg-bubs",e),W=un("div","wg-fx",e),ht=un("div","wg-hint",e),st=un("div","wg-toast",e),pt=un("div","wg-book",e);pt.style.display="none";let dt=(h,...p)=>"<p>"+kt(h,...p)+"</p>";pt.innerHTML=`<div class="card"><h3>\u{1F4D6} ${kt("\u505A\u6CD5")}</h3>
    ${dt("<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210")}
    ${dt("<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210")}
    ${dt("<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86")}
    ${dt("<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1")}
    ${dt("\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002")}
    ${dt("<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002")}
    ${dt("\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01")}
    <button data-x="book">${kt("\u77E5\u9053\u4E86")}</button></div>`;let Q=un("div","wg-end",e);Q.style.display="none";let nt=un("div","wg-end",e);function Mt(){return`<div class="card"><h2>\u{1F361} ${kt("\u548C\u679C\u5B50\u5C4B")}\u3000<small>${kt("\u7B2C {0} \u5929",a.day)}</small></h2>
      ${dt("\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002")}
      ${dt("\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E")}
      <button data-x="go">${kt("\u958B\u5E97")}</button> <button data-x="shop" class="sub">\u{1F3EA} ${kt("\u5546\u5E97")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${kt("\u505A\u6CD5")}</button> <a class="sub" href="../../index.html">${kt("\u56DE\u904A\u6232")}</a></div>`}nt.innerHTML=Mt();let I=un("div","wg-end",e);I.style.display="none",I.style.zIndex=7;let et="min-height:48px;padding:0 20px;margin:6px 4px;border:3px solid #3a2416;border-radius:14px;background:#fffaf0;color:#3a2416;font-weight:900;font-size:17px;box-shadow:0 3px 0 #0005;cursor:pointer";I.innerHTML=`<div class="card" style="min-width:min(420px,80vw)"><h2 style="color:#b8322c;text-align:left;margin:4px 0 8px">${kt("\u66AB\u505C\u4E2D")}</h2>
    <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-start">
      <button data-x="resume" style="${et};background:#b8322c;color:#fff">${kt("\u7E7C\u7E8C\u71DF\u696D")}</button>
      <button data-x="pset" style="${et}">\u2699\uFE0F ${kt("\u8A2D\u5B9A")}</button>
      <button data-x="pbank" style="${et}">\u{1F3E6} ${kt("\u9280\u884C\u7A97\u53E3")}</button>
      <button data-x="prestart" style="${et}">${kt("\u91CD\u65B0\u958B\u59CB")}</button>
      <button data-x="phome" style="${et}">${kt("\u56DE\u5230\u4E3B\u9801")}</button>
    </div></div>`;let $=un("div","wg-end",e);$.style.display="none";let gt="up",ft=!1;function yt(){let h=gt==="up"?Wl.map(p=>({k:p.k,e:p.e,n:kt(p.n),d:p.d,p:p.p,lv:l[p.k],t:"up"})):go.map(p=>({k:p.k,img:p.img,n:kt("{0}\uFF08{1}\uFF09",kt(p.n),kt(p.role)),d:p.d,p:p.p,lv:a.staff[p.k],t:"st"}));return`<div class="card shop"><h3>\u{1F3EA} ${kt("\u5546\u5E97")} <span class="wal">\u{1F4B0} \xA5${c.get().toLocaleString()}</span></h3>
      <div class="tabs"><button data-x="stab" data-t="up" class="${gt==="up"?"on":""}">\u2B06\uFE0F ${kt("\u5347\u7D1A")}</button><button data-x="stab" data-t="st" class="${gt==="st"?"on":""}">\u{1F64B} ${kt("\u5E97\u54E1")}</button></div>
      <div class="list">${h.map(p=>{let E=p.lv>=p.p.length,L=E?0:p.p[p.lv];return`<div class="row"><div class="ic">${p.img?`<img src="../../img/${p.img}.webp" alt="">`:p.e}</div>
          <div class="tx"><b>${p.n}</b> <span class="lv">${"\u25CF".repeat(p.lv)}${"\u25CB".repeat(p.p.length-p.lv)}</span><br><small>${E?kt("\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A"):(p.t==="st"&&p.lv?"\u2B06\uFE0F ":"")+kt(p.d[p.lv])}</small></div>
          ${E?'<span class="max">MAX</span>':`<button data-x="buy" data-t="${p.t}" data-k="${p.k}" ${c.get()<L?"disabled":""}>\xA5${L.toLocaleString()}</button>`}</div>`}).join("")}</div>
      <p class="note">${kt("\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548")}</p><button data-x="shopx">${kt("\u95DC\u9589")}</button></div>`}function Ut(){$.innerHTML=yt(),$.style.display="flex"}let Jt=un("div","wg-ctl",e);Jt.innerHTML='<button data-x="book">\u{1F4D6}</button><button data-x="pause">\u23F8</button>',e.addEventListener("click",h=>{let p=h.target.closest("[data-x]");if(!p)return;let E=p.dataset.x;if(E==="go"&&(nt.style.display="none",N.started=!0),E==="book2"&&(pt.style.display="flex"),E==="book"){let L=pt.style.display==="none";pt.style.display=L?"flex":"none",N.paused=L?N.started:I.style.display!=="none"}if(E==="pause"){if(!N.started||N.over)return;N.paused=!0,I.style.display="flex"}if(E==="resume"&&(N.paused=!1,I.style.display="none"),(E==="pset"||E==="pbank"||E==="prestart"||E==="phome")&&window.parent.postMessage({type:"wg3act",act:E.slice(1)},location.origin),E==="again"&&location.reload(),E==="shop"&&Ut(),E==="stab"&&(gt=p.dataset.t,Ut()),E==="buy"){let L=p.dataset.t==="up",q=p.dataset.k,rt=(L?Wl:go).find(lt=>lt.k===q),z=L?l[q]:a.staff[q];if(!rt||z>=rt.p.length||c.get()<rt.p[z])return;c.add(-rt.p[z]),L?l[q]=z+1:a.staff[q]=z+1,o(),ft=!0,Ut(),ot(L?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED")}if(E==="shopx"){if($.style.display="none",ft&&!N.started){location.reload();return}N.over&&(Q.innerHTML=Zl())}});function ot(h,...p){st.textContent=kt(h,...p),st.classList.remove("on"),st.offsetWidth,st.classList.add("on")}let Ot=new O;function Yt(h){Ot.copy(h).project(b);let p=i.getBoundingClientRect();return[(Ot.x+1)/2*p.width,(1-Ot.y)/2*p.height]}function mt(h,p,E,...L){let[q,rt]=Yt(p),z=un("div","ft "+(E||""),W);z.textContent=kt(h,...L),z.style.left=q+"px",z.style.top=rt+"px",setTimeout(()=>z.remove(),1100)}let ae={};function Le(){let h=new sn(128,128),p=new is;p.add(new os(16777215,10122328,1.6));let E=new ls(16777215,1.2);E.position.set(-2,4,3),p.add(E);let L=new Ke(30,1,.1,20),q={sanshoku:()=>{let It=Ge(["pink","white","green"]);return It.rotation.z=.5,It},mitarashi:()=>{let It=Ge(["white","white","white"]);return vt(It,1,!0),It.rotation.z=.5,It},daifuku:()=>je(),matcha:()=>{let It=k();return _t(It,3,1),It}},rt=new Uint8Array(16384*4);for(let It in q){let Qt=q[It]();p.add(Qt);let ge=new wn().setFromObject(Qt),Ee=ge.getCenter(new O),_i=ge.getSize(new O).length();L.position.set(Ee.x,Ee.y+_i*.9,Ee.z+_i*1.5),L.lookAt(Ee),x.setRenderTarget(h),x.setClearColor(0,0),x.clear(),x.render(p,L),x.setRenderTarget(null),x.readRenderTargetPixels(h,0,0,128,128,rt);let xi=document.createElement("canvas");xi.width=xi.height=128;let Sr=xi.getContext("2d"),$l=Sr.createImageData(128,128);for(let Ts=0;Ts<128;Ts++)$l.data.set(rt.subarray((127-Ts)*512,(128-Ts)*512),Ts*512);Sr.putImageData($l,0,0),ae[It]=xi.toDataURL(),p.remove(Qt)}h.dispose(),x.setClearColor(15983560,1);let z=document.createElement("canvas");z.width=z.height=128;let lt=z.getContext("2d");lt.lineWidth=6,lt.strokeStyle="#3a2416",[["#9fc77a",64,100,34],["#fbf6ec",64,70,28],["#f6a9bd",64,44,22]].forEach(([It,Qt,ge,Ee])=>{lt.beginPath(),lt.ellipse(Qt,ge,Ee,Ee*.8,0,0,7),lt.fillStyle=It,lt.fill(),lt.stroke()}),lt.font="bold 56px sans-serif",lt.textAlign="center",lt.textBaseline="middle",lt.lineWidth=8,lt.strokeText("?",100,34),lt.fillStyle="#ffd54a",lt.fillText("?",100,34),ae.omakase=z.toDataURL()}let dn={},gr=new Zs;function ni(h){return dn[h]||(dn[h]=gr.load(h),dn[h].colorSpace=We),dn[h]}s.forEach(h=>["ok","walk","happy","worry","angry"].forEach(p=>n[h][p]&&ni(n[h][p])));let _r=["sanshoku","mitarashi","daifuku","matcha"];function xr(){let h=[0,1,2].filter(ge=>!N.cust[ge]);if(!h.length||!s.length)return;let p=N.cust.filter(Boolean).map(ge=>ge.name),E=s.filter(ge=>p.indexOf(ge)<0),L=E[Math.floor(r()*E.length)],q=h[Math.floor(r()*h.length)],rt=r()<.35?2:1,z=[];for(let ge=0;ge<rt;ge++)z.push(N.t>10&&r()<.2?"omakase":_r[Math.floor(r()*Math.min(_r.length,2+Math.floor(N.t/25)))]);let lt=new Ce(new Xe(2.24,2.8),new rn({map:ni(n[L].walk),transparent:!0,alphaTest:.4}));lt.position.set(-7,1.4,-1.65),lt.rotation.x=-.12,u.add(lt);let It=un("div","bub",v),Qt={name:L,i:q,m:lt,b:It,want:z,got:[],pat:_,st:"walk",face:"walk",anim:0};N.cust[q]=Qt,ys(Qt)}function ys(h){let p=h.b.querySelector(".pat i"),E=p?p.style.width:"100%",L=p?p.style.background:"";h.b.innerHTML=`<div class="ord"><div class="row">${h.want.map((q,rt)=>`<span class="${h.got[rt]?"done":""}"><img src="${ae[q]}" alt="${kt(mo[q])}"><em>${kt(mo[q])}</em></span>`).join("")}</div><div class="pat"><i style="width:${E};background:${L}"></i></div></div>`}function Ze(h,p){h.face===p||!n[h.name][p]||(h.face=p,h.m.material.map=ni(n[h.name][p]),h.m.material.needsUpdate=!0)}function Pi(h,p){h.st="leave",Ze(h,p?"happy":"angry"),h.b.classList.add("bye"),setTimeout(()=>{Ze(h,"walk"),h.m.scale.x=1},900),setTimeout(()=>{u.remove(h.m),h.b.remove(),h.sy&&h.sy.remove(),N.cust[h.i]===h&&(N.cust[h.i]=null)},2600)}let Ii=()=>Ct.board.position.clone().add(new O(0,.11,0)),vs=h=>Ct.grill.position.clone().add(new O(T===3?-.5+h*.5:-.38+h*.76,.48,0)),Li={pink:.27,white:.27,green:.27,anko:.3,berry:.3,skin:.05,skewer:.55},Ms={pink:"\u7C89\u767D\u7389",white:"\u767D\u767D\u7389",green:"\u7DA0\u767D\u7389",anko:"\u7D05\u8C46\u9921",berry:"\u8349\u8393",skin:"\u9905\u76AE",skewer:"\u7AF9\u7C64"};function Ss(h){if(pr[h])return Pe(h);if(h==="anko"){let p=A(m(new qe(.19,18,12),S(5908002)),1.06);return p.scale.y=.82,p}if(h==="berry"){let p=on();return p.scale.setScalar(1.3),p}if(h==="skin")return A(m(new Me(.42,.42,.04,30),S(16645110)),1.04);if(h==="skewer"){let p=new Ie,E=m(new Me(.016,.016,.62,6),S(15257498));E.position.y=.2,p.add(E);let L=new Ce(new Xe(.22,.14),new rn({color:16777215,side:He}));L.position.set(.12,.44,0),p.add(L);let q=new Ce(new bi(.035,16),new rn({color:14169146,side:He}));return q.position.set(.12,.44,.002),p.add(q),p}}function ii(){return wt.findIndex(h=>!h.item)}function In(h,p,E){let L=ii();if(L<0)return ot("\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B"),!1;let q=wt[L];q.item=Object.assign({o:h,kind:p,age:0,stale:!1},E||{}),u.attach(h);let rt=q.plate.getWorldPosition(new O).add(new O(0,p==="matcha"?.03:.12,0)),z=E&&E.h?Math.max(.55,Math.min(1.18,1.25/E.h)):1.18,lt=h.scale.x;return Ft(h,rt,.45,()=>{ce(h)},1.1),xt(.45,It=>h.scale.setScalar(lt+(z-lt)*It)),mt("\u5B8C\u6210\uFF01{0}",rt.clone().add(new O(0,.6,0)),"ok",E&&E.title?kt(...[].concat(E.title)):kt(mo[p])),!0}function yr(h){let p=new Ie;p.position.copy(Ii()),u.add(p);let E={mode:h,o:p,parts:[],h:0,wrap:0};if(h==="skewer"){let L=Ge([]);L.position.y=.15,p.add(L),E.d=L,E.stick=L.children[0]}return N.board=E,E}function bs(h,p){let E=N.board;if(E||(E=yr(h==="skewer"?"skewer":"tower")),E.wrap)return Ve(p,"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09");if(E.mode==="skewer"){if(h==="skewer")return Ve(p,"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB");if(h==="skin")return Ve(p,"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09");let It=E.parts.length;E.parts.push(h);let Qt=Ss(h);h==="berry"&&(Qt.rotation.z=Math.PI/2,Qt.scale.setScalar(1.15)),h==="anko"&&Qt.scale.set(.8,.75,.8),Qt.position.set(-.32+It*.3,0,0),E.d.add(Qt),E.d.userData.balls.push(Qt),ce(Qt);let ge=Math.max(1.25,It*.3+.75);E.stick.scale.y=ge/1.25,E.stick.position.x=-.47+ge/2,E.d.position.x=-Math.max(0,It-2)*.15,E.d.userData.balls.forEach((Ee,_i)=>{Ee.position.y=-Math.pow(Math.max(0,_i-4),2)*.006*Math.max(0,It-4)/3}),It+1===6&&vr("\u4E32\u597D\u9577\uFF01"),It+1===10&&ot("\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09"),It+1===15&&ot("\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427");return}let L=Ss(h),q=Li[h],rt=new Ie;rt.position.y=E.h+(h==="skewer"?0:q/2),rt.add(L),E.o.add(rt),rt.userData.k=h,E.parts.push(h),E.h+=q,rt.position.y+=.7;let z=rt.position.y-.7;xt(.18,It=>{rt.position.y=z+.7*(1-It)*(1-It)},()=>{rt.position.y=z,ce(rt)}),N.maxTower=Math.max(N.maxTower,E.parts.length);let lt=E.parts.length;if(lt===6&&vr("\u758A\u597D\u9AD8\uFF01"),lt>=9&&r()<(lt-8)*.14){setTimeout(_o,220);return}lt===8&&ot("\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09")}function vr(h){mt(h,Ii().add(new O(0,1.1+(N.board?N.board.h:0)*.6,0)))}function _o(){let h=N.board;if(!h)return;N.board=null,N.falls++,ot("\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09"),h.o.children.slice().forEach((E,L)=>{u.attach(E);let q=E.position.clone(),rt=new O(q.x+(r()-.5)*3.2,Ht+.12,q.z+.2+r()*.9),z=E.rotation.z,lt=(r()-.5)*6;xt(.55+L*.03,It=>{E.position.lerpVectors(q,rt,It),E.position.y=q.y+(rt.y-q.y)*It*It+Math.sin(It*Math.PI)*.4,E.rotation.z=z+lt*It},()=>xt(.8,It=>E.scale.setScalar(1-It),()=>u.remove(E)))}),u.remove(h.o),N.cust.forEach(E=>{E&&E.st==="wait"&&(Ze(E,"happy"),E.laugh=1.4)});let p=N.cust.find(E=>E&&E.st==="wait");p&&X(p,Y(["\u54C8\u54C8\u54C8\u54C8\u54C8","\u6211\u6709\u9304\u5230\uFF01","\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09","\u9019\u662F\u8868\u6F14\u55CE\uFF1F"]))}function Ve(h,p,...E){Wt(h),ot(p,...E)}function Mr(){let h=N.board;if(!h)return Ve(Ct.board,"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86");if(h.mode==="skewer"){if(!h.parts.length)return Ve(Ct.board,"\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F");let p=h.parts.join();if(p==="pink,white,green"){N.board=null,In(h.o,"sanshoku");return}if(p==="white,white,white"){let E=N.grill.findIndex(q=>!q);if(E<0)return Ve(Ct.grill,"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");N.board=null;let L=h.d;u.attach(L),u.remove(h.o),Ft(L,vs(E),.4,null,.6),N.grill[E]={o:L,t:0,burnt:!1};return}N.board=null,N.made++,In(h.o,"sozo",{parts:h.parts.slice(),mode:"skewer",h:.5,title:h.parts.length>=6?"\u8D85\u9577\u4E32\uFF01":"\u5275\u4F5C\u4E32"});return}if(h.parts[0]==="skin"&&h.parts.length>1&&h.parts.indexOf("skewer")<0)return M(h);if(h.parts[0]==="skin"&&h.parts.length===1)return Ve(Ct.board,"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09");N.board=null,N.made++,In(h.o,"sozo",{parts:h.parts.slice(),mode:"tower",h:h.h,title:h.parts.length>=6?["{0} \u5C64\u9AD8\u5854\uFF01",h.parts.length]:"\u5275\u4F5C\u548C\u83D3\u5B50"})}function M(h){h.wrap++;let p=h.wrap/3,E=h.parts.slice(1),L=Math.max(.3,h.h-.05),q=.3+Math.min(.25,E.length*.03);if(h.wrapM||(h.wrapM=A(m(new qe(1,28,18,0,Math.PI*2,Math.PI/2,Math.PI/2),S(16644852,{side:He})),1.04),h.o.add(h.wrapM)),h.wrapM.geometry.dispose(),h.wrapM.geometry=new qe(1,28,18,0,Math.PI*2,Math.PI/2-p*Math.PI/2*.98,Math.PI/2+p*Math.PI/2*.98),h.wrapM.children[0].geometry=h.wrapM.geometry,h.wrapM.scale.set(q+.05,L/2+.05,q+.05),h.wrapM.position.y=L/2,ce(h.o),mt(["\u634F\uFF01","\u5305\uFF01","\u63C9\u5713\uFF01"][h.wrap-1],Ii().add(new O(0,.6+L,0))),h.wrap<3)return;N.board=null;let rt=h.o.position.clone();if(u.remove(h.o),E.join()==="anko,berry"){let lt=je();lt.position.copy(rt),u.add(lt),ce(lt),setTimeout(()=>In(lt,"daifuku"),300);return}N.made++;let z=U(E.length);z.position.copy(rt),u.add(z),ce(z),setTimeout(()=>In(z,"nazo",{parts:E,h:.35+E.length*.08,title:E.length>=5?"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":"\u795E\u79D8\u5927\u798F"}),300)}function U(h){let p=new Ie,E=1+Math.min(.9,h*.09),L=A(m(new qe(.33,28,18),S(16644852)),1.05);L.scale.set(E,.72*E,E),L.position.y=.2*E,p.add(L);let q=w(64,64,z=>{z.fillStyle="#e46b8a",z.font="bold 52px sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillText("?",32,36)}),rt=new Ce(new Xe(.26,.26),new rn({map:q,transparent:!0}));return rt.position.set(0,.2*E+.12,.33*E+.01),rt.raycast=()=>{},p.add(rt),p}let Y=h=>h[Math.floor(r()*h.length)];function G(h,p){let E=h.parts||[],L=E.length,q=rt=>E.filter(z=>z===rt).length;return h.kind==="nazo"?L?L>=5?"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":q("berry")>=2?"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":E.some(rt=>pr[rt])?"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":q("anko")>=2?"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":q("skin")>=1?"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":E.join()==="berry"?"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":["\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",kt(Ms[E[0]])]:"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":h.mode==="skewer"?L>=10?Y(["\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427","\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01"]):L>=6?"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":q("berry")===L?"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":q("anko")?"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":new Set(E).size===1&&L>=3?"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":E.join()==="green,white,pink"?"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":Y(["\u9019\u914D\u8272\u5F88\u6709\u500B\u6027","\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594"]):L>=10?"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":L>=6?Y(["\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09","\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5"]):E[L-1]==="skewer"?"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":q("berry")>=3?"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":L===1?["\u5C31\u2026\u4E00\u9846{0}\uFF1F",kt(Ms[E[0]])]:Y(["\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027","\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86",p?"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA"])}function X(h,p){h.sy||(h.sy=un("div","say",v)),h.sy.textContent=kt(...[].concat(p)),h.sy.classList.remove("on"),h.sy.offsetWidth,h.sy.classList.add("on"),clearTimeout(h.syT),h.syT=setTimeout(()=>h.sy&&h.sy.classList.remove("on"),2800)}function vt(h,p,E){h.userData.balls.forEach(L=>{let q=new zt(pr.white).lerp(new zt(14721104),Math.min(1,p)).lerp(new zt(2759186),Math.max(0,p-1.4));E&&q.set(12614190),L.material=L.material.clone(),L.material.color.copy(q),E&&(L.material.emissive=new zt(3807744),L.material.emissiveIntensity=.3)})}function Nt(h){let p=N.grill.findIndex(q=>q&&xe(q.o,h));if(p<0&&(p=N.grill.findIndex(q=>q&&q.t>=4&&!q.burnt)),p<0){N.grill.some(Boolean)?ot("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"):Ve(Ct.grill,"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86");return}let E=N.grill[p];if(E.burnt){N.grill[p]=null,Ft(E.o,Ct.trash.position.clone().add(new O(0,.6,0)),.4,()=>u.remove(E.o)),ot("\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(E.t<4){ot("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"),Wt(E.o);return}N.grill[p]=null;let L=E.o;Ft(L,Ct.sauce.position.clone().add(new O(0,.35,0)),.3,()=>{vt(L,1,!0),ce(L);let q=()=>{In(L,"mitarashi")||setTimeout(q,1500)};setTimeout(q,250)},.5)}function _t(h,p,E){let L=h.userData.surf;L.visible=p>=1,L.material=L.material.clone(),L.material.color.set(p===1?8037194:p>=2?new zt(6261299).lerp(new zt(12179322),E||0):10189392),L.position.y=p===1?.09:.2,L.scale.setScalar(p===1?.74:1),h.userData.foam.children.forEach((q,rt)=>q.visible=p>=2&&rt<(E||0)*26)}function Et(h){let p=N.tea;if(h==="tea"){if(!p){let E=k();E.position.copy(Ct.tea.position),E.position.y+=.02,u.add(E),ce(E),N.tea={o:E,stage:0,foam:0};return}return p.stage<2?ot(p.stage===0?"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":"\u9EDE\u300C\u71B1\u6C34\u300D"):p.foam<1?ot("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01"):void 0}if(h==="tin"){if(!p)return Ve(Ct.tin,"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(p.stage>0)return Ve(Ct.tin,"\u7C89\u5DF2\u7D93\u653E\u4E86");p.stage=1,_t(p.o,1),ce(p.o);return}if(h==="kettle"){if(!p||p.stage<1)return Ve(Ct.kettle,p?"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(p.stage>1)return Ve(Ct.kettle,"\u6C34\u5DF2\u7D93\u5012\u4E86");p.stage=2,_t(p.o,2,0),ce(p.o),ot("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01");return}}let At=null,Gt=null,Kt=0,Rt=0;function ee(h){let p=N.tea;if(!p||p.stage<2||p.foam>=1)return;At||(At=cn(),u.add(At)),At.visible=!0;let E=i.getBoundingClientRect(),L=Gt==null?0:(h-Gt)/E.width;Gt=h;let q=Math.sign(L);if(Math.abs(L)>.002&&(Rt+=Math.abs(L),q&&q!==Kt&&(Rt>.02&&(p.foam=Math.min(1,p.foam+.09),_t(p.o,2,p.foam)),Kt=q,Rt=0)),At.position.copy(p.o.position).add(new O(Math.sin(performance.now()/60)*.12*(Rt>0?1:.3),.18,0)),p.foam>=1){At.visible=!1,mt("\u8D77\u6CE1\u4E86\uFF01",p.o.position.clone().add(new O(0,.8,0)),"ok");let rt=p.o;p.done=!0;let z=()=>{In(rt,"matcha")?N.tea&&N.tea.o===rt&&(N.tea=null):setTimeout(z,1500)};setTimeout(z,350)}}function xe(h,p){for(;p;){if(p===h)return!0;p=p.parent}return!1}function pe(h){return ue(h,!1)}function ue(h,p){let E=wt[h];if(!E.item)return p?!1:Ve(E.plate,"\u9019\u683C\u662F\u7A7A\u7684");if(!p&&N.cat&&N.cat.slot===h&&N.cat.st==="eat")return xn();if(p&&N.cat&&N.cat.slot===h&&N.cat.st==="eat")return!1;let L=E.item,q=L.kind,rt=q==="sozo"||q==="nazo";if(p&&rt)return!1;let z=null,lt=-1;N.cust.forEach(Ee=>{if(!Ee||Ee.st!=="wait")return;let _i=Ee.want.findIndex((xi,Sr)=>(xi===q||rt&&xi==="omakase")&&!Ee.got[Sr]);_i>=0&&(!z||Ee.pat<z.pat)&&(z=Ee,lt=_i)});let It=!1;if(!z&&rt&&(N.cust.forEach(Ee=>{Ee&&Ee.st==="wait"&&(!z||Ee.pat<z.pat)&&(z=Ee)}),It=!!z),!z)return p?!1:rt?Ve(L.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001"):Ve(L.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}",kt(mo[q]));E.item=null,Ft(L.o,z.m.position.clone().add(new O(0,-.1,.4)),.4,()=>u.remove(L.o),.9);let Qt=z.m.position.clone().add(new O(0,.6,.6));if(It)return z.pat=Math.min(_,z.pat+16),N.treats++,Ze(z,"happy"),z.laugh=1.6,X(z,G(L,!0)),mt("\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9",Qt,"ok"),!0;z.got[lt]=1;let ge;if(rt){let Ee=(L.parts||[]).length;ge=Math.min(700,90+Ee*35+(Ee>=6?120:0))*y,X(z,G(L)),Ze(z,"happy"),z.laugh=1.4}else ge=Bg[q]*y*(L.stale?.5:1)*(1+Math.max(0,z.pat/_-.5)*.4);return rt&&L.stale&&(ge*=.5),ge=Math.round(ge),N.money+=ge,mt(L.stale?q==="matcha"?"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":"+\xA5{0}",Qt,L.stale?"meh":"money",ge),ys(z),z.got.filter(Boolean).length===z.want.length&&(N.served++,N.combo++,z.st="done",setTimeout(()=>Pi(z,!0),rt?1600:0)),!0}let Ae={};go.forEach((h,p)=>{if(!a.staff[h.k])return;let E=new Ce(new Xe(.92,2.55),new rn({map:ni("../../img/"+h.img+".webp"),transparent:!0,alphaTest:.4}));E.position.set(p?5:-4.85,1.28,-1.75),E.rotation.x=-.12,u.add(E),Ae[h.k]={m:E,cd:2+p*3,lv:a.staff[h.k],hop:0,name:h.n}});function Pt(h){h.hop=.35}function Be(h,p){mt(p,h.m.position.clone().add(new O(h===Ae.girl?.9:-.9,1,.5)),"ok")}function oe(h){let p=Ae.girl;if(p){if(p.cd-=h,N.cat&&!l.maneki&&N.cat.st!=="run"&&N.cat.t>1.3&&(N.cat.st==="eat"||N.cat.t>2.5))xn(),Be(p,"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01"),Pt(p);else if(p.cd<=0){p.cd=p.lv>=2?2:3.6;for(let L=0;L<wt.length;L++)if(ue(L,!0)){Pt(p);break}}}let E=Ae.boy;if(E&&(E.cd-=h,E.cd<=0)){E.cd=E.lv>=2?6.5:11;let L=[];N.cust.forEach(z=>{z&&z.st==="wait"&&z.want.forEach((lt,It)=>{!z.got[It]&&(lt==="sanshoku"||lt==="mitarashi"||lt==="daifuku")&&L.push(lt)})});let q=wt.filter(z=>z.item).map(z=>z.item.kind),rt=L.find(z=>{let lt=q.indexOf(z);return lt>=0?(q.splice(lt,1),!1):!0});if(rt&&ii()>=0){let z;rt==="daifuku"?z=je():(z=Ge(rt==="sanshoku"?["pink","white","green"]:["white","white","white"]),rt==="mitarashi"&&vt(z,1,!0)),z.position.copy(E.m.position).add(new O(-.5,.1,.7)),u.add(z),In(z,rt),Be(E,"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01"),Pt(E)}else E.cd=2}for(let L in Ae){let q=Ae[L];q.hop>0&&(q.hop=Math.max(0,q.hop-h),q.m.position.y=1.28+Math.sin((.35-q.hop)/.35*Math.PI)*.14)}}let Ln=w(256,256,h=>{h.lineWidth=9,h.strokeStyle="#3a2416",h.lineJoin="round";let p=(E,L)=>{h.beginPath(),L(),h.fillStyle=E,h.fill(),h.stroke()};p("#fffaf2",()=>h.ellipse(128,180,72,62,0,0,7)),p("#fffaf2",()=>{h.moveTo(66,70),h.lineTo(80,18),h.lineTo(112,52),h.closePath()}),p("#f0a050",()=>{h.moveTo(190,70),h.lineTo(176,18),h.lineTo(144,52),h.closePath()}),p("#fffaf2",()=>h.ellipse(128,92,70,58,0,0,7)),h.save(),h.beginPath(),h.ellipse(128,92,66,54,0,0,7),h.clip(),h.fillStyle="#f0a050",h.beginPath(),h.ellipse(178,70,40,34,0,0,7),h.fill(),h.fillStyle="#3d3330",h.beginPath(),h.ellipse(78,60,30,22,0,0,7),h.fill(),h.restore(),h.beginPath(),h.ellipse(128,92,70,58,0,0,7),h.stroke(),h.lineWidth=7,h.beginPath(),h.arc(98,98,13,Math.PI*1.1,Math.PI*1.9),h.stroke(),h.beginPath(),h.arc(158,98,13,Math.PI*1.1,Math.PI*1.9),h.stroke(),h.fillStyle="#f29aa8",h.beginPath(),h.ellipse(86,116,11,7,0,0,7),h.ellipse(170,116,11,7,0,0,7),h.fill(),h.lineWidth=5,h.beginPath(),h.moveTo(118,112),h.quadraticCurveTo(123,120,128,112),h.quadraticCurveTo(133,120,138,112),h.stroke(),h.lineWidth=9,h.fillStyle="#3d3330",h.beginPath(),h.moveTo(196,200),h.quadraticCurveTo(250,190,232,130),h.stroke()}),Re=null;if(l.maneki){let h=w(256,320,p=>{p.lineWidth=9,p.strokeStyle="#3a2416",p.lineJoin="round";let E=(L,q)=>{p.beginPath(),q(),p.fillStyle=L,p.fill(),p.stroke()};E("#fffaf2",()=>p.ellipse(128,225,80,82,0,0,7)),E("#fffaf2",()=>p.ellipse(70,92,22,46,-.3,0,7)),E("#fffaf2",()=>{p.moveTo(70,70),p.lineTo(82,16),p.lineTo(112,50),p.closePath()}),E("#fffaf2",()=>{p.moveTo(186,70),p.lineTo(174,16),p.lineTo(144,50),p.closePath()}),E("#fffaf2",()=>p.ellipse(128,98,74,62,0,0,7)),p.lineWidth=7,p.beginPath(),p.arc(100,100,13,Math.PI*1.1,Math.PI*1.9),p.stroke(),p.beginPath(),p.arc(156,100,13,Math.PI*1.1,Math.PI*1.9),p.stroke(),p.fillStyle="#f29aa8",p.beginPath(),p.ellipse(86,120,11,7,0,0,7),p.ellipse(170,120,11,7,0,0,7),p.fill(),p.lineWidth=9,E("#d8343a",()=>{p.rect(70,152,116,16)}),E("#f2c94c",()=>p.arc(128,178,15,0,7)),E("#f2c94c",()=>p.ellipse(165,240,34,44,0,0,7)),p.fillStyle="#3a2416",p.font="bold 26px serif",p.textAlign="center",p.fillText("\u798F",165,250)});Re=new Ce(new Xe(.62,.78),new rn({map:h,transparent:!0,alphaTest:.3})),Re.position.set(4.72,Ht+.38,1.05),Re.rotation.x=-.3,Re.raycast=()=>{},u.add(Re)}function Di(){if(Re){let L=new Ce(new Xe(.75,.75),new rn({map:Ln,transparent:!0,alphaTest:.3}));L.position.set(5.6,2.18,-.45),L.rotation.x=-.15,L.userData.act="cat",u.add(L),N.cat={m:L,slot:-1,st:"walk",t:0};return}let h=wt.map((L,q)=>L.item?q:-1).filter(L=>L>=0);if(!h.length)return;let p=h[Math.floor(r()*h.length)],E=new Ce(new Xe(.75,.75),new rn({map:Ln,transparent:!0,alphaTest:.3}));E.position.set(5.4,2.18,-.45),E.rotation.x=-.15,E.userData.act="cat",u.add(E),N.cat={m:E,slot:p,st:"walk",t:0},ot("\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01")}function xn(){let h=N.cat;if(!h||h.st==="run")return;if(h.slot<0){mt("\u55B5\uFF5E",h.m.position.clone().add(new O(0,.4,0)));return}let p=wt[h.slot].item;p&&h.st==="eat"&&p.o.scale.setScalar(p.s0||p.o.scale.x),h.st="run",N.shoo++,mt("\u55B5\uFF01",h.m.position.clone().add(new O(0,.4,0)),"ok")}function Wn(h){let p=N.cat;if(p)if(p.t+=h,p.m.position.y=2.18+(p.st==="eat"?Math.abs(Math.sin(p.t*10))*.03:Math.abs(Math.sin(p.t*8))*.06),p.st==="walk"&&p.slot<0)p.m.position.x-=Math.min(1.6*h,p.m.position.x-4.8),p.m.position.x-4.8<.02&&(p.st="greet",p.t=0,mt("\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09",p.m.position.clone().add(new O(-.3,.5,0))));else if(p.st==="greet")p.m.rotation.z=Math.sin(p.t*6)*.08,p.t>=2.4&&(p.m.rotation.z=0,N.money+=100,N.lucky+=100,mt("\u9999\u6CB9\u9322 +\xA5{0}",p.m.position.clone().add(new O(0,.5,0)),"money",100),p.st="run");else if(p.st==="walk"){let E=Dt[p.slot];if(p.m.position.x-=Math.min(1.6*h,p.m.position.x-E),!wt[p.slot].item){p.st="run";return}if(Math.abs(p.m.position.x-E)<.02){p.st="eat",p.t=0;let L=wt[p.slot].item;L.s0=L.o.scale.x,mt("\u55B5\u266A",p.m.position.clone().add(new O(0,.4,0)))}}else if(p.st==="eat"){let E=wt[p.slot].item;if(!E){p.st="run";return}E.o.scale.setScalar(E.s0*(1-Math.min(.6,p.t/4*.6))),p.t>=4&&(u.remove(E.o),wt[p.slot].item=null,N.catAte++,ot("\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09"),p.st="run")}else p.m.position.x+=5*h,p.m.scale.x=-1,p.m.position.x>6.5&&(u.remove(p.m),N.cat=null)}let ie=new Qs,De=new jt;function fn(h){let p=i.getBoundingClientRect();De.set((h.clientX-p.left)/p.width*2-1,-(h.clientY-p.top)/p.height*2+1),ie.setFromCamera(De,b);let E=Se.slice();wt.forEach(rt=>rt.item&&E.push(rt.item.o)),N.grill.forEach(rt=>rt&&E.push(rt.o)),N.board&&E.push(N.board.o),N.tea&&E.push(N.tea.o),N.cat&&E.push(N.cat.m);let L=ie.intersectObjects(E,!0)[0];if(!L)return null;let q=L.object;for(let[rt,z]of wt.entries())if(z.item&&xe(z.item.o,q))return{act:"case",i:rt};for(let rt of N.grill)if(rt&&xe(rt.o,q))return{act:"grill",o:q};if(N.cat&&q===N.cat.m)return{act:"cat"};if(N.board&&xe(N.board.o,q))return{act:"board"};if(N.tea&&xe(N.tea.o,q))return{act:"tea"};for(;q&&!q.userData.act;)q=q.parent;return q?{act:q.userData.act,o:q,i:q.userData.i}:null}let le=null;i.addEventListener("pointerdown",h=>{if(!N.started||N.paused||N.over)return;let p=fn(h);if(le={p,x:h.clientX,moved:0},p&&p.act==="tea"&&N.tea&&N.tea.stage>=2&&N.tea.foam<1){Gt=h.clientX,Kt=0,Rt=0,le.whisk=!0;try{i.setPointerCapture(h.pointerId)}catch{}}}),i.addEventListener("pointermove",h=>{le&&le.whisk&&ee(h.clientX)});let Ne=h=>{if(!le)return;let p=le;if(le=null,At&&(At.visible=!1),p.whisk){Gt=null;return}let E=p.p;E&&yn(E)};i.addEventListener("pointerup",Ne),i.addEventListener("pointercancel",()=>{le=null,At&&(At.visible=!1)});function yn(h){switch(h.act){case"skewer":case"skin":case"anko":case"berry":bs(h.act,h.o);break;case"dough":bs(h.o.userData.c,h.o);break;case"cat":xn();break;case"board":Mr();break;case"grill":Nt(h.o);break;case"sauce":ot("\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC");break;case"tea":case"tin":case"kettle":Et(h.act);break;case"trash":if(N.board){let p=N.board.o,E=N.board.parts.length>=6;N.board=null,E&&ot("\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E"),Ft(p,Ct.trash.position.clone().add(new O(0,.5,0)),.35,()=>u.remove(p))}else if(N.tea&&!N.tea.done){let p=N.tea.o;N.tea=null,Ft(p,Ct.trash.position.clone().add(new O(0,.5,0)),.35,()=>u.remove(p))}else ot("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break;case"case":pe(h.i);break}}window.__wg3act=(h,p)=>yn(Object.assign({act:h,o:Ct[h]||(h==="dough"?Ct[p]:null)},h==="dough"?{o:Ct[p]}:{},h==="case"?{i:p}:{})),window.__wg3whisk=h=>ee(h),window.__wg3pos=(h,p)=>{let E;h==="case"?E=wt[p].plate.getWorldPosition(new O).add(new O(0,.15,0)):h==="grillitem"?E=N.grill[p].o.position.clone():h==="teabowl"?E=N.tea.o.position.clone().add(new O(0,.2,0)):E=Ct[h].position.clone().add(new O(0,h==="board"||h==="tea"?.08:.25,0));let L=i.getBoundingClientRect(),[q,rt]=Yt(E);return[q+L.left,rt+L.top]};function xo(){let h=N.board,p=[];if(h&&h.mode==="skewer"&&(h.parts.length<3?p.push(Ct.pink,Ct.white,Ct.green):p.push(Ct.board)),h&&h.mode==="tower"){let E=h.parts.join();E==="skin"?p.push(Ct.anko):E==="skin,anko"?p.push(Ct.berry):p.push(Ct.board)}return N.tea&&(N.tea.stage===0?p.push(Ct.tin):N.tea.stage===1&&p.push(Ct.kettle)),N.grill.forEach(E=>E&&E.t>=4&&!E.burnt&&p.push(E.o)),N.cat&&p.push(N.cat.m),p}function Yh(){let h=N.board;return N.cat&&N.cat.st!=="run"&&N.cat.slot>=0?["\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70"]:N.tea&&N.tea.stage>=2&&N.tea.foam<1?["\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1"]:h&&h.wrap?["\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09",h.wrap]:h&&h.mode==="skewer"?[h.parts.length<3?"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32"]:h&&h.mode==="tower"?[h.parts[0]==="skin"?"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210"]:null}Le();let Xl=performance.now(),Es=0,ql=[];function yo(){{let Qt=document.querySelector(".cback");Qt&&(R.style.left=Qt.getBoundingClientRect().right+8+"px")}let h=e.clientWidth||innerWidth,p=e.clientHeight||innerHeight;x.setSize(h,p,!1),b.aspect=h/p;let E=window.__wgcam||{need:11.3,min:8,h:.47,z:.85,ly:1.92,lz:1.1},L=E.need/2/Math.tan(bl.degToRad(b.fov)/2)/b.aspect,q=Math.max(E.min,L),rt=E.ly+Math.min(1.1,Math.max(0,2.16-b.aspect)),z=()=>{b.position.set(0,E.h*q,E.z*q+E.lz),b.lookAt(0,rt,E.lz),b.updateProjectionMatrix(),b.updateMatrixWorld()};z();let lt=new O(0,Ht,3.12),It=new O;for(let Qt=0;Qt<40&&(It.copy(lt).project(b),!(It.y>-.9));Qt++)q*=1.03,z()}addEventListener("resize",yo),yo();function Yl(h){let p=Math.min(.05,(h-Xl)/1e3);Xl=h,document.hidden||jh(N.started&&!N.paused&&!N.over?p:0,p),x.render(u,b),requestAnimationFrame(Yl)}function jh(h,p){for(let z=fe.length-1;z>=0;z--){let lt=fe[z];lt.t+=p;let It=Math.min(1,lt.t/lt.dur);lt.fn(It),It>=1&&(fe.splice(z,1),lt.done&&lt.done())}if(Es+=p,K.forEach((z,lt)=>z.rotation.z=Math.sin(Es*1.3+lt)*.04),Ct.grill.userData.coal.material.emissiveIntensity=.7+Math.sin(Es*5)*.2,ql.forEach(z=>{z.userData.base&&(z.position.y=z.userData.base.y)}),ql=[],ht.textContent=(z=>z?kt(...z):"")(Yh()),ht.style.display=ht.textContent?"block":"none",!h){jl();return}N.t+=h,N.nextCust-=h,N.nextCust<=0&&N.t<xs-10&&(xr(),N.nextCust=Math.max(4.5,9-N.t/30)+r()*3),N.cust.forEach(z=>{if(!z)return;z.anim+=h;let lt=ct[z.i];if(z.st==="walk")z.m.position.x+=Math.min(4*h,lt-z.m.position.x),z.m.position.y=1.4+Math.abs(Math.sin(z.anim*9))*.06,Ze(z,"walk"),Math.abs(lt-z.m.position.x)<.02&&(z.st="wait",z.m.position.y=1.4,Ze(z,"ok"),z.b.classList.add("on"));else if(z.st==="wait"){z.pat-=h;let It=z.pat/_;z.laugh>0?z.laugh-=h:Ze(z,It<.35?"worry":"ok");let Qt=z.b.querySelector(".pat i");Qt&&(Qt.style.width=Math.max(0,It*100)+"%",Qt.style.background=It<.35?"#e85a4a":It<.6?"#f0b43a":"#7cc06a"),z.pat<=0&&(N.angry++,N.combo=0,Pi(z,!1),mt("\u6C23\u8D70\u4E86\u2026",z.m.position.clone().add(new O(0,.8,.5)),"bad"))}else z.st==="leave"&&z.face==="walk"&&(z.m.position.x+=4*h,z.m.position.y=1.4+Math.abs(Math.sin(z.anim*9))*.06)}),N.board&&N.board.mode==="tower"&&N.board.o.children.forEach((z,lt)=>{z!==N.board.wrapM&&(z.position.x=Math.sin(Es*2.3)*.0035*Math.pow(lt,1.7),z.rotation.z=Math.sin(Es*2.3+.4)*.004*Math.pow(lt,1.2))}),N.nextCat-=h,N.nextCat<=0&&!N.cat&&N.t<xs-15&&(Di(),N.nextCat=38+r()*20),Wn(h),oe(h),N.grill.forEach(z=>{if(!z)return;z.t+=h;let lt=z.t/4;vt(z.o,lt),z.t>=11&&!z.burnt&&(z.burnt=!0,ot("\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01")),z.o.position.y=vs(0).y}),wt.forEach(z=>{let lt=z.item;if(!lt)return;lt.age+=h;let It=lt.kind==="matcha"?g:f;!lt.stale&&lt.age>It&&(lt.stale=!0,lt.o.traverse(Qt=>{Qt.isMesh&&Qt.material&&Qt.material.color&&Qt.material!==C&&(Qt.material=Qt.material.clone(),Qt.material.color.lerp(new zt(10130054),.35))}),mt(lt.kind==="matcha"?"\u6DBC\u6389\u4E86":"\u8B8A\u786C\u4E86",lt.o.position.clone().add(new O(0,.5,0)),"meh"))}),N.t>=xs&&!N.over&&!N.cust.some(z=>z&&z.st==="wait")&&Zh(),jl();let E=Math.max(0,xs-N.t),L=16+Math.min(1,N.t/xs)*8.5,q=Math.floor(L)%24,rt=Math.floor((L-Math.floor(L))*60/5)*5;document.getElementById("wgT").textContent=E>0?kt("\u7B2C {0} \u5929",a.day)+" \u{1F552} "+String(q).padStart(2,"0")+":"+String(rt).padStart(2,"0"):kt("\u{1F3EE} \u6253\u70CA\u4E2D"),document.getElementById("wgM").textContent="\u{1F4B0} \xA5"+N.money.toLocaleString(),document.getElementById("wgS").textContent="\u{1F60A} "+N.served+(N.angry?"\u3000\u{1F620} "+N.angry:"")}function jl(){let h=i.getBoundingClientRect();N.cust.forEach(p=>{if(!p)return;let[E,L]=Yt(p.m.position.clone().add(new O(.78,.55,0)));if(p.b.style.transform=`translate(${E}px,${L}px)`,p.sy){let[q,rt]=Yt(p.m.position.clone().add(new O(0,1.5,0)));p.sy.style.transform=`translate(${q}px,${rt}px)`}p.b.style.setProperty("--s",Math.min(1.25,Math.max(.7,h.height/420)))})}function Zl(){let h=[N.falls?kt("\u5012\u584C {0} \u6B21",N.falls):"",N.shoo?kt("\u8D95\u8D70\u8C93 {0} \u6B21",N.shoo):"",N.catAte?kt("\u88AB\u8C93\u5077\u5403 {0} \u500B",N.catAte):"",N.lucky?kt("\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}",N.lucky):""].filter(Boolean).join("\u30FB");return`<div class="card"><h2>\u{1F3EE} ${kt("\u6253\u70CA\u56C9")}</h2>
      ${dt("\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>",N.money.toLocaleString(),c.get().toLocaleString())}
      ${dt("\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D",N.served,N.angry)}
      ${dt("\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64",N.made,N.maxTower)}${h?"<p>"+h+"</p>":""}
      <button data-x="shop" class="sub">\u{1F3EA} ${kt("\u5546\u5E97")}</button> <button data-x="again">${kt("\u958B\u4E0B\u4E00\u5929")}</button> <a class="sub" href="../../index.html">${kt("\u56DE\u904A\u6232")}</a></div>`}function Zh(){N.over=!0,c.add(N.money),a.day+=1,a.best.tower=Math.max(a.best.tower,N.maxTower),a.best.money=Math.max(a.best.money,N.money),a.tot.served+=N.served,a.tot.made+=N.made,a.tot.falls+=N.falls,o(),Q.innerHTML=Zl(),Q.style.display="flex"}return requestAnimationFrame(Yl),N}function un(i,t,e){let n=document.createElement(i);return n.className=t,e.appendChild(n),n}function Vg(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Wg(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}return eu(Xg);})();
