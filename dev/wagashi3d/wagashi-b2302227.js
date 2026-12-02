var Wagashi3D=(()=>{var vo=Object.defineProperty;var Zh=Object.getOwnPropertyDescriptor;var $h=Object.getOwnPropertyNames;var Jh=Object.prototype.hasOwnProperty;var Kh=(i,e)=>{for(var t in e)vo(i,t,{get:e[t],enumerable:!0})},Qh=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $h(e))!Jh.call(i,s)&&s!==t&&vo(i,s,{get:()=>e[s],enumerable:!(n=Zh(e,s))||n.enumerable});return i};var eu=i=>Qh(vo({},"__esModule",{value:!0}),i);var Wg={};Kh(Wg,{L:()=>Ge,LANGS:()=>Vl,STAFF:()=>po,UPG:()=>Wl,pickLang:()=>Xh,start:()=>Hg});var Ec=0,Zo=1,Tc=2;var tr=1,va=2,hs=3,mi=0,jt=1,Ht=2,Ri=0,us=1,$o=2,Jo=3,Ko=4,wc=5;var Ci=100,Ac=101,Rc=102,Cc=103,Pc=104,Ic=200,Lc=201,Dc=202,Nc=203,Qo=204,el=205,Uc=206,Fc=207,Oc=208,kc=209,Bc=210,zc=211,Hc=212,Gc=213,Vc=214,Wr=0,Xr=1,qr=2,Zi=3,Yr=4,jr=5,Zr=6,$r=7,nr=0,Wc=1,Xc=2,Vn=0,tl=1,nl=2,il=3,sl=4,rl=5,al=6,ol=7;var ll=300,Pi=301,ds=302,Ma=303,Sa=304,Jr=1e3,Fn=1001,Kr=1002,Ut=1003,qc=1004;var ir=1005;var nn=1006,ba=1007;var ei=1008;var dn=1009,cl=1010,hl=1011,fs=1012,Ea=1013,wn=1014,An=1015,Rn=1016,Ta=1017,wa=1018,Ii=1020,ul=35902,dl=35899,fl=1021,pl=1022,Cn=1023,Kn=1026,ti=1027,sr=1028,Aa=1029,gi=1030,Ra=1031;var Ca=1033,rr=33776,ar=33777,or=33778,lr=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Na=36196,Ua=37492,Fa=37496,Oa=37488,ka=37489,cr=37490,Ba=37491,za=37808,Ha=37809,Ga=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,ja=37816,Za=37817,$a=37818,Ja=37819,Ka=37820,Qa=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,hr=36285,ro=36286;var Ns=2300,Qr=2301,Hr=2302,Ho=2303,Go=2400,Vo=2401,Wo=2402;var Yc=3200;var ps=0,jc=1,ni="",Xt="srgb",Us="srgb-linear",Fs="linear",ut="srgb";var Gr=7680;var Zc=519,$c=512,Jc=513,Kc=514,ml=515,Qc=516,eh=517,gl=518,_l=519,th=35044;var xl="300 es",yn=2e3,$i=2001;function tu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nh(){let i=Ji("canvas");return i.style.display="block",i}var Jl={},Ki=null;function yl(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function ih(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=ih(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=ih(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in Jl||(Jl[e]=!0,We(...i))}function sh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rh={[Wr]:Wr,[qr]:Zr,[Yr]:Yr,[Zi]:jr,[Xr]:Xr,[Zr]:qr,[$r]:$r,[jr]:Zi},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=1234567,Ls=Math.PI/180,Qi=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function vl(i,e){return(i%e+e)%e}function iu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function su(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function ru(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function au(i,e=1){return e-Math.abs(vl(i,e*2)-e)}function ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hu(i,e){return i+Math.random()*(e-i)}function uu(i){return i*(.5-Math.random())}function du(i){i!==void 0&&(Kl=i);let e=Kl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fu(i){return i*Ls}function pu(i){return i*Qi}function mu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ml(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _u(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),_=r((e-n)/2),f=a((e-n)/2),g=r((n-e)/2),y=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*_,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*_,o*c);break;case"ZXZ":i.set(l*_,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*y,l*g,o*c);break;case"YXY":i.set(l*g,o*d,l*y,o*c);break;case"ZYZ":i.set(l*y,l*g,o*d,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,e){if(e.constructor===Float32Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function oh(i,e){if(e.constructor===Float32Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bl={DEG2RAD:Ls,RAD2DEG:Qi,generateUUID:ms,clamp:nt,euclideanModulo:vl,mapLinear:iu,inverseLerp:su,lerp:Ds,damp:ru,pingpong:au,smoothstep:ou,smootherstep:lu,randInt:cu,randFloat:hu,randFloatSpread:uu,seededRandom:du,degToRad:fu,radToDeg:pu,isPowerOfTwo:mu,ceilPowerOfTwo:gu,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:_u,normalize:oh,denormalize:ah},Rl=class Rl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rl.prototype.isVector2=!0;var Ze=Rl,Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],_=n[s+3],f=r[a+0],g=r[a+1],y=r[a+2],T=r[a+3];if(_!==T||l!==f||c!==g||d!==y){let x=l*f+c*g+d*y+_*T;x<0&&(f=-f,g=-g,y=-y,T=-T,x=-x);let u=1-o;if(x<.9995){let b=Math.acos(x),P=Math.sin(b);u=Math.sin(u*b)/P,o=Math.sin(o*b)/P,l=l*u+f*o,c=c*u+g*o,d=d*u+y*o,_=_*u+T*o}else{l=l*u+f*o,c=c*u+g*o,d=d*u+y*o,_=_*u+T*o;let b=1/Math.sqrt(l*l+c*c+d*d+_*_);l*=b,c*=b,d*=b,_*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],_=r[a],f=r[a+1],g=r[a+2],y=r[a+3];return e[t]=o*y+d*_+l*g-c*f,e[t+1]=l*y+d*f+c*_-o*g,e[t+2]=c*y+d*g+o*f-l*_,e[t+3]=d*y-o*_-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),_=o(r/2),f=l(n/2),g=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=f*d*_+c*g*y,this._y=c*g*_-f*d*y,this._z=c*d*y+f*g*_,this._w=c*d*_-f*g*y;break;case"YXZ":this._x=f*d*_+c*g*y,this._y=c*g*_-f*d*y,this._z=c*d*y-f*g*_,this._w=c*d*_+f*g*y;break;case"ZXY":this._x=f*d*_-c*g*y,this._y=c*g*_+f*d*y,this._z=c*d*y+f*g*_,this._w=c*d*_-f*g*y;break;case"ZYX":this._x=f*d*_-c*g*y,this._y=c*g*_+f*d*y,this._z=c*d*y-f*g*_,this._w=c*d*_+f*g*y;break;case"YZX":this._x=f*d*_+c*g*y,this._y=c*g*_+f*d*y,this._z=c*d*y-f*g*_,this._w=c*d*_-f*g*y;break;case"XZY":this._x=f*d*_-c*g*y,this._y=c*g*_-f*d*y,this._z=c*d*y+f*g*_,this._w=c*d*_+f*g*y;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],_=t[10],f=n+o+_;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>_){let g=2*Math.sqrt(1+n-o-_);this._w=(d-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>_){let g=2*Math.sqrt(1+o-n-_);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+_-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cl=class Cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),_=2*(r*n-a*t);return this.x=t+l*c+a*_-o*d,this.y=n+l*d+o*c-r*_,this.z=s+l*_+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cl.prototype.isVector3=!0;var O=Cl,Mo=new O,Ql=new Bn,Pl=class Pl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],_=n[7],f=n[2],g=n[5],y=n[8],T=s[0],x=s[3],u=s[6],b=s[1],P=s[4],S=s[7],C=s[2],A=s[5],m=s[8];return r[0]=a*T+o*b+l*C,r[3]=a*x+o*P+l*A,r[6]=a*u+o*S+l*m,r[1]=c*T+d*b+_*C,r[4]=c*x+d*P+_*A,r[7]=c*u+d*S+_*m,r[2]=f*T+g*b+y*C,r[5]=f*x+g*P+y*A,r[8]=f*u+g*S+y*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],_=d*a-o*c,f=o*l-d*r,g=c*r-a*l,y=t*_+n*f+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return e[0]=_*T,e[1]=(s*c-d*n)*T,e[2]=(o*n-s*a)*T,e[3]=f*T,e[4]=(d*t-s*l)*T,e[5]=(s*r-o*t)*T,e[6]=g*T,e[7]=(n*l-c*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pl.prototype.isMatrix3=!0;var $e=Pl,So=new $e,ec=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xu(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var st=xu();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Ji("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var vu=0,Eo=new O,Qt=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=nn,a=ei,o=Cn,l=dn,c=i.DEFAULT_ANISOTROPY,d=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=ms(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=ll;Qt.DEFAULT_ANISOTROPY=1;var Il=class Il{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],_=l[8],f=l[1],g=l[5],y=l[9],T=l[2],x=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(_-T)<.01&&Math.abs(y-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(_+T)<.1&&Math.abs(y+x)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,S=(g+1)/2,C=(u+1)/2,A=(d+f)/4,m=(_+T)/4,w=(y+x)/4;return P>S&&P>C?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=A/n,r=m/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=w/r),this.set(n,s,r,t),this}let b=Math.sqrt((x-y)*(x-y)+(_-T)*(_-T)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(x-y)/b,this.y=(_-T)/b,this.z=(f-d)/b,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;var Et=Il,ta=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ya=class ya{constructor(e,t,n,s,r,a,o,l,c,d,_,f,g,y,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,_,f,g,y,T,x)}set(e,t,n,s,r,a,o,l,c,d,_,f,g,y,T,x){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=_,u[14]=f,u[3]=g,u[7]=y,u[11]=T,u[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ya().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),_=Math.sin(r);if(e.order==="XYZ"){let f=a*d,g=a*_,y=o*d,T=o*_;t[0]=l*d,t[4]=-l*_,t[8]=c,t[1]=g+y*c,t[5]=f-T*c,t[9]=-o*l,t[2]=T-f*c,t[6]=y+g*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,g=l*_,y=c*d,T=c*_;t[0]=f+T*o,t[4]=y*o-g,t[8]=a*c,t[1]=a*_,t[5]=a*d,t[9]=-o,t[2]=g*o-y,t[6]=T+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,g=l*_,y=c*d,T=c*_;t[0]=f-T*o,t[4]=-a*_,t[8]=y+g*o,t[1]=g+y*o,t[5]=a*d,t[9]=T-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,g=a*_,y=o*d,T=o*_;t[0]=l*d,t[4]=y*c-g,t[8]=f*c+T,t[1]=l*_,t[5]=T*c+f,t[9]=g*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*c,y=o*l,T=o*c;t[0]=l*d,t[4]=T-f*_,t[8]=y*_+g,t[1]=_,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*_+y,t[10]=f-T*_}else if(e.order==="XZY"){let f=a*l,g=a*c,y=o*l,T=o*c;t[0]=l*d,t[4]=-_,t[8]=c*d,t[1]=f*_+T,t[5]=a*d,t[9]=g*_-y,t[2]=y*_-g,t[6]=o*d,t[10]=T*_+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,Su)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),si.crossVectors(n,pn),si.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),si.crossVectors(n,pn)),si.normalize(),Mr.crossVectors(pn,si),s[0]=si.x,s[4]=Mr.x,s[8]=pn.x,s[1]=si.y,s[5]=Mr.y,s[9]=pn.y,s[2]=si.z,s[6]=Mr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],_=n[5],f=n[9],g=n[13],y=n[2],T=n[6],x=n[10],u=n[14],b=n[3],P=n[7],S=n[11],C=n[15],A=s[0],m=s[4],w=s[8],H=s[12],F=s[1],B=s[5],V=s[9],J=s[13],D=s[2],Z=s[6],ee=s[10],j=s[14],he=s[3],K=s[7],ae=s[11],le=s[15];return r[0]=a*A+o*F+l*D+c*he,r[4]=a*m+o*B+l*Z+c*K,r[8]=a*w+o*V+l*ee+c*ae,r[12]=a*H+o*J+l*j+c*le,r[1]=d*A+_*F+f*D+g*he,r[5]=d*m+_*B+f*Z+g*K,r[9]=d*w+_*V+f*ee+g*ae,r[13]=d*H+_*J+f*j+g*le,r[2]=y*A+T*F+x*D+u*he,r[6]=y*m+T*B+x*Z+u*K,r[10]=y*w+T*V+x*ee+u*ae,r[14]=y*H+T*J+x*j+u*le,r[3]=b*A+P*F+S*D+C*he,r[7]=b*m+P*B+S*Z+C*K,r[11]=b*w+P*V+S*ee+C*ae,r[15]=b*H+P*J+S*j+C*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],_=e[6],f=e[10],g=e[14],y=e[3],T=e[7],x=e[11],u=e[15],b=l*g-c*f,P=o*g-c*_,S=o*f-l*_,C=a*g-c*d,A=a*f-l*d,m=a*_-o*d;return t*(T*b-x*P+u*S)-n*(y*b-x*C+u*A)+s*(y*P-T*C+u*m)-r*(y*S-T*A+x*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],_=e[9],f=e[10],g=e[11],y=e[12],T=e[13],x=e[14],u=e[15],b=t*o-n*a,P=t*l-s*a,S=t*c-r*a,C=n*l-s*o,A=n*c-r*o,m=s*c-r*l,w=d*T-_*y,H=d*x-f*y,F=d*u-g*y,B=_*x-f*T,V=_*u-g*T,J=f*u-g*x,D=b*J-P*V+S*B+C*F-A*H+m*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/D;return e[0]=(o*J-l*V+c*B)*Z,e[1]=(s*V-n*J-r*B)*Z,e[2]=(T*m-x*A+u*C)*Z,e[3]=(f*A-_*m-g*C)*Z,e[4]=(l*F-a*J-c*H)*Z,e[5]=(t*J-s*F+r*H)*Z,e[6]=(x*S-y*m-u*P)*Z,e[7]=(d*m-f*S+g*P)*Z,e[8]=(a*V-o*F+c*w)*Z,e[9]=(n*F-t*V-r*w)*Z,e[10]=(y*A-T*S+u*b)*Z,e[11]=(_*S-d*A-g*b)*Z,e[12]=(o*H-a*B-l*w)*Z,e[13]=(t*B-n*H+s*w)*Z,e[14]=(T*P-y*C-x*b)*Z,e[15]=(d*C-_*P+f*b)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,_=o+o,f=r*c,g=r*d,y=r*_,T=a*d,x=a*_,u=o*_,b=l*c,P=l*d,S=l*_,C=n.x,A=n.y,m=n.z;return s[0]=(1-(T+u))*C,s[1]=(g+S)*C,s[2]=(y-P)*C,s[3]=0,s[4]=(g-S)*A,s[5]=(1-(f+u))*A,s[6]=(x+b)*A,s[7]=0,s[8]=(y+P)*m,s[9]=(x-b)*m,s[10]=(1-(f+T))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,d=1/o,_=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=d,Mn.elements[5]*=d,Mn.elements[6]*=d,Mn.elements[8]*=_,Mn.elements[9]*=_,Mn.elements[10]*=_,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,d=2*r/(t-e),_=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),y,T;if(l)y=r/(a-r),T=a*r/(a-r);else if(o===yn)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===$i)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=_,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,d=2/(t-e),_=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),y,T;if(l)y=1/(a-r),T=a/(a-r);else if(o===yn)y=-2/(a-r),T=-(a+r)/(a-r);else if(o===$i)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=_,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ya.prototype.isMatrix4=!0;var yt=ya,Ui=new O,Mn=new yt,Mu=new O(0,0,0),Su=new O(1,1,1),si=new O,Mr=new O,pn=new O,nc=new yt,ic=new Bn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],_=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bu=0,sc=new O,Fi=new Bn,qn=new yt,Sr=new O,As=new O,Eu=new O,Tu=new Bn,rc=new O(1,0,0),ac=new O(0,1,0),oc=new O(0,0,1),lc={type:"added"},wu={type:"removed"},Oi={type:"childadded",child:null},To={type:"childremoved",child:null},en=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new zn,n=new Bn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new $e}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(oc,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(As,Sr,this.up):qn.lookAt(Sr,As,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(qn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wu),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let _=l[c];r(e.shapes,_)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),_=a(e.shapes),f=a(e.skeletons),g=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),_.length>0&&(n.shapes=_),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new O(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Au={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),u=this._getHandJoint(c,T);x!==null&&(u.matrix.fromArray(x.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=x.radius),u.visible=x!==null}let d=c.joints["index-finger-tip"],_=c.joints["thumb-tip"],f=d.position.distanceTo(_.position),g=.02,y=.005;c.inputState.pinching&&f>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Au)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},br={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=vl(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wo(a,r,e+1/3),this.g=wo(a,r,e),this.b=wo(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return st.workingToColorSpace(Jt.copy(this),e),Math.round(nt(Jt.r*255,0,255))*65536+Math.round(nt(Jt.g*255,0,255))*256+Math.round(nt(Jt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let _=a-o;switch(c=d<=.5?_/(a+o):_/(2-a-o),a){case n:l=(s-r)/_+(s<r?6:0);break;case s:l=(r-n)/_+2;break;case r:l=(n-s)/_+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Xt){st.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(br);let n=Ds(ri.h,br.h,t),s=Ds(ri.s,br.s,t),r=Ds(ri.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new He;He.NAMES=lh;var is=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new O,Yn=new O,Ao=new O,jn=new O,ki=new O,Bi=new O,cc=new O,Ro=new O,Co=new O,Po=new O,Io=new Et,Lo=new Et,Do=new Et,ci=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),Yn.subVectors(n,t),Ao.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Yn),l=Sn.dot(Ao),c=Yn.dot(Yn),d=Yn.dot(Ao),_=a*c-o*o;if(_===0)return r.set(0,0,0),null;let f=1/_,g=(c*l-o*d)*f,y=(a*d-o*l)*f;return r.set(1-g-y,y,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Io.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Io.fromBufferAttribute(e,t),Lo.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Yn.subVectors(e,t),Sn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Bi.subVectors(r,n),Ro.subVectors(e,n);let l=ki.dot(Ro),c=Bi.dot(Ro);if(l<=0&&c<=0)return t.copy(n);Co.subVectors(e,s);let d=ki.dot(Co),_=Bi.dot(Co);if(d>=0&&_<=d)return t.copy(s);let f=l*_-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(ki,a);Po.subVectors(e,r);let g=ki.dot(Po),y=Bi.dot(Po);if(y>=0&&g<=y)return t.copy(r);let T=g*c-l*y;if(T<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(Bi,o);let x=d*y-g*_;if(x<=0&&_-d>=0&&g-y>=0)return cc.subVectors(r,s),o=(_-d)/(_-d+(g-y)),t.copy(s).addScaledVector(cc,o);let u=1/(x+T+f);return a=T*u,o=f*u,t.copy(n).addScaledVector(ki,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Tr.subVectors(this.max,Rs),zi.subVectors(e.a,Rs),Hi.subVectors(e.b,Rs),Gi.subVectors(e.c,Rs),ai.subVectors(Hi,zi),oi.subVectors(Gi,Hi),Si.subVectors(zi,Gi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Si.z,Si.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!No(t,zi,Hi,Gi,Tr)||(t=[1,0,0,0,1,0,0,0,1],!No(t,zi,Hi,Gi,Tr))?!1:(wr.crossVectors(ai,oi),t=[wr.x,wr.y,wr.z],No(t,zi,Hi,Gi,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new O,new O,new O,new O,new O,new O,new O,new O],bn=new O,Er=new Tn,zi=new O,Hi=new O,Gi=new O,ai=new O,oi=new O,Si=new O,Rs=new O,Tr=new O,wr=new O,bi=new O;function No(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),d=n.dot(bi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Nt=new O,Ar=new Ze,Ru=0,On=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.array)}};var ks=class extends On{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends On{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends On{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cu=new Tn,Cs=new O,Uo=new O,ss=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(Uo)),this.expandByPoint(Cs.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pu=0,xn=new yt,Fo=new en,Vi=new O,mn=new Tn,Ps=new Tn,zt=new O,gn=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tu(e)?Bs:ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(mn.min,Ps.min),mn.expandByPoint(zt),zt.addVectors(mn.max,Ps.max),mn.expandByPoint(zt)):(mn.expandByPoint(Ps.min),mn.expandByPoint(Ps.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)zt.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),zt.add(Vi)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new On(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new O,l[H]=new O;let d=new O,_=new O,f=new O,g=new Ze,y=new Ze,T=new Ze,x=new O,u=new O;function b(H,F,B){c[H]=c[F]=c[B]=1,d.fromBufferAttribute(n,H),_.fromBufferAttribute(n,F),f.fromBufferAttribute(n,B),g.fromBufferAttribute(r,H),y.fromBufferAttribute(r,F),T.fromBufferAttribute(r,B),_.sub(d),f.sub(d),y.sub(g),T.sub(g);let V=1/(y.x*T.y-T.x*y.y);isFinite(V)&&(x.copy(_).multiplyScalar(T.y).addScaledVector(f,-y.y).multiplyScalar(V),u.copy(f).multiplyScalar(y.x).addScaledVector(_,-T.x).multiplyScalar(V),o[H].add(x),o[F].add(x),o[B].add(x),l[H].add(u),l[F].add(u),l[B].add(u))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let H=0,F=P.length;H<F;++H){let B=P[H],V=B.start,J=B.count;for(let D=V,Z=V+J;D<Z;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new O,C=new O,A=new O,m=new O;function w(H){A.fromBufferAttribute(s,H),m.copy(A);let F=o[H];S.copy(F),S.sub(A.multiplyScalar(A.dot(F))).normalize(),C.crossVectors(m,F);let V=C.dot(l[H])<0?-1:1;a.setXYZW(H,S.x,S.y,S.z,V)}for(let H=0,F=n.count;H<F;++H)c[H]&&w(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,d=new O,_=new O;if(e)for(let f=0,g=e.count;f<g;f+=3){let y=e.getX(f+0),T=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,x),d.subVectors(a,r),_.subVectors(s,r),d.cross(_),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,x),o.add(d),l.add(d),c.add(d),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),_.subVectors(s,r),d.cross(_),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,_=o.normalized,f=new c.constructor(l.length*d),g=0,y=0;for(let T=0,x=l.length;T<x;T++){o.isInterleavedBufferAttribute?g=l[T]*o.data.stride+o.offset:g=l[T]*d;for(let u=0;u<d;u++)f[y++]=c[g++]}return new On(f,d,_)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,_=c.length;d<_;d++){let f=c[d],g=e(f,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let _=0,f=c.length;_<f;_++){let g=c[_];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],_=r[c];for(let f=0,g=_.length;f<g;f++)d.push(_[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let _=a[c];this.addGroup(_.start,_.count,_.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=new O,Iu=new O,Lu=new $e,En=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oo.subVectors(n,t).cross(Iu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lu.getNormalMatrix(e),s=this.coplanarPoint(Oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Du=0,Hn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=us,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new O,ko=new O,Rr=new O,Cr=new O,zs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),d=Math.abs(1-a*a),_,f,g,y;if(d>0)if(_=a*l-o,f=a*o-l,y=r*d,_>=0)if(f>=-y)if(f<=y){let T=1/d;_*=T,f*=T,g=_*(_+a*f+2*o)+f*(a*_+f+2*l)+c}else f=r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;else f=-r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;else f<=-y?(_=Math.max(0,-(-a*r+o)),f=_>0?-r:Math.min(Math.max(-r,-l),r),g=-_*_+f*(f+2*l)+c):f<=y?(_=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(_=Math.max(0,-(a*r+o)),f=_>0?r:Math.min(Math.max(-r,-l),r),g=-_*_+f*(f+2*l)+c);else f=a>0?-r:r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(ko).addScaledVector(Rr,f),g}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,_=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(e.min.z-f.z)*_,l=(e.max.z-f.z)*_):(o=(e.max.z-f.z)*_,l=(e.min.z-f.z)*_),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,_=e.x-a.x,f=e.y-a.y,g=e.z-a.z,y=t.x-a.x,T=t.y-a.y,x=t.z-a.z,u=n.x-a.x,b=n.y-a.y,P=n.z-a.z,S=Math.abs(l),C=Math.abs(c),A=Math.abs(d),m,w,H,F,B,V,J,D,Z,ee,j,he;if(S>=C&&S>=A?(H=l,V=_,Z=y,he=u,l>=0?(m=c,w=d,F=f,B=g,J=T,D=x,ee=b,j=P):(m=d,w=c,F=g,B=f,J=x,D=T,ee=P,j=b)):C>=A?(H=c,V=f,Z=T,he=b,c>=0?(m=d,w=l,F=g,B=_,J=x,D=y,ee=P,j=u):(m=l,w=d,F=_,B=g,J=y,D=x,ee=u,j=P)):(H=d,V=g,Z=x,he=P,d>=0?(m=l,w=c,F=_,B=f,J=y,D=T,ee=u,j=b):(m=c,w=l,F=f,B=_,J=T,D=y,ee=b,j=u)),H===0)return null;let K=m/H,ae=w/H,le=1/H,Pe=F-K*V,je=B-ae*V,ie=J-K*Z,be=D-ae*Z,Ie=ee-K*he,we=j-ae*he,Ee=Ie*be-we*ie,Ve=Pe*we-je*Ie,Mt=ie*je-be*Pe;if(s){if(Ee<0||Ve<0||Mt<0)return null}else if((Ee<0||Ve<0||Mt<0)&&(Ee>0||Ve>0||Mt>0))return null;let ze=Ee+Ve+Mt;if(ze===0)return null;let ot=le*(Ee*V+Ve*Z+Mt*he);return(ze>0?ot<0:ot>0)?null:this.at(ot/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=nr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hc=new yt,Ei=new zs,Pr=new ss,uc=new O,Ir=new O,Lr=new O,Dr=new O,Bo=new O,Nr=new O,dc=new O,Ur=new O,At=class extends en{constructor(e=new gn,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],_=r[l];d!==0&&(Bo.fromBufferAttribute(_,e),a?Nr.addScaledVector(Bo,d):Nr.addScaledVector(Bo.sub(t),d))}t.add(Nr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Pr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Pr,uc)===null||Ei.origin.distanceToSquared(uc)>(e.far-e.near)**2))&&(hc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(hc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,_=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,T=f.length;y<T;y++){let x=f[y],u=a[x.materialIndex],b=Math.max(x.start,g.start),P=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let S=b,C=P;S<C;S+=3){let A=o.getX(S),m=o.getX(S+1),w=o.getX(S+2);s=Fr(this,u,e,n,c,d,_,A,m,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),T=Math.min(o.count,g.start+g.count);for(let x=y,u=T;x<u;x+=3){let b=o.getX(x),P=o.getX(x+1),S=o.getX(x+2);s=Fr(this,a,e,n,c,d,_,b,P,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,T=f.length;y<T;y++){let x=f[y],u=a[x.materialIndex],b=Math.max(x.start,g.start),P=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let S=b,C=P;S<C;S+=3){let A=S,m=S+1,w=S+2;s=Fr(this,u,e,n,c,d,_,A,m,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let x=y,u=T;x<u;x+=3){let b=x,P=x+1,S=x+2;s=Fr(this,a,e,n,c,d,_,b,P,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Nu(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ir),i.getVertexPosition(l,Lr),i.getVertexPosition(c,Dr);let d=Nu(i,e,t,n,Ir,Lr,Dr,dc);if(d){let _=new O;ci.getBarycoord(dc,Ir,Lr,Dr,_),s&&(d.uv=ci.getInterpolatedAttribute(s,o,l,c,_,new Ze)),r&&(d.uv1=ci.getInterpolatedAttribute(r,o,l,c,_,new Ze)),a&&(d.normal=ci.getInterpolatedAttribute(a,o,l,c,_,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};ci.getNormal(Ir,Lr,Dr,f.normal),d.face=f,d.barycoord=_}return d}var rs=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,d=Ut,_,f){super(null,a,o,l,c,d,s,r,_,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=new ss,Uu=new Ze(.5,.5),Or=new O,hi=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],_=r[5],f=r[6],g=r[7],y=r[8],T=r[9],x=r[10],u=r[11],b=r[12],P=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-a,g-d,u-y,C-b).normalize(),s[1].setComponents(c+a,g+d,u+y,C+b).normalize(),s[2].setComponents(c+o,g+_,u+T,C+P).normalize(),s[3].setComponents(c-o,g-_,u-T,C-P).normalize(),n)s[4].setComponents(l,f,x,S).normalize(),s[5].setComponents(c-l,g-f,u-x,C-S).normalize();else if(s[4].setComponents(c-l,g-f,u-x,C-S).normalize(),t===yn)s[5].setComponents(c+l,g+f,u+x,C+S).normalize();else if(t===$i)s[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=Uu.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new yt,ia=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends Qt{constructor(e=[],t=Pi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gs=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Qt{constructor(e,t,n=wn,s,r,a,o=Ut,l=Ut,c,d=Kn,_=1){if(d!==Kn&&d!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:_};super(f,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends Qn{constructor(e,t=wn,n=Pi,s,r,a=Ut,o=Ut,l,c=Kn){let d={width:e,height:e,depth:1},_=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class i extends gn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],_=[],f=0,g=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(_,2));function y(T,x,u,b,P,S,C,A,m,w,H){let F=S/m,B=C/w,V=S/2,J=C/2,D=A/2,Z=m+1,ee=w+1,j=0,he=0,K=new O;for(let ae=0;ae<ee;ae++){let le=ae*B-J;for(let Pe=0;Pe<Z;Pe++){let je=Pe*F-V;K[T]=je*b,K[x]=le*P,K[u]=D,c.push(K.x,K.y,K.z),K[T]=0,K[x]=0,K[u]=A>0?1:-1,d.push(K.x,K.y,K.z),_.push(Pe/m),_.push(1-ae/w),j+=1}}for(let ae=0;ae<w;ae++)for(let le=0;le<m;le++){let Pe=f+le+Z*ae,je=f+le+Z*(ae+1),ie=f+(le+1)+Z*(ae+1),be=f+(le+1)+Z*ae;l.push(Pe,je,be),l.push(je,ie,be),he+=6}o.addGroup(g,he,H),g+=he,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class i extends gn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,d=new Ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let _=0,f=3;_<=t;_++,f+=3){let g=n+_/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let _=1;_<=t;_++)r.push(_,_+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class i extends gn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],_=[],f=[],g=[],y=0,T=[],x=n/2,u=0;b(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(g,2));function b(){let S=new O,C=new O,A=0,m=(t-e)/n;for(let w=0;w<=r;w++){let H=[],F=w/r,B=F*(t-e)+e;for(let V=0;V<=s;V++){let J=V/s,D=J*l+o,Z=Math.sin(D),ee=Math.cos(D);C.x=B*Z,C.y=-F*n+x,C.z=B*ee,_.push(C.x,C.y,C.z),S.set(Z,m,ee).normalize(),f.push(S.x,S.y,S.z),g.push(J,1-F),H.push(y++)}T.push(H)}for(let w=0;w<s;w++)for(let H=0;H<r;H++){let F=T[H][w],B=T[H+1][w],V=T[H+1][w+1],J=T[H][w+1];(e>0||H!==0)&&(d.push(F,B,J),A+=3),(t>0||H!==r-1)&&(d.push(B,V,J),A+=3)}c.addGroup(u,A,0),u+=A}function P(S){let C=y,A=new Ze,m=new O,w=0,H=S===!0?e:t,F=S===!0?1:-1;for(let V=1;V<=s;V++)_.push(0,x*F,0),f.push(0,F,0),g.push(.5,.5),y++;let B=y;for(let V=0;V<=s;V++){let D=V/s*l+o,Z=Math.cos(D),ee=Math.sin(D);m.x=H*ee,m.y=x*F,m.z=H*Z,_.push(m.x,m.y,m.z),f.push(0,F,0),A.x=Z*.5+.5,A.y=ee*.5*F+.5,g.push(A.x,A.y),y++}for(let V=0;V<s;V++){let J=C+V,D=B+V;S===!0?d.push(D,D+1,J):d.push(D+1,D,J),w+=3}c.addGroup(u,w,S===!0?1:2),u+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xs=class i extends vt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qs=class i extends gn{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/t,_=new O,f=new Ze,g=new O,y=new O,T=new O,x=0,u=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,u=e[b+1].y-e[b].y,g.x=u*1,g.y=-x,g.z=u*0,T.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:x=e[b+1].x-e[b].x,u=e[b+1].y-e[b].y,g.x=u*1,g.y=-x,g.z=u*0,y.copy(g),g.x+=T.x,g.y+=T.y,g.z+=T.z,g.normalize(),l.push(g.x,g.y,g.z),T.copy(y)}for(let b=0;b<=t;b++){let P=n+b*d*s,S=Math.sin(P),C=Math.cos(P);for(let A=0;A<=e.length-1;A++){_.x=e[A].x*S,_.y=e[A].y,_.z=e[A].x*C,a.push(_.x,_.y,_.z),f.x=b/t,f.y=A/(e.length-1),o.push(f.x,f.y);let m=l[3*A+0]*S,w=l[3*A+1],H=l[3*A+0]*C;c.push(m,w,H)}}for(let b=0;b<t;b++)for(let P=0;P<e.length-1;P++){let S=P+b*e.length,C=S,A=S+e.length,m=S+e.length+1,w=S+1;r.push(C,A,w),r.push(m,w,A)}this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,_=e/o,f=t/l,g=[],y=[],T=[],x=[];for(let u=0;u<d;u++){let b=u*f-a;for(let P=0;P<c;P++){let S=P*_-r;y.push(S,-b,0),T.push(0,0,1),x.push(P/o),x.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let P=b+c*u,S=b+c*(u+1),C=b+1+c*(u+1),A=b+1+c*u;g.push(P,S,A),g.push(S,C,A)}this.setIndex(g),this.setAttribute("position",new gt(y,3)),this.setAttribute("normal",new gt(T,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yt=class i extends gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],_=new O,f=new O,g=[],y=[],T=[],x=[];for(let u=0;u<=n;u++){let b=[],P=u/n,S=a+P*o,C=e*Math.cos(S),A=Math.sqrt(e*e-C*C),m=0;u===0&&a===0?m=.5/t:u===n&&l===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let H=w/t,F=s+H*r;_.x=-A*Math.cos(F),_.y=C,_.z=A*Math.sin(F),y.push(_.x,_.y,_.z),f.copy(_).normalize(),T.push(f.x,f.y,f.z),x.push(H+m,1-P),b.push(c++)}d.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let P=d[u][b+1],S=d[u][b],C=d[u+1][b],A=d[u+1][b+1];(u!==0||a>0)&&g.push(P,S,A),(u!==n-1||l<Math.PI)&&g.push(S,C,A)}this.setIndex(g),this.setAttribute("position",new gt(y,3)),this.setAttribute("normal",new gt(T,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends gn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],_=[],f=new O,g=new O,y=new O;for(let T=0;T<=n;T++){let x=a+T/n*o;for(let u=0;u<=s;u++){let b=u/s*r;g.x=(e+t*Math.cos(x))*Math.cos(b),g.y=(e+t*Math.cos(x))*Math.sin(b),g.z=t*Math.sin(x),c.push(g.x,g.y,g.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),y.subVectors(g,f).normalize(),d.push(y.x,y.y,y.z),_.push(u/s),_.push(T/n)}}for(let T=1;T<=n;T++)for(let x=1;x<=s;x++){let u=(s+1)*T+x-1,b=(s+1)*(T-1)+x-1,P=(s+1)*(T-1)+x,S=(s+1)*T+x;l.push(u,b,S),l.push(b,P,S)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pc(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let s in n)e[s]=n[s]}return e}function pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var ch={clone:Li,merge:tn},Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Fu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var js=class extends Hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=nr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ui=class extends Hn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ai=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=nr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ra=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vo:r=e,o=2*t-n;break;case Wo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vo:a=e,l=2*n-t;break;case Wo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,_=this._offsetNext,f=this._weightPrev,g=this._weightNext,y=(n-t)/(s-t),T=y*y,x=T*y,u=-f*x+2*f*T-f*y,b=(1+f)*x+(-1.5-2*f)*T+(-.5+f)*y+1,P=(-1-g)*x+(1.5+g)*T+.5*y,S=g*x-g*T;for(let C=0;C!==o;++C)r[C]=u*a[d+C]+b*a[c+C]+P*a[l+C]+S*a[_+C];return r}},la=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),_=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*d;return r}},ca=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ha=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,_=this.outTangents;if(!d||!_){let y=(n-t)/(s-t),T=1-y;for(let x=0;x!==o;++x)r[x]=a[c+x]*T+a[l+x]*y;return r}let f=o*2,g=e-1;for(let y=0;y!==o;++y){let T=a[c+y],x=a[l+y],u=g*f+y*2,b=_[u],P=_[u+1],S=e*f+y*2,C=d[S],A=d[S+1],m=zu(n,t,b,C,s);r[y]=hh(m,T,P,A,x)}return r}};function hh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function zu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),kr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break;case Ho:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;kr(this.settings)&&(mc(this.settings.inTangents,e),mc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;kr(this.settings)&&(gc(this.settings.inTangents,e),gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let _=o*n,f=_-n,g=_+n;for(let y=0;y!==n;++y){let T=t[_+y];if(T!==t[f+y]||T!==t[g+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let _=o*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[_+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Qr;var fi=class extends _n{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ns;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="color";var da=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="number";var fa=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zs=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends _n{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ns;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="vector";var Vr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_c(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_c(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _c(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ma=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,_){return c.push(d,_),this},this.removeHandler=function(d){let _=c.indexOf(d);return _!==-1&&c.splice(_,2),this},this.getHandler=function(d){for(let _=0,f=c.length;_<f;_+=2){let g=c[_],y=c[_+1];if(g.global&&(g.lastIndex=0),g.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uh=new ma,as=class{constructor(e){this.manager=e!==void 0?e:uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,ga=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Vr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let _=Xi.get(a);_===void 0&&(_=[],Xi.set(a,_)),_.push({onLoad:t,onError:s})}return a}let o=Ji("img");function l(){d(),t&&t(this);let _=Xi.get(this)||[];for(let f=0;f<_.length;f++){let g=_[f];g.onLoad&&g.onLoad(this)}Xi.delete(this),r.manager.itemEnd(e)}function c(_){d(),s&&s(_),Vr.remove(`image:${e}`);let f=Xi.get(this)||[];for(let g=0;g<f.length;g++){let y=f[g];y.onError&&y.onError(_)}Xi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var $s=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,a=new ga(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},os=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zo=new yt,xc=new O,yc=new O,_a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(xc),yc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$i||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Br=new O,zr=new Bn,Un=new O,Ks=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,Un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Br,zr,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new O,vc=new Ze,Mc=new Ze,Kt=class extends Ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,vc,Mc),t.subVectors(Mc,vc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qs=class extends Ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xo=class extends _a{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Xo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=-90,Yi=1,cs=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(qi,Yi,e,t);s.layers=this.layers,this.add(s);let r=new Kt(qi,Yi,e,t);r.layers=this.layers,this.add(r);let a=new Kt(qi,Yi,e,t);a.layers=this.layers,this.add(a);let o=new Kt(qi,Yi,e,t);o.layers=this.layers,this.add(o);let l=new Kt(qi,Yi,e,t);l.layers=this.layers,this.add(l);let c=new Kt(qi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,_=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(_,f,g),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},xa=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tl="\\[\\]\\.:\\/",Hu=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",Gu="[^"+Tl.replace("\\.","")+"]",Vu=/((?:WC+[\/:])*)/.source.replace("WC",wl),Wu=/(WCOD+)?/.source.replace("WCOD",Gu),Xu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),Yu=new RegExp("^"+Vu+Wu+Xu+qu+"$"),ju=["material","materials","bones","map"],qo=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hu,"")}static parseTrackName(e){let t=Yu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ju.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=qo;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);var Sc=new yt,er=class{constructor(e,t,n=0,s=1/0){this.ray=new zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(e,t=!0,n=[]){return Yo(e,this,n,t),n.sort(bc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yo(e[s],this,n,t);return n.sort(bc),n}};function bc(i,e){return i.distance-e.distance}function Yo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yo(r[a],e,t,!0)}}var Ll=class Ll{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ll.prototype.isMatrix2=!0;var jo=Ll;function Al(i,e,t,n){let s=Zu(n);switch(t){case fl:return i*e;case sr:return i*e/s.components*s.byteLength;case Aa:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case Ra:return i*e*2/s.components*s.byteLength;case pl:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Ca:return i*e*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case La:return Math.max(i,8)*Math.max(e,8)/2;case Na:case Ua:case Oa:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case cr:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hr:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zu(i){switch(i){case dn:case cl:return{byteLength:1,components:1};case fs:case hl:case Rn:return{byteLength:2,components:1};case Ta:case wa:return{byteLength:2,components:4};case wn:case Ea:case An:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ju(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,_=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:_}}function n(o,l,c){let d=l.array,_=l.updateRanges;if(i.bindBuffer(c,o),_.length===0)i.bufferSubData(c,0,d);else{_.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<_.length;g++){let y=_[f],T=_[g];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++f,_[f]=T)}_.length=f+1;for(let g=0,y=_.length;g<y;g++){let T=_[g];i.bufferSubData(c,T.start*d.BYTES_PER_ELEMENT,d,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qu=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sd=`#ifdef USE_AOMAP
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
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ud=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Md=`#define PI 3.141592653589793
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
} // validated`,Sd=`vec3 transformedNormal = objectNormal;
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
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,Zd=`uniform sampler2D dfgLUT;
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
}`,$d=`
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lf=`#if defined( USE_POINTS_UV )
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
#endif`,cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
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
#endif`,ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`#ifdef USE_MORPHTARGETS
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
#endif`,mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mf=`#ifdef USE_NORMALMAP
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
#endif`,Sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,If=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Of=`float getShadowMask() {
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
}`,kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qf=`uniform sampler2D t2D;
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
}`,tp=`uniform float backgroundBlurriness;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,ap=`#define DISTANCE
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
}`,op=`#define DISTANCE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,fp=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define MATCAP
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
}`,_p=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,vp=`#define PHONG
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
}`,Mp=`#define PHONG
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
}`,Sp=`#define STANDARD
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
}`,bp=`#define STANDARD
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
}`,Ep=`#define TOON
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
}`,Tp=`#define TOON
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
}`,wp=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 color;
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
}`,Pp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Ku,alphahash_pars_fragment:Qu,alphamap_fragment:ed,alphamap_pars_fragment:td,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:ad,batching_vertex:od,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:hd,iridescence_fragment:ud,bumpmap_pars_fragment:dd,clipping_planes_fragment:fd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:_d,color_pars_fragment:xd,color_pars_vertex:yd,color_vertex:vd,common:Md,defaultnormal_vertex:Sd,displacementmap_pars_vertex:bd,displacementmap_vertex:Ed,emissivemap_fragment:Td,emissivemap_pars_fragment:wd,colorspace_fragment:Ad,colorspace_pars_fragment:Rd,envmap_fragment:Cd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Id,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Vd,envmap_vertex:Dd,fog_vertex:Nd,fog_pars_vertex:Ud,fog_fragment:Fd,fog_pars_fragment:Od,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Bd,lights_lambert_fragment:zd,lights_lambert_pars_fragment:Hd,lights_pars_begin:Gd,lights_toon_fragment:Wd,lights_toon_pars_fragment:Xd,lights_phong_fragment:qd,lights_phong_pars_fragment:Yd,lights_physical_fragment:jd,lights_physical_pars_fragment:Zd,lights_fragment_begin:$d,lights_fragment_maps:Jd,lights_fragment_end:Kd,lightprobes_pars_fragment:Qd,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:tf,logdepthbuf_pars_vertex:nf,logdepthbuf_vertex:sf,map_fragment:rf,map_pars_fragment:af,map_particle_fragment:of,map_particle_pars_fragment:lf,metalnessmap_fragment:cf,metalnessmap_pars_fragment:hf,morphinstance_vertex:uf,morphcolor_vertex:df,morphnormal_vertex:ff,morphtarget_pars_vertex:pf,morphtarget_vertex:mf,normal_fragment_begin:gf,normal_fragment_maps:_f,normal_pars_fragment:xf,normal_pars_vertex:yf,normal_vertex:vf,normalmap_pars_fragment:Mf,clearcoat_normal_fragment_begin:Sf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:Ef,iridescence_pars_fragment:Tf,opaque_fragment:wf,packing:Af,premultiplied_alpha_fragment:Rf,project_vertex:Cf,dithering_fragment:Pf,dithering_pars_fragment:If,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:Df,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Uf,shadowmap_vertex:Ff,shadowmask_pars_fragment:Of,skinbase_vertex:kf,skinning_pars_vertex:Bf,skinning_vertex:zf,skinnormal_vertex:Hf,specularmap_fragment:Gf,specularmap_pars_fragment:Vf,tonemapping_fragment:Wf,tonemapping_pars_fragment:Xf,transmission_fragment:qf,transmission_pars_fragment:Yf,uv_pars_fragment:jf,uv_pars_vertex:Zf,uv_vertex:$f,worldpos_vertex:Jf,background_vert:Kf,background_frag:Qf,backgroundCube_vert:ep,backgroundCube_frag:tp,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distance_vert:ap,distance_frag:op,equirect_vert:lp,equirect_frag:cp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:dp,meshbasic_frag:fp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:_p,meshnormal_vert:xp,meshnormal_frag:yp,meshphong_vert:vp,meshphong_frag:Mp,meshphysical_vert:Sp,meshphysical_frag:bp,meshtoon_vert:Ep,meshtoon_frag:Tp,points_vert:wp,points_frag:Ap,shadow_vert:Rp,shadow_frag:Cp,sprite_vert:Pp,sprite_frag:Ip},Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xn={basic:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:tn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:tn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:tn([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:tn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:tn([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:tn([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:tn([Te.common,Te.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:tn([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Xn.physical={uniforms:tn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ao={r:0,b:0,g:0},Lp=new yt,Nh=new $e;Nh.set(-1,0,0,0,1,0,0,0,1);function Dp(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,l,c,d=null,_=0,f=null;function g(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){let S=b.backgroundBlurriness>0;P=e.get(P,S)}return P}function y(b){let P=!1,S=g(b);S===null?x(a,o):S&&S.isColor&&(x(S,1),P=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(b,P){let S=g(P);S&&S.isCubeTexture?(c===void 0&&(c=new At(new an(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Li(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(P.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nh),c.material.toneMapped=st.getTransfer(S.colorSpace)!==ut,(d!==S||_!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,_=S.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new At(new qt(2,2),new Gn({name:"BackgroundMaterial",uniforms:Li(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=st.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||_!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,_=S.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,P){b.getRGB(ao,El(i)),t.buffers.color.setClear(ao.r,ao.g,ao.b,P,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,P=1){a.set(b),o=P,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:y,addToRenderList:T,dispose:u}}function Np(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(B,V,J,D,Z){let ee=!1,j=_(B,D,J,V);r!==j&&(r=j,c(r.object)),ee=g(B,D,J,Z),ee&&y(B,D,J,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,S(B,V,J,D),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function d(B){return i.deleteVertexArray(B)}function _(B,V,J,D){let Z=D.wireframe===!0,ee=n[V.id];ee===void 0&&(ee={},n[V.id]=ee);let j=B.isInstancedMesh===!0?B.id:0,he=ee[j];he===void 0&&(he={},ee[j]=he);let K=he[J.id];K===void 0&&(K={},he[J.id]=K);let ae=K[Z];return ae===void 0&&(ae=f(l()),K[Z]=ae),ae}function f(B){let V=[],J=[],D=[];for(let Z=0;Z<t;Z++)V[Z]=0,J[Z]=0,D[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:D,object:B,attributes:{},index:null}}function g(B,V,J,D){let Z=r.attributes,ee=V.attributes,j=0,he=J.getAttributes();for(let K in he)if(he[K].location>=0){let le=Z[K],Pe=ee[K];if(Pe===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Pe=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Pe=B.instanceColor)),le===void 0||le.attribute!==Pe||Pe&&le.data!==Pe.data)return!0;j++}return r.attributesNum!==j||r.index!==D}function y(B,V,J,D){let Z={},ee=V.attributes,j=0,he=J.getAttributes();for(let K in he)if(he[K].location>=0){let le=ee[K];le===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(le=B.instanceColor));let Pe={};Pe.attribute=le,le&&le.data&&(Pe.data=le.data),Z[K]=Pe,j++}r.attributes=Z,r.attributesNum=j,r.index=D}function T(){let B=r.newAttributes;for(let V=0,J=B.length;V<J;V++)B[V]=0}function x(B){u(B,0)}function u(B,V){let J=r.newAttributes,D=r.enabledAttributes,Z=r.attributeDivisors;J[B]=1,D[B]===0&&(i.enableVertexAttribArray(B),D[B]=1),Z[B]!==V&&(i.vertexAttribDivisor(B,V),Z[B]=V)}function b(){let B=r.newAttributes,V=r.enabledAttributes;for(let J=0,D=V.length;J<D;J++)V[J]!==B[J]&&(i.disableVertexAttribArray(J),V[J]=0)}function P(B,V,J,D,Z,ee,j){j===!0?i.vertexAttribIPointer(B,V,J,Z,ee):i.vertexAttribPointer(B,V,J,D,Z,ee)}function S(B,V,J,D){T();let Z=D.attributes,ee=J.getAttributes(),j=V.defaultAttributeValues;for(let he in ee){let K=ee[he];if(K.location>=0){let ae=Z[he];if(ae===void 0&&(he==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),he==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor)),ae!==void 0){let le=ae.normalized,Pe=ae.itemSize,je=e.get(ae);if(je===void 0)continue;let ie=je.buffer,be=je.type,Ie=je.bytesPerElement,we=be===i.INT||be===i.UNSIGNED_INT||ae.gpuType===Ea;if(ae.isInterleavedBufferAttribute){let Ee=ae.data,Ve=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Mt=ae.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)u(K.location+ze,Ee.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ze=0;ze<K.locationSize;ze++)x(K.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ze=0;ze<K.locationSize;ze++)P(K.location+ze,Pe/K.locationSize,be,le,Ve*Ie,(Mt+Pe/K.locationSize*ze)*Ie,we)}else{if(ae.isInstancedBufferAttribute){for(let Ee=0;Ee<K.locationSize;Ee++)u(K.location+Ee,ae.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ee=0;Ee<K.locationSize;Ee++)x(K.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<K.locationSize;Ee++)P(K.location+Ee,Pe/K.locationSize,be,le,Pe*Ie,Pe/K.locationSize*Ee*Ie,we)}}else if(j!==void 0){let le=j[he];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(K.location,le);break;case 3:i.vertexAttrib3fv(K.location,le);break;case 4:i.vertexAttrib4fv(K.location,le);break;default:i.vertexAttrib1fv(K.location,le)}}}}b()}function C(){H();for(let B in n){let V=n[B];for(let J in V){let D=V[J];for(let Z in D){let ee=D[Z];for(let j in ee)d(ee[j].object),delete ee[j];delete D[Z]}}delete n[B]}}function A(B){if(n[B.id]===void 0)return;let V=n[B.id];for(let J in V){let D=V[J];for(let Z in D){let ee=D[Z];for(let j in ee)d(ee[j].object),delete ee[j];delete D[Z]}}delete n[B.id]}function m(B){for(let V in n){let J=n[V];for(let D in J){let Z=J[D];if(Z[B.id]===void 0)continue;let ee=Z[B.id];for(let j in ee)d(ee[j].object),delete ee[j];delete Z[B.id]}}}function w(B){for(let V in n){let J=n[V],D=B.isInstancedMesh===!0?B.id:0,Z=J[D];if(Z!==void 0){for(let ee in Z){let j=Z[ee];for(let he in j)d(j[he].object),delete j[he];delete Z[ee]}delete J[D],Object.keys(J).length===0&&delete n[V]}}}function H(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:F,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:x,disableUnusedAttributes:b}}function Up(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Cn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==dn&&m!==An&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(We("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:x,maxAttributes:u,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:S,maxSamples:C,samples:A}}function Op(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(_,f){let g=_.length!==0||f||n!==0||s;return s=f,n=_.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,f){t=d(_,f,0)},this.setState=function(_,f,g){let y=_.clippingPlanes,T=_.clipIntersection,x=_.clipShadows,u=i.get(_);if(!s||y===null||y.length===0||r&&!x)r?d(null):c();else{let b=r?0:n,P=b*4,S=u.clippingState||null;l.value=S,S=d(y,f,P,g);for(let C=0;C!==P;++C)S[C]=t[C];u.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(_,f,g,y){let T=_!==null?_.length:0,x=null;if(T!==0){if(x=l.value,y!==!0||x===null){let u=g+T*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<u)&&(x=new Float32Array(u));for(let P=0,S=g;P!==T;++P,S+=4)a.copy(_[P]).applyMatrix4(b,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var fr=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ri});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=nn),new cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dh=256,kp=3,Bp=20,Uh=256,Fh=16,zp=3,Hp=new O,Gp=new He,lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cs(1,10,null),this._boxMesh=new At(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let _=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(Gp));let x=new cs(n,s,d);return x.position.copy(o),x.update(l,e),l.autoClear=_,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=y,e.background=T,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dh,Ml(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===ds?this._setSize(e.image.length===0?dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fh(e,!1,!1),n=Math.log2(e)-kp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Pi||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ph()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vp(),this._integrationMaterial=Wp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zp)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Uh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function fh(i,e,t){return new fr(i,{minFilter:ei,generateMipmaps:e,type:Rn,colorSpace:Us,depthBuffer:t})}function pr(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:jt,blending:Ri,depthTest:!1,depthWrite:!1})}function Vp(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Wp(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fh}},`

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
	`)}function Xp(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bp}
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
	`)}function ph(){return pr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mh(){return pr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Ma||g===Sa)if(e.has(f)){let y=e.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let T=new fr(y.height);return T.fromEquirectangularTexture(i,f),e.set(f,T),f.addEventListener("dispose",c),o(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,y=g===Ma||g===Sa,T=g===Pi||g===ds;if(y||T){let x=t.get(f),u=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new lo(i)),x=y?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return y&&b&&b.height>0||T&&b&&l(b)?(n===null&&(n=new lo(i)),x=y?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,g){return g===Ma?f.mapping=Pi:g===Sa&&(f.mapping=ds),f}function l(f){let g=0,y=6;for(let T=0;T<y;T++)f[T]!==void 0&&g++;return g===y}function c(f){let g=f.target;g.removeEventListener("dispose",c);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function d(f){let g=f.target;g.removeEventListener("dispose",d);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function Yp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function jp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let x in y.attributes)e.remove(y.attributes[x]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(e.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function d(y){let T=y.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function _(y){let T=y.index,x=y.attributes.position,u=0;if(x===void 0)return;let b=T!==null?T.array.length:x.array.length/3-1,P=x.count>=65535?Bs:ks,S=new P(Math.ceil(b/3)*6,1),C=S.array;if(T!==null){let m=T.array;u=T.version;for(let w=0,H=0;w<b;w+=3){let F=m[w+0],B=m[w+1],V=m[w+2];C[H++]=F,C[H++]=B,C[H++]=B,C[H++]=V,C[H++]=V,C[H++]=F}}else{u=x.version;for(let m=0,w=0;m<b;m+=3){let H=m+0,F=m+1,B=m+2;C[w++]=H,C[w++]=F,C[w++]=F,C[w++]=B,C[w++]=B,C[w++]=H}}S.version=u;let A=r.get(y);A&&e.remove(A),r.set(y,S)}function f(y){let T=r.get(y);if(T){let x=y.index;x!==null&&T.version<x.version&&_(y)}else _(y);return r.get(y)}function g(){for(let y in s){let T=s[y].deref();T!==void 0&&l(T)}}return{get:c,update:d,getWireframeAttribute:f,dispose:g}}function Zp(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function l(_,f){i.drawElements(n,f,r,_*a),t.update(f,n,1)}function c(_,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,_*a,g),t.update(f,n,g))}function d(_,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,_,0,g);let T=0;for(let x=0;x<g;x++)T+=f[x];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function $p(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jp(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==_){let H=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],P=0;g===!0&&(P=1),y===!0&&(P=2),T===!0&&(P=3);let S=o.attributes.position.count*P,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*C*4*_),m=new Os(A,S,C,_);m.type=An,m.needsUpdate=!0;let w=P*4;for(let F=0;F<_;F++){let B=x[F],V=u[F],J=b[F],D=S*C*4*F;for(let Z=0;Z<B.count;Z++){let ee=Z*w;g===!0&&(s.fromBufferAttribute(B,Z),A[D+ee+0]=s.x,A[D+ee+1]=s.y,A[D+ee+2]=s.z,A[D+ee+3]=0),y===!0&&(s.fromBufferAttribute(V,Z),A[D+ee+4]=s.x,A[D+ee+5]=s.y,A[D+ee+6]=s.z,A[D+ee+7]=0),T===!0&&(s.fromBufferAttribute(J,Z),A[D+ee+8]=s.x,A[D+ee+9]=s.y,A[D+ee+10]=s.z,A[D+ee+11]=J.itemSize===4?s.w:1)}}f={count:_,texture:m,size:new Ze(S,C)},n.set(o,f),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let T=0;T<c.length;T++)g+=c[T];let y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Kp(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,_=c.geometry,f=e.get(c,_);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Qp={[tl]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function em(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new gn;d.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new gt([0,2,0,0,2,0],2));let _=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new At(d,_),g=new Qs(-1,1,1,-1,0,1),y=null,T=null,x=!1,u,b=null,P=[],S=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),l!==null&&l.setSize(C,A);for(let m=0;m<P.length;m++){let w=P[m];w.setSize&&w.setSize(C,A)}},this.setEffects=function(C){P=C,S=P.length>0&&P[0].isRenderPass===!0;let A=a.width,m=a.height;P.length>0&&o===null&&(o=new sn(A,m,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(A,m,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&P.some(H=>H.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Qn(A,m),r===!0&&(c.format=ti,c.type=Ii)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let H=0;H<P.length;H++){let F=P[H];F.setSize&&F.setSize(A,m),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(C,A){if(x||C.toneMapping===Vn&&P.length===0)return!1;if(b=A,A!==null){let m=A.width,w=A.height;(a.width!==m||a.height!==w)&&this.setSize(m,w)}return S===!1&&C.setRenderTarget(a),u=C.toneMapping,C.toneMapping=Vn,!0},this.hasRenderPass=function(){return S},this.end=function(C,A){C.toneMapping=u,x=!0;let m=a,w=o;for(let H=0;H<P.length;H++){let F=P[H];F.enabled!==!1&&(F.render(C,w,m,A),F.needsSwap!==!1&&(m=w,w=w===o?l:o))}if(y!==C.outputColorSpace||T!==C.toneMapping){y=C.outputColorSpace,T=C.toneMapping,_.defines={},st.getTransfer(y)===ut&&(_.defines.SRGB_TRANSFER="");let H=Qp[T];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=m.texture,C.setRenderTarget(b),C.render(f,g),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),_.dispose()}}var Oh=new Qt,kh=new Qn(1,1),Bh=new Vs(1),zh=new Os,Hh=new na,Gh=new Hs,gh=[],_h=[],xh=new Float32Array(16),yh=new Float32Array(9),vh=new Float32Array(4);function _s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),kt(t,n)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),kt(t,n)}}function om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),kt(t,n)}}function lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function uo(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uo(kh):r=Oh,t.setTexture2D(e||r,s)}function _m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hh,s)}function xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uo(Bh):r=Gh,t.setTextureCube(e||r,s)}function ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zh,s)}function vm(i){switch(i){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return ym}}function Mm(i,e){i.uniform1fv(this.addr,e)}function Sm(i,e){let t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function bm(i,e){let t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function Em(i,e){let t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function Tm(i,e){let t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wm(i,e){let t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Am(i,e){let t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rm(i,e){i.uniform1iv(this.addr,e)}function Cm(i,e){i.uniform2iv(this.addr,e)}function Pm(i,e){i.uniform3iv(this.addr,e)}function Im(i,e){i.uniform4iv(this.addr,e)}function Lm(i,e){i.uniform1uiv(this.addr,e)}function Dm(i,e){i.uniform2uiv(this.addr,e)}function Nm(i,e){i.uniform3uiv(this.addr,e)}function Um(i,e){i.uniform4uiv(this.addr,e)}function Fm(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uo(kh):a=Oh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Om(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hh,r[a])}function km(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uo(Bh):a=Gh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Bm(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zh,r[a])}function zm(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return Em;case 35674:return Tm;case 35675:return wm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Bm}}var Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}},Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zm(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function Mh(i,e){i.seq.push(e),i.map[e.id]=e}function Hm(i,e,t){let n=i.name,s=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),a=Dl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mh(t,c===void 0?new Ul(o,i,e):new Fl(o,i,e));break}else{let _=t.map[o];_===void 0&&(_=new Ol(o),Mh(t,_)),t=_}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gm=37297,Vm=0;function Wm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bh=new $e;function Xm(i){st._getMatrix(bh,st.workingColorSpace,i);let e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wm(i.getShaderSource(e),o)}else return r}function qm(i,e){let t=Xm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ym={[tl]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[sl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function jm(i,e){let t=Ym[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oo=new O;function Zm(){st.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function Jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Km(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function dr(i){return i!==""}function Th(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(Qm,eg)}function eg(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ig={[tr]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function sg(i){return ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rg={[ds]:"ENVMAP_MODE_REFRACTION"};function ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var og={[nr]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[Xc]:"ENVMAP_BLENDING_ADD"};function lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":og[i.combine]||"ENVMAP_BLENDING_NONE"}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=ag(t),_=lg(t),f=$m(t),g=Jm(r),y=s.createProgram(),T,x,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(dr).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(dr).join(`
`),x.length>0&&(x+=`
`)):(T=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),x=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Vn?jm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,qm("linearToOutputTexel",t.outputColorSpace),Zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dr).join(`
`)),a=kl(a),a=Th(a,t),a=wh(a,t),o=kl(o),o=Th(o,t),o=wh(o,t),a=Ah(a),o=Ah(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=u+T+a,P=u+x+o,S=Sh(s,s.VERTEX_SHADER,b),C=Sh(s,s.FRAGMENT_SHADER,P);s.attachShader(y,S),s.attachShader(y,C),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(F){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(S)||"",J=s.getShaderInfoLog(C)||"",D=B.trim(),Z=V.trim(),ee=J.trim(),j=!0,he=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,C);else{let K=Eh(s,S,"vertex"),ae=Eh(s,C,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+K+`
`+ae)}else D!==""?We("WebGLProgram: Program Info Log:",D):(Z===""||ee==="")&&(he=!1);he&&(F.diagnostics={runnable:j,programLog:D,vertexShader:{log:Z,prefix:T},fragmentShader:{log:ee,prefix:x}})}s.deleteShader(S),s.deleteShader(C),m=new gs(s,y),w=Km(s,y)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(y,Gm)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=C,this}var hg=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zl(e),t.set(e,n)),n}},zl=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function ug(i){return i===gi||i===cr||i===hr}function dg(i,e,t,n,s,r){let a=new ts,o=new Bl,l=new Set,c=[],d=new Map,_=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,w,H,F,B,V){let J=F.fog,D=B.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?F.environment:null,ee=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,j=e.get(m.envMap||Z,ee),he=f[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&We("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let ae=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=ae!==void 0?ae.length:0,Pe=0;D.morphAttributes.position!==void 0&&(Pe=1),D.morphAttributes.normal!==void 0&&(Pe=2),D.morphAttributes.color!==void 0&&(Pe=3);let je,ie,be,Ie;if(he){let Se=Xn[he];je=Se.vertexShader,ie=Se.fragmentShader}else{je=m.vertexShader,ie=m.fragmentShader;let Se=o.getVertexShaderStage(m),ct=o.getFragmentShaderStage(m);o.update(m,Se,ct),be=Se.id,Ie=ct.id}let we=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ve=B.isInstancedMesh===!0,Mt=B.isBatchedMesh===!0,ze=!!m.map,ot=!!m.matcap,ht=!!j,Je=ht&&j.isPMREMTexture===!0,Tt=!!m.aoMap,St=!!m.lightMap,pt=!!m.bumpMap&&m.wireframe===!1,Re=!!m.normalMap,on=!!m.displacementMap,Ct=!!m.emissiveMap,Gt=!!m.metalnessMap,ln=!!m.roughnessMap,Zt=m.anisotropy>0,k=m.clearcoat>0,cn=m.diffuseRoughness>0,U=m.dispersion>0,dt=m.retroreflectivity>0,ge=m.iridescence>0,lt=m.sheen>0,Fe=m.transmission>0,Xe=Zt&&!!m.anisotropyMap,R=k&&!!m.clearcoatMap,v=k&&!!m.clearcoatNormalMap,X=k&&!!m.clearcoatRoughnessMap,ce=cn&&!!m.diffuseRoughnessMap,se=ge&&!!m.iridescenceMap,fe=ge&&!!m.iridescenceThicknessMap,de=lt&&!!m.sheenColorMap,Q=lt&&!!m.sheenRoughnessMap,te=!!m.specularMap,xe=!!m.specularColorMap,I=!!m.specularIntensityMap,ne=Fe&&!!m.transmissionMap,$=Fe&&!!m.thicknessMap,_e=!!m.gradientMap,pe=!!m.alphaMap,me=m.alphaTest>0,Oe=!!m.alphaHash,Ue=!!m.extensions,ue=Vn;m.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ke=Je?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Be={shaderID:he,shaderType:m.type,shaderName:m.name,vertexShader:je,fragmentShader:ie,defines:m.defines,customVertexShaderID:be,customFragmentShaderID:Ie,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:Mt,batchingColor:Mt&&B._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&B.instanceColor!==null,instancingMorph:Ve&&B.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:ot,envMap:ht,envMapMode:ht&&j.mapping,envMapPMREM:Je,envMapMaxLod:Je?ke.length-1:null,envMapSize:Je?ke[0].width:null,aoMap:Tt,lightMap:St,bumpMap:pt,normalMap:Re,displacementMap:on,emissiveMap:Ct,normalMapObjectSpace:Re&&m.normalMapType===jc,normalMapTangentSpace:Re&&m.normalMapType===ps,packedNormalMap:Re&&m.normalMapType===ps&&ug(m.normalMap.format),metalnessMap:Gt,roughnessMap:ln,anisotropy:Zt,anisotropyMap:Xe,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:cn,diffuseRoughnessMap:ce,dispersion:U,retroreflection:dt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:lt,sheenColorMap:de,sheenRoughnessMap:Q,specularMap:te,specularColorMap:xe,specularIntensityMap:I,transmission:Fe,transmissionMap:ne,thicknessMap:$,gradientMap:_e,opaque:m.transparent===!1&&m.blending===us&&m.alphaToCoverage===!1,alphaMap:pe,alphaTest:me,alphaHash:Oe,combine:m.combine,mapUv:ze&&g(m.map.channel),aoMapUv:Tt&&g(m.aoMap.channel),lightMapUv:St&&g(m.lightMap.channel),bumpMapUv:pt&&g(m.bumpMap.channel),normalMapUv:Re&&g(m.normalMap.channel),displacementMapUv:on&&g(m.displacementMap.channel),emissiveMapUv:Ct&&g(m.emissiveMap.channel),metalnessMapUv:Gt&&g(m.metalnessMap.channel),roughnessMapUv:ln&&g(m.roughnessMap.channel),anisotropyMapUv:Xe&&g(m.anisotropyMap.channel),clearcoatMapUv:R&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(m.sheenRoughnessMap.channel),specularMapUv:te&&g(m.specularMap.channel),specularColorMapUv:xe&&g(m.specularColorMap.channel),specularIntensityMapUv:I&&g(m.specularIntensityMap.channel),transmissionMapUv:ne&&g(m.transmissionMap.channel),thicknessMapUv:$&&g(m.thicknessMap.channel),alphaMapUv:pe&&g(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||Zt),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(ze||pe),fog:!!J,useFog:m.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Re===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&st.getTransfer(m.map.colorSpace)===ut,decodeVideoTextureEmissive:Ct&&m.emissiveMap.isVideoTexture===!0&&st.getTransfer(m.emissiveMap.colorSpace)===ut,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ht,flipSided:m.side===jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ue&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&m.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function T(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let H in m.defines)w.push(H),w.push(m.defines[H]);return m.isRawShaderMaterial===!1&&(x(w,m),u(w,m),w.push(i.outputColorSpace)),w.push(m.customProgramCacheKey),w.join()}function x(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbes),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function u(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let w=f[m.type],H;if(w){let F=Xn[w];H=ch.clone(F.uniforms)}else H=m.uniforms;return H}function P(m,w){let H=d.get(w);return H!==void 0?++H.usedTimes:(H=new cg(i,w,m,s),c.push(H),d.set(w,H)),H}function S(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:b,acquireProgram:P,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:A}}function fg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ph(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,y,T,x,u){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:g,material:y,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:x,group:u},i[e]=b):(b.id=f.id,b.object=f,b.geometry=g,b.material=y,b.materialVariant=a(f),b.groupOrder=T,b.renderOrder=f.renderOrder,b.z=x,b.group=u),e++,b}function l(f,g,y,T,x,u,b){b.reversedDepth===!0&&(x=-x);let P=o(f,g,y,T,x,u);y.transmission>0?n.push(P):y.transparent===!0?s.push(P):t.push(P)}function c(f,g,y,T,x,u){let b=o(f,g,y,T,x,u);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):t.unshift(b)}function d(f,g){t.length>1&&t.sort(f||pg),n.length>1&&n.sort(g||Ch),s.length>1&&s.sort(g||Ch)}function _(){for(let f=e,g=i.length;f<g;f++){let y=i[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:_,sort:d}}function mg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ph,i.set(n,[a])):s>=r.length?(a=new Ph,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new He};break;case"SpotLight":t={position:new O,direction:new O,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function _g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vg(i){let e=new gg,t=_g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new yt,a=new yt;function o(c){let d=0,_=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let g=0,y=0,T=0,x=0,u=0,b=0,P=0,S=0,C=0,A=0,m=0,w=0,H=0,F=0;c.sort(yg);for(let V=0,J=c.length;V<J;V++){let D=c[V],Z=D.color,ee=D.intensity,j=D.distance,he=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?he=D.shadow.map.texture:he=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=Z.r*ee,_+=Z.g*ee,f+=Z.b*ee;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],ee);F++}else if(D.isSunLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ae=D.shadow,le=t.get(D);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[y]=le,n.sunShadowMap[y]=he;let Pe=ae.getViewportCount();for(let je=0;je<Pe;je++)n.sunShadowMatrix[T+je]=ae.getMatrix(je),n.sunShadowCascade[T+je]=ae._cascadeData[je];T+=Pe,y++}n.sun[g]=K,g++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ae=D.shadow,le=t.get(D);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,n.directionalShadow[x]=le,n.directionalShadowMap[x]=he,n.directionalShadowMatrix[x]=D.shadow.matrix,C++}n.directional[x]=K,x++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(Z).multiplyScalar(ee),K.distance=j,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[b]=K;let ae=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,ae.updateMatrices(D),D.castShadow&&H++),n.spotLightMatrix[b]=ae.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,n.spotShadow[b]=le,n.spotShadowMap[b]=he,m++}b++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(Z).multiplyScalar(ee),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[P]=K,P++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let ae=D.shadow,le=t.get(D);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,le.shadowCameraNear=ae.camera.near,le.shadowCameraFar=ae.camera.far,n.pointShadow[u]=le,n.pointShadowMap[u]=he,n.pointShadowMatrix[u]=D.shadow.matrix,A++}n.point[u]=K,u++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(ee),K.groundColor.copy(D.groundColor).multiplyScalar(ee),n.hemi[S]=K,S++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=_,n.ambient[2]=f;let B=n.hash;(B.sunLength!==g||B.directionalLength!==x||B.pointLength!==u||B.spotLength!==b||B.rectAreaLength!==P||B.hemiLength!==S||B.numSunShadows!==y||B.numDirectionalShadows!==C||B.numPointShadows!==A||B.numSpotShadows!==m||B.numSpotMaps!==w||B.numLightProbes!==F)&&(n.sun.length=g,n.directional.length=x,n.spot.length=b,n.rectArea.length=P,n.point.length=u,n.hemi.length=S,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-H,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=F,B.sunLength=g,B.directionalLength=x,B.pointLength=u,B.spotLength=b,B.rectAreaLength=P,B.hemiLength=S,B.numSunShadows=y,B.numDirectionalShadows=C,B.numPointShadows=A,B.numSpotShadows=m,B.numSpotMaps=w,B.numLightProbes=F,n.version=xg++)}function l(c,d){let _=0,f=0,g=0,y=0,T=0,x=0,u=d.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let S=c[b];if(S.isSunLight){let C=n.sun[_];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(u),_++}else if(S.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),f++}else if(S.isSpotLight){let C=n.spot[y];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),y++}else if(S.isRectAreaLight){let C=n.rectArea[T];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),T++}else if(S.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),g++}else if(S.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(u),x++}}}return{setup:o,setupView:l,state:n}}function Ih(i){let e=new vg(i),t=[],n=[],s=[];function r(_){d.camera=_,t.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):t.push(_)}function o(_){n.push(_)}function l(){e.setup(t),s.sort((_,f)=>_.priority-f.priority||_.id-f.id)}function c(_){e.setupView(t,_)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ih(i),e.set(s,[o])):r>=a.length?(o=new Ih(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,Eg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Tg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Lh=new yt,ur=new O,Nl=new O;function wg(i,e,t){let n=new hi,s=new Ze,r=new Ze,a=new Et,o=new ra,l=new aa,c={},d=t.maxTextureSize,_={[mi]:jt,[jt]:mi,[Ht]:Ht},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new gn;y.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new At(y,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let u=this.type;this.render=function(A,m,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===va&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let H=i.getRenderTarget(),F=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ri),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=u!==this.type;J&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Z=>Z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Z=A.length;D<Z;D++){let ee=A[D],j=ee.shadow;if(j===void 0){We("WebGLShadowMap:",ee,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let he=j.getFrameExtents();s.multiply(he),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/he.x),s.x=r.x*he.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/he.y),s.y=r.y*he.y,j.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||J===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===hs){if(ee.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new sn(s.x,s.y,{format:gi,type:Rn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),j.map.texture.name=ee.name+".shadowMap",j.map.depthTexture=new Qn(s.x,s.y,An),j.map.depthTexture.name=ee.name+".shadowMapDepth",j.map.depthTexture.format=Kn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ut,j.map.depthTexture.magFilter=Ut}else ee.isPointLight?(j.map=new fr(s.x),j.map.depthTexture=new Vs(s.x,wn)):(j.map=new sn(s.x,s.y),j.map.depthTexture=new Qn(s.x,s.y,wn)),j.map.depthTexture.name=ee.name+".shadowMap",j.map.depthTexture.format=Kn,this.type===tr?(j.map.depthTexture.compareFunction=K?gl:ml,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ut,j.map.depthTexture.magFilter=Ut);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ae=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ee.isPointLight!==!0&&j.updateMatrices(ee,w);let le=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let Pe=0;Pe<ae;Pe++){let je=j.getCamera(Pe);if(ee.isPointLight){let ie=j.camera,be=j.matrix,Ie=ee.distance||ie.far;Ie!==ie.far&&(ie.far=Ie,ie.updateProjectionMatrix()),ur.setFromMatrixPosition(ee.matrixWorld),ie.position.copy(ur),Nl.copy(ie.position),Nl.add(Eg[Pe]),ie.up.copy(Tg[Pe]),ie.lookAt(Nl),ie.updateMatrixWorld(),be.makeTranslation(-ur.x,-ur.y,-ur.z),Lh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Lh,ie.coordinateSystem,ie.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(j.map),i.clear());let ie=j.getViewport(Pe);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),V.viewport(a)}n=j.getFrustum(Pe),S(m,w,je,ee,le,this.type)}j.isPointLightShadow!==!0&&this.type===hs&&b(j,w),j.needsUpdate=!1}u=this.type,x.needsUpdate=!1,i.setRenderTarget(H,F,B)};function b(A,m){let w=e.update(T);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new sn(s.x,s.y,{format:gi,type:Rn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,w,f,T,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,w,g,T,null)}function P(A,m,w,H){let F=null,B=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)F=B;else if(F=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=F.uuid,J=m.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let Z=D[J];Z===void 0&&(Z=F.clone(),D[J]=Z,m.addEventListener("dispose",C)),F=Z}if(F.visible=m.visible,F.wireframe=m.wireframe,H===hs?F.side=m.shadowSide!==null?m.shadowSide:m.side:F.side=m.shadowSide!==null?m.shadowSide:_[m.side],F.alphaMap=m.alphaMap,F.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,F.map=m.map,F.clipShadows=m.clipShadows,F.clippingPlanes=m.clippingPlanes,F.clipIntersection=m.clipIntersection,F.displacementMap=m.displacementMap,F.displacementScale=m.displacementScale,F.displacementBias=m.displacementBias,F.wireframeLinewidth=m.wireframeLinewidth,F.linewidth=m.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let V=i.properties.get(F);V.light=w}return F}function S(A,m,w,H,F,B){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===hs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let D=e.update(A),Z=A.material;if(Array.isArray(Z)){let ee=D.groups;for(let j=0,he=ee.length;j<he;j++){let K=ee[j],ae=Z[K.materialIndex];if(ae&&ae.visible){let le=P(A,ae,H,B);A.onBeforeShadow(i,A,m,w,D,le,K),i.renderBufferDirect(w,null,D,le,A,K),A.onAfterShadow(i,A,m,w,D,le,K)}}}else if(Z.visible){let ee=P(A,Z,H,B);A.onBeforeShadow(i,A,m,w,D,ee,null),i.renderBufferDirect(w,null,D,ee,A,null),A.onAfterShadow(i,A,m,w,D,ee,null)}}let J=A.children;for(let D=0,Z=J.length;D<Z;D++)S(J[D],m,w,H,F,B)}function C(A){A.target.removeEventListener("dispose",C);for(let w in c){let H=c[w],F=A.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function Ag(i,e){function t(){let I=!1,ne=new Et,$=null,_e=new Et(0,0,0,0);return{setMask:function(pe){$!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),$=pe)},setLocked:function(pe){I=pe},setClear:function(pe,me,Oe,Ue,ue){ue===!0&&(pe*=Ue,me*=Ue,Oe*=Ue),ne.set(pe,me,Oe,Ue),_e.equals(ne)===!1&&(i.clearColor(pe,me,Oe,Ue),_e.copy(ne))},reset:function(){I=!1,$=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,ne=!1,$=null,_e=null,pe=null;return{setReversed:function(me){if(ne!==me){let Oe=e.get("EXT_clip_control");me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ne=me;let Ue=pe;pe=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function(me){me?Ee(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(me){$!==me&&!I&&(i.depthMask(me),$=me)},setFunc:function(me){if(ne&&(me=rh[me]),_e!==me){switch(me){case Wr:i.depthFunc(i.NEVER);break;case Xr:i.depthFunc(i.ALWAYS);break;case qr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Yr:i.depthFunc(i.EQUAL);break;case jr:i.depthFunc(i.GEQUAL);break;case Zr:i.depthFunc(i.GREATER);break;case $r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=me}},setLocked:function(me){I=me},setClear:function(me){pe!==me&&(pe=me,ne&&(me=1-me),i.clearDepth(me))},reset:function(){I=!1,$=null,_e=null,pe=null,ne=!1}}}function s(){let I=!1,ne=null,$=null,_e=null,pe=null,me=null,Oe=null,Ue=null,ue=null;return{setTest:function(ke){I||(ke?Ee(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(ke){ne!==ke&&!I&&(i.stencilMask(ke),ne=ke)},setFunc:function(ke,Be,Se){($!==ke||_e!==Be||pe!==Se)&&(i.stencilFunc(ke,Be,Se),$=ke,_e=Be,pe=Se)},setOp:function(ke,Be,Se){(me!==ke||Oe!==Be||Ue!==Se)&&(i.stencilOp(ke,Be,Se),me=ke,Oe=Be,Ue=Se)},setLocked:function(ke){I=ke},setClear:function(ke){ue!==ke&&(i.clearStencil(ke),ue=ke)},reset:function(){I=!1,ne=null,$=null,_e=null,pe=null,me=null,Oe=null,Ue=null,ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},_={},f={},g=new WeakMap,y=[],T=null,x=!1,u=null,b=null,P=null,S=null,C=null,A=null,m=null,w=new He(0,0,0),H=0,F=!1,B=null,V=null,J=null,D=null,Z=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,he=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=he>=1):K.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=he>=2);let ae=null,le={},Pe=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ie=new Et().fromArray(Pe),be=new Et().fromArray(je);function Ie(I,ne,$,_e){let pe=new Uint8Array(4),me=i.createTexture();i.bindTexture(I,me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<$;Oe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ne+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return me}let we={};we[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc(Zi),pt(!1),Re(Zo),Ee(i.CULL_FACE),Tt(Ri);function Ee(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Ve(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function Mt(I,ne){return f[I]!==ne?(i.bindFramebuffer(I,ne),f[I]=ne,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ze(I,ne){let $=y,_e=!1;if(I){$=g.get(ne),$===void 0&&($=[],g.set(ne,$));let pe=I.textures;if($.length!==pe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Oe=pe.length;me<Oe;me++)$[me]=i.COLOR_ATTACHMENT0+me;$.length=pe.length,_e=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,_e=!0);_e&&i.drawBuffers($)}function ot(I){return T!==I?(i.useProgram(I),T=I,!0):!1}let ht={[Ci]:i.FUNC_ADD,[Ac]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};ht[Cc]=i.MIN,ht[Pc]=i.MAX;let Je={[Ic]:i.ZERO,[Lc]:i.ONE,[Dc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Oc]:i.DST_COLOR,[Uc]:i.DST_ALPHA,[Nc]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Fc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[Hc]:i.ONE_MINUS_CONSTANT_COLOR,[Gc]:i.CONSTANT_ALPHA,[Vc]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(I,ne,$,_e,pe,me,Oe,Ue,ue,ke){if(I===Ri){x===!0&&(Ve(i.BLEND),x=!1);return}if(x===!1&&(Ee(i.BLEND),x=!0),I!==wc){if(I!==u||ke!==F){if((b!==Ci||C!==Ci)&&(i.blendEquation(i.FUNC_ADD),b=Ci,C=Ci),ke)switch(I){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",I);break}else switch(I){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jo:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I);break}P=null,S=null,A=null,m=null,w.set(0,0,0),H=0,u=I,F=ke}return}pe=pe||ne,me=me||$,Oe=Oe||_e,(ne!==b||pe!==C)&&(i.blendEquationSeparate(ht[ne],ht[pe]),b=ne,C=pe),($!==P||_e!==S||me!==A||Oe!==m)&&(i.blendFuncSeparate(Je[$],Je[_e],Je[me],Je[Oe]),P=$,S=_e,A=me,m=Oe),(Ue.equals(w)===!1||ue!==H)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ue),w.copy(Ue),H=ue),u=I,F=!1}function St(I,ne){I.side===Ht?Ve(i.CULL_FACE):Ee(i.CULL_FACE);let $=I.side===jt;ne&&($=!$),pt($),I.blending===us&&I.transparent===!1?Tt(Ri):Tt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ct(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function Re(I){I!==Ec?(Ee(i.CULL_FACE),I!==V&&(I===Zo?i.cullFace(i.BACK):I===Tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),V=I}function on(I){I!==J&&(j&&i.lineWidth(I),J=I)}function Ct(I,ne,$){I?(Ee(i.POLYGON_OFFSET_FILL),(D!==ne||Z!==$)&&(D=ne,Z=$,a.getReversed()&&(ne=-ne,$=-$),i.polygonOffset(ne,$))):Ve(i.POLYGON_OFFSET_FILL)}function Gt(I){I?Ee(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function ln(I){I===void 0&&(I=i.TEXTURE0+ee-1),ae!==I&&(i.activeTexture(I),ae=I)}function Zt(I,ne,$){$===void 0&&(ae===null?$=i.TEXTURE0+ee-1:$=ae);let _e=le[$];_e===void 0&&(_e={type:void 0,texture:void 0},le[$]=_e),(_e.type!==I||_e.texture!==ne)&&(ae!==$&&(i.activeTexture($),ae=$),i.bindTexture(I,ne||we[I]),_e.type=I,_e.texture=ne)}function k(){let I=le[ae];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function dt(){try{i.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function ge(){try{i.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Xe(){try{i.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function X(){try{i.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function ce(I){return _[I]!==void 0?_[I]:i.getParameter(I)}function se(I,ne){_[I]!==ne&&(i.pixelStorei(I,ne),_[I]=ne)}function fe(I){ie.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ie.copy(I))}function de(I){be.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),be.copy(I))}function Q(I,ne){let $=c.get(ne);$===void 0&&($=new WeakMap,c.set(ne,$));let _e=$.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(ne,I.name),i.uniformBlockBinding(ne,_e,_e),$.set(I,_e))}function te(I,ne,$){let pe=c.get(ne).get(I);l[pe]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,$),l[pe]=$)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},_={},ae=null,le={},f={},l={},g=new WeakMap,y=[],T=null,x=!1,u=null,b=null,P=null,S=null,C=null,A=null,m=null,w=new He(0,0,0),H=0,F=!1,B=null,V=null,J=null,D=null,Z=null,ie.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:Ve,bindFramebuffer:Mt,drawBuffers:ze,useProgram:ot,setBlending:Tt,setMaterial:St,setFlipSided:pt,setCullFace:Re,setLineWidth:on,setPolygonOffset:Ct,setScissorTest:Gt,activeTexture:ln,bindTexture:Zt,unbindTexture:k,compressedTexImage2D:cn,compressedTexImage3D:U,texImage2D:v,texImage3D:X,pixelStorei:se,getParameter:ce,updateUBOMapping:Q,uniformBlockBinding:te,texStorage2D:Xe,texStorage3D:R,texSubImage2D:dt,texSubImage3D:ge,compressedTexSubImage2D:lt,compressedTexSubImage3D:Fe,scissor:fe,viewport:de,reset:xe}}function Rg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap,_=new Set,f,g=new WeakMap,y=new Set,T=new FinalizationRegistry(R=>y.delete(R)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,v){return x?new OffscreenCanvas(R,v):Ji("canvas")}function b(R,v,X){let ce=1,se=Xe(R);if((se.width>X||se.height>X)&&(ce=X/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let fe=Math.floor(ce*se.width),de=Math.floor(ce*se.height);f===void 0&&(f=u(fe,de));let Q=v?u(fe,de):f;return Q.width=fe,Q.height=de,Q.getContext("2d").drawImage(R,0,0,fe,de),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+de+")."),Q}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function P(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,v,X,ce,se,fe=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;ce&&(de=e.get("EXT_texture_norm16"),de||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),X===i.SHORT&&de&&(Q=de.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),v===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),X===i.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),X===i.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let te=fe?Fs:st.getTransfer(se);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=te===ut?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),X===i.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function m(R,v){let X;return R?v===null||v===wn||v===Ii?X=i.DEPTH24_STENCIL8:v===An?X=i.DEPTH32F_STENCIL8:v===fs&&(X=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wn||v===Ii?X=i.DEPTH_COMPONENT24:v===An?X=i.DEPTH_COMPONENT32F:v===fs&&(X=i.DEPTH_COMPONENT16),X}function w(R,v){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ut&&R.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function H(R){let v=new WeakRef(R);n.get(R).__ref=v,y.add(v),T.register(R,v,v)}function F(R){let v=n.get(R).__ref;v!==void 0&&(y.delete(v),T.unregister(v))}function B(R){J(R.target)}function V(R){D(R.target)}function J(R){R.removeEventListener("dispose",B),F(R),ee(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&_.delete(R)}function D(R){R.removeEventListener("dispose",V),F(R),he(R)}function Z(){for(let R of y){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):J(v))}y.clear(),_.clear()}function ee(R){let v=n.get(R);if(v.__webglInit===void 0)return;let X=R.source,ce=g.get(X);if(ce){let se=ce[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&j(R),Object.keys(ce).length===0&&g.delete(X)}n.remove(R)}function j(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let X=R.source,ce=g.get(X);delete ce[v.__cacheKey],a.memory.textures--}function he(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&J(X),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let fe=0;fe<v.__webglFramebuffer[se].length;fe++)i.deleteFramebuffer(v.__webglFramebuffer[se][fe]);else i.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)i.deleteFramebuffer(v.__webglFramebuffer[se]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ce=R.textures;for(let se=0,fe=ce.length;se<fe;se++){let de=n.get(ce[se]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ce[se])}n.remove(R)}let K=0;function ae(){K=0}function le(){return K}function Pe(R){K=R}function je(){let R=K;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function ie(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function be(R,v){let X=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ce=R.image;if(ce===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{St(X,R,v);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function Ie(R,v){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){St(X,R,v);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function we(R,v){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){St(X,R,v);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function Ee(R,v){let X=n.get(R);if(R.version>0&&X.__version!==R.version){pt(X,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let Ve={[Jr]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Kr]:i.MIRRORED_REPEAT},Mt={[Ut]:i.NEAREST,[qc]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ze={[$c]:i.NEVER,[_l]:i.ALWAYS,[Jc]:i.LESS,[ml]:i.LEQUAL,[Kc]:i.EQUAL,[gl]:i.GEQUAL,[Qc]:i.GREATER,[eh]:i.NOTEQUAL};function ot(R,v){if(v.type===An&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===ba||v.magFilter===ir||v.magFilter===ei||v.minFilter===nn||v.minFilter===ba||v.minFilter===ir||v.minFilter===ei)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ve[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ve[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ve[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Mt[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Mt[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ze[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ut||v.minFilter!==ir&&v.minFilter!==ei||v.type===An&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ht(R,v){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",B),H(v));let ce=v.source,se=g.get(ce);se===void 0&&(se={},g.set(ce,se));let fe=ie(v);if(fe!==R.__cacheKey){se[fe]===void 0&&(se[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[fe].usedTimes++;let de=se[R.__cacheKey];de!==void 0&&(se[R.__cacheKey].usedTimes--,de.usedTimes===0&&j(v)),R.__cacheKey=fe,R.__webglTexture=se[fe].texture}return X}function Je(R,v,X){return Math.floor(Math.floor(R/X)/v)}function Tt(R,v,X,ce){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,ce,v.data);else{fe.sort((I,ne)=>I.start-ne.start);let de=0;for(let I=1;I<fe.length;I++){let ne=fe[de],$=fe[I],_e=ne.start+ne.count,pe=Je($.start,v.width,4),me=Je(ne.start,v.width,4);$.start<=_e+1&&pe===me&&Je($.start+$.count-1,v.width,4)===pe?ne.count=Math.max(ne.count,$.start+$.count-ne.start):(++de,fe[de]=$)}fe.length=de+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,ne=fe.length;I<ne;I++){let $=fe[I],_e=Math.floor($.start/4),pe=Math.ceil($.count/4),me=_e%v.width,Oe=Math.floor(_e/v.width),Ue=pe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,me,Oe,Ue,ue,X,ce,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function St(R,v,X){let ce=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ce=i.TEXTURE_3D);let se=ht(R,v),fe=v.source;t.bindTexture(ce,R.__webglTexture,i.TEXTURE0+X);let de=n.get(fe);if(fe.version!==de.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let ue=st.getPrimaries(st.workingColorSpace),ke=v.colorSpace===ni?null:st.getPrimaries(v.colorSpace),Be=v.colorSpace===ni||ue===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let te=b(v.image,!1,s.maxTextureSize);te=Fe(v,te);let xe=r.convert(v.format,v.colorSpace),I=r.convert(v.type),ne=A(v.internalFormat,xe,I,v.normalized,v.colorSpace,v.isVideoTexture);ot(ce,v);let $,_e=v.mipmaps,pe=v.isVideoTexture!==!0,me=de.__version===void 0||se===!0,Oe=fe.dataReady,Ue=w(v,te);if(v.isDepthTexture)ne=m(v.format===ti,v.type),me&&(pe?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,xe,I,null));else if(v.isDataTexture)if(_e.length>0){pe&&me&&t.texStorage2D(i.TEXTURE_2D,Ue,ne,_e[0].width,_e[0].height);for(let ue=0,ke=_e.length;ue<ke;ue++)$=_e[ue],pe?Oe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,xe,I,$.data):t.texImage2D(i.TEXTURE_2D,ue,ne,$.width,$.height,0,xe,I,$.data);v.generateMipmaps=!1}else pe?(me&&t.texStorage2D(i.TEXTURE_2D,Ue,ne,te.width,te.height),Oe&&Tt(v,te,xe,I)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,xe,I,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ne,_e[0].width,_e[0].height,te.depth);for(let ue=0,ke=_e.length;ue<ke;ue++)if($=_e[ue],v.format!==Cn)if(xe!==null)if(pe){if(Oe)if(v.layerUpdates.size>0){let Be=Al($.width,$.height,v.format,v.type);for(let Se of v.layerUpdates){let ct=$.data.subarray(Se*Be/$.data.BYTES_PER_ELEMENT,(Se+1)*Be/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Se,$.width,$.height,1,xe,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,te.depth,xe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ne,$.width,$.height,te.depth,0,$.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,te.depth,xe,I,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ne,$.width,$.height,te.depth,0,xe,I,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&me&&t.texStorage2D(i.TEXTURE_2D,Ue,ne,_e[0].width,_e[0].height);for(let ue=0,ke=_e.length;ue<ke;ue++)$=_e[ue],v.format!==Cn?xe!==null?pe?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,xe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ne,$.width,$.height,0,$.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Oe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,xe,I,$.data):t.texImage2D(i.TEXTURE_2D,ue,ne,$.width,$.height,0,xe,I,$.data)}else if(v.isDataArrayTexture)if(pe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ne,te.width,te.height,te.depth),Oe)if(v.layerUpdates.size>0){let ue=Al(te.width,te.height,v.format,v.type);for(let ke of v.layerUpdates){let Be=te.data.subarray(ke*ue/te.data.BYTES_PER_ELEMENT,(ke+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,te.width,te.height,1,xe,I,Be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,I,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,xe,I,te.data);else if(v.isData3DTexture)pe?(me&&t.texStorage3D(i.TEXTURE_3D,Ue,ne,te.width,te.height,te.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,I,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,xe,I,te.data);else if(v.isFramebufferTexture){if(me)if(pe)t.texStorage2D(i.TEXTURE_2D,Ue,ne,te.width,te.height);else{let ue=te.width,ke=te.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(i.TEXTURE_2D,Be,ne,ue,ke,0,xe,I,null),ue>>=1,ke>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),te.parentNode!==ue){ue.appendChild(te),_.add(v),ue.onpaint=ke=>{let Be=ke.changedElements;for(let Se of _)Be.includes(Se.image)&&(Se.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let Be=i.RGBA,Se=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,Se,ct,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(pe&&me){let ue=Xe(_e[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ne,ue.width,ue.height)}for(let ue=0,ke=_e.length;ue<ke;ue++)$=_e[ue],pe?Oe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,xe,I,$):t.texImage2D(i.TEXTURE_2D,ue,ne,xe,I,$);v.generateMipmaps=!1}else if(pe){if(me){let ue=Xe(te);t.texStorage2D(i.TEXTURE_2D,Ue,ne,ue.width,ue.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,I,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,xe,I,te);P(v)&&v.mipmapsAutoUpdate===!0&&S(ce),de.__version=fe.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function pt(R,v,X){if(v.image.length!==6)return;let ce=ht(R,v),se=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let fe=n.get(se);if(se.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+X);let de=st.getPrimaries(st.workingColorSpace),Q=v.colorSpace===ni?null:st.getPrimaries(v.colorSpace),te=v.colorSpace===ni||de===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!xe&&!I?ne[Se]=b(v.image[Se],!0,s.maxCubemapSize):ne[Se]=I?v.image[Se].image:v.image[Se],ne[Se]=Fe(v,ne[Se]);let $=ne[0],_e=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),me=A(v.internalFormat,_e,pe,v.normalized,v.colorSpace),Oe=v.isVideoTexture!==!0,Ue=fe.__version===void 0||ce===!0,ue=se.dataReady,ke=w(v,$);ot(i.TEXTURE_CUBE_MAP,v);let Be;if(v.isDepthTexture){if(me=m(v.format===ti,v.type),Ue)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,$.width,$.height,0,_e,pe,null)}else if(xe){Oe&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,me,$.width,$.height);for(let Se=0;Se<6;Se++){Be=ne[Se].mipmaps;for(let ct=0;ct<Be.length;ct++){let wt=Be[ct];v.format!==Cn?_e!==null?Oe?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,wt.width,wt.height,_e,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,me,wt.width,wt.height,0,wt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,wt.width,wt.height,_e,pe,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,me,wt.width,wt.height,0,_e,pe,wt.data)}}}else{if(Be=v.mipmaps,Oe&&Ue){Be.length>0&&ke++;let Se=Xe(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(I){Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,_e,pe,ne[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,ne[Se].width,ne[Se].height,0,_e,pe,ne[Se].data);for(let ct=0;ct<Be.length;ct++){let Pn=Be[ct].image[Se].image;Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,Pn.width,Pn.height,_e,pe,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,me,Pn.width,Pn.height,0,_e,pe,Pn.data)}}else{Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,_e,pe,ne[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,_e,pe,ne[Se]);for(let ct=0;ct<Be.length;ct++){let wt=Be[ct];Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,_e,pe,wt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,me,_e,pe,wt.image[Se])}}}P(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),fe.__version=se.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Re(R,v,X,ce,se,fe){let de=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),te=A(X.internalFormat,de,Q,X.normalized,X.colorSpace),xe=n.get(v),I=n.get(X);if(I.__renderTarget=v,!xe.__hasExternalTextures){let ne=Math.max(1,v.width>>fe),$=Math.max(1,v.height>>fe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,fe,te,ne,$,v.depth,0,de,Q,null):t.texImage2D(se,fe,te,ne,$,0,de,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,se,I.__webglTexture,0,dt(v)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,se,I.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(R,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let ce=v.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,fe=m(v.stencilBuffer,se),de=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(v),fe,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(v),fe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,fe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,R)}else{let ce=v.textures;for(let se=0;se<ce.length;se++){let fe=ce[se],de=r.convert(fe.format,fe.colorSpace),Q=r.convert(fe.type),te=A(fe.internalFormat,de,Q,fe.normalized,fe.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(v),te,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(v),te,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,te,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(R,v,X){let ce=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(v.depthTexture);se.__renderTarget=v;let fe=ce?v.depthTexture.image[0]:v.depthTexture.image;(!se.__webglTexture||fe.width!==v.width||fe.height!==v.height)&&(fe.width=v.width,fe.height=v.height,v.depthTexture.needsUpdate=!0),ce?Ee(v.depthTexture,0):be(v.depthTexture,0);let de=se.__webglTexture,Q=dt(v),te=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,xe=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Kn)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,de,0);else if(v.depthTexture.format===ti)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(R){let v=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ce){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=ce}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)Ct(v.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Ct(v.__webglFramebuffer[0],R,0):Ct(v.__webglFramebuffer,R,0);else if(X){v.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ce]),v.__webglDepthbuffer[ce]===void 0)v.__webglDepthbuffer[ce]=i.createRenderbuffer(),on(v.__webglDepthbuffer[ce],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),on(v.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(R,v,X){let ce=n.get(R);v!==void 0&&Re(ce.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Gt(R)}function Zt(R){let v=R.texture,X=n.get(R),ce=n.get(v);R.addEventListener("dispose",V),H(R);let se=R.textures,fe=R.isWebGLCubeRenderTarget===!0,de=se.length>1;if(de||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=v.version,a.memory.textures++),fe){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let te=0;te<v.mipmaps.length;te++)X.__webglFramebuffer[Q][te]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(de)for(let Q=0,te=se.length;Q<te;Q++){let xe=n.get(se[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let te=se[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let xe=r.convert(te.format,te.colorSpace),I=r.convert(te.type),ne=A(te.internalFormat,xe,I,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),$=dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ne,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),on(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Re(X.__webglFramebuffer[Q][te],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else Re(X.__webglFramebuffer[Q],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);P(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Q=0,te=se.length;Q<te;Q++){let xe=se[Q],I=n.get(xe),ne=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,I.__webglTexture),ot(ne,xe),Re(X.__webglFramebuffer,R,xe,i.COLOR_ATTACHMENT0+Q,ne,0),P(xe)&&S(ne)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),ot(Q,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Re(X.__webglFramebuffer[te],R,v,i.COLOR_ATTACHMENT0,Q,te);else Re(X.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,Q,0);P(v)?S(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Gt(R)}function k(R){let v=R.textures;for(let X=0,ce=v.length;X<ce;X++){let se=v[X];if(P(se)&&se.mipmapsAutoUpdate===!0){let fe=C(R),de=n.get(se).__webglTexture;t.bindTexture(fe,de),S(fe),t.unbindTexture()}}}let cn=[];function U(R){if(R.samples>0){if(ge(R)===!1){let v=R.textures,X=R.width,ce=R.height,se=i.COLOR_BUFFER_BIT,fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(R),Q=v.length>1;if(Q)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[xe]);let I=n.get(v[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,X,ce,0,0,X,ce,se,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,de.__webglColorRenderbuffer[xe]);let I=n.get(v[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function ge(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function lt(R){let v=a.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function Fe(R,v){let X=R.colorSpace,ce=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Us&&X!==ni&&(st.getTransfer(X)===ut?(ce!==Cn||se!==dn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",X)),v}function Xe(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=ae,this.getTextureUnits=le,this.setTextureUnits=Pe,this.setTexture2D=be,this.setTexture2DArray=Ie,this.setTexture3D=we,this.setTextureCube=Ee,this.rebindTextures=ln,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ge,this.dispose=Z}function Cg(i,e){function t(n,s=ni){let r,a=st.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===Ea)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===Cn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===sr)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Ua||n===Fa||n===Oa||n===ka||n===cr||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Ua)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return r.COMPRESSED_R11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===ja||n===Za||n===$a||n===Ja||n===Ka||n===Qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===hr||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,_=null,f=null,g=null,y=null,T=typeof XRWebGLBinding!="undefined",x=new Hl,u={},b=t.getContextAttributes(),P=null,S=null,C=[],A=[],m=new Ze,w=null,H=null,F=new Kt;F.viewport=new Et;let B=new Kt;B.viewport=new Et;let V=[F,B],J=new xa,D=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let be=C[ie];return be===void 0&&(be=new ns,C[ie]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ie){let be=C[ie];return be===void 0&&(be=new ns,C[ie]=be),be.getGripSpace()},this.getHand=function(ie){let be=C[ie];return be===void 0&&(be=new ns,C[ie]=be),be.getHandSpace()};function ee(ie){let be=A.indexOf(ie.inputSource);if(be===-1)return;let Ie=C[be];Ie!==void 0&&(Ie.update(ie.inputSource,ie.frame,c||a),Ie.dispatchEvent({type:ie.type,data:ie.inputSource}))}function j(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",he);for(let ie=0;ie<C.length;ie++){let be=A[ie];be!==null&&(A[ie]=null,C[ie].disconnect(be))}D=null,Z=null,x.reset();for(let ie in u)delete u[ie];if(e.setRenderTarget(P),g=null,f=null,_=null,s=null,S=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),H!==null){let ie=H.camera;ie.fov=H.fov,ie.zoom=H.zoom,ie.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return _===null&&T&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",j),s.addEventListener("inputsourceschange",he),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,we=null,Ee=null;b.depth&&(Ee=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=b.stencil?ti:Kn,we=b.stencil?Ii:wn);let Ve={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};_=this.getBinding(),f=_.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sn(f.textureWidth,f.textureHeight,{format:Cn,type:dn,depthTexture:new Qn(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new sn(g.framebufferWidth,g.framebufferHeight,{format:Cn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function he(ie){for(let be=0;be<ie.removed.length;be++){let Ie=ie.removed[be],we=A.indexOf(Ie);we>=0&&(A[we]=null,C[we].disconnect(Ie))}for(let be=0;be<ie.added.length;be++){let Ie=ie.added[be],we=A.indexOf(Ie);if(we===-1){for(let Ve=0;Ve<C.length;Ve++)if(Ve>=A.length){A.push(Ie),we=Ve;break}else if(A[Ve]===null){A[Ve]=Ie,we=Ve;break}if(we===-1)break}let Ee=C[we];Ee&&Ee.connect(Ie)}}function K(ie,be){be===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(be.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let be=ie.near,Ie=ie.far;x.texture!==null&&(x.depthNear>0&&(be=x.depthNear),x.depthFar>0&&(Ie=x.depthFar)),J.near=B.near=F.near=be,J.far=B.far=F.far=Ie,(D!==J.near||Z!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),D=J.near,Z=J.far),J.layers.mask=ie.layers.mask|6,F.layers.mask=J.layers.mask&-5,B.layers.mask=J.layers.mask&-3;let we=ie.parent,Ee=J.cameras;K(J,we);for(let Ve=0;Ve<Ee.length;Ve++)K(Ee[Ve],we);J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&ie.isPerspectiveCamera&&(H={camera:ie,fov:ie.fov,zoom:ie.zoom}),ae(ie,J,we)};function ae(ie,be,Ie){Ie===null?ie.matrix.copy(be.matrixWorld):(ie.matrix.copy(Ie.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(be.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(be.projectionMatrix),ie.projectionMatrixInverse.copy(be.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Qi*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(ie){l=ie,f!==null&&(f.fixedFoveation=ie),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(ie){return u[ie]};let le=null;function Pe(ie,be){if(d=be.getViewerPose(c||a),y=be,d!==null){let Ie=d.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let we=!1;Ie.length!==J.cameras.length&&(J.cameras.length=0,we=!0);for(let ze=0;ze<Ie.length;ze++){let ot=Ie[ze],ht=null;if(g!==null)ht=g.getViewport(ot);else{let Tt=_.getViewSubImage(f,ot);ht=Tt.viewport,ze===0&&(e.setRenderTargetTextures(S,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(S))}let Je=V[ze];Je===void 0&&(Je=new Kt,Je.layers.enable(ze),Je.viewport=new Et,V[ze]=Je),Je.matrix.fromArray(ot.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ot.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ht.x,ht.y,ht.width,ht.height),ze===0&&(J.matrix.copy(Je.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),we===!0&&J.cameras.push(Je)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){_=n.getBinding();let ze=_.getDepthInformation(Ie[0]);ze&&ze.isValid&&ze.texture&&x.init(ze,s.renderState)}if(Ee&&Ee.includes("camera-access")&&T){e.state.unbindTexture(),_=n.getBinding();for(let ze=0;ze<Ie.length;ze++){let ot=Ie[ze].camera;if(ot){let ht=u[ot];ht||(ht=new Ws,u[ot]=ht);let Je=_.getCameraImage(ot);ht.sourceTexture=Je}}}}for(let Ie=0;Ie<C.length;Ie++){let we=A[Ie],Ee=C[Ie];we!==null&&Ee!==void 0&&Ee.update(we,be,c||a)}le&&le(ie,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),y=null}let je=new Dh;je.setAnimationLoop(Pe),this.setAnimationLoop=function(ie){le=ie},this.dispose=function(){}}},Lg=new yt,Vh=new $e;Vh.set(-1,0,0,0,1,0,0,0,1);function Dg(i,e){function t(x,u){x.matrixAutoUpdate===!0&&x.updateMatrix(),u.value.copy(x.matrix)}function n(x,u){u.color.getRGB(x.fogColor.value,El(i)),u.isFog?(x.fogNear.value=u.near,x.fogFar.value=u.far):u.isFogExp2&&(x.fogDensity.value=u.density)}function s(x,u,b,P,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(x,u):u.isMeshLambertMaterial?(r(x,u),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(x,u),_(x,u)):u.isMeshPhongMaterial?(r(x,u),d(x,u),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(x,u),f(x,u),u.isMeshPhysicalMaterial&&g(x,u,S)):u.isMeshMatcapMaterial?(r(x,u),y(x,u)):u.isMeshDepthMaterial?r(x,u):u.isMeshDistanceMaterial?(r(x,u),T(x,u)):u.isMeshNormalMaterial?r(x,u):u.isLineBasicMaterial?(a(x,u),u.isLineDashedMaterial&&o(x,u)):u.isPointsMaterial?l(x,u,b,P):u.isSpriteMaterial?c(x,u):u.isShadowMaterial?(x.color.value.copy(u.color),x.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(x,u){x.opacity.value=u.opacity,u.color&&x.diffuse.value.copy(u.color),u.emissive&&x.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(x.map.value=u.map,t(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,t(u.alphaMap,x.alphaMapTransform)),u.bumpMap&&(x.bumpMap.value=u.bumpMap,t(u.bumpMap,x.bumpMapTransform),x.bumpScale.value=u.bumpScale,u.side===jt&&(x.bumpScale.value*=-1)),u.normalMap&&(x.normalMap.value=u.normalMap,t(u.normalMap,x.normalMapTransform),x.normalScale.value.copy(u.normalScale),u.side===jt&&x.normalScale.value.negate()),u.displacementMap&&(x.displacementMap.value=u.displacementMap,t(u.displacementMap,x.displacementMapTransform),x.displacementScale.value=u.displacementScale,x.displacementBias.value=u.displacementBias),u.emissiveMap&&(x.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,x.emissiveMapTransform)),u.specularMap&&(x.specularMap.value=u.specularMap,t(u.specularMap,x.specularMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest);let b=e.get(u),P=b.envMap,S=b.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(S)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Vh),x.reflectivity.value=u.reflectivity,x.ior.value=u.ior,x.refractionRatio.value=u.refractionRatio),u.lightMap&&(x.lightMap.value=u.lightMap,x.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,x.lightMapTransform)),u.aoMap&&(x.aoMap.value=u.aoMap,x.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,x.aoMapTransform))}function a(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,u.map&&(x.map.value=u.map,t(u.map,x.mapTransform))}function o(x,u){x.dashSize.value=u.dashSize,x.totalSize.value=u.dashSize+u.gapSize,x.scale.value=u.scale}function l(x,u,b,P){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.size.value=u.size*b,x.scale.value=P*.5,u.map&&(x.map.value=u.map,t(u.map,x.uvTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,t(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function c(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.rotation.value=u.rotation,u.map&&(x.map.value=u.map,t(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,t(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function d(x,u){x.specular.value.copy(u.specular),x.shininess.value=Math.max(u.shininess,1e-4)}function _(x,u){u.gradientMap&&(x.gradientMap.value=u.gradientMap)}function f(x,u){x.metalness.value=u.metalness,u.metalnessMap&&(x.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,x.metalnessMapTransform)),x.roughness.value=u.roughness,u.roughnessMap&&(x.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,x.roughnessMapTransform)),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)}function g(x,u,b){x.ior.value=u.ior,u.diffuseRoughness>0&&(x.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),u.sheen>0&&(x.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),x.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(x.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,x.sheenColorMapTransform)),u.sheenRoughnessMap&&(x.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,x.sheenRoughnessMapTransform))),u.clearcoat>0&&(x.clearcoat.value=u.clearcoat,x.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(x.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,x.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(x.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===jt&&x.clearcoatNormalScale.value.negate())),u.dispersion>0&&(x.dispersion.value=u.dispersion),u.retroreflectivity>0&&(x.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(x.iridescence.value=u.iridescence,x.iridescenceIOR.value=u.iridescenceIOR,x.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(x.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,x.iridescenceMapTransform)),u.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),u.transmission>0&&(x.transmission.value=u.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(x.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,x.transmissionMapTransform)),x.thickness.value=u.thickness,u.thicknessMap&&(x.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=u.attenuationDistance,x.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(x.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(x.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=u.specularIntensity,x.specularColor.value.copy(u.specularColor),u.specularColorMap&&(x.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,x.specularColorMapTransform)),u.specularIntensityMap&&(x.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,u){u.matcap&&(x.matcap.value=u.matcap)}function T(x,u){let b=e.get(u).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ng(i,e,t,n){let s={},r={};function a(b,P){let S=P.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,P){let S=s[b.id];S===void 0&&(y(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",x));let C=P.program;n.updateUBOMapping(b,C);let A=e.render.frame;r[b.id]!==A&&(c(b),r[b.id]=A)}function l(b){let P=i.createBuffer(),S=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],S=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let A=0,m=S.length;A<m;A++){let w=S[A];if(Array.isArray(w))for(let H=0,F=w.length;H<F;H++)d(w[H],A,H,C);else d(w,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,P,S,C){if(f(b,P,S,C)===!0){let A=b.__offset,m=b.value;if(Array.isArray(m)){let w=0;for(let H=0;H<m.length;H++){let F=m[H],B=T(F,!0);_(F,b.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else _(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,b.__data)}}function _(b,P,S){typeof b=="number"||typeof b=="boolean"?P[S]=b:b.isMatrix3?(P[S]=b.elements[0],P[S+1]=b.elements[1],P[S+2]=b.elements[2],P[S+3]=0,P[S+4]=b.elements[3],P[S+5]=b.elements[4],P[S+6]=b.elements[5],P[S+7]=0,P[S+8]=b.elements[6],P[S+9]=b.elements[7],P[S+10]=b.elements[8],P[S+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-S),S):b.toArray(P,S)}function f(b,P,S,C){let A=b.value,m=P+"_"+S;if(Array.isArray(A)){C[m]===void 0&&(C[m]=[]);let w=C[m],H=!1;for(let F=0;F<A.length;F++)g(A[F],w,F)===!0&&(H=!0);return H}return g(A,C,m)}function g(b,P,S){if(P[S]===void 0)return typeof b=="number"||typeof b=="boolean"?P[S]=b:ArrayBuffer.isView(b)?P[S]=b.slice():P[S]=b.clone(),!0;{let C=P[S];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return P[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function y(b){let P=b.uniforms,S=0,C=16;for(let m=0,w=P.length;m<w;m++){let H=Array.isArray(P[m])?P[m]:[P[m]];for(let F=0,B=H.length;F<B;F++){let V=H[F],J=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(P[m])||Array.isArray(V.value),Z=S;for(let j=0,he=J.length;j<he;j++){let K=J[j],ae=T(K,D),le=S%C,Pe=le%ae.boundary,je=le+Pe;S+=Pe,je!==0&&C-je<ae.storage&&(S+=C-je),j===0&&(Z=S),S+=ae.storage}let ee=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ee((S-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let A=S%C;return A>0&&(S+=C-A),b.__size=S,b.__cache={},this}function T(b,P){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):We("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(b){let P=b.target;P.removeEventListener("dispose",x),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:u}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function Fg(){return Wn===null&&(Wn=new rs(Ug,16,16,gi,Rn),Wn.name="DFG_LUT",Wn.minFilter=nn,Wn.magFilter=nn,Wn.wrapS=Fn,Wn.wrapT=Fn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var co=class{constructor(e={}){let{canvas:t=nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:f=!1,outputBufferType:g=dn}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=g,x=new Set([Ca,Ra,Aa]),u=new Set([dn,wn,fs,Ii,Ta,wa]),b=new Uint32Array(4),P=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,A=null,m=[],w=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,B=!1,V=null,J=null,D=null,Z=null;this._outputColorSpace=Xt;let ee=0,j=0,he=null,K=-1,ae=null,le=new Et,Pe=new Et,je=null,ie=new He(0),be=0,Ie=t.width,we=t.height,Ee=1,Ve=null,Mt=null,ze=new Et(0,0,Ie,we),ot=new Et(0,0,Ie,we),ht=!1,Je=new hi,Tt=new ia,St=!1,pt=!1,Re=new yt,on=new O,Ct=new Et,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function Zt(){return he===null?Ee:1}let k=n;function cn(M,N){return t.getContext(M,N)}let U,dt,ge,lt,Fe,Xe,R,v,X,ce,se,fe,de,Q,te,xe,I,ne,$,_e,pe,me,Oe;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),k===null){let N="webgl2";if(k=cn(N,M),k===null)throw cn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(M){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ye("WebGLRenderer: "+M.message),M}function Ue(){U=new Yp(k),U.init(),pe=new Cg(k,U),dt=new Fp(k,U,e,pe),ge=new Ag(k,U),dt.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),J=k.createFramebuffer(),D=k.createFramebuffer(),Z=k.createFramebuffer(),lt=new $p(k),Fe=new fg,Xe=new Rg(k,U,ge,Fe,dt,pe,lt),R=new qp(F),v=new Ju(k),me=new Np(k,v),X=new jp(k,v,lt,me),ce=new Kp(k,X,v,me,lt),ne=new Jp(k,dt,Xe),te=new Op(Fe),se=new dg(F,R,U,dt,me,te),fe=new Dg(F,Fe),de=new mg,Q=new Mg(U),I=new Dp(F,R,ge,ce,y,l),xe=new wg(F,ce,dt),Oe=new Ng(k,lt,dt,ge),$=new Up(k,U,lt),_e=new Zp(k,U,lt),lt.programs=se.programs,F.capabilities=dt,F.extensions=U,F.properties=Fe,F.renderLists=de,F.shadowMap=xe,F.state=ge,F.info=lt}T!==dn&&(H=new em(T,t.width,t.height,o,s,r));let ue=new Gl(F,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=U.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=U.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(M){M!==void 0&&(Ee=M,this.setSize(Ie,we,!1))},this.getSize=function(M){return M.set(Ie,we)},this.setSize=function(M,N,Y=!0){if(ue.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=M,we=N,t.width=Math.floor(M*Ee),t.height=Math.floor(N*Ee),Y===!0&&(t.style.width=M+"px",t.style.height=N+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Ie*Ee,we*Ee).floor()},this.setDrawingBufferSize=function(M,N,Y){Ie=M,we=N,Ee=Y,t.width=Math.floor(M*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(T===dn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(le)},this.getViewport=function(M){return M.copy(ze)},this.setViewport=function(M,N,Y,G){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,N,Y,G),ge.viewport(le.copy(ze).multiplyScalar(Zt()).round())},this.getScissor=function(M){return M.copy(ot)},this.setScissor=function(M,N,Y,G){M.isVector4?ot.set(M.x,M.y,M.z,M.w):ot.set(M,N,Y,G),ge.scissor(Pe.copy(ot).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(M){ge.setScissorTest(ht=M)},this.setOpaqueSort=function(M){Ve=M},this.setTransparentSort=function(M){Mt=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,Y=!0){let G=0;if(M){let W=!1;if(he!==null){let Me=he.texture.format;W=x.has(Me)}if(W){let Me=he.texture.type,Ae=u.has(Me),ye=I.getClearColor(),ve=I.getClearAlpha(),Le=ye.r,qe=ye.g,Ke=ye.b;Ae?(b[0]=Le,b[1]=qe,b[2]=Ke,b[3]=ve,k.clearBufferuiv(k.COLOR,0,b)):(P[0]=Le,P[1]=qe,P[2]=Ke,P[3]=ve,k.clearBufferiv(k.COLOR,0,P))}else G|=k.COLOR_BUFFER_BIT}N&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I.dispose(),de.dispose(),Q.dispose(),Xe.dispose(),Fe.dispose(),R.dispose(),ce.dispose(),X.dispose(),me.dispose(),Oe.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ys),ue.removeEventListener("sessionend",vn),In.stop()};function ke(M){M.preventDefault(),yl("WebGLRenderer: Context Lost."),B=!0}function Be(){yl("WebGLRenderer: Context Restored."),B=!1;let M=lt.autoReset,N=xe.enabled,Y=xe.autoUpdate,G=xe.needsUpdate,W=xe.type;Ue(),lt.autoReset=M,xe.enabled=N,xe.autoUpdate=Y,xe.needsUpdate=G,xe.type=W}function Se(M){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ct(M){let N=M.target;N.removeEventListener("dispose",ct),wt(N)}function wt(M){Pn(M),Fe.remove(M)}function Pn(M){let N=Fe.get(M).programs;N!==void 0&&(N.forEach(function(Y){se.releaseProgram(Y)}),M.isShaderMaterial&&se.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,Y,G,W,Me){N===null&&(N=Gt);let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,ye=_o(M,N,Y,G,W);ge.setMaterial(G,Ae);let ve=Y.index,Le=1;if(G.wireframe===!0){if(ve=X.getWireframeAttribute(Y),ve===void 0)return;Le=2}let qe=Y.drawRange,Ke=Y.attributes.position,De=qe.start*Le,Qe=(qe.start+qe.count)*Le;Me!==null&&(De=Math.max(De,Me.start*Le),Qe=Math.min(Qe,(Me.start+Me.count)*Le)),ve!==null?(De=Math.max(De,0),Qe=Math.min(Qe,ve.count)):Ke!=null&&(De=Math.max(De,0),Qe=Math.min(Qe,Ke.count));let Rt=Qe-De;if(Rt<0||Rt===1/0)return;me.setup(W,G,ye,Y,ve);let ft,rt=$;if(ve!==null&&(ft=v.get(ve),rt=_e,rt.setIndex(ft)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Zt()),rt.setMode(k.LINES)):rt.setMode(k.TRIANGLES);else if(W.isLine){let Lt=G.linewidth;Lt===void 0&&(Lt=1),ge.setLineWidth(Lt*Zt()),W.isLineSegments?rt.setMode(k.LINES):W.isLineLoop?rt.setMode(k.LINE_LOOP):rt.setMode(k.LINE_STRIP)}else W.isPoints?rt.setMode(k.POINTS):W.isSprite&&rt.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(U.get("WEBGL_multi_draw"))rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Lt=W._multiDrawStarts,Ne=W._multiDrawCounts,Wt=W._multiDrawCount,at=ve?v.get(ve).bytesPerElement:1,un=Fe.get(G).currentProgram.getUniforms();for(let Bt=0;Bt<Wt;Bt++)un.setValue(k,"_gl_DrawID",Bt),rt.render(Lt[Bt]/at,Ne[Bt])}else if(W.isInstancedMesh)rt.renderInstances(De,Rt,W.count);else if(Y.isInstancedBufferGeometry){let Lt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,Lt);rt.renderInstances(De,Rt,Ne)}else rt.render(De,Rt)};function _i(M,N,Y,G){V!==null&&M.isNodeMaterial&&V.setObject(G,M),St===!0&&te.setState(M,Y,!1),M.transparent===!0&&M.side===Ht&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,hn(M,N,G),M.side=mi,M.needsUpdate=!0,hn(M,N,G),M.side=Ht):hn(M,N,G)}this.compile=function(M,N,Y=null){Y===null&&(Y=M),V!==null&&V.renderStart(M,N,Y),A=Q.get(Y),A.init(N),w.push(A),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),M!==Y&&M.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),pt=this.localClippingEnabled,St=te.init(this.clippingPlanes,pt),St===!0&&te.setGlobalState(this.clippingPlanes,N),V!==null&&xe.render(A.state.shadowsArray,Y,N);let G=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Me=W.material;if(Me)if(Array.isArray(Me))for(let Ae=0;Ae<Me.length;Ae++){let ye=Me[Ae];_i(ye,Y,N,W),G.add(ye)}else _i(Me,Y,N,W),G.add(Me)}),A=w.pop(),V!==null&&V.renderEnd(),G},this.compileAsync=function(M,N,Y=null){let G=this.compile(M,N,Y);return new Promise(W=>{function Me(){if(G.forEach(function(Ae){let ve=Fe.get(Ae).currentProgram;(ve===void 0||ve.isReady())&&G.delete(Ae)}),G.size===0){W(M);return}setTimeout(Me,10)}U.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Di=null;function mo(M){Di&&Di(M)}function ys(){In.stop()}function vn(){In.start()}let In=new Dh;In.setAnimationLoop(mo),typeof self!="undefined"&&In.setContext(self),this.setAnimationLoop=function(M){Di=M,ue.setAnimationLoop(M),M===null?In.stop():In.start()},ue.addEventListener("sessionstart",ys),ue.addEventListener("sessionend",vn),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(M,N);let Y=ue.enabled===!0&&ue.isPresenting===!0,G=H!==null&&(he===null||Y)&&H.begin(F,he);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(N),N=ue.getCamera()),M.isScene===!0&&M.onBeforeRender(F,M,N,he),A=Q.get(M,w.length),A.init(N),A.state.textureUnits=Xe.getTextureUnits(),w.push(A),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Tt.setFromArrayCamera(N):Je.setFromProjectionMatrix(Re,yn,N.reversedDepth),pt=this.localClippingEnabled,St=te.init(this.clippingPlanes,pt),C=de.get(M,m.length),C.init(),m.push(C),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ae=F.xr.getDepthSensingMesh();Ae!==null&&xi(Ae,N,-1/0,F.sortObjects)}xi(M,N,0,F.sortObjects),C.finish(),V!==null&&V.updateLights(A.state.lightsArray),F.sortObjects===!0&&C.sort(Ve,Mt),ln=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ln&&I.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),St===!0&&te.beginShadows();let W=A.state.shadowsArray;if(xe.render(W,M,N),St===!0&&te.endShadows(),(G&&H.hasRenderPass())===!1){let Ae=C.opaque,ye=C.transmissive;if(A.setupLights(),N.isArrayCamera){let ve=N.cameras;if(ye.length>0)for(let Le=0,qe=ve.length;Le<qe;Le++){let Ke=ve[Le];_r(Ae,ye,M,Ke)}ln&&I.render(M);for(let Le=0,qe=ve.length;Le<qe;Le++){let Ke=ve[Le];vs(C,M,Ke,Ke.viewport)}}else ye.length>0&&_r(Ae,ye,M,N),ln&&I.render(M),vs(C,M,N)}he!==null&&j===0&&(Xe.updateMultisampleRenderTarget(he),Xe.updateRenderTargetMipmap(he)),G&&H.end(F),M.isScene===!0&&M.onAfterRender(F,M,N),me.resetDefaultState(),K=-1,ae=null,w.pop(),w.length>0?(A=w[w.length-1],Xe.setTextureUnits(A.state.textureUnits),St===!0&&te.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,V!==null&&V.renderEnd()};function xi(M,N,Y,G){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let Ae=N.isArrayCamera?Tt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ae)){G&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Re);let ye=ce.update(M),ve=M.material;ve.visible&&C.push(M,ye,ve,Y,Ct.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=N.isArrayCamera?Tt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let ye=ce.update(M),ve=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ct.copy(ye.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4(Re)),Array.isArray(ve)){let Le=ye.groups;for(let qe=0,Ke=Le.length;qe<Ke;qe++){let De=Le[qe],Qe=ve[De.materialIndex];Qe&&Qe.visible&&C.push(M,ye,Qe,Y,Ct.z,De,N)}}else ve.visible&&C.push(M,ye,ve,Y,Ct.z,null,N)}}}let Me=M.children;for(let Ae=0,ye=Me.length;Ae<ye;Ae++)xi(Me[Ae],N,Y,G)}function vs(M,N,Y,G){let{opaque:W,transmissive:Me,transparent:Ae}=M;A.setupLightsView(Y),St===!0&&te.setGlobalState(F.clippingPlanes,Y),G&&ge.viewport(le.copy(G)),W.length>0&&yi(W,N,Y),Me.length>0&&yi(Me,N,Y),Ae.length>0&&yi(Ae,N,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function _r(M,N,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let De=U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new sn(1,1,{generateMipmaps:!0,type:De?Rn:dn,minFilter:ei,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Me=A.state.transmissionRenderTarget[G.id],Ae=G.viewport||le;Me.setSize(Ae.z*F.transmissionResolutionScale,Ae.w*F.transmissionResolutionScale);let ye=F.getRenderTarget(),ve=F.getActiveCubeFace(),Le=F.getActiveMipmapLevel();F.setRenderTarget(Me),F.getClearColor(ie),be=F.getClearAlpha(),be<1&&F.setClearColor(16777215,.5),F.clear(),ln&&I.render(Y);let qe=F.toneMapping;F.toneMapping=Vn;let Ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),St===!0&&te.setGlobalState(F.clippingPlanes,G),yi(M,Y,G),Xe.updateMultisampleRenderTarget(Me),Xe.updateRenderTargetMipmap(Me),U.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Qe=0,Rt=N.length;Qe<Rt;Qe++){let ft=N[Qe],{object:rt,geometry:Lt,material:Ne,group:Wt}=ft;if(Ne.side===Ht&&rt.layers.test(G.layers)){let at=Ne.side;Ne.side=jt,Ne.needsUpdate=!0,Ms(rt,Y,G,Lt,Ne,Wt),Ne.side=at,Ne.needsUpdate=!0,De=!0}}De===!0&&(Xe.updateMultisampleRenderTarget(Me),Xe.updateRenderTargetMipmap(Me))}F.setRenderTarget(ye,ve,Le),F.setClearColor(ie,be),Ke!==void 0&&(G.viewport=Ke),F.toneMapping=qe}function yi(M,N,Y){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,Me=M.length;W<Me;W++){let Ae=M[W],{object:ye,geometry:ve,group:Le}=Ae,qe=Ae.material;qe.allowOverride===!0&&G!==null&&(qe=G),ye.layers.test(Y.layers)&&Ms(ye,N,Y,ve,qe,Le)}}function Ms(M,N,Y,G,W,Me){V!==null&&W.isNodeMaterial&&V.setObject(M,W),M.onBeforeRender(F,N,Y,G,W,Me),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(F,N,Y,G,M,Me),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=jt,W.needsUpdate=!0,F.renderBufferDirect(Y,N,G,W,M,Me),W.side=mi,W.needsUpdate=!0,F.renderBufferDirect(Y,N,G,W,M,Me),W.side=Ht):F.renderBufferDirect(Y,N,G,W,M,Me),M.onAfterRender(F,N,Y,G,W,Me)}function Ss(M){let N=0;for(let Y of M)Y.texture!==null&&N++;return N}function hn(M,N,Y){N.isScene!==!0&&(N=Gt);let G=Fe.get(M),W=A.state.lights,Me=A.state.shadowsArray,Ae=W.state.version,ye=se.getParameters(M,W.state,Me,N,Y,A.state.lightProbeGridArray),ve=se.getProgramCacheKey(ye),Le=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=R.get(M.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Le===void 0&&(M.addEventListener("dispose",ct),Le=new Map,G.programs=Le,G.programVariants=new Map);let Ke=Le.get(ve);if(Ke!==void 0){if(G.currentProgram===Ke&&G.lightsStateVersion===Ae)return Es(M,ye),Ke}else ye.uniforms=se.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,Y,ye),M.onBeforeCompile(ye,F),Ke=se.acquireProgram(ye,ve),Le.set(ve,Ke),G.uniforms=ye.uniforms;let De=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=te.uniform),Es(M,ye),G.needsLights=xo(M),G.lightsStateVersion=Ae,G.needsLights&&(De.ambientLightColor.value=W.state.ambient,De.lightProbe.value=W.state.probe,De.sunLights.value=W.state.sun,De.sunLightShadows.value=W.state.sunShadow,De.directionalLights.value=W.state.directional,De.directionalLightShadows.value=W.state.directionalShadow,De.spotLights.value=W.state.spot,De.spotLightShadows.value=W.state.spotShadow,De.rectAreaLights.value=W.state.rectArea,De.ltc_1.value=W.state.rectAreaLTC1,De.ltc_2.value=W.state.rectAreaLTC2,De.pointLights.value=W.state.point,De.pointLightShadows.value=W.state.pointShadow,De.hemisphereLights.value=W.state.hemi,De.sunShadowMatrix.value=W.state.sunShadowMatrix,De.sunShadowCascade.value=W.state.sunShadowCascade,De.directionalShadowMatrix.value=W.state.directionalShadowMatrix,De.spotLightMatrix.value=W.state.spotLightMatrix,De.spotLightMap.value=W.state.spotLightMap,De.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Ss(A.state.lightProbeGridArray),G.currentProgram=Ke,G.uniformsList=null,Ke}function go(M,N,Y,G,W){let Me=Fe.get(M),Ae=Me.currentProgram.id+","+G+","+W,ye=Me.programVariants.get(Ae);return ye===void 0?(ye=hn(M,N,Y),Me.programVariants.set(Ae,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=G,Me.toneMapping=W),ye}function bs(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Es(M,N){let Y=Fe.get(M);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function _o(M,N,Y,G,W){N.isScene!==!0&&(N=Gt),Xe.resetTextureUnits();let Me=N.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ye=he===null?F.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:st.workingColorSpace,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=R.get(G.envMap||Ae,ve),qe=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ke=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,Rt=!!Y.morphAttributes.color,ft=Vn;G.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ft=F.toneMapping);let rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Lt=rt!==void 0?rt.length:0,Ne=Fe.get(G),Wt=A.state.lights;if(St===!0&&(pt===!0||M!==ae)){let _t=M===ae&&G.id===K;te.setState(G,M,_t)}let at=!1,un=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Wt.state.version||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==Le||G.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==te.numPlanes||Ne.numIntersection!==te.numIntersection)||Ne.vertexAlphas!==qe||Ne.vertexTangents!==Ke||Ne.morphTargets!==De||Ne.morphNormals!==Qe||Ne.morphColors!==Rt||Ne.morphTargetsCount!==Lt||Ne.numLightProbeGrids!==Ss(A.state.lightProbeGridArray)?at=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==ft)&&(un=!0):(at=!0,Ne.__version=G.version);let Bt=Ne.currentProgram;(at===!0||un===!0)&&(Bt=un===!0?go(G,N,W,ye,ft):hn(G,N,W),V&&G.isNodeMaterial&&V.onUpdateProgram(G,Bt,Ne));let ii=!1,Ln=!1,Dn=!1,it=Bt.getUniforms(),Ft=Ne.uniforms;if(ge.useProgram(Bt.program)&&(ii=!0,Ln=!0,Dn=!0),G.id!==K&&(K=G.id,Ln=!0),ii||ae!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),it.setValue(k,"projectionMatrix",M.projectionMatrix),it.setValue(k,"viewMatrix",M.matrixWorldInverse);let Pt=it.map.cameraPosition;Pt!==void 0&&Pt.setValue(k,on.setFromMatrixPosition(M.matrixWorld)),dt.logarithmicDepthBuffer&&it.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&it.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),ae!==M&&(ae=M,Ln=!0,Dn=!0)}if(Ne.needsLights&&(Wt.state.sunShadowMap.length>0&&it.setValue(k,"sunShadowMap",Wt.state.sunShadowMap,Xe),Wt.state.directionalShadowMap.length>0&&it.setValue(k,"directionalShadowMap",Wt.state.directionalShadowMap,Xe),Wt.state.spotShadowMap.length>0&&it.setValue(k,"spotShadowMap",Wt.state.spotShadowMap,Xe),Wt.state.pointShadowMap.length>0&&it.setValue(k,"pointShadowMap",Wt.state.pointShadowMap,Xe)),W.isSkinnedMesh){it.setOptional(k,W,"bindMatrix"),it.setOptional(k,W,"bindMatrixInverse");let _t=W.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),it.setValue(k,"boneTexture",_t.boneTexture,Xe))}W.isBatchedMesh&&(it.setOptional(k,W,"batchingTexture"),it.setValue(k,"batchingTexture",W._matricesTexture,Xe),it.setOptional(k,W,"batchingIdTexture"),it.setValue(k,"batchingIdTexture",W._indirectTexture,Xe),it.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&it.setValue(k,"batchingColorTexture",W._colorsTexture,Xe));let Dt=Y.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&ne.update(W,Y,Bt),(Ln||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,it.setValue(k,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ft.envMapIntensity.value=N.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Fg()),Ln){if(it.setValue(k,"toneMappingExposure",F.toneMappingExposure),Ne.needsLights&&Vt(Ft,Dn),Me&&G.fog===!0&&fe.refreshFogUniforms(Ft,Me),fe.refreshMaterialUniforms(Ft,G,Ee,we,A.state.transmissionRenderTarget[M.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let _t=S,Pt=0;for(let Nn of A.state.lightProbeGridArray)Nn.texture!==null&&(_t.textures[Pt]=Nn.texture,_t.min[Pt]=Nn.boundingBox.min,_t.max[Pt]=Nn.boundingBox.max,_t.resolution[Pt]=Nn.resolution,Pt++);for(let Nn in _t)_t[Nn].length=Pt;Ft.probesSH.value=_t.textures,Ft.probesMin.value=_t.min,Ft.probesMax.value=_t.max,Ft.probesResolution.value=_t.resolution}gs.upload(k,bs(Ne),Ft,Xe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(gs.upload(k,bs(Ne),Ft,Xe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&it.setValue(k,"center",W.center),it.setValue(k,"modelViewMatrix",W.modelViewMatrix),it.setValue(k,"normalMatrix",W.normalMatrix),it.setValue(k,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let _t=G.uniformsGroups;for(let Pt=0,Nn=_t.length;Pt<Nn;Pt++){let yr=_t[Pt];Oe.update(yr,Bt),Oe.bind(yr,Bt)}}return Bt}function Vt(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function xo(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(M,N,Y){let G=Fe.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(M.texture).__webglTexture=N,Fe.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let Y=Fe.get(M);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,Y=0){he=M,ee=N,j=Y;let G=null,W=!1,Me=!1;if(M){let ye=Fe.get(M);if(ye.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),le.copy(M.viewport),Pe.copy(M.scissor),je=M.scissorTest,ge.viewport(le),ge.scissor(Pe),ge.setScissorTest(je),K=-1;return}else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(M);else if(ye.__hasExternalTextures)Xe.rebindTextures(M,Fe.get(M.texture).__webglTexture,Fe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(ye.__boundDepthTexture!==qe){if(qe!==null&&Fe.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(M)}}let ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Me=!0);let Le=Fe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?G=Le[N][Y]:G=Le[N],W=!0):M.samples>0&&Xe.useMultisampledRTT(M)===!1?G=Fe.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[Y]:G=Le,le.copy(M.viewport),Pe.copy(M.scissor),je=M.scissorTest}else le.copy(ze).multiplyScalar(Ee).floor(),Pe.copy(ot).multiplyScalar(Ee).floor(),je=ht;if(Y!==0&&(G=J),ge.bindFramebuffer(k.FRAMEBUFFER,G)&&ge.drawBuffers(M,G),ge.viewport(le),ge.scissor(Pe),ge.setScissorTest(je),W){let ye=Fe.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,ye.__webglTexture,Y)}else if(Me){let ye=N;for(let ve=0;ve<M.textures.length;ve++){let Le=Fe.get(M.textures[ve]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ve,Le.__webglTexture,Y,ye)}}else if(M!==null&&Y!==0){let ye=Fe.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,Y)}K=-1};function xr(M){let N=Fe.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=dt.textureFormatReadable(M.format),N.__typeReadable=dt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,Y,G,W,Me,Ae,ye=0){if(!(M&&M.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(ve=ve[Ae],Array.isArray(ve)&&(ve=ve[0])),ve){ge.bindFramebuffer(k.FRAMEBUFFER,ve);try{let Le=M.textures[ye],qe=Le.format,Ke=Le.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let De=xr(Le);if(De.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-G&&Y>=0&&Y<=M.height-W&&k.readPixels(N,Y,G,W,pe.convert(qe),pe.convert(Ke),Me)}finally{let Le=he!==null?Fe.get(he).__webglFramebuffer:null;ge.bindFramebuffer(k.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(M,N,Y,G,W,Me,Ae,ye=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(ve=ve[Ae],Array.isArray(ve)&&(ve=ve[0])),ve)if(N>=0&&N<=M.width-G&&Y>=0&&Y<=M.height-W){ge.bindFramebuffer(k.FRAMEBUFFER,ve);let Le=M.textures[ye],qe=Le.format,Ke=Le.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let De=xr(Le);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(N,Y,G,W,pe.convert(qe),pe.convert(Ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Rt=he!==null?Fe.get(he).__webglFramebuffer:null;ge.bindFramebuffer(k.FRAMEBUFFER,Rt);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sh(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Qe),k.deleteSync(ft),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(M.image.width*G),Me=Math.floor(M.image.height*G),Ae=N!==null?N.x:0,ye=N!==null?N.y:0;Xe.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Ae,ye,W,Me),ge.unbindTexture()},this.copyTextureToTexture=function(M,N,Y=null,G=null,W=0,Me=0){let Ae,ye,ve,Le,qe,Ke,De,Qe,Rt,ft=M.isCompressedTexture?M.mipmaps[Me]:M.image;if(Y!==null)Ae=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,ve=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,qe=Y.min.y,Ke=Y.isBox3?Y.min.z:0;else{let it=Math.pow(2,-W);Ae=Math.floor(ft.width*it),ye=Math.floor(ft.height*it),M.isDataArrayTexture?ve=ft.depth:M.isData3DTexture?ve=Math.floor(ft.depth*it):ve=1,Le=0,qe=0,Ke=0}G!==null?(De=G.x,Qe=G.y,Rt=G.z):(De=0,Qe=0,Rt=0);let rt=pe.convert(N.format),Lt=pe.convert(N.type),Ne;N.isData3DTexture?(Xe.setTexture3D(N,0),Ne=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xe.setTexture2DArray(N,0),Ne=k.TEXTURE_2D_ARRAY):(Xe.setTexture2D(N,0),Ne=k.TEXTURE_2D),ge.activeTexture(k.TEXTURE0),ge.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let Wt=ge.getParameter(k.UNPACK_ROW_LENGTH),at=ge.getParameter(k.UNPACK_IMAGE_HEIGHT),un=ge.getParameter(k.UNPACK_SKIP_PIXELS),Bt=ge.getParameter(k.UNPACK_SKIP_ROWS),ii=ge.getParameter(k.UNPACK_SKIP_IMAGES);ge.pixelStorei(k.UNPACK_ROW_LENGTH,ft.width),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft.height),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Le),ge.pixelStorei(k.UNPACK_SKIP_ROWS,qe),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);let Ln=M.isDataArrayTexture||M.isData3DTexture,Dn=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let it=Fe.get(M),Ft=Fe.get(N),Dt=Fe.get(it.__renderTarget),_t=Fe.get(Ft.__renderTarget);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Dt.__webglFramebuffer),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Pt=0;Pt<ve;Pt++)Ln&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(M).__webglTexture,W,Ke+Pt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,Me,Rt+Pt)),k.blitFramebuffer(Le,qe,Le+Ae,qe+ye,De,Qe,De+Ae,Qe+ye,k.DEPTH_BUFFER_BIT,k.NEAREST);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Fe.has(M)){let it=Fe.get(M),Ft=Fe.get(N);ge.bindFramebuffer(k.READ_FRAMEBUFFER,D),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z);for(let Dt=0;Dt<ve;Dt++)Ln?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.__webglTexture,W,Ke+Dt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,it.__webglTexture,W),Dn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,Me,Rt+Dt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,Me),W!==0?k.blitFramebuffer(Le,qe,Le+Ae,qe+ye,De,Qe,De+Ae,Qe+ye,k.COLOR_BUFFER_BIT,k.NEAREST):Dn?k.copyTexSubImage3D(Ne,Me,De,Qe,Rt+Dt,Le,qe,Ae,ye):k.copyTexSubImage2D(Ne,Me,De,Qe,Le,qe,Ae,ye);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Dn?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Ne,Me,De,Qe,Rt,Ae,ye,ve,rt,Lt,ft.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Ne,Me,De,Qe,Rt,Ae,ye,ve,rt,ft.data):k.texSubImage3D(Ne,Me,De,Qe,Rt,Ae,ye,ve,rt,Lt,ft):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,De,Qe,Ae,ye,rt,Lt,ft.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,De,Qe,ft.width,ft.height,rt,ft.data):k.texSubImage2D(k.TEXTURE_2D,Me,De,Qe,Ae,ye,rt,Lt,ft);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Wt),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,un),ge.pixelStorei(k.UNPACK_SKIP_ROWS,Bt),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,ii),Me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(M){Fe.get(M).__webglFramebuffer===void 0&&Xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xe.setTextureCube(M,0):M.isData3DTexture?Xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xe.setTexture2DArray(M,0):Xe.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){ee=0,j=0,he=null,ge.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Wh={\u4E09\u8272\u7CF0\u5B50:{"zh-Hans":"\u4E09\u8272\u56E2\u5B50",en:"Tricolor Dango",ja:"\u4E09\u8272\u56E3\u5B50",ko:"\uC0BC\uC0C9 \uB2F9\uACE0",id:"Dango Tiga Warna"},\u91AC\u6CB9\u7CF0\u5B50:{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50",en:"Mitarashi Dango",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0",id:"Dango Mitarashi"},\u8349\u8393\u5927\u798F:{"zh-Hans":"\u8349\u8393\u5927\u798F",en:"Strawberry Daifuku",ja:"\u3044\u3061\u3054\u5927\u798F",ko:"\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Stroberi"},\u62B9\u8336:{"zh-Hans":"\u62B9\u8336",en:"Matcha",ja:"\u62B9\u8336",ko:"\uB9D0\uCC28",id:"Matcha"},"\u96A8\u4FBF\u505A\uFF01":{"zh-Hans":"\u968F\u4FBF\u505A\uFF01",en:"Surprise me!",ja:"\u304A\u307E\u304B\u305B\uFF01",ko:"\uC544\uBB34\uAC70\uB098!",id:"Terserah!"},\u5275\u4F5C\u548C\u83D3\u5B50:{"zh-Hans":"\u521B\u4F5C\u548C\u83D3\u5B50",en:"Original Creation",ja:"\u5275\u4F5C\u548C\u83D3\u5B50",ko:"\uCC3D\uC791 \uD654\uACFC\uC790",id:"Kreasi Wagashi"},\u795E\u79D8\u5927\u798F:{"zh-Hans":"\u795E\u79D8\u5927\u798F",en:"Mystery Daifuku",ja:"\u30CA\u30BE\u5927\u798F",ko:"\uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Misteri"},\u5C55\u793A\u6AC3\u52A0\u5927:{"zh-Hans":"\u5C55\u793A\u67DC\u52A0\u5927",en:"Bigger Display Case",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u62E1\u5F35",ko:"\uC9C4\uC5F4\uC7A5 \uD655\uC7A5",id:"Etalase Lebih Besar"},"\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C":{"zh-Hans":"\u5C55\u793A\u67DC\u4ECE 6 \u683C\u53D8 8 \u683C",en:"Display case goes from 6 to 8 slots",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C6\u67A0\u304B\u30898\u67A0\u306B",ko:"\uC9C4\uC5F4\uC7A5\uC774 6\uCE78\uC5D0\uC11C 8\uCE78\uC73C\uB85C",id:"Etalase dari 6 jadi 8 slot"},\u9577\u70AD\u706B:{"zh-Hans":"\u957F\u70AD\u706B",en:"Long Grill",ja:"\u9577\u3044\u70AD\u706B\u53F0",ko:"\uAE34 \uC22F\uBD88",id:"Panggangan Panjang"},"\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32":{"zh-Hans":"\u70AD\u706B\u53EF\u4EE5\u540C\u65F6\u70E4 3 \u4E32",en:"Grill 3 skewers at once",ja:"\u4E00\u5EA6\u306B3\u672C\u713C\u3051\u308B",ko:"\uD55C \uBC88\uC5D0 \uAF2C\uCE58 3\uAC1C \uAD7D\uAE30",id:"Bisa memanggang 3 tusuk sekaligus"},\u4FDD\u9BAE\u73BB\u7483\u6AC3:{"zh-Hans":"\u4FDD\u9C9C\u73BB\u7483\u67DC",en:"Fresh-Keeping Case",ja:"\u4FDD\u51B7\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9",ko:"\uC2E0\uC120 \uC9C4\uC5F4\uC7A5",id:"Etalase Penjaga Kesegaran"},"\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC":{"zh-Hans":"\u9EBB\u7CEC\u66F4\u665A\u53D8\u786C\u3001\u62B9\u8336\u66F4\u665A\u53D8\u51C9",en:"Mochi hardens later, matcha cools later",ja:"\u9905\u304C\u56FA\u304F\u306A\u308A\u306B\u304F\u304F\u3001\u62B9\u8336\u304C\u51B7\u3081\u306B\u304F\u3044",ko:"\uB5A1\uC774 \uB2A6\uAC8C \uAD73\uACE0 \uB9D0\uCC28\uAC00 \uB2A6\uAC8C \uC2DD\uC74C",id:"Mochi lebih lama mengeras, matcha lebih lama dingin"},\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577:{"zh-Hans":"\u4FDD\u9C9C\u65F6\u95F4\u518D\u52A0\u957F",en:"Stays fresh even longer",ja:"\u3055\u3089\u306B\u9577\u6301\u3061",ko:"\uC2E0\uC120\uD568\uC774 \uB354 \uC624\uB798 \uAC10",id:"Tetap segar lebih lama lagi"},\u7B49\u5019\u9577\u6905:{"zh-Hans":"\u7B49\u5019\u957F\u6905",en:"Waiting Bench",ja:"\u5F85\u5408\u30D9\u30F3\u30C1",ko:"\uB300\uAE30 \uBCA4\uCE58",id:"Bangku Tunggu"},"\u5BA2\u4EBA\u8010\u5FC3 +20%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +20%",en:"Customer patience +20%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +20%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +20%",id:"Kesabaran pelanggan +20%"},"\u5BA2\u4EBA\u8010\u5FC3 +40%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +40%",en:"Customer patience +40%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +40%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +40%",id:"Kesabaran pelanggan +40%"},\u624B\u5BEB\u62DB\u724C:{"zh-Hans":"\u624B\u5199\u62DB\u724C",en:"Handwritten Sign",ja:"\u624B\u66F8\u304D\u306E\u770B\u677F",ko:"\uC190\uAE00\uC528 \uAC04\uD310",id:"Papan Nama Tulisan Tangan"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +15%",en:"Wagashi sell for +15%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +15%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +15%",id:"Harga wagashi +15%"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +30%",en:"Wagashi sell for +30%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +30%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +30%",id:"Harga wagashi +30%"},\u62DB\u8CA1\u8C93:{"zh-Hans":"\u62DB\u8D22\u732B",en:"Lucky Cat",ja:"\u62DB\u304D\u732B",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54",id:"Kucing Keberuntungan"},"\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322":{"zh-Hans":"\u732B\u54AA\u6765\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8D22\u732B\u6253\u62DB\u547C\uFF0C\u8FD8\u4F1A\u7559\u4E0B\u9999\u6CB9\u94B1",en:"Visiting cats greet the lucky cat instead of stealing, and leave a coin",ja:"\u732B\u304C\u3064\u307E\u307F\u98DF\u3044\u305B\u305A\u62DB\u304D\u732B\u306B\u3042\u3044\u3055\u3064\u3057\u3066\u3001\u304A\u8CFD\u92AD\u3092\u7F6E\u3044\u3066\u3044\u304F",ko:"\uACE0\uC591\uC774\uAC00 \uD6D4\uCCD0 \uBA39\uC9C0 \uC54A\uACE0 \uB9C8\uB124\uD0A4\uB124\uCF54\uC5D0\uAC8C \uC778\uC0AC\uD558\uACE0 \uB3D9\uC804\uC744 \uB450\uACE0 \uAC10",id:"Kucing tidak mencuri, malah menyapa kucing keberuntungan dan meninggalkan koin"},\u5C0F\u6625:{"zh-Hans":"\u5C0F\u6625",en:"Koharu",ja:"\u5C0F\u6625",ko:"\uCF54\uD558\uB8E8",id:"Koharu"},\u770B\u5E97:{"zh-Hans":"\u770B\u5E97",en:"Shopkeeper",ja:"\u5E97\u756A",ko:"\uAC00\uAC8C \uB2F4\uB2F9",id:"Penjaga Toko"},"\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93":{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u4F1A\u8D76\u8D70\u5077\u5403\u7684\u732B",en:"Hands display-case wagashi to the customers who ordered them, and chases off cats",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3057\u3001\u3064\u307E\u307F\u98DF\u3044\u732B\u3082\u8FFD\u3044\u6255\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uACE0, \uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774\uB3C4 \uCAD3\uC544\uB0C4",id:"Memberikan wagashi di etalase ke pelanggan yang memesan, dan mengusir kucing"},\u624B\u8173\u66F4\u5FEB:{"zh-Hans":"\u624B\u811A\u66F4\u5FEB",en:"Works faster",ja:"\u3082\u3063\u3068\u7D20\u65E9\u304F",ko:"\uB354 \uBE68\uB77C\uC9D0",id:"Lebih cepat"},\u963F\u8AA0:{"zh-Hans":"\u963F\u8BDA",en:"Makoto",ja:"\u8AA0",ko:"\uB9C8\uCF54\uD1A0",id:"Makoto"},\u8077\u4EBA:{"zh-Hans":"\u804C\u4EBA",en:"Craftsman",ja:"\u8077\u4EBA",ko:"\uC7A5\uC778",id:"Pengrajin"},"\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B":{"zh-Hans":"\u5BA2\u4EBA\u70B9\u7684\u4E09\u8272\u56E2\u5B50\u3001\u9171\u6CB9\u56E2\u5B50\u3001\u8349\u8393\u5927\u798F\u67DC\u5B50\u91CC\u6CA1\u6709\u65F6\uFF0C\u5E2E\u5FD9\u505A\u4E00\u4E2A",en:"Makes a Tricolor Dango, Mitarashi Dango or Strawberry Daifuku when a customer orders one that is not in the case",ja:"\u6CE8\u6587\u3055\u308C\u305F\u4E09\u8272\u56E3\u5B50\u30FB\u307F\u305F\u3089\u3057\u56E3\u5B50\u30FB\u3044\u3061\u3054\u5927\u798F\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u306A\u3044\u3068\u304D\u3001\u4F5C\u3063\u3066\u304F\u308C\u308B",ko:"\uC8FC\uBB38\uD55C \uC0BC\uC0C9 \uB2F9\uACE0, \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0, \uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0\uAC00 \uC9C4\uC5F4\uC7A5\uC5D0 \uC5C6\uC73C\uBA74 \uD558\uB098 \uB9CC\uB4E4\uC5B4 \uC90C",id:"Membuat Dango Tiga Warna, Dango Mitarashi, atau Daifuku Stroberi yang dipesan tapi tidak ada di etalase"},\u505A\u5F97\u66F4\u5FEB:{"zh-Hans":"\u505A\u5F97\u66F4\u5FEB",en:"Makes them faster",ja:"\u3082\u3063\u3068\u65E9\u304F\u4F5C\u308B",ko:"\uB354 \uBE68\uB9AC \uB9CC\uB4E6",id:"Membuat lebih cepat"},"\u2190 \u56DE\u904A\u6232":{"zh-Hans":"\u2190 \u56DE\u6E38\u620F",en:"\u2190 Back to game",ja:"\u2190 \u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\u2190 \uAC8C\uC784\uC73C\uB85C",id:"\u2190 Kembali ke game"},"\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411":{"zh-Hans":"\u{1F4F1} \u8BF7\u628A\u624B\u673A\u8F6C\u6210\u6A2A\u5411",en:"\u{1F4F1} Please rotate your phone to landscape",ja:"\u{1F4F1} \u30B9\u30DE\u30DB\u3092\u6A2A\u5411\u304D\u306B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\u{1F4F1} \uD734\uB300\uD3F0\uC744 \uAC00\uB85C\uB85C \uB3CC\uB824 \uC8FC\uC138\uC694",id:"\u{1F4F1} Putar ponsel ke mode lanskap"},\u548C\u679C\u5B50\u5C4B:{"zh-Hans":"\u548C\u679C\u5B50\u5C4B",en:"Wagashi Shop",ja:"\u548C\u83D3\u5B50\u5C4B",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C",id:"Toko Wagashi"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B",en:"Kanpai! Izakaya",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C",id:"Kanpai! Izakaya"},\u7C89\u767D\u7389:{"zh-Hans":"\u7C89\u767D\u7389",en:"Pink Mochi",ja:"\u30D4\u30F3\u30AF\u767D\u7389",ko:"\uBD84\uD64D \uACBD\uB2E8",id:"Mochi Pink"},\u767D\u767D\u7389:{"zh-Hans":"\u767D\u767D\u7389",en:"White Mochi",ja:"\u767D\u3044\u767D\u7389",ko:"\uD770 \uACBD\uB2E8",id:"Mochi Putih"},\u7DA0\u767D\u7389:{"zh-Hans":"\u7EFF\u767D\u7389",en:"Green Mochi",ja:"\u7DD1\u306E\u767D\u7389",ko:"\uCD08\uB85D \uACBD\uB2E8",id:"Mochi Hijau"},\u7AF9\u7C64:{"zh-Hans":"\u7AF9\u7B7E",en:"Skewer",ja:"\u7AF9\u4E32",ko:"\uAF2C\uCE58",id:"Tusuk Sate"},\u9905\u76AE:{"zh-Hans":"\u997C\u76AE",en:"Mochi Wrap",ja:"\u9905\u306E\u76AE",ko:"\uB5A1\uD53C",id:"Kulit Mochi"},\u7D05\u8C46\u9921:{"zh-Hans":"\u7EA2\u8C46\u9985",en:"Red Bean",ja:"\u3042\u3093\u3053",ko:"\uD325\uC18C",id:"Pasta Kacang Merah"},\u8349\u8393:{"zh-Hans":"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054",ko:"\uB538\uAE30",id:"Stroberi"},\u62B9\u8336\u7C89:{"zh-Hans":"\u62B9\u8336\u7C89",en:"Matcha Powder",ja:"\u62B9\u8336\u7C89",ko:"\uB9D0\uCC28 \uAC00\uB8E8",id:"Bubuk Matcha"},\u71B1\u6C34:{"zh-Hans":"\u70ED\u6C34",en:"Hot Water",ja:"\u304A\u6E6F",ko:"\uB728\uAC70\uC6B4 \uBB3C",id:"Air Panas"},\u70AD\u706B:{"zh-Hans":"\u70AD\u706B",en:"Charcoal Grill",ja:"\u70AD\u706B",ko:"\uC22F\uBD88",id:"Panggangan"},\u4F5C\u696D\u677F:{"zh-Hans":"\u4F5C\u4E1A\u677F",en:"Work Board",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uD310",id:"Papan Kerja"},\u91AC\u6C41:{"zh-Hans":"\u9171\u6C41",en:"Sauce",ja:"\u305F\u308C",ko:"\uC18C\uC2A4",id:"Saus"},\u8336\u5E2D:{"zh-Hans":"\u8336\u5E2D",en:"Tea Mat",ja:"\u8336\u5E2D",ko:"\uB2E4\uC11D",id:"Tikar Teh"},\u4E1F\u6389:{"zh-Hans":"\u4E22\u6389",en:"Trash",ja:"\u6368\u3066\u308B",ko:"\uBC84\uB9AC\uAE30",id:"Buang"},\u505A\u6CD5:{"zh-Hans":"\u505A\u6CD5",en:"Recipes",ja:"\u4F5C\u308A\u65B9",ko:"\uB9CC\uB4DC\uB294 \uBC95",id:"Resep"},"<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"<b>\u4E09\u8272\u56E2\u5B50</b>\uFF1A\u70B9\u7AF9\u7B7E \u2192 \u4F9D\u5E8F\u70B9\u7C89\u30FB\u767D\u30FB\u7EFF \u2192 \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"<b>Tricolor Dango</b>: tap Skewer \u2192 Pink, White, Green in order \u2192 tap the Work Board",ja:"<b>\u4E09\u8272\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u30D4\u30F3\u30AF\u30FB\u767D\u30FB\u7DD1\u306E\u9806\u306B \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"<b>\uC0BC\uC0C9 \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uBD84\uD64D\xB7\uD770\xB7\uCD08\uB85D \uC21C\uC11C\uB85C \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD558\uBA74 \uC644\uC131",id:"<b>Dango Tiga Warna</b>: ketuk Tusuk Sate \u2192 Pink, Putih, Hijau berurutan \u2192 ketuk Papan Kerja"},"<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210":{"zh-Hans":"<b>\u9171\u6CB9\u56E2\u5B50</b>\uFF1A\u7AF9\u7B7E \u2192 \u767D\u767D\u767D \u2192 \u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC4\uFF08\u95EA\u5149\uFF09\u65F6\u70B9\u5B83\uFF0C\u6CBE\u9171\u5B8C\u6210",en:"<b>Mitarashi Dango</b>: Skewer \u2192 White \xD73 \u2192 tap the Work Board to put it on the grill \u2192 tap it when golden (sparkling) to dip in sauce",ja:"<b>\u307F\u305F\u3089\u3057\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u767D\xD73 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u70AD\u706B\u3078 \u2192 \u3053\u3093\u304C\u308A\uFF08\u30AD\u30E9\u30C3\uFF09\u3057\u305F\u3089\u30BF\u30C3\u30D7\u3001\u305F\u308C\u3092\u4ED8\u3051\u3066\u5B8C\u6210",ko:"<b>\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uD770\uC0C9 \xD73 \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC22F\uBD88\uC5D0 \uC62C\uB9AC\uAE30 \u2192 \uB178\uB987\uD574\uC9C0\uBA74(\uBC18\uC9DD) \uD0ED\uD574\uC11C \uC18C\uC2A4 \uBB3B\uD788\uAE30",id:"<b>Dango Mitarashi</b>: Tusuk Sate \u2192 Putih \xD73 \u2192 ketuk Papan Kerja untuk dipanggang \u2192 ketuk saat keemasan (berkilau) untuk dicelup saus"},"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86":{"zh-Hans":"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u70B9\u997C\u76AE \u2192 \u7EA2\u8C46\u9985 \u2192 \u8349\u8393 \u2192 \u8FDE\u70B9\u4F5C\u4E1A\u677F 3 \u4E0B\u5305\u8D77\u6765",en:"<b>Strawberry Daifuku</b>: Mochi Wrap \u2192 Red Bean Paste \u2192 Strawberry \u2192 tap the Work Board 3 times to wrap it",ja:"<b>\u3044\u3061\u3054\u5927\u798F</b>\uFF1A\u9905\u306E\u76AE \u2192 \u3042\u3093\u3053 \u2192 \u3044\u3061\u3054 \u2192 \u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\u3067\u5305\u3080",ko:"<b>\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0</b>: \uB5A1\uD53C \u2192 \uD325\uC18C \u2192 \uB538\uAE30 \u2192 \uC791\uC5C5\uD310\uC744 3\uBC88 \uD0ED\uD574\uC11C \uAC10\uC2F8\uAE30",id:"<b>Daifuku Stroberi</b>: Kulit Mochi \u2192 Pasta Kacang Merah \u2192 Stroberi \u2192 ketuk Papan Kerja 3 kali untuk membungkus"},"<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1":{"zh-Hans":"<b>\u62B9\u8336</b>\uFF1A\u70B9\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u70ED\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u6765\u56DE\u5237</b>\u5230\u8D77\u6CE1",en:"<b>Matcha</b>: tap the Tea Mat for a bowl \u2192 Matcha Powder \u2192 Hot Water \u2192 <b>swipe left and right</b> over the bowl until frothy",ja:"<b>\u62B9\u8336</b>\uFF1A\u8336\u5E2D\u306B\u8336\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u304A\u6E6F \u2192 \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092<b>\u5DE6\u53F3\u306B\u5F80\u5FA9</b>\u3057\u3066\u6CE1\u7ACB\u3066\u308B",ko:"<b>\uB9D0\uCC28</b>: \uB2E4\uC11D\uC744 \uD0ED\uD574 \uADF8\uB987 \uB193\uAE30 \u2192 \uB9D0\uCC28 \uAC00\uB8E8 \u2192 \uB728\uAC70\uC6B4 \uBB3C \u2192 \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 <b>\uC88C\uC6B0\uB85C \uC655\uBCF5</b>\uD574 \uAC70\uD488 \uB0B4\uAE30",id:"<b>Matcha</b>: ketuk Tikar Teh untuk mangkuk \u2192 Bubuk Matcha \u2192 Air Panas \u2192 <b>geser kiri-kanan</b> di atas mangkuk sampai berbusa"},"\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002":{"zh-Hans":"\u505A\u597D\u7684\u4F1A\u8FDB\u5C55\u793A\u67DC\uFF1B<b>\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u4F1A\u53D8\u786C\u3001\u62B9\u8336\u4F1A\u53D8\u51C9\uFF08\u53EA\u5356\u534A\u4EF7\uFF09\u3002",en:"Finished items go into the display case; <b>tap a wagashi in the case</b> to give it to the customer who ordered it. Left too long, mochi hardens and matcha cools (half price).",ja:"\u3067\u304D\u305F\u3082\u306E\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3078\u3002<b>\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u30BF\u30C3\u30D7</b>\u3059\u308B\u3068\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305B\u308B\u3002\u7F6E\u304D\u3059\u304E\u308B\u3068\u9905\u306F\u56FA\u304F\u3001\u62B9\u8336\u306F\u51B7\u3081\u308B\uFF08\u534A\u984D\uFF09\u3002",ko:"\uC644\uC131\uD488\uC740 \uC9C4\uC5F4\uC7A5\uC73C\uB85C \uAC11\uB2C8\uB2E4. <b>\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uD0ED</b>\uD558\uBA74 \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC804\uB2EC\uB3FC\uC694. \uB108\uBB34 \uC624\uB798 \uB450\uBA74 \uB5A1\uC740 \uAD73\uACE0 \uB9D0\uCC28\uB294 \uC2DD\uC5B4\uC694(\uBC18\uAC12).",id:"Yang sudah jadi masuk etalase; <b>ketuk wagashi di etalase</b> untuk memberikannya ke pemesan. Kalau terlalu lama, mochi mengeras dan matcha dingin (setengah harga)."},"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002":{"zh-Hans":"<b>\u81EA\u7531\u521B\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u4E1A\u677F\u4E0A\u53E0\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u7AF9\u7B7E\u60F3\u4E32\u591A\u957F\u5C31\u591A\u957F\uFF1B\u997C\u76AE\u5F00\u5934\u5305\u522B\u7684\u4E1C\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u521B\u4F5C\u54C1\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u5938\u5F20\u8D8A\u503C\u94B1\uFF09\uFF0C\u6CA1\u4EBA\u70B9\u5C31\u5F53\u62DB\u5F85\u9001\u7ED9\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8BA9\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002",en:'<b>Free creation</b>: stack any ingredient on the Work Board (the taller, the wobblier \u2014 too tall and it falls); skewers can be as long as you like; wrap anything in a Mochi Wrap for a Mystery Daifuku. Give creations to "Surprise me!" customers (the crazier, the pricier), or treat the customer who has waited longest so they wait a bit more.',ja:"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u3069\u3093\u306A\u98DF\u6750\u3082\u4F5C\u696D\u53F0\u306B\u7A4D\u3081\u308B\uFF08\u9AD8\u3044\u307B\u3069\u63FA\u308C\u3066\u3001\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u7AF9\u4E32\u306F\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B\u3002\u9905\u306E\u76AE\u3067\u4F55\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\u3002\u5275\u4F5C\u54C1\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u3078\uFF08\u6D3E\u624B\u306A\u307B\u3069\u9AD8\u3044\uFF09\u3002\u3044\u306A\u3051\u308C\u3070\u4E00\u756A\u5F85\u3063\u3066\u3044\u308B\u4EBA\u3078\u30B5\u30FC\u30D3\u30B9\u3059\u308B\u3068\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066\u304F\u308C\u308B\u3002",ko:'<b>\uC790\uC720 \uCC3D\uC791</b>: \uC5B4\uB5A4 \uC7AC\uB8CC\uB4E0 \uC791\uC5C5\uD310\uC5D0 \uC313\uC744 \uC218 \uC788\uC5B4\uC694(\uB192\uC744\uC218\uB85D \uD754\uB4E4\uB9AC\uACE0 \uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694). \uAF2C\uCE58\uB294 \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C, \uB5A1\uD53C\uB85C \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0. \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C(\uACFC\uD560\uC218\uB85D \uBE44\uC2F8\uC694), \uC5C6\uC73C\uBA74 \uAC00\uC7A5 \uC624\uB798 \uAE30\uB2E4\uB9B0 \uC190\uB2D8\uC5D0\uAC8C \uC11C\uBE44\uC2A4\uB85C \uC8FC\uBA74 \uC870\uAE08 \uB354 \uAE30\uB2E4\uB824 \uC918\uC694.',id:'<b>Kreasi bebas</b>: tumpuk bahan apa pun di Papan Kerja (makin tinggi makin goyang, terlalu tinggi bisa roboh); tusuk sate boleh sepanjang apa pun; bungkus apa saja dengan Kulit Mochi jadi Daifuku Misteri. Berikan kreasi ke pelanggan "Terserah!" (makin heboh makin mahal), atau jadikan bonus untuk pelanggan yang menunggu paling lama agar ia mau menunggu sedikit lagi.'},"\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01":{"zh-Hans":"\u5C0F\u5FC3\u5077\u5403\u7684\u732B\uFF0C\u770B\u5230\u5C31\u70B9\u7260\uFF01",en:"Watch out for the snack-stealing cat \u2014 tap it when you see it!",ja:"\u3064\u307E\u307F\u98DF\u3044\u732B\u306B\u6CE8\u610F\u3001\u898B\u3064\u3051\u305F\u3089\u30BF\u30C3\u30D7\uFF01",ko:"\uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774 \uC870\uC2EC, \uBCF4\uC774\uBA74 \uD0ED!",id:"Awas kucing pencuri camilan, ketuk kalau terlihat!"},\u77E5\u9053\u4E86:{"zh-Hans":"\u77E5\u9053\u4E86",en:"Got it",ja:"\u308F\u304B\u3063\u305F",ko:"\uC54C\uACA0\uC5B4\uC694",id:"Mengerti"},"\u7B2C {0} \u5929":{"zh-Hans":"\u7B2C {0} \u5929",en:"Day {0}",ja:"{0}\u65E5\u76EE",ko:"{0}\uC77C\uCC28",id:"Hari ke-{0}"},\u9322\u5305:{"zh-Hans":"\u94B1\u5305",en:"Wallet",ja:"\u8CA1\u5E03",ko:"\uC9C0\uAC11",id:"Dompet"},"\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002":{"zh-Hans":"\u5BA2\u4EBA\u5728\u5C55\u793A\u67DC\u540E\u9762\u70B9\u5355\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u4EB2\u624B\u505A\uFF1A\u4E32\u56E2\u5B50\u3001\u70E4\u9171\u6CB9\u56E2\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002",en:"Customers order behind the display case, and you make everything by hand at the counter: skewer dango, grill mitarashi, wrap daifuku, whisk matcha.",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5411\u3053\u3046\u3067\u6CE8\u6587\u3002\u3042\u306A\u305F\u306F\u4F5C\u696D\u53F0\u3067\u624B\u4F5C\u308A\uFF1A\u56E3\u5B50\u3092\u4E32\u306B\u523A\u3057\u3001\u307F\u305F\u3089\u3057\u3092\u713C\u304D\u3001\u5927\u798F\u3092\u5305\u307F\u3001\u62B9\u8336\u3092\u70B9\u3066\u308B\u3002",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0\uC11C \uC8FC\uBB38\uD558\uACE0, \uB2F9\uC2E0\uC740 \uC791\uC5C5\uB300\uC5D0\uC11C \uC9C1\uC811 \uB9CC\uB4E4\uC5B4\uC694: \uB2F9\uACE0 \uAF2C\uCE58, \uBBF8\uD0C0\uB77C\uC2DC \uAD7D\uAE30, \uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uAE30, \uB9D0\uCC28 \uC813\uAE30.",id:"Pelanggan memesan di balik etalase, dan kamu membuat semuanya dengan tangan: tusuk dango, panggang mitarashi, bungkus daifuku, kocok matcha."},"\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\u3002\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\uFF0C\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u5F53\u62DB\u5F85\u9001\u4EBA\uFF5E",en:'The Work Board is <b>free</b>: stack anything, skewer anything, wrap anything. Give your weird creations to "Surprise me!" customers, or hand them out as treats~',ja:"\u4F5C\u696D\u53F0\u306F<b>\u81EA\u7531</b>\uFF1A\u4F55\u3067\u3082\u7A4D\u3081\u308B\u3001\u4F55\u3067\u3082\u523A\u305B\u308B\u3001\u4F55\u3067\u3082\u5305\u3081\u308B\u3002\u3067\u304D\u305F\u5909\u306A\u3082\u306E\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u3059\u304B\u3001\u30B5\u30FC\u30D3\u30B9\u3067\u30D7\u30EC\u30BC\u30F3\u30C8\uFF5E",ko:'\uC791\uC5C5\uD310\uC740 <b>\uC790\uC720</b>\uC608\uC694: \uBB50\uB4E0 \uC313\uACE0, \uBB50\uB4E0 \uAFF0\uACE0, \uBB50\uB4E0 \uAC10\uC300 \uC218 \uC788\uC5B4\uC694. \uC774\uC0C1\uD55C \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAC70\uB098 \uC11C\uBE44\uC2A4\uB85C \uC8FC\uC138\uC694~',id:'Papan Kerja itu <b>bebas</b>: tumpuk apa saja, tusuk apa saja, bungkus apa saja. Kreasi anehmu bisa diberikan ke pelanggan "Terserah!" atau dijadikan bonus~'},\u958B\u5E97:{"zh-Hans":"\u5F00\u5E97",en:"Open shop",ja:"\u958B\u5E97",ko:"\uAC1C\uC810",id:"Buka toko"},\u5546\u5E97:{"zh-Hans":"\u5546\u5E97",en:"Shop",ja:"\u30B7\u30E7\u30C3\u30D7",ko:"\uC0C1\uC810",id:"Toko"},\u5347\u7D1A:{"zh-Hans":"\u5347\u7EA7",en:"Upgrades",ja:"\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9",ko:"\uC5C5\uADF8\uB808\uC774\uB4DC",id:"Peningkatan"},\u5E97\u54E1:{"zh-Hans":"\u5E97\u5458",en:"Staff",ja:"\u5E97\u54E1",ko:"\uC9C1\uC6D0",id:"Staf"},\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A:{"zh-Hans":"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7",en:"Already at max level",ja:"\u6700\u9AD8\u30EC\u30D9\u30EB\u3067\u3059",ko:"\uC774\uBBF8 \uCD5C\uACE0 \uB808\uBCA8",id:"Sudah level maksimum"},\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548:{"zh-Hans":"\u4E70\u4E86\u7684\u4E1C\u897F\u4E0B\u4E00\u6B21\u5F00\u5E97\u751F\u6548",en:"Purchases take effect the next time you open",ja:"\u8CFC\u5165\u3057\u305F\u3082\u306E\u306F\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4\uD55C \uAC83\uC740 \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Pembelian berlaku saat toko dibuka berikutnya"},\u95DC\u9589:{"zh-Hans":"\u5173\u95ED",en:"Close",ja:"\u9589\u3058\u308B",ko:"\uB2EB\uAE30",id:"Tutup"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u751F\u6548",en:"Bought! Takes effect next opening",ja:"\u8CFC\u5165\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Dibeli! Berlaku saat buka berikutnya"},"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED":{"zh-Hans":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u4F1A\u6765\u4E0A\u73ED",en:"Hired! They start next opening",ja:"\u96C7\u3063\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u51FA\u52E4",ko:"\uACE0\uC6A9 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uCD9C\uADFC",id:"Direkrut! Mulai kerja saat buka berikutnya"},"\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B":{"zh-Hans":"\u5C55\u793A\u67DC\u6EE1\u4E86\uFF01\u5148\u5356\u6389\u4E00\u4E9B",en:"The display case is full! Sell some first",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C\u3044\u3063\u3071\u3044\uFF01\u5148\u306B\u58F2\u308D\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC774 \uAF49 \uCC3C\uC5B4\uC694! \uBA3C\uC800 \uC880 \uD314\uC544\uC694",id:"Etalase penuh! Jual dulu sebagian"},"\u5B8C\u6210\uFF01{0}":{"zh-Hans":"\u5B8C\u6210\uFF01{0}",en:"Done! {0}",ja:"\u5B8C\u6210\uFF01{0}",ko:"\uC644\uC131! {0}",id:"Jadi! {0}"},"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09":{"zh-Hans":"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u70B9\u4F5C\u4E1A\u677F\uFF09",en:"Wrapping a daifuku \u2014 finish it first (tap the Work Board)",ja:"\u5927\u798F\u3092\u5305\u307F\u4E2D\u3001\u5148\u306B\u5305\u307F\u7D42\u3048\u3066\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uB294 \uC911, \uBA3C\uC800 \uB05D\uB0B4\uC694(\uC791\uC5C5\uD310 \uD0ED)",id:"Sedang membungkus daifuku, selesaikan dulu (ketuk Papan Kerja)"},"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB":{"zh-Hans":"\u5DF2\u7ECF\u6709\u7AF9\u7B7E\u4E86\uFF0C\u518D\u70B9\u767D\u7389\u3001\u7EA2\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB",en:"There is already a skewer \u2014 add mochi, red bean or strawberry",ja:"\u3082\u3046\u7AF9\u4E32\u304C\u3042\u308B\u3088\u3001\u767D\u7389\u30FB\u3042\u3093\u3053\u30FB\u3044\u3061\u3054\u3092\u523A\u305D\u3046",ko:"\uC774\uBBF8 \uAF2C\uCE58\uAC00 \uC788\uC5B4\uC694, \uACBD\uB2E8\xB7\uD325\xB7\uB538\uAE30\uB97C \uAFF0\uC5B4\uC694",id:"Sudah ada tusuk sate, tambahkan mochi, kacang merah, atau stroberi"},"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09":{"zh-Hans":"\u997C\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",en:"Mochi wrap won't go on a skewer (\xB4\u30FB\u03C9\u30FB`)",ja:"\u9905\u306E\u76AE\u306F\u4E32\u306B\u523A\u305B\u306A\u3044\u3088\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",ko:"\uB5A1\uD53C\uB294 \uAF2C\uCE58\uC5D0 \uC548 \uAFF0\uC838\uC694 (\xB4\u30FB\u03C9\u30FB`)",id:"Kulit mochi tidak bisa ditusuk (\xB4\u30FB\u03C9\u30FB`)"},"\u4E32\u597D\u9577\uFF01":{"zh-Hans":"\u4E32\u597D\u957F\uFF01",en:"So long!",ja:"\u9577\u3063\uFF01",ko:"\uC5C4\uCCAD \uAE38\uB2E4!",id:"Panjang banget!"},"\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09":{"zh-Hans":"\u8FD9\u4E32\u5DF2\u7ECF\u6BD4\u4F5C\u4E1A\u677F\u957F\u4E86\uFF08\u7B11\uFF09",en:"This skewer is longer than the board now (lol)",ja:"\u4F5C\u696D\u53F0\u3088\u308A\u9577\u304F\u306A\u3063\u305F\uFF08\u7B11\uFF09",ko:"\uC791\uC5C5\uD310\uBCF4\uB2E4 \uAE38\uC5B4\uC84C\uC5B4\uC694 (\u314B\u314B)",id:"Tusuknya sudah lebih panjang dari papan (wkwk)"},"\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427":{"zh-Hans":"\u2026\u53EF\u4EE5\u62FF\u53BB\u9493\u9C7C\u4E86\u5427",en:"\u2026you could go fishing with that",ja:"\u2026\u3082\u3046\u91E3\u308A\u306B\u4F7F\u3048\u308B\u3067\u3057\u3087",ko:"\u2026\uC774\uC81C \uB09A\uC2DC\uD574\uB3C4 \uB418\uACA0\uB294\uB370",id:"\u2026bisa dipakai mancing nih"},"\u758A\u597D\u9AD8\uFF01":{"zh-Hans":"\u53E0\u597D\u9AD8\uFF01",en:"So tall!",ja:"\u9AD8\u3063\uFF01",ko:"\uC5C4\uCCAD \uB192\uB2E4!",id:"Tinggi banget!"},"\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09":{"zh-Hans":"\u518D\u53E0\u4E0B\u53BB\u4F1A\u5012\u5594\u2026\uFF08\u8981\u8BD5\u8BD5\u770B\u5417\uFF09",en:"Any higher and it'll fall\u2026 (wanna try?)",ja:"\u3053\u308C\u4EE5\u4E0A\u7A4D\u3080\u3068\u5012\u308C\u308B\u3088\u2026\uFF08\u8A66\u3057\u3066\u307F\u308B\uFF1F\uFF09",ko:"\uB354 \uC313\uC73C\uBA74 \uBB34\uB108\uC9C8\uAC78\u2026(\uD574 \uBCFC\uB798?)",id:"Kalau ditambah bisa roboh\u2026 (mau coba?)"},"\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09":{"zh-Hans":"\u8F70\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",en:"CRASH \u2014 the tower fell (\xB4\uFF1B\u03C9\uFF1B`)",ja:"\u30AC\u30E9\u30AC\u30E9\u2014\u2014\u5854\u304C\u5012\u308C\u305F\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",ko:"\uC640\uB974\uB974 \u2014 \uD0D1\uC774 \uBB34\uB108\uC84C\uB2E4 (\xB4\uFF1B\u03C9\uFF1B`)",id:"BRUK \u2014 menaranya roboh (\xB4\uFF1B\u03C9\uFF1B`)"},\u54C8\u54C8\u54C8\u54C8\u54C8:{"zh-Hans":"\u54C8\u54C8\u54C8\u54C8\u54C8",en:"Hahahaha",ja:"\u3042\u306F\u306F\u306F\u306F\u306F",ko:"\u314B\u314B\u314B\u314B\u314B",id:"Wkwkwkwk"},"\u6211\u6709\u9304\u5230\uFF01":{"zh-Hans":"\u6211\u6709\u5F55\u5230\uFF01",en:"I got that on video!",ja:"\u64AE\u3063\u3061\u3083\u3063\u305F\uFF01",ko:"\uBC29\uAE08 \uCC0D\uC5C8\uC5B4!",id:"Aku rekam tadi!"},"\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u8001\u677F\u4F60\u8FD8\u597D\u5417\uFF08\u7B11\uFF09",en:"Boss, you okay? (lol)",ja:"\u5E97\u9577\u3001\u5927\u4E08\u592B\uFF1F\uFF08\u7B11\uFF09",ko:"\uC0AC\uC7A5\uB2D8 \uAD1C\uCC2E\uC544\uC694? (\u314B\u314B)",id:"Bos, kamu nggak apa-apa? (wkwk)"},"\u9019\u662F\u8868\u6F14\u55CE\uFF1F":{"zh-Hans":"\u8FD9\u662F\u8868\u6F14\u5417\uFF1F",en:"Is this a show?",ja:"\u3053\u308C\u3063\u3066\u30B7\u30E7\u30FC\uFF1F",ko:"\uC774\uAC70 \uACF5\uC5F0\uC774\uC5D0\uC694?",id:"Ini pertunjukan ya?"},"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F\u7A7A\u7684\uFF1A\u70B9\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u6765",en:"The Work Board is empty: tap any ingredient to put it on",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u3063\u307D\uFF1A\u597D\u304D\u306A\u98DF\u6750\u3092\u30BF\u30C3\u30D7\u3057\u3066\u8F09\u305B\u3088\u3046",ko:"\uC791\uC5C5\uD310\uC774 \uBE44\uC5C8\uC5B4\uC694: \uC544\uBB34 \uC7AC\uB8CC\uB098 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Papan Kerja kosong: ketuk bahan apa saja untuk menaruhnya"},\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F:{"zh-Hans":"\u7AF9\u7B7E\u4E0A\u8FD8\u6CA1\u6709\u4E1C\u897F",en:"Nothing on the skewer yet",ja:"\u7AF9\u4E32\u306B\u307E\u3060\u4F55\u3082\u306A\u3044",ko:"\uAF2C\uCE58\uC5D0 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC5B4\uC694",id:"Tusuk sate masih kosong"},"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u70AD\u706B\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The grill is full \u2014 take the ready ones off first",ja:"\u70AD\u706B\u304C\u3044\u3063\u3071\u3044\u3001\u713C\u3051\u305F\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uC22F\uBD88\uC774 \uAF49 \uCC3C\uC5B4\uC694, \uB2E4 \uAD6C\uC6B4 \uAC78 \uBA3C\uC800 \uAEBC\uB0B4\uC694",id:"Panggangan penuh, angkat yang sudah matang dulu"},"\u8D85\u9577\u4E32\uFF01":{"zh-Hans":"\u8D85\u957F\u4E32\uFF01",en:"Super-long skewer!",ja:"\u8D85\u30ED\u30F3\u30B0\u4E32\uFF01",ko:"\uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58!",id:"Tusuk super panjang!"},\u5275\u4F5C\u4E32:{"zh-Hans":"\u521B\u4F5C\u4E32",en:"Original Skewer",ja:"\u5275\u4F5C\u4E32",ko:"\uCC3D\uC791 \uAF2C\uCE58",id:"Tusuk Kreasi"},"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09":{"zh-Hans":"\u997C\u76AE\u4E0A\u653E\u70B9\u4E1C\u897F\u518D\u5305\uFF08\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09",en:"Put something on the wrap first (red bean \u2192 strawberry = Strawberry Daifuku)",ja:"\u76AE\u306B\u4F55\u304B\u8F09\u305B\u3066\u304B\u3089\u5305\u3082\u3046\uFF08\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\uFF09",ko:"\uB5A1\uD53C \uC704\uC5D0 \uBB54\uAC00 \uC62C\uB9AC\uACE0 \uAC10\uC2F8\uC694(\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0)",id:"Taruh sesuatu di kulit dulu (kacang merah \u2192 stroberi = Daifuku Stroberi)"},"{0} \u5C64\u9AD8\u5854\uFF01":{"zh-Hans":"{0} \u5C42\u9AD8\u5854\uFF01",en:"{0}-layer tower!",ja:"{0}\u6BB5\u30BF\u30EF\u30FC\uFF01",ko:"{0}\uCE35 \uD0D1!",id:"Menara {0} tingkat!"},"\u634F\uFF01":{"zh-Hans":"\u634F\uFF01",en:"Pinch!",ja:"\u3064\u307E\u3093\u3067\uFF01",ko:"\uAF2C\uC9D1\uACE0!",id:"Cubit!"},"\u5305\uFF01":{"zh-Hans":"\u5305\uFF01",en:"Wrap!",ja:"\u5305\u3093\u3067\uFF01",ko:"\uAC10\uC2F8\uACE0!",id:"Bungkus!"},"\u63C9\u5713\uFF01":{"zh-Hans":"\u63C9\u5706\uFF01",en:"Roll!",ja:"\u307E\u308B\u3081\u3066\uFF01",ko:"\uB3D9\uAE00\uAC8C!",id:"Bulatkan!"},"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":{"zh-Hans":"\u5DE8\u65E0\u9738\u795E\u79D8\u5927\u798F\uFF01",en:"Giant Mystery Daifuku!",ja:"\u5DE8\u5927\u30CA\u30BE\u5927\u798F\uFF01",ko:"\uCD08\uB300\uD615 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0!",id:"Daifuku Misteri Raksasa!"},"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":{"zh-Hans":"\u2026\u91CC\u9762\u4EC0\u4E48\u90FD\u6CA1\u6709",en:"\u2026there's nothing inside",ja:"\u2026\u4E2D\u306B\u4F55\u3082\u5165\u3063\u3066\u306A\u3044",ko:"\u2026\uC548\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uB124",id:"\u2026isinya kosong"},"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":{"zh-Hans":"\u54AC\u4E86\u4E09\u53E3\u8FD8\u6CA1\u54AC\u5230\u5E95\uFF01",en:"Three bites and I still haven't hit the bottom!",ja:"3\u53E3\u304B\u3058\u3063\u3066\u3082\u307E\u3060\u5E95\u306B\u5C4A\u304B\u306A\u3044\uFF01",ko:"\uC138 \uC785 \uBA39\uC5C8\uB294\uB370 \uC544\uC9C1 \uBC14\uB2E5\uC774 \uC548 \uBCF4\uC5EC!",id:"Sudah tiga gigitan belum sampai dasar!"},"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u53D1\uFF01",en:"One bite\u2026 strawberry explosion!",ja:"\u304B\u3058\u3063\u305F\u3089\u2026\u3044\u3061\u3054\u5927\u7206\u767A\uFF01",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 \uB538\uAE30 \uB300\uD3ED\uBC1C!",id:"Sekali gigit\u2026 ledakan stroberi!"},"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u5927\u798F\u91CC\u9762\u5305\u56E2\u5B50\uFF1F\uFF01\u5957\u5A03\u5417\uFF08\u7B11\uFF09",en:"Dango inside a daifuku?! Is this a nesting doll? (lol)",ja:"\u5927\u798F\u306E\u4E2D\u306B\u56E3\u5B50\uFF1F\uFF01\u30DE\u30C8\u30EA\u30E7\u30FC\u30B7\u30AB\uFF1F\uFF08\u7B11\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uC548\uC5D0 \uB2F9\uACE0?! \uB9C8\uD2B8\uB8CC\uC2DC\uCE74\uC57C? (\u314B\u314B)",id:"Dango di dalam daifuku?! Boneka matryoshka ya? (wkwk)"},"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u591A\u5230\u6EE1\u51FA\u6765\u4E86\uFF5E",en:"So much red bean it's spilling out~",ja:"\u3042\u3093\u3053\u304C\u3042\u3075\u308C\u305D\u3046\uFF5E",ko:"\uD325\uC774 \uB118\uCCD0\uD758\uB7EC~",id:"Kacang merahnya sampai tumpah~"},"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":{"zh-Hans":"\u54AC\u5F00\u8FD8\u6709\u4E00\u5C42\u76AE\u2026\u5343\u5C42\u5927\u798F\uFF1F",en:"Another wrap inside\u2026 a mille-feuille daifuku?",ja:"\u4E2D\u306B\u3082\u3046\u4E00\u679A\u76AE\u2026\u30DF\u30EB\u30D5\u30A3\u30FC\u30E6\u5927\u798F\uFF1F",ko:"\uC548\uC5D0 \uB610 \uB5A1\uD53C\uAC00\u2026 \uBC00\uD440\uC720 \uB2E4\uC774\uD6C4\uCFE0?",id:"Di dalamnya ada kulit lagi\u2026 daifuku mille-feuille?"},"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":{"zh-Hans":"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01",en:"Just strawberry? The refreshing kind!",ja:"\u3044\u3061\u3054\u3060\u3051\uFF1F\u3055\u3063\u3071\u308A\u6D3E\u3060\u306D\uFF01",ko:"\uB538\uAE30\uB9CC? \uC0C1\uD07C\uD30C\uAD6C\uB098!",id:"Cuma stroberi? Tipe segar!"},"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",en:"One bite\u2026 it's {0}! Didn't see that coming",ja:"\u304B\u3058\u3063\u305F\u3089\u2026{0}\uFF01\u610F\u5916\uFF5E",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 {0}! \uC758\uC678\uB124",id:"Sekali gigit\u2026 ternyata {0}! Tak terduga"},\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427:{"zh-Hans":"\u8FD9\u53EF\u4EE5\u5F53\u9493\u7AFF\u4E86\u5427",en:"You could use this as a fishing rod",ja:"\u3053\u308C\u91E3\u308A\u7AFF\u306B\u306A\u308B\u3067\u3057\u3087",ko:"\uC774\uAC70 \uB09A\uC2EF\uB300\uB85C \uC368\uB3C4 \uB418\uACA0\uB2E4",id:"Ini bisa jadi joran pancing"},"\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01":{"zh-Hans":"\u8FD9\u4E32\u6BD4\u6211\u7684\u624B\u8FD8\u957F\uFF01",en:"This skewer is longer than my arm!",ja:"\u3053\u306E\u4E32\u3001\u79C1\u306E\u8155\u3088\u308A\u9577\u3044\uFF01",ko:"\uC774 \uAF2C\uCE58 \uB0B4 \uD314\uBCF4\uB2E4 \uAE38\uC5B4!",id:"Tusuk ini lebih panjang dari lenganku!"},"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u597D\u957F\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u5417\uFF08\u7B11\uFF09",en:"Such a long skewer \u2014 can I finish it? (lol)",ja:"\u9577\u3044\u4E32\u3001\u98DF\u3079\u304D\u308C\u308B\u304B\u306A\uFF08\u7B11\uFF09",ko:"\uC5C4\uCCAD \uAE34 \uAF2C\uCE58, \uB2E4 \uBA39\uC744 \uC218 \uC788\uC744\uAE4C (\u314B\u314B)",id:"Panjang sekali, bisa habis nggak ya (wkwk)"},"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":{"zh-Hans":"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u9519\u8036",en:"A strawberry skewer?! Actually not bad",ja:"\u3044\u3061\u3054\u4E32\uFF1F\uFF01\u610F\u5916\u3068\u3044\u3044\u304B\u3082",ko:"\uB538\uAE30 \uAF2C\uCE58?! \uC758\uC678\uB85C \uAD1C\uCC2E\uC740\uB370",id:"Tusuk stroberi?! Lumayan juga"},"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u521B\u610F\uFF5E",en:"Red bean on a skewer? Creative~",ja:"\u3042\u3093\u3053\u3082\u523A\u305B\u308B\u306E\uFF1F\u72EC\u5275\u7684\uFF5E",ko:"\uD325\uB3C4 \uAFF8 \uC218 \uC788\uC5B4? \uCC3D\uC758\uC801\uC774\uB124~",id:"Kacang merah bisa ditusuk? Kreatif~"},"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":{"zh-Hans":"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01",en:"All one color! Jackpot!",ja:"\u5168\u90E8\u540C\u3058\u8272\uFF01\u3042\u304C\u308A\uFF01",ko:"\uC62C \uD55C \uC0C9\uAE54! \uB300\uBC15!",id:"Semua satu warna! Jackpot!"},"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":{"zh-Hans":"\u4E09\u8272\u56E2\u5B50\u2026\u5012\u8FC7\u6765\uFF1F",en:"Tricolor dango\u2026 upside down?",ja:"\u4E09\u8272\u56E3\u5B50\u2026\u9006\u3055\u307E\uFF1F",ko:"\uC0BC\uC0C9 \uB2F9\uACE0\u2026 \uAC70\uAFB8\uB85C?",id:"Dango tiga warna\u2026 terbalik?"},\u9019\u914D\u8272\u5F88\u6709\u500B\u6027:{"zh-Hans":"\u8FD9\u914D\u8272\u5F88\u6709\u4E2A\u6027",en:"What a bold color combo",ja:"\u500B\u6027\u7684\u306A\u914D\u8272\u3060\u306D",ko:"\uBC30\uC0C9\uC774 \uAC1C\uC131 \uC788\uB124",id:"Kombinasi warnanya unik"},\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594:{"zh-Hans":"\u8001\u677F\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594",en:"Boss is in a good mood today",ja:"\u5E97\u9577\u3001\u4ECA\u65E5\u306F\u3054\u6A5F\u5ACC\u3060\u306D",ko:"\uC0AC\uC7A5\uB2D8 \uC624\uB298 \uAE30\uBD84 \uC88B\uC73C\uC2DC\uB124",id:"Bos lagi senang hari ini ya"},"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":{"zh-Hans":"\u8FD9\u662F\u548C\u83D3\u5B50\u8FD8\u662F\u5EFA\u7B51\u7269\uFF1F",en:"Is this wagashi or architecture?",ja:"\u3053\u308C\u306F\u548C\u83D3\u5B50\uFF1F\u305D\u308C\u3068\u3082\u5EFA\u7BC9\uFF1F",ko:"\uC774\uAC74 \uD654\uACFC\uC790\uC57C, \uAC74\uCD95\uBB3C\uC774\uC57C?",id:"Ini wagashi atau bangunan?"},"\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09":{"zh-Hans":"\u8FD9\u8981\u4ECE\u54EA\u91CC\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09",en:"Where do I even start\u2026 (photo first)",ja:"\u3069\u3053\u304B\u3089\u98DF\u3079\u308C\u3070\u2026\uFF08\u307E\u305A\u5199\u771F\uFF09",ko:"\uC5B4\uB514\uBD80\uD130 \uBA39\uC5B4\uC57C \uD558\uC9C0\u2026(\uC0AC\uC9C4 \uBA3C\uC800)",id:"Mulai makan dari mana\u2026 (foto dulu)"},"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5":{"zh-Hans":"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u4F20\u9650\u52A8",en:"So tall! Posting this to my story",ja:"\u9AD8\u3044\uFF01\u30B9\u30C8\u30FC\u30EA\u30FC\u306B\u8F09\u305B\u3088\u3046",ko:"\uB192\uB2E4! \uC2A4\uD1A0\uB9AC\uC5D0 \uC62C\uB824\uC57C\uC9C0",id:"Tinggi! Mau aku unggah ke story"},"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":{"zh-Hans":"\u4E0A\u9762\u8FD8\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09",en:"There is even a flag on top (lol)",ja:"\u3066\u3063\u307A\u3093\u306B\u65D7\u307E\u3067\uFF08\u7B11\uFF09",ko:"\uC704\uC5D0 \uAE43\uBC1C\uAE4C\uC9C0 \uAF42\uD600 \uC788\uC5B4 (\u314B\u314B)",id:"Ada benderanya juga di atas (wkwk)"},"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":{"zh-Hans":"\u8349\u8393\u6D3E\u5BF9\uFF5E\uFF01",en:"Strawberry party~!",ja:"\u3044\u3061\u3054\u30D1\u30FC\u30C6\u30A3\u30FC\uFF5E\uFF01",ko:"\uB538\uAE30 \uD30C\uD2F0~!",id:"Pesta stroberi~!"},"\u5C31\u2026\u4E00\u9846{0}\uFF1F":{"zh-Hans":"\u5C31\u2026\u4E00\u9897{0}\uFF1F",en:"Just\u2026 one {0}?",ja:"\u2026{0}\u3072\u3068\u3064\u3060\u3051\uFF1F",ko:"\uADF8\uB0E5\u2026 {0} \uD558\uB098?",id:"Cuma\u2026 satu {0}?"},"\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027":{"zh-Hans":"\u770B\u8D77\u6765\u2026\u5F88\u6709\u4E2A\u6027",en:"It looks\u2026 very unique",ja:"\u898B\u305F\u76EE\u304C\u2026\u500B\u6027\u7684",ko:"\uBCF4\uAE30\uC5D0\u2026 \uAC1C\uC131 \uB118\uCE58\uB124",id:"Kelihatannya\u2026 unik sekali"},"\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86":{"zh-Hans":"\u8FD9\u662F\u827A\u672F\uFF0C\u6211\u6536\u4E0B\u4E86",en:"This is art. I'll take it",ja:"\u3053\u308C\u306F\u82B8\u8853\u3001\u3044\u305F\u3060\u304D\u307E\u3059",ko:"\uC774\uAC74 \uC608\uC220\uC774\uC57C, \uBC1B\uC744\uAC8C",id:"Ini seni, aku terima"},"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":{"zh-Hans":"\u6B38\uFF1F\u9001\u6211\u7684\u5417\uFF01",en:"Huh? For me?!",ja:"\u3048\uFF1F\u304F\u308C\u308B\u306E\uFF01",ko:"\uC5B4? \uB098 \uC8FC\uB294 \uAC70\uC57C!",id:"Eh? Buat aku?!"},"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA":{"zh-Hans":"\u60CA\u559C\uFF01\u5C31\u662F\u8FD9\u79CD\u611F\u89C9",en:"Surprise! That's exactly the vibe",ja:"\u30B5\u30D7\u30E9\u30A4\u30BA\uFF01\u3053\u3046\u3044\u3046\u306E\u3060\u3088",ko:"\uC11C\uD504\uB77C\uC774\uC988! \uBC14\uB85C \uC774 \uB290\uB08C",id:"Kejutan! Ini dia rasanya"},"\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u597D\uFF0C\u7B49\u5B83\u53D8\u91D1\u9EC4",en:"Not ready \u2014 wait until it turns golden",ja:"\u307E\u3060\u713C\u3051\u3066\u306A\u3044\u3001\u3053\u3093\u304C\u308A\u3059\u308B\u307E\u3067\u5F85\u3063\u3066",ko:"\uC544\uC9C1 \uB35C \uAD6C\uC6CC\uC84C\uC5B4\uC694, \uB178\uB987\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sampai keemasan"},"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86":{"zh-Hans":"\u8981\u5148\u4E32\u4E09\u9897\u767D\u56E2\u5B50\uFF0C\u518D\u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u6765",en:"Skewer three white mochi first, then tap the Work Board to put it here",ja:"\u767D\u3044\u56E3\u5B50\u30923\u3064\u4E32\u306B\u523A\u3057\u3066\u304B\u3089\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3053\u3053\u3078",ko:"\uD770 \uACBD\uB2E8 3\uAC1C\uB97C \uAFF0\uACE0 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Tusuk tiga mochi putih dulu, lalu ketuk Papan Kerja untuk menaruhnya"},"\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E4\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt, into the trash~",ja:"\u7126\u3052\u3061\u3083\u3063\u305F\u3001\u30DD\u30A4\uFF5E",ko:"\uD0D4\uB2E4, \uBC84\uB9AC\uC790~",id:"Gosong, buang~"},"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u70B9\u300C\u62B9\u8336\u7C89\u300D",en:'Tap "Matcha Powder"',ja:"\u300C\u62B9\u8336\u7C89\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uD0ED',id:'Ketuk "Bubuk Matcha"'},"\u9EDE\u300C\u71B1\u6C34\u300D":{"zh-Hans":"\u70B9\u300C\u70ED\u6C34\u300D",en:'Tap "Hot Water"',ja:"\u300C\u304A\u6E6F\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB728\uAC70\uC6B4 \uBB3C"\uC744 \uD0ED',id:'Ketuk "Air Panas"'},"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01":{"zh-Hans":"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF01",en:"Swipe left and right over the bowl!",ja:"\u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\uFF01",ko:"\uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C!",id:"Geser kiri-kanan di atas mangkuk!"},"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897":{"zh-Hans":"\u5148\u70B9\u300C\u8336\u5E2D\u300D\u653E\u7897",en:'Tap the "Tea Mat" for a bowl first',ja:"\u5148\u306B\u300C\u8336\u5E2D\u300D\u3067\u8336\u7897\u3092\u7F6E\u3053\u3046",ko:'\uBA3C\uC800 "\uB2E4\uC11D"\uC744 \uD0ED\uD574 \uADF8\uB987\uC744 \uB193\uC544\uC694',id:'Ketuk "Tikar Teh" dulu untuk mangkuk'},\u7C89\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7C89\u5DF2\u7ECF\u653E\u4E86",en:"Powder is already in",ja:"\u7C89\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uAC00\uB8E8\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Bubuknya sudah masuk"},"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D",en:'Add "Matcha Powder" first',ja:"\u5148\u306B\u300C\u62B9\u8336\u7C89\u300D\u3092\u5165\u308C\u3066",ko:'\uBA3C\uC800 "\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uB123\uC5B4\uC694',id:'Masukkan "Bubuk Matcha" dulu'},\u6C34\u5DF2\u7D93\u5012\u4E86:{"zh-Hans":"\u6C34\u5DF2\u7ECF\u5012\u4E86",en:"Water is already in",ja:"\u304A\u6E6F\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uBB3C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Airnya sudah dituang"},"\u8D77\u6CE1\u4E86\uFF01":{"zh-Hans":"\u8D77\u6CE1\u4E86\uFF01",en:"Frothy!",ja:"\u6CE1\u7ACB\u3063\u305F\uFF01",ko:"\uAC70\uD488 \uC644\uC131!",id:"Berbusa!"},\u9019\u683C\u662F\u7A7A\u7684:{"zh-Hans":"\u8FD9\u683C\u662F\u7A7A\u7684",en:"This slot is empty",ja:"\u3053\u306E\u67A0\u306F\u7A7A\u3063\u307D",ko:"\uC774 \uCE78\uC740 \uBE44\uC5B4 \uC788\uC5B4\uC694",id:"Slot ini kosong"},\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001:{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001",en:"No customer to give it to right now",ja:"\u4ECA\u306F\u6E21\u305B\u308B\u304A\u5BA2\u3055\u3093\u304C\u3044\u306A\u3044",ko:"\uC9C0\uAE08 \uC904 \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada pelanggan untuk diberi sekarang"},"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}":{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u70B9{0}",en:"Nobody ordered {0} right now",ja:"\u4ECA{0}\u3092\u983C\u3093\u3067\u3044\u308B\u304A\u5BA2\u3055\u3093\u306F\u3044\u306A\u3044",ko:"\uC9C0\uAE08 {0}\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada yang memesan {0} sekarang"},"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9":{"zh-Hans":"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u590D",en:"On the house! Patience restored",ja:"\u30B5\u30FC\u30D3\u30B9\uFF01\u6211\u6162\u304C\u56DE\u5FA9",ko:"\uC11C\uBE44\uC2A4! \uC778\uB0B4\uC2EC \uD68C\uBCF5",id:"Gratis! Kesabaran pulih"},"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u51C9\u4E86\uFF09+\xA5{0}",en:"(cold) +\xA5{0}",ja:"\uFF08\u51B7\u3081\u305F\uFF09+\xA5{0}",ko:"(\uC2DD\uC74C) +\xA5{0}",id:"(dingin) +\xA5{0}"},"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u53D8\u786C\uFF09+\xA5{0}",en:"(hardened) +\xA5{0}",ja:"\uFF08\u56FA\u304F\u306A\u3063\u305F\uFF09+\xA5{0}",ko:"(\uAD73\uC74C) +\xA5{0}",id:"(keras) +\xA5{0}"},"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01":{"zh-Hans":"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01",en:"Koharu: No snacking!",ja:"\u5C0F\u6625\uFF1A\u3064\u307E\u307F\u98DF\u3044\u30C0\u30E1\uFF01",ko:"\uCF54\uD558\uB8E8: \uD6D4\uCCD0 \uBA39\uC73C\uBA74 \uC548 \uB3FC!",id:"Koharu: Jangan mencuri!"},"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01":{"zh-Hans":"\u963F\u8BDA\uFF1A\u505A\u597D\u4E86\uFF01",en:"Makoto: Done!",ja:"\u8AA0\uFF1A\u3067\u304D\u305F\u3088\uFF01",ko:"\uB9C8\uCF54\uD1A0: \uB2E4 \uB410\uC5B4!",id:"Makoto: Sudah jadi!"},"\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01":{"zh-Hans":"\u6709\u53EA\u732B\u6E9C\u8FDB\u6765\u4E86\u2026\u5FEB\u70B9\u7260\uFF01",en:"A cat snuck in\u2026 tap it, quick!",ja:"\u732B\u304C\u5165\u3063\u3066\u304D\u305F\u2026\u65E9\u304F\u30BF\u30C3\u30D7\uFF01",ko:"\uACE0\uC591\uC774\uAC00 \uB4E4\uC5B4\uC654\uC5B4\u2026 \uBE68\uB9AC \uD0ED!",id:"Ada kucing masuk\u2026 cepat ketuk!"},"\u55B5\uFF5E":{"zh-Hans":"\u55B5\uFF5E",en:"Meow~",ja:"\u30CB\u30E3\uFF5E",ko:"\uC57C\uC639~",id:"Meong~"},"\u55B5\uFF01":{"zh-Hans":"\u55B5\uFF01",en:"Meow!",ja:"\u30CB\u30E3\u30C3\uFF01",ko:"\uC57C\uC639!",id:"Meong!"},"\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09":{"zh-Hans":"\u55B5\uFF5E\uFF08\u62DB\u8D22\u732B\u524D\u8F88\u597D\uFF09",en:"Meow~ (hello, Lucky Cat senpai)",ja:"\u30CB\u30E3\uFF5E\uFF08\u62DB\u304D\u732B\u5148\u8F29\u3053\u3093\u306B\u3061\u306F\uFF09",ko:"\uC57C\uC639~(\uB9C8\uB124\uD0A4\uB124\uCF54 \uC120\uBC30\uB2D8 \uC548\uB155\uD558\uC138\uC694)",id:"Meong~ (halo, senpai Kucing Keberuntungan)"},"\u9999\u6CB9\u9322 +\xA5{0}":{"zh-Hans":"\u9999\u6CB9\u94B1 +\xA5{0}",en:"Offering +\xA5{0}",ja:"\u304A\u8CFD\u92AD +\xA5{0}",ko:"\uC0C8\uC804 +\xA5{0}",id:"Koin persembahan +\xA5{0}"},"\u55B5\u266A":{"zh-Hans":"\u55B5\u266A",en:"Meow\u266A",ja:"\u30CB\u30E3\u266A",ko:"\uC57C\uC639\u266A",id:"Meong\u266A"},"\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09":{"zh-Hans":"\u88AB\u732B\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09",en:"The cat ate it (=\u2180\u03C9\u2180=)",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F\uFF08=\u2180\u03C9\u2180=\uFF09",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC5B4 \uBC84\uB838\uC5B4 (=\u2180\u03C9\u2180=)",id:"Dimakan kucing (=\u2180\u03C9\u2180=)"},"\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC":{"zh-Hans":"\u70E4\u597D\u7684\u9171\u6CB9\u56E2\u5B50\u70B9\u4E00\u4E0B\uFF0C\u4F1A\u81EA\u5DF1\u6CBE\u9171",en:"Tap a grilled mitarashi dango and it dips itself in sauce",ja:"\u713C\u3051\u305F\u307F\u305F\u3089\u3057\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u81EA\u52D5\u3067\u305F\u308C\u304C\u4ED8\u304F",ko:"\uB2E4 \uAD6C\uC6B4 \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uB97C \uD0ED\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC18C\uC2A4\uB97C \uBB3B\uD600\uC694",id:"Ketuk dango mitarashi yang matang, otomatis dicelup saus"},"\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E":{"zh-Hans":"\u597D\u4E0D\u5BB9\u6613\u53E0\u7684\u2026\u597D\u53EF\u60DC\uFF5E",en:"All that stacking\u2026 what a waste~",ja:"\u305B\u3063\u304B\u304F\u7A4D\u3093\u3060\u306E\u306B\u2026\u3082\u3063\u305F\u3044\u306A\u3044\uFF5E",ko:"\uD798\uB4E4\uAC8C \uC313\uC558\uB294\uB370\u2026 \uC544\uAE5D\uB2E4~",id:"Sudah susah payah ditumpuk\u2026 sayang sekali~"},\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F:{"zh-Hans":"\u6CA1\u6709\u8981\u4E22\u7684\u4E1C\u897F",en:"Nothing to throw away",ja:"\u6368\u3066\u308B\u3082\u306E\u304C\u306A\u3044",ko:"\uBC84\uB9B4 \uAC8C \uC5C6\uC5B4\uC694",id:"Tidak ada yang dibuang"},"\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70":{"zh-Hans":"\u{1F408} \u732B\u8981\u5077\u5403\u5C55\u793A\u67DC\uFF01\u70B9\u7260\u8D76\u8D70",en:"\u{1F408} The cat is going for the display case! Tap it to shoo it away",ja:"\u{1F408} \u732B\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3092\u72D9\u3063\u3066\u308B\uFF01\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u6255\u304A\u3046",ko:"\u{1F408} \uACE0\uC591\uC774\uAC00 \uC9C4\uC5F4\uC7A5\uC744 \uB178\uB824\uC694! \uD0ED\uD574\uC11C \uCAD3\uC544\uB0B4\uC694",id:"\u{1F408} Kucing mengincar etalase! Ketuk untuk mengusirnya"},"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1":{"zh-Hans":"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1",en:"\u{1F375} Swipe left and right over the bowl until it froths",ja:"\u{1F375} \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\u3001\u6CE1\u7ACB\u3064\u307E\u3067",ko:"\u{1F375} \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C, \uAC70\uD488\uC774 \uB0A0 \uB54C\uAE4C\uC9C0",id:"\u{1F375} Geser kiri-kanan di atas mangkuk sampai berbusa"},"\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09":{"zh-Hans":"\u{1F353} \u8FDE\u70B9\u4F5C\u4E1A\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u6765\uFF08{0}/3\uFF09",en:"\u{1F353} Keep tapping the Work Board to wrap the daifuku ({0}/3)",ja:"\u{1F353} \u4F5C\u696D\u53F0\u3092\u9023\u6253\u3057\u3066\u5927\u798F\u3092\u5305\u3082\u3046\uFF08{0}/3\uFF09",ko:"\u{1F353} \uC791\uC5C5\uD310\uC744 \uC5F0\uD0C0\uD574\uC11C \uB2E4\uC774\uD6C4\uCFE0\uB97C \uAC10\uC2F8\uC694({0}/3)",id:"\u{1F353} Ketuk Papan Kerja terus untuk membungkus daifuku ({0}/3)"},"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":{"zh-Hans":"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7EFF\u3001\u9171\u6CB9\u56E2\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u957F\u90FD\u53EF\u4EE5",en:"\u{1F361} Tricolor is Pink\u2192White\u2192Green, Mitarashi is White\xD73; skewer as long as you like",ja:"\u{1F361} \u4E09\u8272\u306F\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\u3001\u307F\u305F\u3089\u3057\u306F\u767D\u767D\u767D\u3002\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B",ko:"\u{1F361} \uC0BC\uC0C9\uC740 \uBD84\uD64D\u2192\uD770\u2192\uCD08\uB85D, \uBBF8\uD0C0\uB77C\uC2DC\uB294 \uD770\uD770\uD770; \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C",id:"\u{1F361} Tiga Warna: Pink\u2192Putih\u2192Hijau, Mitarashi: Putih\xD73; tusuk sepanjang apa pun"},"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32":{"zh-Hans":"\u{1F361} \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210\uFF0C\u6216\u7EE7\u7EED\u4E32\u6210\u8D85\u957F\u4E32",en:"\u{1F361} Tap the Work Board to finish, or keep going for a super-long skewer",ja:"\u{1F361} \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210\u3001\u7D9A\u3051\u3066\u8D85\u30ED\u30F3\u30B0\u4E32\u306B\u3057\u3066\u3082OK",ko:"\u{1F361} \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131\uD558\uAC70\uB098 \uACC4\uC18D \uAFF0\uC5B4 \uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58\uB85C",id:"\u{1F361} Ketuk Papan Kerja untuk selesai, atau lanjutkan jadi tusuk super panjang"},"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":{"zh-Hans":"\u{1F353} \u997C\u76AE\u2192\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u522B\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u70B9\u4F5C\u4E1A\u677F\u5305\uFF09",en:"\u{1F353} Wrap \u2192 Red Bean \u2192 Strawberry = Strawberry Daifuku; wrap anything else for a Mystery Daifuku (tap the Work Board to wrap)",ja:"\u{1F353} \u76AE\u2192\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\u3002\u307B\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5305\u3080\uFF09",ko:"\u{1F353} \uB5A1\uD53C\u2192\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0; \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0(\uC791\uC5C5\uD310 \uD0ED)",id:"\u{1F353} Kulit \u2192 Kacang Merah \u2192 Stroberi = Daifuku Stroberi; bungkus yang lain jadi Daifuku Misteri (ketuk Papan Kerja)"},"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"\u{1F5FC} \u60F3\u53E0\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"\u{1F5FC} Stack as high as you like (too high and it falls); tap the Work Board to finish",ja:"\u{1F5FC} \u3044\u304F\u3089\u3067\u3082\u7A4D\u3081\u308B\uFF08\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"\u{1F5FC} \uC6D0\uD558\uB294 \uB9CC\uD07C \uC313\uC544\uC694(\uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694); \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131",id:"\u{1F5FC} Tumpuk setinggi apa pun (terlalu tinggi bisa roboh); ketuk Papan Kerja untuk selesai"},"\u6C23\u8D70\u4E86\u2026":{"zh-Hans":"\u6C14\u8D70\u4E86\u2026",en:"Stormed off\u2026",ja:"\u6012\u3063\u3066\u5E30\u3063\u305F\u2026",ko:"\uD654\uB098\uC11C \uAC14\uC5B4\u2026",id:"Pergi dengan kesal\u2026"},"\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01":{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50\u70E4\u7126\u4E86\uFF01",en:"The mitarashi dango got burnt!",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50\u304C\u7126\u3052\u305F\uFF01",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uAC00 \uD0D4\uC5B4\uC694!",id:"Dango mitarashi gosong!"},\u6DBC\u6389\u4E86:{"zh-Hans":"\u51C9\u6389\u4E86",en:"Gone cold",ja:"\u51B7\u3081\u305F",ko:"\uC2DD\uC5C8\uC5B4\uC694",id:"Sudah dingin"},\u8B8A\u786C\u4E86:{"zh-Hans":"\u53D8\u786C\u4E86",en:"Hardened",ja:"\u56FA\u304F\u306A\u3063\u305F",ko:"\uAD73\uC5C8\uC5B4\uC694",id:"Mengeras"},"\u{1F3EE} \u6253\u70CA\u4E2D":{"zh-Hans":"\u{1F3EE} \u6253\u70CA\u4E2D",en:"\u{1F3EE} Closing",ja:"\u{1F3EE} \u9589\u5E97\u4E2D",ko:"\u{1F3EE} \uB9C8\uAC10 \uC911",id:"\u{1F3EE} Tutup"},"\u5012\u584C {0} \u6B21":{"zh-Hans":"\u5012\u584C {0} \u6B21",en:"{0} collapses",ja:"\u5012\u58CA {0} \u56DE",ko:"\uBD95\uAD34 {0}\uD68C",id:"Roboh {0} kali"},"\u8D95\u8D70\u8C93 {0} \u6B21":{"zh-Hans":"\u8D76\u8D70\u732B {0} \u6B21",en:"Shooed cats {0} times",ja:"\u732B\u3092\u8FFD\u3044\u6255\u3063\u305F {0} \u56DE",ko:"\uACE0\uC591\uC774 \uCAD3\uC544\uB0C4 {0}\uD68C",id:"Mengusir kucing {0} kali"},"\u88AB\u8C93\u5077\u5403 {0} \u500B":{"zh-Hans":"\u88AB\u732B\u5077\u5403 {0} \u4E2A",en:"{0} eaten by the cat",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F {0} \u500B",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC740 \uAC83 {0}\uAC1C",id:"{0} dimakan kucing"},"\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}":{"zh-Hans":"\u62DB\u8D22\u732B\u6536\u5230\u9999\u6CB9\u94B1 \xA5{0}",en:"Lucky-cat offerings \xA5{0}",ja:"\u62DB\u304D\u732B\u306E\u304A\u8CFD\u92AD \xA5{0}",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54 \uC0C8\uC804 \xA5{0}",id:"Koin kucing keberuntungan \xA5{0}"},\u6253\u70CA\u56C9:{"zh-Hans":"\u6253\u70CA\u5570",en:"Closing time",ja:"\u9589\u5E97\uFF5E",ko:"\uB9C8\uAC10~",id:"Tutup~"},"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>":{"zh-Hans":"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u94B1\u5305 <b>\xA5{1}</b>",en:"Today's income <b>\xA5{0}</b>\u3000Wallet <b>\xA5{1}</b>",ja:"\u4ECA\u65E5\u306E\u58F2\u4E0A <b>\xA5{0}</b>\u3000\u8CA1\u5E03 <b>\xA5{1}</b>",ko:"\uC624\uB298 \uC218\uC785 <b>\xA5{0}</b>\u3000\uC9C0\uAC11 <b>\xA5{1}</b>",id:"Pendapatan hari ini <b>\xA5{0}</b>\u3000Dompet <b>\xA5{1}</b>"},"\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D":{"zh-Hans":"\u5F00\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C14\u8D70 {1} \u4F4D",en:"{0} happy customers \xB7 {1} stormed off",ja:"\u6E80\u8DB3\u3057\u305F\u304A\u5BA2\u3055\u3093 {0} \u4EBA\u30FB\u6012\u3063\u3066\u5E30\u3063\u305F {1} \u4EBA",ko:"\uB9CC\uC871\uD55C \uC190\uB2D8 {0}\uBA85 \xB7 \uD654\uB098\uC11C \uAC04 \uC190\uB2D8 {1}\uBA85",id:"{0} pelanggan senang \xB7 {1} pergi kesal"},"\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64":{"zh-Hans":"\u521B\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u53E0\u4E86 {1} \u5C42",en:"{0} creations \xB7 tallest stack {1} layers",ja:"\u5275\u4F5C {0} \u500B\u30FB\u6700\u9AD8 {1} \u6BB5",ko:"\uCC3D\uC791 {0}\uAC1C \xB7 \uCD5C\uACE0 {1}\uCE35",id:"{0} kreasi \xB7 tumpukan tertinggi {1} tingkat"},\u958B\u4E0B\u4E00\u5929:{"zh-Hans":"\u5F00\u4E0B\u4E00\u5929",en:"Next day",ja:"\u6B21\u306E\u65E5\u3078",ko:"\uB2E4\uC74C \uB0A0",id:"Hari berikutnya"},\u66AB\u505C\u4E2D:{"zh-Hans":"\u6682\u505C\u4E2D",en:"Paused",ja:"\u4E00\u6642\u505C\u6B62\u4E2D",ko:"\uC77C\uC2DC\uC815\uC9C0",id:"Dijeda"},\u7E7C\u7E8C:{"zh-Hans":"\u7EE7\u7EED",en:"Resume",ja:"\u518D\u958B",ko:"\uACC4\uC18D",id:"Lanjut"},\u56DE\u904A\u6232:{"zh-Hans":"\u56DE\u6E38\u620F",en:"Back to game",ja:"\u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\uAC8C\uC784\uC73C\uB85C",id:"Kembali ke game"},"{0}\uFF08{1}\uFF09":{"zh-Hans":"{0}\uFF08{1}\uFF09",en:"{0} ({1})",ja:"{0}\uFF08{1}\uFF09",ko:"{0} ({1})",id:"{0} ({1})"},\u7E7C\u7E8C\u71DF\u696D:{"zh-Hans":"\u7EE7\u7EED\u8425\u4E1A",en:"Keep Open",ja:"\u55B6\u696D\u3092\u518D\u958B",ko:"\uC601\uC5C5 \uACC4\uC18D",id:"Lanjut Buka"},\u8A2D\u5B9A:{"zh-Hans":"\u8BBE\u7F6E",en:"Settings",ja:"\u8A2D\u5B9A",ko:"\uC124\uC815",id:"Pengaturan"},\u9280\u884C\u7A97\u53E3:{"zh-Hans":"\u94F6\u884C\u7A97\u53E3",en:"Bank Window",ja:"\u9280\u884C\u7A93\u53E3",ko:"\uC740\uD589 \uCC3D\uAD6C",id:"Loket Bank"},\u91CD\u65B0\u958B\u59CB:{"zh-Hans":"\u91CD\u65B0\u5F00\u59CB",en:"Restart",ja:"\u3084\u308A\u76F4\u3059",ko:"\uB2E4\uC2DC \uC2DC\uC791",id:"Mulai Ulang"},\u56DE\u5230\u4E3B\u9801:{"zh-Hans":"\u56DE\u5230\u4E3B\u9875",en:"Back to Home",ja:"\u30DB\u30FC\u30E0\u306B\u623B\u308B",ko:"\uD648\uC73C\uB85C",id:"Ke Beranda"}};var Vl=["zh-Hant","zh-Hans","en","ja","ko","id"],gr="zh-Hant";function Xh(i){if(i&&Vl.indexOf(i)>=0)return i;try{let t=localStorage.getItem("izakaya-lang");if(t&&Vl.indexOf(t)>=0)return t}catch{}let e=(navigator.language||"").toLowerCase();return/^zh-(tw|hk|mo|hant)/.test(e)?"zh-Hant":e.startsWith("zh")?"zh-Hans":e.startsWith("ja")?"ja":e.startsWith("ko")?"ko":e.startsWith("id")||e.startsWith("ms")?"id":e.startsWith("en")?"en":"zh-Hant"}function Ge(i,...e){let t=i;if(gr!=="zh-Hant"){let n=Wh[i];n&&n[gr]&&(t=n[gr])}return e.length?t.replace(/\{(\d)\}/g,(n,s)=>e[s]):t}var kg={sanshoku:120,mitarashi:140,daifuku:220,matcha:180},fo={sanshoku:"\u4E09\u8272\u7CF0\u5B50",mitarashi:"\u91AC\u6CB9\u7CF0\u5B50",daifuku:"\u8349\u8393\u5927\u798F",matcha:"\u62B9\u8336",omakase:"\u96A8\u4FBF\u505A\uFF01",sozo:"\u5275\u4F5C\u548C\u83D3\u5B50",nazo:"\u795E\u79D8\u5927\u798F"},xs=150,qh="izakaya-wagashi3d-v1";function Bg(){let i=null;try{i=JSON.parse(localStorage.getItem(qh))}catch{}return i=i&&typeof i=="object"?i:{},i.v=1,i.day=Math.max(1,i.day|0),i.wallet=Math.max(0,+i.wallet||0),i.up=Object.assign({case:0,grill:0,fresh:0,seat:0,sign:0,maneki:0},i.up||{}),i.staff=Object.assign({girl:0,boy:0},i.staff||{}),i.best=Object.assign({tower:0,money:0},i.best||{}),i.tot=Object.assign({served:0,made:0,falls:0},i.tot||{}),i}var Wl=[{k:"case",e:"\u{1F5C4}\uFE0F",n:"\u5C55\u793A\u6AC3\u52A0\u5927",d:["\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C"],p:[2500]},{k:"grill",e:"\u{1F525}",n:"\u9577\u70AD\u706B",d:["\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32"],p:[1800]},{k:"fresh",e:"\u2744\uFE0F",n:"\u4FDD\u9BAE\u73BB\u7483\u6AC3",d:["\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC","\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577"],p:[1500,4e3]},{k:"seat",e:"\u{1FA91}",n:"\u7B49\u5019\u9577\u6905",d:["\u5BA2\u4EBA\u8010\u5FC3 +20%","\u5BA2\u4EBA\u8010\u5FC3 +40%"],p:[1200,3500]},{k:"sign",e:"\u{1F3EE}",n:"\u624B\u5BEB\u62DB\u724C",d:["\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%","\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%"],p:[3e3,7e3]},{k:"maneki",e:"\u{1F431}",n:"\u62DB\u8CA1\u8C93",d:["\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322"],p:[2e3]}],po=[{k:"girl",img:"staff-girl-2",n:"\u5C0F\u6625",role:"\u770B\u5E97",d:["\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93","\u624B\u8173\u66F4\u5FEB"],p:[3e3,6e3]},{k:"boy",img:"staff-boy-2",n:"\u963F\u8AA0",role:"\u8077\u4EBA",d:["\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B","\u505A\u5F97\u66F4\u5FEB"],p:[5e3,9e3]}],zg=3810326,mr={pink:16165309,white:16512748,green:10471290};function Hg(i,e){e=e||{},gr=Xh(e.lang),document.documentElement.lang=gr;{let h=document.querySelector(".cback");h&&(h.textContent=Ge("\u2190 \u56DE\u904A\u6232"));let p=document.getElementById("rot");p&&(p.textContent=Ge("\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411")),document.title=Ge("\u548C\u679C\u5B50\u5C4B")+"\uFF5C"+Ge("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B")}let t=e.root||document.body;{let h=document.querySelector(".cback");h&&(h.style.display="none")}let n=e.chars||{},s=Object.keys(n).filter(h=>n[h].ok&&n[h].walk),r=e.test?Vg(7):Math.random,a=Bg(),o=()=>{try{localStorage.setItem(qh,JSON.stringify(a))}catch{}},l=a.up,c={host(){try{return e.ingame&&parent!==window&&parent.wgWallet?parent.wgWallet:null}catch{return null}},get(){let h=this.host();return h?h.get():a.wallet},add(h){let p=this.host();p?p.add(h):(a.wallet=Math.max(0,a.wallet+h),o())}},d=l.case?8:6,_=48*[1,1.2,1.4][l.seat],f=[55,80,110][l.fresh],g=[28,42,60][l.fresh],y=[1,1.15,1.3][l.sign],T=l.grill?3:2,x=new co({canvas:i,antialias:!0});x.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),x.outputColorSpace=Xt,x.shadowMap.enabled=!0,x.shadowMap.type=va;let u=new is;u.background=new He(15983560);let b=new Kt(32,2,.1,60),P=(()=>{let h=new Uint8Array([90,170,255]),p=new rs(h,3,1,sr);return p.needsUpdate=!0,p.minFilter=p.magFilter=Ut,p})(),S=(h,p)=>new ui(Object.assign({color:h,gradientMap:P},p||{})),C=new rn({color:zg,side:jt});function A(h,p){let E=new At(h.geometry,C);return E.scale.setScalar(p||1.07),E.raycast=()=>{},h.add(E),h}function m(h,p,E){let L=new At(h,p);return E!==!1&&(L.castShadow=!0,L.receiveShadow=!0),L}function w(h,p,E){let L=document.createElement("canvas");L.width=h,L.height=p,E(L.getContext("2d"),h,p);let q=new Gs(L);return q.colorSpace=Xt,q.anisotropy=4,q}let H=(h,p,E)=>w(512,128,(L,q,re)=>{L.fillStyle=h,L.fillRect(0,0,q,re);for(let z=0;z<(E||40);z++){L.strokeStyle=p,L.globalAlpha=.15+Math.random()*.25,L.lineWidth=1+Math.random()*3,L.beginPath();let oe=Math.random()*re;L.moveTo(0,oe);for(let Ce=0;Ce<=8;Ce++)L.lineTo(Ce*q/8,oe+Math.sin(Ce+z)*4);L.stroke()}L.globalAlpha=1}),F=new os(16774112,10122328,1.25);u.add(F);let B=new ls(16771012,1.6);B.position.set(-4,9,6),B.castShadow=!0,B.shadow.mapSize.set(1024,1024),Object.assign(B.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:1,far:25}),B.shadow.bias=-.0015,u.add(B);let V=m(new qt(30,12),new Ai({map:H("#b98a5e","#6b4429",70)}));V.rotation.x=-Math.PI/2,V.position.set(0,0,-1),u.add(V);let J=w(1024,512,(h,p,E)=>{h.fillStyle="#efe2c8",h.fillRect(0,0,p,E),h.fillStyle="#fbf4e6";for(let L=0;L<8;L++)for(let q=0;q<4;q++)h.fillRect(L*p/8+6,q*E/4+6,p/8-12,E/4-12);h.fillStyle="#7a4f2e",h.fillRect(0,E-70,p,70),h.fillRect(0,0,p,16)}),D=m(new qt(16,6),new Ai({map:J}),!1);D.position.set(0,3,-2.8),u.add(D);let Z=w(512,256,(h,p,E)=>{h.fillStyle="#3f4f86",h.fillRect(0,0,p,E),h.fillStyle="#2f3c6b";for(let L=1;L<4;L++)h.fillRect(L*p/4-3,40,6,E);h.fillStyle="#fff6e6",h.font='bold 96px "Hiragino Mincho ProN","Noto Serif TC",serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u548C \u83D3 \u5B50",p/2,E/2+6),h.beginPath(),h.arc(p/2,34,18,0,7),h.fill()}),ee=m(new qt(3.6,.95),new Ai({map:Z,side:Ht}),!1);ee.position.set(0,3.42,-2.7),u.add(ee);let j=m(new vt(.05,.05,4,8),S(5978658));j.rotation.z=Math.PI/2,j.position.set(0,3.93,-2.68),u.add(j);function he(h){let p=new It,E=A(m(new Yt(.36,20,14),S(15223356,{emissive:8002058,emissiveIntensity:.6})),1.05);E.scale.y=1.25,p.add(E);let L=m(new vt(.2,.2,.08,14),S(2758672));L.position.y=.46,p.add(L);let q=L.clone();return q.position.y=-.46,p.add(q),p.position.set(h,3.4,-2.4),u.add(p),p}let K=[he(-4.9),he(4.9)],ae=m(new an(3,.12,.5),S(8015662));ae.position.set(-4.6,2.5,-2.55),u.add(ae);for(let h=0;h<3;h++){let p=A(m(new vt(.18,.22,.42,16),S([6258511,13216110,9062970][h])),1.06);p.position.set(-5.4+h*.6,2.77,-2.5),u.add(p)}let le=[-2.6,0,2.6],Pe=new It;u.add(Pe);let je=m(new an(8.6,1,1.2),new ui({map:H("#9b6a42","#5a3820"),gradientMap:P}));je.position.set(0,.5,-.45),Pe.add(je);let ie=m(new an(8.4,.06,1.05),S(16248801));ie.position.set(0,1.03,-.45),Pe.add(ie);let be=new At(new an(8.4,.75,1.05),new js({color:13625842,transparent:!0,opacity:.1,shininess:120,depthWrite:!1}));be.position.set(0,1.43,-.45),be.raycast=()=>{},Pe.add(be);let Ie=d===8?[-3.6,-2.57,-1.54,-.51,.51,1.54,2.57,3.6]:[-3.45,-2.1,-.75,.75,2.1,3.45],we=Ie.map((h,p)=>{let E=A(m(new vt(d===8?.38:.42,d===8?.34:.38,.05,24),S(16644851)),1.04);return E.position.set(h,1.09,-.35),E.userData.act="case",E.userData.i=p,Pe.add(E),{plate:E,item:null}}),Ee=m(new an(10.2,.3,2.8),new ui({map:H("#d9b07c","#9a6a3e",50),gradientMap:P}));Ee.position.set(0,.85,1.95),u.add(Ee);let Ve=1,Mt=[];function ze(h,p,E){return h.userData.act=p,Object.assign(h.userData,E||{}),Mt.push(h),h}we.forEach(h=>Mt.push(h.plate));let ot=[];function ht(h,p,E,L,q){let re=w(256,64,(oe,Ce,et)=>{oe.fillStyle="#fff8ea",Gg(oe,4,4,Ce-8,et-8,18),oe.fill(),oe.lineWidth=5,oe.strokeStyle="#3a2416",oe.stroke(),oe.fillStyle="#3a2416",oe.font='bold 44px "Noto Sans TC",sans-serif',oe.textAlign="center",oe.textBaseline="middle";let mt=Ge(h);oe.font="bold "+Math.min(44,Math.floor(44*(Ce-30)/Math.max(1,oe.measureText(mt).width)))+'px "Noto Sans TC",sans-serif',oe.fillText(mt,Ce/2,et/2+2)}),z=new At(new qt(L||.8,(L||.8)/4),new rn({map:re,transparent:!0}));return q?(z.rotation.x=-.35,z.position.set(p,Ve+.62,E)):(ot.push(z),z.rotation.x=-1.05,z.position.set(p,Ve+.14,E)),z.raycast=()=>{},u.add(z),z}let Je=.98,Tt=2.35;function St(h,p){let E=[];for(let q=0;q<=10;q++){let re=q/10*Math.PI/2;E.push(new Ze(Math.sin(re)*(p||.34)+.02,-Math.cos(re)*(p||.34)*.7))}let L=m(new qs(E,28),S(h,{side:Ht}));return A(L,1.05)}function pt(h,p,E,L,q){let re=new It;return re.position.set(p,Ve,E),L(re),u.add(re),ze(re,h),q&&(re.userData.lbl=E>1.5?ht(q,p,E+.62,.86):ht(q,p,E-.47,.74,!0)),re.userData.base=re.position.clone(),re}let Re={};Re.skewer=pt("skewer",-4.35,Je,h=>{let p=A(m(new vt(.2,.17,.4,16),S(7311194)),1.06);p.position.y=.2,h.add(p);for(let E=0;E<6;E++){let L=m(new vt(.012,.012,.3,5),S(15257498));L.position.set((E%3-1)*.06,.4,(E/3|0)*.06-.03),L.rotation.z=(E-2.5)*.06,h.add(L)}},"\u7AF9\u7C64");for(let[h,p,E]of[["pink",-3.62,"\u7C89"],["white",-2.92,"\u767D"],["green",-2.22,"\u7DA0"]])Re[h]=pt("dough",p,Je,L=>{let q=St(14273461,.33);q.position.y=.24,L.add(q);for(let re=0;re<5;re++){let z=A(m(new Yt(.11,16,12),S(mr[h])),1.08),oe=re*1.3;z.position.set(Math.cos(oe)*.14*(re?1:0),.2+(re?0:.06),Math.sin(oe)*.12*(re?1:0)),z.scale.y=.85,L.add(z)}},E+"\u767D\u7389"),Re[h].userData.c=h;Re.skin=pt("skin",.3,Je,h=>{for(let p=0;p<4;p++){let E=A(m(new vt(.3,.3,.035,26),S(16645110)),1.05);E.position.y=.03+p*.045,E.rotation.y=p,h.add(E)}},"\u9905\u76AE"),Re.anko=pt("anko",1.08,Je,h=>{let p=St(3090986,.32);p.position.y=.23,h.add(p);let E=m(new Yt(.27,20,12,0,Math.PI*2,0,Math.PI/2),S(5908002));E.scale.y=.4,E.position.y=.2,h.add(E)},"\u7D05\u8C46\u9921"),Re.berry=pt("berry",1.86,Je,h=>{let p=A(m(new vt(.34,.28,.2,8),S(13214823)),1.05);p.position.y=.1,h.add(p);for(let E=0;E<5;E++){let L=on();L.position.set(Math.cos(E*1.3)*.15*(E?1:0),.28,Math.sin(E*1.3)*.12*(E?1:0)),L.rotation.z=(E-2)*.4,h.add(L)}},"\u8349\u8393"),Re.tin=pt("tin",3.05,Je,h=>{let p=A(m(new vt(.2,.2,.44,18),S(4025146)),1.06);p.position.y=.22,h.add(p);let E=m(new vt(.21,.21,.07,18),S(13149007));E.position.y=.47,h.add(E)},"\u62B9\u8336\u7C89"),Re.kettle=pt("kettle",3.85,Je,h=>{let p=A(m(new Yt(.3,20,14),S(4209206)),1.05);p.scale.y=.8,p.position.y=.26,h.add(p);let E=m(new vt(.035,.06,.32,8),S(4209206));E.position.set(.32,.36,0),E.rotation.z=-.9,h.add(E);let L=m(new Ys(.18,.025,6,16,Math.PI),S(9071162));L.position.y=.5,h.add(L)},"\u71B1\u6C34"),Re.grill=pt("grill",-3.25,Tt,h=>{let p=A(m(new an(1.55,.32,.7),S(4867394)),1.03);p.position.y=.16,h.add(p);let E=m(new an(1.35,.04,.5),S(16742970,{emissive:16730640,emissiveIntensity:.9}),!1);E.position.y=.31,h.add(E),h.userData.coal=E;for(let L=0;L<7;L++){let q=m(new vt(.012,.012,.62,4),S(2762278),!1);q.rotation.x=Math.PI/2,q.position.set(-.6+L*.2,.36,0),h.add(q)}},"\u70AD\u706B"),Re.board=pt("board",-.95,Tt,h=>{let p=m(new an(1.9,.1,.95),new ui({map:H("#f0d7a8","#c39b62",30),gradientMap:P}));p.position.y=.05,h.add(p),A(p,1.02)},"\u4F5C\u696D\u677F"),Re.sauce=pt("sauce",.75,Tt,h=>{let p=St(7027234,.3);p.position.y=.21,h.add(p);let E=m(new wi(.28,24),S(12088366));E.rotation.x=-Math.PI/2,E.position.y=.17,h.add(E)},"\u91AC\u6C41"),Re.tea=pt("tea",2.2,Tt,h=>{let p=m(new vt(.55,.55,.02,30),S(9058874));p.position.y=.01,h.add(p)},"\u8336\u5E2D"),Re.trash=pt("trash",3.5,Tt,h=>{let p=A(m(new vt(.3,.25,.5,16,1,!0),S(9075306,{side:Ht})),1.05);p.position.y=.25,h.add(p)},"\u4E1F\u6389");function on(){let h=new It,p=A(m(new Yt(.1,14,10),S(14823997)),1.08);p.scale.set(1,1.25,1),h.add(p);let E=p.geometry,L=E.attributes.position;for(let re=0;re<L.count;re++){let z=L.getY(re);z<0&&(L.setX(re,L.getX(re)*(1+z*4)),L.setZ(re,L.getZ(re)*(1+z*4)))}L.needsUpdate=!0,E.computeVertexNormals();let q=m(new Xs(.09,.06,6),S(5216828));return q.position.y=.13,q.rotation.x=Math.PI,h.add(q),h}function Ct(h){let p=A(m(new Yt(.15,20,14),S(mr[h])),1.07);return p.scale.set(1,.92,1),p}function Gt(h){let p=new It,E=m(new vt(.018,.018,1.25,6),S(15257498));return E.rotation.z=Math.PI/2,E.position.x=.1,p.add(E),p.userData.balls=[],(h||[]).forEach((L,q)=>ln(p,L,q)),p}function ln(h,p,E){let L=Ct(p);return L.position.set(-.32+E*.3,0,0),h.add(L),h.userData.balls.push(L),lt(L),L}function Zt(){let h=new It,p=A(m(new Yt(.33,28,18),S(16644852)),1.05);p.scale.set(1,.72,1),p.position.y=.2,h.add(p);let E=on();E.position.set(.02,.43,.02),E.scale.setScalar(1.15),h.add(E);for(let L=0;L<9;L++){let q=m(new Yt(.018,5,4),S(16777215),!1),re=L*.7;q.position.set(Math.cos(re)*.22,.34+L%3*.02,Math.sin(re)*.2),h.add(q)}return h}function k(){let h=new It,p=St(3099194,.36);p.position.y=.26,h.add(p);let E=m(new vt(.15,.16,.06,18),S(3099194));E.position.y=.03,h.add(E);let L=m(new wi(.33,28),S(10189392));L.rotation.x=-Math.PI/2,L.position.y=.2,L.visible=!1,h.add(L),h.userData.surf=L;let q=new It;h.add(q),h.userData.foam=q;for(let re=0;re<26;re++){let z=m(new Yt(.03+re%3*.008,6,5),S(14281384),!1),oe=re*2.4,Ce=Math.sqrt(re/26)*.28;z.position.set(Math.cos(oe)*Ce,.21,Math.sin(oe)*Ce),z.scale.y=.5,z.visible=!1,q.add(z)}return h}function cn(){let h=new It,p=A(m(new vt(.045,.05,.45,10),S(14205066)),1.08);p.position.y=.42,h.add(p);let E=m(new vt(.13,.05,.22,14,1,!0),S(15654064,{side:Ht}));return E.position.y=.1,h.add(E),h}let U={t:0,money:0,served:0,angry:0,over:!1,paused:!1,started:!1,board:null,grill:T===3?[null,null,null]:[null,null],tea:null,cust:[null,null,null],nextCust:2,combo:0,maxTower:0,falls:0,made:0,treats:0,shoo:0,catAte:0,nextCat:35,lucky:0};window.__wg3=U,U._resize=()=>yo(),U._lblMinY=()=>Math.min(...ot.map(h=>new Tn().setFromObject(h).min.y)),U._lblN=()=>ot.length,U._sv=a,U._nslots=()=>we.length,U._end=()=>{U.t=xs,U.cust.forEach(h=>{h&&(h.st="done")})},U._case=()=>we.filter(h=>h.item).map(h=>h.item.kind),U._clearCase=()=>we.forEach(h=>{h.item&&(u.remove(h.item.o),h.item=null)});let dt=[];function ge(h,p,E){dt.push({t:0,dur:h,fn:p,done:E})}function lt(h){let p=h.scale.clone();ge(.22,E=>{let L=1+Math.sin(E*Math.PI)*.35;h.scale.set(p.x*L,p.y*(2-L)*1,p.z*L)},()=>h.scale.copy(p))}function Fe(h,p,E,L,q){let re=h.position.clone(),z=q==null?.8:q;ge(E||.35,oe=>{h.position.lerpVectors(re,p,oe),h.position.y+=Math.sin(oe*Math.PI)*z},L)}function Xe(h){let p=h.position.clone();ge(.3,E=>{h.position.x=p.x+Math.sin(E*30)*.06*(1-E)},()=>h.position.copy(p))}let R=fn("div","wg-hud",t);R.innerHTML='<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';let v=fn("div","wg-bubs",t),X=fn("div","wg-fx",t),ce=fn("div","wg-hint",t),se=fn("div","wg-toast",t),fe=fn("div","wg-book",t);fe.style.display="none";let de=(h,...p)=>"<p>"+Ge(h,...p)+"</p>";fe.innerHTML=`<div class="card"><h3>\u{1F4D6} ${Ge("\u505A\u6CD5")}</h3>
    ${de("<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210")}
    ${de("<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210")}
    ${de("<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86")}
    ${de("<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1")}
    ${de("\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002")}
    ${de("<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002")}
    ${de("\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01")}
    <button data-x="book">${Ge("\u77E5\u9053\u4E86")}</button></div>`;let Q=fn("div","wg-end",t);Q.style.display="none";let te=fn("div","wg-end",t);function xe(){return`<div class="card"><h2>\u{1F361} ${Ge("\u548C\u679C\u5B50\u5C4B")}\u3000<small>${Ge("\u7B2C {0} \u5929",a.day)}</small></h2>
      ${de("\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002")}
      ${de("\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E")}
      <button data-x="go">${Ge("\u958B\u5E97")}</button> <button data-x="shop" class="sub">\u{1F3EA} ${Ge("\u5546\u5E97")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Ge("\u505A\u6CD5")}</button> <a class="sub" href="../../index.html">${Ge("\u56DE\u904A\u6232")}</a></div>`}te.innerHTML=xe();let I=fn("div","wg-end",t);I.style.display="none",I.style.zIndex=7,I.innerHTML=`<div class="card"><h2>\u23F8 ${Ge("\u66AB\u505C\u4E2D")}</h2><button data-x="resume">${Ge("\u7E7C\u7E8C")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Ge("\u505A\u6CD5")}</button> <a class="sub" href="../../index.html">${Ge("\u56DE\u904A\u6232")}</a></div>`;let ne=fn("div","wg-end",t);ne.style.display="none";let $="up",_e=!1;function pe(){let h=$==="up"?Wl.map(p=>({k:p.k,e:p.e,n:Ge(p.n),d:p.d,p:p.p,lv:l[p.k],t:"up"})):po.map(p=>({k:p.k,img:p.img,n:Ge("{0}\uFF08{1}\uFF09",Ge(p.n),Ge(p.role)),d:p.d,p:p.p,lv:a.staff[p.k],t:"st"}));return`<div class="card shop"><h3>\u{1F3EA} ${Ge("\u5546\u5E97")} <span class="wal">\u{1F4B0} \xA5${c.get().toLocaleString()}</span></h3>
      <div class="tabs"><button data-x="stab" data-t="up" class="${$==="up"?"on":""}">\u2B06\uFE0F ${Ge("\u5347\u7D1A")}</button><button data-x="stab" data-t="st" class="${$==="st"?"on":""}">\u{1F64B} ${Ge("\u5E97\u54E1")}</button></div>
      <div class="list">${h.map(p=>{let E=p.lv>=p.p.length,L=E?0:p.p[p.lv];return`<div class="row"><div class="ic">${p.img?`<img src="../../img/${p.img}.webp" alt="">`:p.e}</div>
          <div class="tx"><b>${p.n}</b> <span class="lv">${"\u25CF".repeat(p.lv)}${"\u25CB".repeat(p.p.length-p.lv)}</span><br><small>${E?Ge("\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A"):(p.t==="st"&&p.lv?"\u2B06\uFE0F ":"")+Ge(p.d[p.lv])}</small></div>
          ${E?'<span class="max">MAX</span>':`<button data-x="buy" data-t="${p.t}" data-k="${p.k}" ${c.get()<L?"disabled":""}>\xA5${L.toLocaleString()}</button>`}</div>`}).join("")}</div>
      <p class="note">${Ge("\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548")}</p><button data-x="shopx">${Ge("\u95DC\u9589")}</button></div>`}function me(){ne.innerHTML=pe(),ne.style.display="flex"}let Oe=fn("div","wg-ctl",t);Oe.innerHTML='<button data-x="book">\u{1F4D6}</button><button data-x="pause">\u23F8</button>',t.addEventListener("click",h=>{let p=h.target.closest("[data-x]");if(!p)return;let E=p.dataset.x;if(E==="go"&&(te.style.display="none",U.started=!0),E==="book2"&&(fe.style.display="flex"),E==="book"){let L=fe.style.display==="none";fe.style.display=L?"flex":"none",U.paused=L?U.started:I.style.display!=="none"}if(E==="pause"){if(!U.started||U.over)return;U.paused=!0,I.style.display="flex"}if(E==="resume"&&(U.paused=!1,I.style.display="none"),E==="again"&&location.reload(),E==="shop"&&me(),E==="stab"&&($=p.dataset.t,me()),E==="buy"){let L=p.dataset.t==="up",q=p.dataset.k,re=(L?Wl:po).find(oe=>oe.k===q),z=L?l[q]:a.staff[q];if(!re||z>=re.p.length||c.get()<re.p[z])return;c.add(-re.p[z]),L?l[q]=z+1:a.staff[q]=z+1,o(),_e=!0,me(),Ue(L?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED")}if(E==="shopx"){if(ne.style.display="none",_e&&!U.started){location.reload();return}U.over&&(Q.innerHTML=Zl())}});function Ue(h,...p){se.textContent=Ge(h,...p),se.classList.remove("on"),se.offsetWidth,se.classList.add("on")}let ue=new O;function ke(h){ue.copy(h).project(b);let p=i.getBoundingClientRect();return[(ue.x+1)/2*p.width,(1-ue.y)/2*p.height]}function Be(h,p,E,...L){let[q,re]=ke(p),z=fn("div","ft "+(E||""),X);z.textContent=Ge(h,...L),z.style.left=q+"px",z.style.top=re+"px",setTimeout(()=>z.remove(),1100)}let Se={};function ct(){let h=new sn(128,128),p=new is;p.add(new os(16777215,10122328,1.6));let E=new ls(16777215,1.2);E.position.set(-2,4,3),p.add(E);let L=new Kt(30,1,.1,20),q={sanshoku:()=>{let Ce=Gt(["pink","white","green"]);return Ce.rotation.z=.5,Ce},mitarashi:()=>{let Ce=Gt(["white","white","white"]);return W(Ce,1,!0),Ce.rotation.z=.5,Ce},daifuku:()=>Zt(),matcha:()=>{let Ce=k();return Ae(Ce,3,1),Ce}},re=new Uint8Array(16384*4);for(let Ce in q){let et=q[Ce]();p.add(et);let mt=new Tn().setFromObject(et),bt=mt.getCenter(new O),vi=mt.getSize(new O).length();L.position.set(bt.x,bt.y+vi*.9,bt.z+vi*1.5),L.lookAt(bt),x.setRenderTarget(h),x.setClearColor(0,0),x.clear(),x.render(p,L),x.setRenderTarget(null),x.readRenderTargetPixels(h,0,0,128,128,re);let Mi=document.createElement("canvas");Mi.width=Mi.height=128;let vr=Mi.getContext("2d"),$l=vr.createImageData(128,128);for(let ws=0;ws<128;ws++)$l.data.set(re.subarray((127-ws)*512,(128-ws)*512),ws*512);vr.putImageData($l,0,0),Se[Ce]=Mi.toDataURL(),p.remove(et)}h.dispose(),x.setClearColor(15983560,1);let z=document.createElement("canvas");z.width=z.height=128;let oe=z.getContext("2d");oe.lineWidth=6,oe.strokeStyle="#3a2416",[["#9fc77a",64,100,34],["#fbf6ec",64,70,28],["#f6a9bd",64,44,22]].forEach(([Ce,et,mt,bt])=>{oe.beginPath(),oe.ellipse(et,mt,bt,bt*.8,0,0,7),oe.fillStyle=Ce,oe.fill(),oe.stroke()}),oe.font="bold 56px sans-serif",oe.textAlign="center",oe.textBaseline="middle",oe.lineWidth=8,oe.strokeText("?",100,34),oe.fillStyle="#ffd54a",oe.fillText("?",100,34),Se.omakase=z.toDataURL()}let wt={},Pn=new $s;function _i(h){return wt[h]||(wt[h]=Pn.load(h),wt[h].colorSpace=Xt),wt[h]}s.forEach(h=>["ok","walk","happy","worry","angry"].forEach(p=>n[h][p]&&_i(n[h][p])));let Di=["sanshoku","mitarashi","daifuku","matcha"];function mo(){let h=[0,1,2].filter(mt=>!U.cust[mt]);if(!h.length||!s.length)return;let p=U.cust.filter(Boolean).map(mt=>mt.name),E=s.filter(mt=>p.indexOf(mt)<0),L=E[Math.floor(r()*E.length)],q=h[Math.floor(r()*h.length)],re=r()<.35?2:1,z=[];for(let mt=0;mt<re;mt++)z.push(U.t>10&&r()<.2?"omakase":Di[Math.floor(r()*Math.min(Di.length,2+Math.floor(U.t/25)))]);let oe=new At(new qt(2.24,2.8),new rn({map:_i(n[L].walk),transparent:!0,alphaTest:.4}));oe.position.set(-7,1.4,-1.65),oe.rotation.x=-.12,u.add(oe);let Ce=fn("div","bub",v),et={name:L,i:q,m:oe,b:Ce,want:z,got:[],pat:_,st:"walk",face:"walk",anim:0};U.cust[q]=et,ys(et)}function ys(h){let p=h.b.querySelector(".pat i"),E=p?p.style.width:"100%",L=p?p.style.background:"";h.b.innerHTML=`<div class="ord"><div class="row">${h.want.map((q,re)=>`<span class="${h.got[re]?"done":""}"><img src="${Se[q]}" alt="${Ge(fo[q])}"><em>${Ge(fo[q])}</em></span>`).join("")}</div><div class="pat"><i style="width:${E};background:${L}"></i></div></div>`}function vn(h,p){h.face===p||!n[h.name][p]||(h.face=p,h.m.material.map=_i(n[h.name][p]),h.m.material.needsUpdate=!0)}function In(h,p){h.st="leave",vn(h,p?"happy":"angry"),h.b.classList.add("bye"),setTimeout(()=>{vn(h,"walk"),h.m.scale.x=1},900),setTimeout(()=>{u.remove(h.m),h.b.remove(),h.sy&&h.sy.remove(),U.cust[h.i]===h&&(U.cust[h.i]=null)},2600)}let xi=()=>Re.board.position.clone().add(new O(0,.11,0)),vs=h=>Re.grill.position.clone().add(new O(T===3?-.5+h*.5:-.38+h*.76,.48,0)),_r={pink:.27,white:.27,green:.27,anko:.3,berry:.3,skin:.05,skewer:.55},yi={pink:"\u7C89\u767D\u7389",white:"\u767D\u767D\u7389",green:"\u7DA0\u767D\u7389",anko:"\u7D05\u8C46\u9921",berry:"\u8349\u8393",skin:"\u9905\u76AE",skewer:"\u7AF9\u7C64"};function Ms(h){if(mr[h])return Ct(h);if(h==="anko"){let p=A(m(new Yt(.19,18,12),S(5908002)),1.06);return p.scale.y=.82,p}if(h==="berry"){let p=on();return p.scale.setScalar(1.3),p}if(h==="skin")return A(m(new vt(.42,.42,.04,30),S(16645110)),1.04);if(h==="skewer"){let p=new It,E=m(new vt(.016,.016,.62,6),S(15257498));E.position.y=.2,p.add(E);let L=new At(new qt(.22,.14),new rn({color:16777215,side:Ht}));L.position.set(.12,.44,0),p.add(L);let q=new At(new wi(.035,16),new rn({color:14169146,side:Ht}));return q.position.set(.12,.44,.002),p.add(q),p}}function Ss(){return we.findIndex(h=>!h.item)}function hn(h,p,E){let L=Ss();if(L<0)return Ue("\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B"),!1;let q=we[L];q.item=Object.assign({o:h,kind:p,age:0,stale:!1},E||{}),u.attach(h);let re=q.plate.getWorldPosition(new O).add(new O(0,p==="matcha"?.03:.12,0)),z=E&&E.h?Math.max(.55,Math.min(1.18,1.25/E.h)):1.18,oe=h.scale.x;return Fe(h,re,.45,()=>{lt(h)},1.1),ge(.45,Ce=>h.scale.setScalar(oe+(z-oe)*Ce)),Be("\u5B8C\u6210\uFF01{0}",re.clone().add(new O(0,.6,0)),"ok",E&&E.title?Ge(...[].concat(E.title)):Ge(fo[p])),!0}function go(h){let p=new It;p.position.copy(xi()),u.add(p);let E={mode:h,o:p,parts:[],h:0,wrap:0};if(h==="skewer"){let L=Gt([]);L.position.y=.15,p.add(L),E.d=L,E.stick=L.children[0]}return U.board=E,E}function bs(h,p){let E=U.board;if(E||(E=go(h==="skewer"?"skewer":"tower")),E.wrap)return Vt(p,"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09");if(E.mode==="skewer"){if(h==="skewer")return Vt(p,"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB");if(h==="skin")return Vt(p,"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09");let Ce=E.parts.length;E.parts.push(h);let et=Ms(h);h==="berry"&&(et.rotation.z=Math.PI/2,et.scale.setScalar(1.15)),h==="anko"&&et.scale.set(.8,.75,.8),et.position.set(-.32+Ce*.3,0,0),E.d.add(et),E.d.userData.balls.push(et),lt(et);let mt=Math.max(1.25,Ce*.3+.75);E.stick.scale.y=mt/1.25,E.stick.position.x=-.47+mt/2,E.d.position.x=-Math.max(0,Ce-2)*.15,E.d.userData.balls.forEach((bt,vi)=>{bt.position.y=-Math.pow(Math.max(0,vi-4),2)*.006*Math.max(0,Ce-4)/3}),Ce+1===6&&Es("\u4E32\u597D\u9577\uFF01"),Ce+1===10&&Ue("\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09"),Ce+1===15&&Ue("\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427");return}let L=Ms(h),q=_r[h],re=new It;re.position.y=E.h+(h==="skewer"?0:q/2),re.add(L),E.o.add(re),re.userData.k=h,E.parts.push(h),E.h+=q,re.position.y+=.7;let z=re.position.y-.7;ge(.18,Ce=>{re.position.y=z+.7*(1-Ce)*(1-Ce)},()=>{re.position.y=z,lt(re)}),U.maxTower=Math.max(U.maxTower,E.parts.length);let oe=E.parts.length;if(oe===6&&Es("\u758A\u597D\u9AD8\uFF01"),oe>=9&&r()<(oe-8)*.14){setTimeout(_o,220);return}oe===8&&Ue("\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09")}function Es(h){Be(h,xi().add(new O(0,1.1+(U.board?U.board.h:0)*.6,0)))}function _o(){let h=U.board;if(!h)return;U.board=null,U.falls++,Ue("\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09"),h.o.children.slice().forEach((E,L)=>{u.attach(E);let q=E.position.clone(),re=new O(q.x+(r()-.5)*3.2,Ve+.12,q.z+.2+r()*.9),z=E.rotation.z,oe=(r()-.5)*6;ge(.55+L*.03,Ce=>{E.position.lerpVectors(q,re,Ce),E.position.y=q.y+(re.y-q.y)*Ce*Ce+Math.sin(Ce*Math.PI)*.4,E.rotation.z=z+oe*Ce},()=>ge(.8,Ce=>E.scale.setScalar(1-Ce),()=>u.remove(E)))}),u.remove(h.o),U.cust.forEach(E=>{E&&E.st==="wait"&&(vn(E,"happy"),E.laugh=1.4)});let p=U.cust.find(E=>E&&E.st==="wait");p&&G(p,N(["\u54C8\u54C8\u54C8\u54C8\u54C8","\u6211\u6709\u9304\u5230\uFF01","\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09","\u9019\u662F\u8868\u6F14\u55CE\uFF1F"]))}function Vt(h,p,...E){Xe(h),Ue(p,...E)}function xo(){let h=U.board;if(!h)return Vt(Re.board,"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86");if(h.mode==="skewer"){if(!h.parts.length)return Vt(Re.board,"\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F");let p=h.parts.join();if(p==="pink,white,green"){U.board=null,hn(h.o,"sanshoku");return}if(p==="white,white,white"){let E=U.grill.findIndex(q=>!q);if(E<0)return Vt(Re.grill,"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");U.board=null;let L=h.d;u.attach(L),u.remove(h.o),Fe(L,vs(E),.4,null,.6),U.grill[E]={o:L,t:0,burnt:!1};return}U.board=null,U.made++,hn(h.o,"sozo",{parts:h.parts.slice(),mode:"skewer",h:.5,title:h.parts.length>=6?"\u8D85\u9577\u4E32\uFF01":"\u5275\u4F5C\u4E32"});return}if(h.parts[0]==="skin"&&h.parts.length>1&&h.parts.indexOf("skewer")<0)return xr(h);if(h.parts[0]==="skin"&&h.parts.length===1)return Vt(Re.board,"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09");U.board=null,U.made++,hn(h.o,"sozo",{parts:h.parts.slice(),mode:"tower",h:h.h,title:h.parts.length>=6?["{0} \u5C64\u9AD8\u5854\uFF01",h.parts.length]:"\u5275\u4F5C\u548C\u83D3\u5B50"})}function xr(h){h.wrap++;let p=h.wrap/3,E=h.parts.slice(1),L=Math.max(.3,h.h-.05),q=.3+Math.min(.25,E.length*.03);if(h.wrapM||(h.wrapM=A(m(new Yt(1,28,18,0,Math.PI*2,Math.PI/2,Math.PI/2),S(16644852,{side:Ht})),1.04),h.o.add(h.wrapM)),h.wrapM.geometry.dispose(),h.wrapM.geometry=new Yt(1,28,18,0,Math.PI*2,Math.PI/2-p*Math.PI/2*.98,Math.PI/2+p*Math.PI/2*.98),h.wrapM.children[0].geometry=h.wrapM.geometry,h.wrapM.scale.set(q+.05,L/2+.05,q+.05),h.wrapM.position.y=L/2,lt(h.o),Be(["\u634F\uFF01","\u5305\uFF01","\u63C9\u5713\uFF01"][h.wrap-1],xi().add(new O(0,.6+L,0))),h.wrap<3)return;U.board=null;let re=h.o.position.clone();if(u.remove(h.o),E.join()==="anko,berry"){let oe=Zt();oe.position.copy(re),u.add(oe),lt(oe),setTimeout(()=>hn(oe,"daifuku"),300);return}U.made++;let z=M(E.length);z.position.copy(re),u.add(z),lt(z),setTimeout(()=>hn(z,"nazo",{parts:E,h:.35+E.length*.08,title:E.length>=5?"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":"\u795E\u79D8\u5927\u798F"}),300)}function M(h){let p=new It,E=1+Math.min(.9,h*.09),L=A(m(new Yt(.33,28,18),S(16644852)),1.05);L.scale.set(E,.72*E,E),L.position.y=.2*E,p.add(L);let q=w(64,64,z=>{z.fillStyle="#e46b8a",z.font="bold 52px sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillText("?",32,36)}),re=new At(new qt(.26,.26),new rn({map:q,transparent:!0}));return re.position.set(0,.2*E+.12,.33*E+.01),re.raycast=()=>{},p.add(re),p}let N=h=>h[Math.floor(r()*h.length)];function Y(h,p){let E=h.parts||[],L=E.length,q=re=>E.filter(z=>z===re).length;return h.kind==="nazo"?L?L>=5?"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":q("berry")>=2?"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":E.some(re=>mr[re])?"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":q("anko")>=2?"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":q("skin")>=1?"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":E.join()==="berry"?"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":["\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",Ge(yi[E[0]])]:"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":h.mode==="skewer"?L>=10?N(["\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427","\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01"]):L>=6?"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":q("berry")===L?"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":q("anko")?"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":new Set(E).size===1&&L>=3?"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":E.join()==="green,white,pink"?"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":N(["\u9019\u914D\u8272\u5F88\u6709\u500B\u6027","\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594"]):L>=10?"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":L>=6?N(["\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09","\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5"]):E[L-1]==="skewer"?"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":q("berry")>=3?"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":L===1?["\u5C31\u2026\u4E00\u9846{0}\uFF1F",Ge(yi[E[0]])]:N(["\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027","\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86",p?"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA"])}function G(h,p){h.sy||(h.sy=fn("div","say",v)),h.sy.textContent=Ge(...[].concat(p)),h.sy.classList.remove("on"),h.sy.offsetWidth,h.sy.classList.add("on"),clearTimeout(h.syT),h.syT=setTimeout(()=>h.sy&&h.sy.classList.remove("on"),2800)}function W(h,p,E){h.userData.balls.forEach(L=>{let q=new He(mr.white).lerp(new He(14721104),Math.min(1,p)).lerp(new He(2759186),Math.max(0,p-1.4));E&&q.set(12614190),L.material=L.material.clone(),L.material.color.copy(q),E&&(L.material.emissive=new He(3807744),L.material.emissiveIntensity=.3)})}function Me(h){let p=U.grill.findIndex(q=>q&&Qe(q.o,h));if(p<0&&(p=U.grill.findIndex(q=>q&&q.t>=4&&!q.burnt)),p<0){U.grill.some(Boolean)?Ue("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"):Vt(Re.grill,"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86");return}let E=U.grill[p];if(E.burnt){U.grill[p]=null,Fe(E.o,Re.trash.position.clone().add(new O(0,.6,0)),.4,()=>u.remove(E.o)),Ue("\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(E.t<4){Ue("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"),Xe(E.o);return}U.grill[p]=null;let L=E.o;Fe(L,Re.sauce.position.clone().add(new O(0,.35,0)),.3,()=>{W(L,1,!0),lt(L);let q=()=>{hn(L,"mitarashi")||setTimeout(q,1500)};setTimeout(q,250)},.5)}function Ae(h,p,E){let L=h.userData.surf;L.visible=p>=1,L.material=L.material.clone(),L.material.color.set(p===1?8037194:p>=2?new He(6261299).lerp(new He(12179322),E||0):10189392),L.position.y=p===1?.09:.2,L.scale.setScalar(p===1?.74:1),h.userData.foam.children.forEach((q,re)=>q.visible=p>=2&&re<(E||0)*26)}function ye(h){let p=U.tea;if(h==="tea"){if(!p){let E=k();E.position.copy(Re.tea.position),E.position.y+=.02,u.add(E),lt(E),U.tea={o:E,stage:0,foam:0};return}return p.stage<2?Ue(p.stage===0?"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":"\u9EDE\u300C\u71B1\u6C34\u300D"):p.foam<1?Ue("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01"):void 0}if(h==="tin"){if(!p)return Vt(Re.tin,"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(p.stage>0)return Vt(Re.tin,"\u7C89\u5DF2\u7D93\u653E\u4E86");p.stage=1,Ae(p.o,1),lt(p.o);return}if(h==="kettle"){if(!p||p.stage<1)return Vt(Re.kettle,p?"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(p.stage>1)return Vt(Re.kettle,"\u6C34\u5DF2\u7D93\u5012\u4E86");p.stage=2,Ae(p.o,2,0),lt(p.o),Ue("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01");return}}let ve=null,Le=null,qe=0,Ke=0;function De(h){let p=U.tea;if(!p||p.stage<2||p.foam>=1)return;ve||(ve=cn(),u.add(ve)),ve.visible=!0;let E=i.getBoundingClientRect(),L=Le==null?0:(h-Le)/E.width;Le=h;let q=Math.sign(L);if(Math.abs(L)>.002&&(Ke+=Math.abs(L),q&&q!==qe&&(Ke>.02&&(p.foam=Math.min(1,p.foam+.09),Ae(p.o,2,p.foam)),qe=q,Ke=0)),ve.position.copy(p.o.position).add(new O(Math.sin(performance.now()/60)*.12*(Ke>0?1:.3),.18,0)),p.foam>=1){ve.visible=!1,Be("\u8D77\u6CE1\u4E86\uFF01",p.o.position.clone().add(new O(0,.8,0)),"ok");let re=p.o;p.done=!0;let z=()=>{hn(re,"matcha")?U.tea&&U.tea.o===re&&(U.tea=null):setTimeout(z,1500)};setTimeout(z,350)}}function Qe(h,p){for(;p;){if(p===h)return!0;p=p.parent}return!1}function Rt(h){return ft(h,!1)}function ft(h,p){let E=we[h];if(!E.item)return p?!1:Vt(E.plate,"\u9019\u683C\u662F\u7A7A\u7684");if(!p&&U.cat&&U.cat.slot===h&&U.cat.st==="eat")return ii();if(p&&U.cat&&U.cat.slot===h&&U.cat.st==="eat")return!1;let L=E.item,q=L.kind,re=q==="sozo"||q==="nazo";if(p&&re)return!1;let z=null,oe=-1;U.cust.forEach(bt=>{if(!bt||bt.st!=="wait")return;let vi=bt.want.findIndex((Mi,vr)=>(Mi===q||re&&Mi==="omakase")&&!bt.got[vr]);vi>=0&&(!z||bt.pat<z.pat)&&(z=bt,oe=vi)});let Ce=!1;if(!z&&re&&(U.cust.forEach(bt=>{bt&&bt.st==="wait"&&(!z||bt.pat<z.pat)&&(z=bt)}),Ce=!!z),!z)return p?!1:re?Vt(L.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001"):Vt(L.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}",Ge(fo[q]));E.item=null,Fe(L.o,z.m.position.clone().add(new O(0,-.1,.4)),.4,()=>u.remove(L.o),.9);let et=z.m.position.clone().add(new O(0,.6,.6));if(Ce)return z.pat=Math.min(_,z.pat+16),U.treats++,vn(z,"happy"),z.laugh=1.6,G(z,Y(L,!0)),Be("\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9",et,"ok"),!0;z.got[oe]=1;let mt;if(re){let bt=(L.parts||[]).length;mt=Math.min(700,90+bt*35+(bt>=6?120:0))*y,G(z,Y(L)),vn(z,"happy"),z.laugh=1.4}else mt=kg[q]*y*(L.stale?.5:1)*(1+Math.max(0,z.pat/_-.5)*.4);return re&&L.stale&&(mt*=.5),mt=Math.round(mt),U.money+=mt,Be(L.stale?q==="matcha"?"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":"+\xA5{0}",et,L.stale?"meh":"money",mt),ys(z),z.got.filter(Boolean).length===z.want.length&&(U.served++,U.combo++,z.st="done",setTimeout(()=>In(z,!0),re?1600:0)),!0}let rt={};po.forEach((h,p)=>{if(!a.staff[h.k])return;let E=new At(new qt(.92,2.55),new rn({map:_i("../../img/"+h.img+".webp"),transparent:!0,alphaTest:.4}));E.position.set(p?5:-4.85,1.28,-1.75),E.rotation.x=-.12,u.add(E),rt[h.k]={m:E,cd:2+p*3,lv:a.staff[h.k],hop:0,name:h.n}});function Lt(h){h.hop=.35}function Ne(h,p){Be(p,h.m.position.clone().add(new O(h===rt.girl?.9:-.9,1,.5)),"ok")}function Wt(h){let p=rt.girl;if(p){if(p.cd-=h,U.cat&&!l.maneki&&U.cat.st!=="run"&&U.cat.t>1.3&&(U.cat.st==="eat"||U.cat.t>2.5))ii(),Ne(p,"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01"),Lt(p);else if(p.cd<=0){p.cd=p.lv>=2?2:3.6;for(let L=0;L<we.length;L++)if(ft(L,!0)){Lt(p);break}}}let E=rt.boy;if(E&&(E.cd-=h,E.cd<=0)){E.cd=E.lv>=2?6.5:11;let L=[];U.cust.forEach(z=>{z&&z.st==="wait"&&z.want.forEach((oe,Ce)=>{!z.got[Ce]&&(oe==="sanshoku"||oe==="mitarashi"||oe==="daifuku")&&L.push(oe)})});let q=we.filter(z=>z.item).map(z=>z.item.kind),re=L.find(z=>{let oe=q.indexOf(z);return oe>=0?(q.splice(oe,1),!1):!0});if(re&&Ss()>=0){let z;re==="daifuku"?z=Zt():(z=Gt(re==="sanshoku"?["pink","white","green"]:["white","white","white"]),re==="mitarashi"&&W(z,1,!0)),z.position.copy(E.m.position).add(new O(-.5,.1,.7)),u.add(z),hn(z,re),Ne(E,"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01"),Lt(E)}else E.cd=2}for(let L in rt){let q=rt[L];q.hop>0&&(q.hop=Math.max(0,q.hop-h),q.m.position.y=1.28+Math.sin((.35-q.hop)/.35*Math.PI)*.14)}}let at=w(256,256,h=>{h.lineWidth=9,h.strokeStyle="#3a2416",h.lineJoin="round";let p=(E,L)=>{h.beginPath(),L(),h.fillStyle=E,h.fill(),h.stroke()};p("#fffaf2",()=>h.ellipse(128,180,72,62,0,0,7)),p("#fffaf2",()=>{h.moveTo(66,70),h.lineTo(80,18),h.lineTo(112,52),h.closePath()}),p("#f0a050",()=>{h.moveTo(190,70),h.lineTo(176,18),h.lineTo(144,52),h.closePath()}),p("#fffaf2",()=>h.ellipse(128,92,70,58,0,0,7)),h.save(),h.beginPath(),h.ellipse(128,92,66,54,0,0,7),h.clip(),h.fillStyle="#f0a050",h.beginPath(),h.ellipse(178,70,40,34,0,0,7),h.fill(),h.fillStyle="#3d3330",h.beginPath(),h.ellipse(78,60,30,22,0,0,7),h.fill(),h.restore(),h.beginPath(),h.ellipse(128,92,70,58,0,0,7),h.stroke(),h.lineWidth=7,h.beginPath(),h.arc(98,98,13,Math.PI*1.1,Math.PI*1.9),h.stroke(),h.beginPath(),h.arc(158,98,13,Math.PI*1.1,Math.PI*1.9),h.stroke(),h.fillStyle="#f29aa8",h.beginPath(),h.ellipse(86,116,11,7,0,0,7),h.ellipse(170,116,11,7,0,0,7),h.fill(),h.lineWidth=5,h.beginPath(),h.moveTo(118,112),h.quadraticCurveTo(123,120,128,112),h.quadraticCurveTo(133,120,138,112),h.stroke(),h.lineWidth=9,h.fillStyle="#3d3330",h.beginPath(),h.moveTo(196,200),h.quadraticCurveTo(250,190,232,130),h.stroke()}),un=null;if(l.maneki){let h=w(256,320,p=>{p.lineWidth=9,p.strokeStyle="#3a2416",p.lineJoin="round";let E=(L,q)=>{p.beginPath(),q(),p.fillStyle=L,p.fill(),p.stroke()};E("#fffaf2",()=>p.ellipse(128,225,80,82,0,0,7)),E("#fffaf2",()=>p.ellipse(70,92,22,46,-.3,0,7)),E("#fffaf2",()=>{p.moveTo(70,70),p.lineTo(82,16),p.lineTo(112,50),p.closePath()}),E("#fffaf2",()=>{p.moveTo(186,70),p.lineTo(174,16),p.lineTo(144,50),p.closePath()}),E("#fffaf2",()=>p.ellipse(128,98,74,62,0,0,7)),p.lineWidth=7,p.beginPath(),p.arc(100,100,13,Math.PI*1.1,Math.PI*1.9),p.stroke(),p.beginPath(),p.arc(156,100,13,Math.PI*1.1,Math.PI*1.9),p.stroke(),p.fillStyle="#f29aa8",p.beginPath(),p.ellipse(86,120,11,7,0,0,7),p.ellipse(170,120,11,7,0,0,7),p.fill(),p.lineWidth=9,E("#d8343a",()=>{p.rect(70,152,116,16)}),E("#f2c94c",()=>p.arc(128,178,15,0,7)),E("#f2c94c",()=>p.ellipse(165,240,34,44,0,0,7)),p.fillStyle="#3a2416",p.font="bold 26px serif",p.textAlign="center",p.fillText("\u798F",165,250)});un=new At(new qt(.62,.78),new rn({map:h,transparent:!0,alphaTest:.3})),un.position.set(4.72,Ve+.38,1.05),un.rotation.x=-.3,un.raycast=()=>{},u.add(un)}function Bt(){if(un){let L=new At(new qt(.75,.75),new rn({map:at,transparent:!0,alphaTest:.3}));L.position.set(5.6,2.18,-.45),L.rotation.x=-.15,L.userData.act="cat",u.add(L),U.cat={m:L,slot:-1,st:"walk",t:0};return}let h=we.map((L,q)=>L.item?q:-1).filter(L=>L>=0);if(!h.length)return;let p=h[Math.floor(r()*h.length)],E=new At(new qt(.75,.75),new rn({map:at,transparent:!0,alphaTest:.3}));E.position.set(5.4,2.18,-.45),E.rotation.x=-.15,E.userData.act="cat",u.add(E),U.cat={m:E,slot:p,st:"walk",t:0},Ue("\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01")}function ii(){let h=U.cat;if(!h||h.st==="run")return;if(h.slot<0){Be("\u55B5\uFF5E",h.m.position.clone().add(new O(0,.4,0)));return}let p=we[h.slot].item;p&&h.st==="eat"&&p.o.scale.setScalar(p.s0||p.o.scale.x),h.st="run",U.shoo++,Be("\u55B5\uFF01",h.m.position.clone().add(new O(0,.4,0)),"ok")}function Ln(h){let p=U.cat;if(p)if(p.t+=h,p.m.position.y=2.18+(p.st==="eat"?Math.abs(Math.sin(p.t*10))*.03:Math.abs(Math.sin(p.t*8))*.06),p.st==="walk"&&p.slot<0)p.m.position.x-=Math.min(1.6*h,p.m.position.x-4.8),p.m.position.x-4.8<.02&&(p.st="greet",p.t=0,Be("\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09",p.m.position.clone().add(new O(-.3,.5,0))));else if(p.st==="greet")p.m.rotation.z=Math.sin(p.t*6)*.08,p.t>=2.4&&(p.m.rotation.z=0,U.money+=100,U.lucky+=100,Be("\u9999\u6CB9\u9322 +\xA5{0}",p.m.position.clone().add(new O(0,.5,0)),"money",100),p.st="run");else if(p.st==="walk"){let E=Ie[p.slot];if(p.m.position.x-=Math.min(1.6*h,p.m.position.x-E),!we[p.slot].item){p.st="run";return}if(Math.abs(p.m.position.x-E)<.02){p.st="eat",p.t=0;let L=we[p.slot].item;L.s0=L.o.scale.x,Be("\u55B5\u266A",p.m.position.clone().add(new O(0,.4,0)))}}else if(p.st==="eat"){let E=we[p.slot].item;if(!E){p.st="run";return}E.o.scale.setScalar(E.s0*(1-Math.min(.6,p.t/4*.6))),p.t>=4&&(u.remove(E.o),we[p.slot].item=null,U.catAte++,Ue("\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09"),p.st="run")}else p.m.position.x+=5*h,p.m.scale.x=-1,p.m.position.x>6.5&&(u.remove(p.m),U.cat=null)}let Dn=new er,it=new Ze;function Ft(h){let p=i.getBoundingClientRect();it.set((h.clientX-p.left)/p.width*2-1,-(h.clientY-p.top)/p.height*2+1),Dn.setFromCamera(it,b);let E=Mt.slice();we.forEach(re=>re.item&&E.push(re.item.o)),U.grill.forEach(re=>re&&E.push(re.o)),U.board&&E.push(U.board.o),U.tea&&E.push(U.tea.o),U.cat&&E.push(U.cat.m);let L=Dn.intersectObjects(E,!0)[0];if(!L)return null;let q=L.object;for(let[re,z]of we.entries())if(z.item&&Qe(z.item.o,q))return{act:"case",i:re};for(let re of U.grill)if(re&&Qe(re.o,q))return{act:"grill",o:q};if(U.cat&&q===U.cat.m)return{act:"cat"};if(U.board&&Qe(U.board.o,q))return{act:"board"};if(U.tea&&Qe(U.tea.o,q))return{act:"tea"};for(;q&&!q.userData.act;)q=q.parent;return q?{act:q.userData.act,o:q,i:q.userData.i}:null}let Dt=null;i.addEventListener("pointerdown",h=>{if(!U.started||U.paused||U.over)return;let p=Ft(h);if(Dt={p,x:h.clientX,moved:0},p&&p.act==="tea"&&U.tea&&U.tea.stage>=2&&U.tea.foam<1){Le=h.clientX,qe=0,Ke=0,Dt.whisk=!0;try{i.setPointerCapture(h.pointerId)}catch{}}}),i.addEventListener("pointermove",h=>{Dt&&Dt.whisk&&De(h.clientX)});let _t=h=>{if(!Dt)return;let p=Dt;if(Dt=null,ve&&(ve.visible=!1),p.whisk){Le=null;return}let E=p.p;E&&Pt(E)};i.addEventListener("pointerup",_t),i.addEventListener("pointercancel",()=>{Dt=null,ve&&(ve.visible=!1)});function Pt(h){switch(h.act){case"skewer":case"skin":case"anko":case"berry":bs(h.act,h.o);break;case"dough":bs(h.o.userData.c,h.o);break;case"cat":ii();break;case"board":xo();break;case"grill":Me(h.o);break;case"sauce":Ue("\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC");break;case"tea":case"tin":case"kettle":ye(h.act);break;case"trash":if(U.board){let p=U.board.o,E=U.board.parts.length>=6;U.board=null,E&&Ue("\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E"),Fe(p,Re.trash.position.clone().add(new O(0,.5,0)),.35,()=>u.remove(p))}else if(U.tea&&!U.tea.done){let p=U.tea.o;U.tea=null,Fe(p,Re.trash.position.clone().add(new O(0,.5,0)),.35,()=>u.remove(p))}else Ue("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break;case"case":Rt(h.i);break}}window.__wg3act=(h,p)=>Pt(Object.assign({act:h,o:Re[h]||(h==="dough"?Re[p]:null)},h==="dough"?{o:Re[p]}:{},h==="case"?{i:p}:{})),window.__wg3whisk=h=>De(h),window.__wg3pos=(h,p)=>{let E;h==="case"?E=we[p].plate.getWorldPosition(new O).add(new O(0,.15,0)):h==="grillitem"?E=U.grill[p].o.position.clone():h==="teabowl"?E=U.tea.o.position.clone().add(new O(0,.2,0)):E=Re[h].position.clone().add(new O(0,h==="board"||h==="tea"?.08:.25,0));let L=i.getBoundingClientRect(),[q,re]=ke(E);return[q+L.left,re+L.top]};function Nn(){let h=U.board,p=[];if(h&&h.mode==="skewer"&&(h.parts.length<3?p.push(Re.pink,Re.white,Re.green):p.push(Re.board)),h&&h.mode==="tower"){let E=h.parts.join();E==="skin"?p.push(Re.anko):E==="skin,anko"?p.push(Re.berry):p.push(Re.board)}return U.tea&&(U.tea.stage===0?p.push(Re.tin):U.tea.stage===1&&p.push(Re.kettle)),U.grill.forEach(E=>E&&E.t>=4&&!E.burnt&&p.push(E.o)),U.cat&&p.push(U.cat.m),p}function yr(){let h=U.board;return U.cat&&U.cat.st!=="run"&&U.cat.slot>=0?["\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70"]:U.tea&&U.tea.stage>=2&&U.tea.foam<1?["\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1"]:h&&h.wrap?["\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09",h.wrap]:h&&h.mode==="skewer"?[h.parts.length<3?"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32"]:h&&h.mode==="tower"?[h.parts[0]==="skin"?"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210"]:null}ct();let Xl=performance.now(),Ts=0,ql=[];function yo(){{let et=document.querySelector(".cback");et&&(R.style.left=et.getBoundingClientRect().right+8+"px")}let h=t.clientWidth||innerWidth,p=t.clientHeight||innerHeight;x.setSize(h,p,!1),b.aspect=h/p;let E=window.__wgcam||{need:11.3,min:8,h:.47,z:.85,ly:1.92,lz:1.1},L=E.need/2/Math.tan(bl.degToRad(b.fov)/2)/b.aspect,q=Math.max(E.min,L),re=E.ly+Math.min(1.1,Math.max(0,2.16-b.aspect)),z=()=>{b.position.set(0,E.h*q,E.z*q+E.lz),b.lookAt(0,re,E.lz),b.updateProjectionMatrix(),b.updateMatrixWorld()};z();let oe=new O(0,Ve,3.12),Ce=new O;for(let et=0;et<40&&(Ce.copy(oe).project(b),!(Ce.y>-.9));et++)q*=1.03,z()}addEventListener("resize",yo),yo();function Yl(h){let p=Math.min(.05,(h-Xl)/1e3);Xl=h,document.hidden||Yh(U.started&&!U.paused&&!U.over?p:0,p),x.render(u,b),requestAnimationFrame(Yl)}function Yh(h,p){for(let z=dt.length-1;z>=0;z--){let oe=dt[z];oe.t+=p;let Ce=Math.min(1,oe.t/oe.dur);oe.fn(Ce),Ce>=1&&(dt.splice(z,1),oe.done&&oe.done())}if(Ts+=p,K.forEach((z,oe)=>z.rotation.z=Math.sin(Ts*1.3+oe)*.04),Re.grill.userData.coal.material.emissiveIntensity=.7+Math.sin(Ts*5)*.2,ql.forEach(z=>{z.userData.base&&(z.position.y=z.userData.base.y)}),ql=[],ce.textContent=(z=>z?Ge(...z):"")(yr()),ce.style.display=ce.textContent?"block":"none",!h){jl();return}U.t+=h,U.nextCust-=h,U.nextCust<=0&&U.t<xs-10&&(mo(),U.nextCust=Math.max(4.5,9-U.t/30)+r()*3),U.cust.forEach(z=>{if(!z)return;z.anim+=h;let oe=le[z.i];if(z.st==="walk")z.m.position.x+=Math.min(4*h,oe-z.m.position.x),z.m.position.y=1.4+Math.abs(Math.sin(z.anim*9))*.06,vn(z,"walk"),Math.abs(oe-z.m.position.x)<.02&&(z.st="wait",z.m.position.y=1.4,vn(z,"ok"),z.b.classList.add("on"));else if(z.st==="wait"){z.pat-=h;let Ce=z.pat/_;z.laugh>0?z.laugh-=h:vn(z,Ce<.35?"worry":"ok");let et=z.b.querySelector(".pat i");et&&(et.style.width=Math.max(0,Ce*100)+"%",et.style.background=Ce<.35?"#e85a4a":Ce<.6?"#f0b43a":"#7cc06a"),z.pat<=0&&(U.angry++,U.combo=0,In(z,!1),Be("\u6C23\u8D70\u4E86\u2026",z.m.position.clone().add(new O(0,.8,.5)),"bad"))}else z.st==="leave"&&z.face==="walk"&&(z.m.position.x+=4*h,z.m.position.y=1.4+Math.abs(Math.sin(z.anim*9))*.06)}),U.board&&U.board.mode==="tower"&&U.board.o.children.forEach((z,oe)=>{z!==U.board.wrapM&&(z.position.x=Math.sin(Ts*2.3)*.0035*Math.pow(oe,1.7),z.rotation.z=Math.sin(Ts*2.3+.4)*.004*Math.pow(oe,1.2))}),U.nextCat-=h,U.nextCat<=0&&!U.cat&&U.t<xs-15&&(Bt(),U.nextCat=38+r()*20),Ln(h),Wt(h),U.grill.forEach(z=>{if(!z)return;z.t+=h;let oe=z.t/4;W(z.o,oe),z.t>=11&&!z.burnt&&(z.burnt=!0,Ue("\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01")),z.o.position.y=vs(0).y}),we.forEach(z=>{let oe=z.item;if(!oe)return;oe.age+=h;let Ce=oe.kind==="matcha"?g:f;!oe.stale&&oe.age>Ce&&(oe.stale=!0,oe.o.traverse(et=>{et.isMesh&&et.material&&et.material.color&&et.material!==C&&(et.material=et.material.clone(),et.material.color.lerp(new He(10130054),.35))}),Be(oe.kind==="matcha"?"\u6DBC\u6389\u4E86":"\u8B8A\u786C\u4E86",oe.o.position.clone().add(new O(0,.5,0)),"meh"))}),U.t>=xs&&!U.over&&!U.cust.some(z=>z&&z.st==="wait")&&jh(),jl();let E=Math.max(0,xs-U.t),L=16+Math.min(1,U.t/xs)*8.5,q=Math.floor(L)%24,re=Math.floor((L-Math.floor(L))*60/5)*5;document.getElementById("wgT").textContent=E>0?Ge("\u7B2C {0} \u5929",a.day)+" \u{1F552} "+String(q).padStart(2,"0")+":"+String(re).padStart(2,"0"):Ge("\u{1F3EE} \u6253\u70CA\u4E2D"),document.getElementById("wgM").textContent="\u{1F4B0} \xA5"+U.money.toLocaleString(),document.getElementById("wgS").textContent="\u{1F60A} "+U.served+(U.angry?"\u3000\u{1F620} "+U.angry:"")}function jl(){let h=i.getBoundingClientRect();U.cust.forEach(p=>{if(!p)return;let[E,L]=ke(p.m.position.clone().add(new O(.78,.55,0)));if(p.b.style.transform=`translate(${E}px,${L}px)`,p.sy){let[q,re]=ke(p.m.position.clone().add(new O(0,1.5,0)));p.sy.style.transform=`translate(${q}px,${re}px)`}p.b.style.setProperty("--s",Math.min(1.25,Math.max(.7,h.height/420)))})}function Zl(){let h=[U.falls?Ge("\u5012\u584C {0} \u6B21",U.falls):"",U.shoo?Ge("\u8D95\u8D70\u8C93 {0} \u6B21",U.shoo):"",U.catAte?Ge("\u88AB\u8C93\u5077\u5403 {0} \u500B",U.catAte):"",U.lucky?Ge("\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}",U.lucky):""].filter(Boolean).join("\u30FB");return`<div class="card"><h2>\u{1F3EE} ${Ge("\u6253\u70CA\u56C9")}</h2>
      ${de("\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>",U.money.toLocaleString(),c.get().toLocaleString())}
      ${de("\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D",U.served,U.angry)}
      ${de("\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64",U.made,U.maxTower)}${h?"<p>"+h+"</p>":""}
      <button data-x="shop" class="sub">\u{1F3EA} ${Ge("\u5546\u5E97")}</button> <button data-x="again">${Ge("\u958B\u4E0B\u4E00\u5929")}</button> <a class="sub" href="../../index.html">${Ge("\u56DE\u904A\u6232")}</a></div>`}function jh(){U.over=!0,c.add(U.money),a.day+=1,a.best.tower=Math.max(a.best.tower,U.maxTower),a.best.money=Math.max(a.best.money,U.money),a.tot.served+=U.served,a.tot.made+=U.made,a.tot.falls+=U.falls,o(),Q.innerHTML=Zl(),Q.style.display="flex"}return requestAnimationFrame(Yl),U}function fn(i,e,t){let n=document.createElement(i);return n.className=e,t.appendChild(n),n}function Gg(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Vg(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}return eu(Wg);})();
