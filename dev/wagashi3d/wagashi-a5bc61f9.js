var Wagashi3D=(()=>{var vo=Object.defineProperty;var Zh=Object.getOwnPropertyDescriptor;var jh=Object.getOwnPropertyNames;var $h=Object.prototype.hasOwnProperty;var Jh=(i,e)=>{for(var t in e)vo(i,t,{get:e[t],enumerable:!0})},Kh=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of jh(e))!$h.call(i,s)&&s!==t&&vo(i,s,{get:()=>e[s],enumerable:!(n=Zh(e,s))||n.enumerable});return i};var Qh=i=>Kh(vo({},"__esModule",{value:!0}),i);var Vg={};Jh(Vg,{L:()=>Be,LANGS:()=>Vl,STAFF:()=>go,UPG:()=>Wl,pickLang:()=>Wh,start:()=>zg});var bc=0,jo=1,Ec=2;var tr=1,Sa=2,hs=3,pi=0,Yt=1,Gt=2,Ai=0,us=1,$o=2,Jo=3,Ko=4,Tc=5;var Ri=100,wc=101,Ac=102,Rc=103,Cc=104,Pc=200,Ic=201,Lc=202,Dc=203,Qo=204,el=205,Nc=206,Uc=207,Fc=208,Oc=209,kc=210,Bc=211,zc=212,Hc=213,Gc=214,qr=0,Yr=1,Zr=2,ji=3,jr=4,$r=5,Jr=6,Kr=7,nr=0,Vc=1,Wc=2,Gn=0,tl=1,nl=2,il=3,sl=4,rl=5,al=6,ol=7;var ll=300,Ci=301,ds=302,ba=303,Ea=304,Qr=1e3,Un=1001,ea=1002,Ft=1003,Xc=1004;var ir=1005;var nn=1006,Ta=1007;var ei=1008;var ln=1009,cl=1010,hl=1011,fs=1012,wa=1013,Cn=1014,Pn=1015,In=1016,Aa=1017,Ra=1018,Pi=1020,ul=35902,dl=35899,fl=1021,pl=1022,Ln=1023,Kn=1026,ti=1027,sr=1028,Ca=1029,mi=1030,Pa=1031;var Ia=1033,rr=33776,ar=33777,or=33778,lr=33779,La=35840,Da=35841,Na=35842,Ua=35843,Fa=36196,Oa=37492,ka=37496,Ba=37488,za=37489,cr=37490,Ha=37491,Ga=37808,Va=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,Za=37814,ja=37815,$a=37816,Ja=37817,Ka=37818,Qa=37819,eo=37820,to=37821,no=36492,io=36494,so=36495,ro=36283,ao=36284,hr=36285,oo=36286;var Ns=2300,ta=2301,Vr=2302,Ho=2303,Go=2400,Vo=2401,Wo=2402;var qc=3200;var ps=0,Yc=1,ni="",Wt="srgb",Us="srgb-linear",Fs="linear",pt="srgb";var Wr=7680;var Zc=519,jc=512,$c=513,Jc=514,ml=515,Kc=516,Qc=517,gl=518,_l=519,eh=35044;var xl="300 es",xn=2e3,$i=2001;function eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function th(){let i=Ji("canvas");return i.style.display="block",i}var $l={},Ki=null;function yl(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function nh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=nh(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=nh(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in $l||($l[e]=!0,Ge(...i))}function ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sh={[qr]:qr,[Zr]:Jr,[jr]:jr,[ji]:$r,[Yr]:Yr,[Jr]:Zr,[Kr]:Kr,[$r]:ji},On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jl=1234567,Ls=Math.PI/180,Qi=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function vl(i,e){return(i%e+e)%e}function nu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function iu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function su(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function ru(i,e=1){return e-Math.abs(vl(i,e*2)-e)}function au(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cu(i,e){return i+Math.random()*(e-i)}function hu(i){return i*(.5-Math.random())}function uu(i){i!==void 0&&(Jl=i);let e=Jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function du(i){return i*Ls}function fu(i){return i*Qi}function pu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ml(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),_=r((e-n)/2),f=a((e-n)/2),g=r((n-e)/2),y=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*_,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*_,o*c);break;case"ZXZ":i.set(l*_,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*y,l*g,o*c);break;case"YXY":i.set(l*g,o*u,l*y,o*c);break;case"ZYZ":i.set(l*y,l*g,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rh(i,e){if(e.constructor===Float32Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ah(i,e){if(e.constructor===Float32Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bl={DEG2RAD:Ls,RAD2DEG:Qi,generateUUID:ms,clamp:st,euclideanModulo:vl,mapLinear:nu,inverseLerp:iu,lerp:Ds,damp:su,pingpong:ru,smoothstep:au,smootherstep:ou,randInt:lu,randFloat:cu,randFloatSpread:hu,seededRandom:uu,degToRad:du,radToDeg:fu,isPowerOfTwo:pu,ceilPowerOfTwo:mu,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:gu,normalize:ah,denormalize:rh},Rl=class Rl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rl.prototype.isVector2=!0;var Ye=Rl,kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],_=n[s+3],f=r[a+0],g=r[a+1],y=r[a+2],b=r[a+3];if(_!==b||l!==f||c!==g||u!==y){let d=l*f+c*g+u*y+_*b;d<0&&(f=-f,g=-g,y=-y,b=-b,d=-d);let p=1-o;if(d<.9995){let E=Math.acos(d),C=Math.sin(E);p=Math.sin(p*E)/C,o=Math.sin(o*E)/C,l=l*p+f*o,c=c*p+g*o,u=u*p+y*o,_=_*p+b*o}else{l=l*p+f*o,c=c*p+g*o,u=u*p+y*o,_=_*p+b*o;let E=1/Math.sqrt(l*l+c*c+u*u+_*_);l*=E,c*=E,u*=E,_*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],_=r[a],f=r[a+1],g=r[a+2],y=r[a+3];return e[t]=o*y+u*_+l*g-c*f,e[t+1]=l*y+u*f+c*_-o*g,e[t+2]=c*y+u*g+o*f-l*_,e[t+3]=u*y-o*_-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),_=o(r/2),f=l(n/2),g=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=f*u*_+c*g*y,this._y=c*g*_-f*u*y,this._z=c*u*y+f*g*_,this._w=c*u*_-f*g*y;break;case"YXZ":this._x=f*u*_+c*g*y,this._y=c*g*_-f*u*y,this._z=c*u*y-f*g*_,this._w=c*u*_+f*g*y;break;case"ZXY":this._x=f*u*_-c*g*y,this._y=c*g*_+f*u*y,this._z=c*u*y+f*g*_,this._w=c*u*_-f*g*y;break;case"ZYX":this._x=f*u*_-c*g*y,this._y=c*g*_+f*u*y,this._z=c*u*y-f*g*_,this._w=c*u*_+f*g*y;break;case"YZX":this._x=f*u*_+c*g*y,this._y=c*g*_+f*u*y,this._z=c*u*y-f*g*_,this._w=c*u*_-f*g*y;break;case"XZY":this._x=f*u*_-c*g*y,this._y=c*g*_-f*u*y,this._z=c*u*y+f*g*_,this._w=c*u*_+f*g*y;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],_=t[10],f=n+o+_;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>_){let g=2*Math.sqrt(1+n-o-_);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>_){let g=2*Math.sqrt(1+o-n-_);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+_-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cl=class Cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),_=2*(r*n-a*t);return this.x=t+l*c+a*_-o*u,this.y=n+l*u+o*c-r*_,this.z=s+l*_+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cl.prototype.isVector3=!0;var O=Cl,Mo=new O,Kl=new kn,Pl=class Pl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],_=n[7],f=n[2],g=n[5],y=n[8],b=s[0],d=s[3],p=s[6],E=s[1],C=s[4],A=s[7],P=s[2],T=s[5],x=s[8];return r[0]=a*b+o*E+l*P,r[3]=a*d+o*C+l*T,r[6]=a*p+o*A+l*x,r[1]=c*b+u*E+_*P,r[4]=c*d+u*C+_*T,r[7]=c*p+u*A+_*x,r[2]=f*b+g*E+y*P,r[5]=f*d+g*C+y*T,r[8]=f*p+g*A+y*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],_=u*a-o*c,f=o*l-u*r,g=c*r-a*l,y=t*_+n*f+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return e[0]=_*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=g*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pl.prototype.isMatrix3=!0;var Ze=Pl,So=new Ze,Ql=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var rt=_u();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Ji("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xu=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var yu=0,Eo=new O,Kt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=nn,a=ei,o=Ln,l=ln,c=i.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=ms(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qr:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qr:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=ll;Kt.DEFAULT_ANISOTROPY=1;var Il=class Il{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],_=l[8],f=l[1],g=l[5],y=l[9],b=l[2],d=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(_-b)<.01&&Math.abs(y-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(_+b)<.1&&Math.abs(y+d)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,A=(g+1)/2,P=(p+1)/2,T=(u+f)/4,x=(_+b)/4,w=(y+d)/4;return C>A&&C>P?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=T/n,r=x/n):A>P?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=w/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=w/r),this.set(n,s,r,t),this}let E=Math.sqrt((d-y)*(d-y)+(_-b)*(_-b)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(d-y)/E,this.y=(_-b)/E,this.z=(f-u)/E,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;var Tt=Il,ia=class extends On{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ma=class Ma{constructor(e,t,n,s,r,a,o,l,c,u,_,f,g,y,b,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,_,f,g,y,b,d)}set(e,t,n,s,r,a,o,l,c,u,_,f,g,y,b,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=_,p[14]=f,p[3]=g,p[7]=y,p[11]=b,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),_=Math.sin(r);if(e.order==="XYZ"){let f=a*u,g=a*_,y=o*u,b=o*_;t[0]=l*u,t[4]=-l*_,t[8]=c,t[1]=g+y*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=y+g*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,g=l*_,y=c*u,b=c*_;t[0]=f+b*o,t[4]=y*o-g,t[8]=a*c,t[1]=a*_,t[5]=a*u,t[9]=-o,t[2]=g*o-y,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,g=l*_,y=c*u,b=c*_;t[0]=f-b*o,t[4]=-a*_,t[8]=y+g*o,t[1]=g+y*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,g=a*_,y=o*u,b=o*_;t[0]=l*u,t[4]=y*c-g,t[8]=f*c+b,t[1]=l*_,t[5]=b*c+f,t[9]=g*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*c,y=o*l,b=o*c;t[0]=l*u,t[4]=b-f*_,t[8]=y*_+g,t[1]=_,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*_+y,t[10]=f-b*_}else if(e.order==="XZY"){let f=a*l,g=a*c,y=o*l,b=o*c;t[0]=l*u,t[4]=-_,t[8]=c*u,t[1]=f*_+b,t[5]=a*u,t[9]=g*_-y,t[2]=y*_-g,t[6]=o*u,t[10]=b*_+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vu,e,Mu)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ii.crossVectors(n,fn),ii.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ii.crossVectors(n,fn)),ii.normalize(),br.crossVectors(fn,ii),s[0]=ii.x,s[4]=br.x,s[8]=fn.x,s[1]=ii.y,s[5]=br.y,s[9]=fn.y,s[2]=ii.z,s[6]=br.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],_=n[5],f=n[9],g=n[13],y=n[2],b=n[6],d=n[10],p=n[14],E=n[3],C=n[7],A=n[11],P=n[15],T=s[0],x=s[4],w=s[8],z=s[12],U=s[1],B=s[5],V=s[9],$=s[13],D=s[2],j=s[6],Q=s[10],Z=s[14],de=s[3],K=s[7],oe=s[11],le=s[15];return r[0]=a*T+o*U+l*D+c*de,r[4]=a*x+o*B+l*j+c*K,r[8]=a*w+o*V+l*Q+c*oe,r[12]=a*z+o*$+l*Z+c*le,r[1]=u*T+_*U+f*D+g*de,r[5]=u*x+_*B+f*j+g*K,r[9]=u*w+_*V+f*Q+g*oe,r[13]=u*z+_*$+f*Z+g*le,r[2]=y*T+b*U+d*D+p*de,r[6]=y*x+b*B+d*j+p*K,r[10]=y*w+b*V+d*Q+p*oe,r[14]=y*z+b*$+d*Z+p*le,r[3]=E*T+C*U+A*D+P*de,r[7]=E*x+C*B+A*j+P*K,r[11]=E*w+C*V+A*Q+P*oe,r[15]=E*z+C*$+A*Z+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],_=e[6],f=e[10],g=e[14],y=e[3],b=e[7],d=e[11],p=e[15],E=l*g-c*f,C=o*g-c*_,A=o*f-l*_,P=a*g-c*u,T=a*f-l*u,x=a*_-o*u;return t*(b*E-d*C+p*A)-n*(y*E-d*P+p*T)+s*(y*C-b*P+p*x)-r*(y*A-b*T+d*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],_=e[9],f=e[10],g=e[11],y=e[12],b=e[13],d=e[14],p=e[15],E=t*o-n*a,C=t*l-s*a,A=t*c-r*a,P=n*l-s*o,T=n*c-r*o,x=s*c-r*l,w=u*b-_*y,z=u*d-f*y,U=u*p-g*y,B=_*d-f*b,V=_*p-g*b,$=f*p-g*d,D=E*$-C*V+A*B+P*U-T*z+x*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/D;return e[0]=(o*$-l*V+c*B)*j,e[1]=(s*V-n*$-r*B)*j,e[2]=(b*x-d*T+p*P)*j,e[3]=(f*T-_*x-g*P)*j,e[4]=(l*U-a*$-c*z)*j,e[5]=(t*$-s*U+r*z)*j,e[6]=(d*A-y*x-p*C)*j,e[7]=(u*x-f*A+g*C)*j,e[8]=(a*V-o*U+c*w)*j,e[9]=(n*U-t*V-r*w)*j,e[10]=(y*T-b*A+p*E)*j,e[11]=(_*A-u*T-g*E)*j,e[12]=(o*z-a*B-l*w)*j,e[13]=(t*B-n*z+s*w)*j,e[14]=(b*C-y*P-d*E)*j,e[15]=(u*P-_*C+f*E)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,_=o+o,f=r*c,g=r*u,y=r*_,b=a*u,d=a*_,p=o*_,E=l*c,C=l*u,A=l*_,P=n.x,T=n.y,x=n.z;return s[0]=(1-(b+p))*P,s[1]=(g+A)*P,s[2]=(y-C)*P,s[3]=0,s[4]=(g-A)*T,s[5]=(1-(f+p))*T,s[6]=(d+E)*T,s[7]=0,s[8]=(y+C)*x,s[9]=(d-E)*x,s[10]=(1-(f+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,u=1/o,_=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=_,En.elements[9]*=_,En.elements[10]*=_,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=xn,l=!1){let c=this.elements,u=2*r/(t-e),_=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),y,b;if(l)y=r/(a-r),b=a*r/(a-r);else if(o===xn)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===$i)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=_,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xn,l=!1){let c=this.elements,u=2/(t-e),_=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),y,b;if(l)y=1/(a-r),b=a/(a-r);else if(o===xn)y=-2/(a-r),b=-(a+r)/(a-r);else if(o===$i)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=_,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ma.prototype.isMatrix4=!0;var St=Ma,Ui=new O,En=new St,vu=new O(0,0,0),Mu=new O(1,1,1),ii=new O,br=new O,fn=new O,tc=new St,nc=new kn,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],_=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Su=0,ic=new O,Fi=new kn,qn=new St,Er=new O,As=new O,bu=new O,Eu=new kn,sc=new O(1,0,0),rc=new O(0,1,0),ac=new O(0,0,1),oc={type:"added"},Tu={type:"removed"},Oi={type:"childadded",child:null},To={type:"childremoved",child:null},Qt=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Bn,n=new kn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ze}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return ic.copy(e).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(As,Er,this.up):qn.lookAt(Er,As,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(qn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tu),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let _=l[c];r(e.shapes,_)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),_=a(e.shapes),f=a(e.skeletons),g=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),_.length>0&&(n.shapes=_),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new O(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wu={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let d=t.getJointPose(b,n),p=this._getHandJoint(c,b);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=c.joints["index-finger-tip"],_=c.joints["thumb-tip"],f=u.position.distanceTo(_.position),g=.02,y=.005;c.inputState.pinching&&f>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=vl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wo(a,r,e+1/3),this.g=wo(a,r,e),this.b=wo(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return rt.workingToColorSpace($t.copy(this),e),Math.round(st($t.r*255,0,255))*65536+Math.round(st($t.g*255,0,255))*256+Math.round(st($t.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let _=a-o;switch(c=u<=.5?_/(a+o):_/(2-a-o),a){case n:l=(s-r)/_+(s<r?6:0);break;case s:l=(r-n)/_+2;break;case r:l=(n-s)/_+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Wt){rt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Tr);let n=Ds(si.h,Tr.h,t),s=Ds(si.s,Tr.s,t),r=Ds(si.l,Tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ze;ze.NAMES=oh;var is=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new O,Yn=new O,Ao=new O,Zn=new O,ki=new O,Bi=new O,lc=new O,Ro=new O,Co=new O,Po=new O,Io=new Tt,Lo=new Tt,Do=new Tt,li=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Yn.subVectors(n,t),Ao.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(Yn),l=Tn.dot(Ao),c=Yn.dot(Yn),u=Yn.dot(Ao),_=a*c-o*o;if(_===0)return r.set(0,0,0),null;let f=1/_,g=(c*l-o*u)*f,y=(a*u-o*l)*f;return r.set(1-g-y,y,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Io.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Io.fromBufferAttribute(e,t),Lo.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Yn.subVectors(e,t),Tn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Bi.subVectors(r,n),Ro.subVectors(e,n);let l=ki.dot(Ro),c=Bi.dot(Ro);if(l<=0&&c<=0)return t.copy(n);Co.subVectors(e,s);let u=ki.dot(Co),_=Bi.dot(Co);if(u>=0&&_<=u)return t.copy(s);let f=l*_-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ki,a);Po.subVectors(e,r);let g=ki.dot(Po),y=Bi.dot(Po);if(y>=0&&g<=y)return t.copy(r);let b=g*c-l*y;if(b<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(Bi,o);let d=u*y-g*_;if(d<=0&&_-u>=0&&g-y>=0)return lc.subVectors(r,s),o=(_-u)/(_-u+(g-y)),t.copy(s).addScaledVector(lc,o);let p=1/(d+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(ki,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Ar.subVectors(this.max,Rs),zi.subVectors(e.a,Rs),Hi.subVectors(e.b,Rs),Gi.subVectors(e.c,Rs),ri.subVectors(Hi,zi),ai.subVectors(Gi,Hi),Mi.subVectors(zi,Gi);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Mi.z,Mi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Mi.z,0,-Mi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Mi.y,Mi.x,0];return!No(t,zi,Hi,Gi,Ar)||(t=[1,0,0,0,1,0,0,0,1],!No(t,zi,Hi,Gi,Ar))?!1:(Rr.crossVectors(ri,ai),t=[Rr.x,Rr.y,Rr.z],No(t,zi,Hi,Gi,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,wr=new Rn,zi=new O,Hi=new O,Gi=new O,ri=new O,ai=new O,Mi=new O,Rs=new O,Ar=new O,Rr=new O,Si=new O;function No(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ut=new O,Cr=new Ye,Au=0,Fn=class extends On{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.array)}};var ks=class extends Fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends Fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ru=new Rn,Cs=new O,Uo=new O,ss=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ru.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(Uo)),this.expandByPoint(Cs.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cu=0,_n=new St,Fo=new Qt,Vi=new O,pn=new Rn,Ps=new Rn,Ht=new O,mn=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?Bs:ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(pn.min,Ps.min),pn.expandByPoint(Ht),Ht.addVectors(pn.max,Ps.max),pn.expandByPoint(Ht)):(pn.expandByPoint(Ps.min),pn.expandByPoint(Ps.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ht.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),Ht.add(Vi)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new O,l[z]=new O;let u=new O,_=new O,f=new O,g=new Ye,y=new Ye,b=new Ye,d=new O,p=new O;function E(z,U,B){c[z]=c[U]=c[B]=1,u.fromBufferAttribute(n,z),_.fromBufferAttribute(n,U),f.fromBufferAttribute(n,B),g.fromBufferAttribute(r,z),y.fromBufferAttribute(r,U),b.fromBufferAttribute(r,B),_.sub(u),f.sub(u),y.sub(g),b.sub(g);let V=1/(y.x*b.y-b.x*y.y);isFinite(V)&&(d.copy(_).multiplyScalar(b.y).addScaledVector(f,-y.y).multiplyScalar(V),p.copy(f).multiplyScalar(y.x).addScaledVector(_,-b.x).multiplyScalar(V),o[z].add(d),o[U].add(d),o[B].add(d),l[z].add(p),l[U].add(p),l[B].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,U=C.length;z<U;++z){let B=C[z],V=B.start,$=B.count;for(let D=V,j=V+$;D<j;D+=3)E(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let A=new O,P=new O,T=new O,x=new O;function w(z){T.fromBufferAttribute(s,z),x.copy(T);let U=o[z];A.copy(U),A.sub(T.multiplyScalar(T.dot(U))).normalize(),P.crossVectors(x,U);let V=P.dot(l[z])<0?-1:1;a.setXYZW(z,A.x,A.y,A.z,V)}for(let z=0,U=n.count;z<U;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,_=new O;if(e)for(let f=0,g=e.count;f<g;f+=3){let y=e.getX(f+0),b=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,d),u.subVectors(a,r),_.subVectors(s,r),u.cross(_),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),_.subVectors(s,r),u.cross(_),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,_=o.normalized,f=new c.constructor(l.length*u),g=0,y=0;for(let b=0,d=l.length;b<d;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*u;for(let p=0;p<u;p++)f[y++]=c[g++]}return new Fn(f,u,_)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,_=c.length;u<_;u++){let f=c[u],g=e(f,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let _=0,f=c.length;_<f;_++){let g=c[_];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],_=r[c];for(let f=0,g=_.length;f<g;f++)u.push(_[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let _=a[c];this.addGroup(_.start,_.count,_.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=new O,Pu=new O,Iu=new Ze,An=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oo.subVectors(n,t).cross(Pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Iu.getNormalMatrix(e),s=this.coplanarPoint(Oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lu=0,zn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=us,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new O,ko=new O,Pr=new O,Ir=new O,zs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pr),o=Ir.dot(this.direction),l=-Ir.dot(Pr),c=Ir.lengthSq(),u=Math.abs(1-a*a),_,f,g,y;if(u>0)if(_=a*l-o,f=a*o-l,y=r*u,_>=0)if(f>=-y)if(f<=y){let b=1/u;_*=b,f*=b,g=_*(_+a*f+2*o)+f*(a*_+f+2*l)+c}else f=r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;else f=-r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;else f<=-y?(_=Math.max(0,-(-a*r+o)),f=_>0?-r:Math.min(Math.max(-r,-l),r),g=-_*_+f*(f+2*l)+c):f<=y?(_=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(_=Math.max(0,-(a*r+o)),f=_>0?r:Math.min(Math.max(-r,-l),r),g=-_*_+f*(f+2*l)+c);else f=a>0?-r:r,_=Math.max(0,-(a*f+o)),g=-_*_+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(ko).addScaledVector(Pr,f),g}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,_=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(e.min.z-f.z)*_,l=(e.max.z-f.z)*_):(o=(e.max.z-f.z)*_,l=(e.min.z-f.z)*_),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,_=e.x-a.x,f=e.y-a.y,g=e.z-a.z,y=t.x-a.x,b=t.y-a.y,d=t.z-a.z,p=n.x-a.x,E=n.y-a.y,C=n.z-a.z,A=Math.abs(l),P=Math.abs(c),T=Math.abs(u),x,w,z,U,B,V,$,D,j,Q,Z,de;if(A>=P&&A>=T?(z=l,V=_,j=y,de=p,l>=0?(x=c,w=u,U=f,B=g,$=b,D=d,Q=E,Z=C):(x=u,w=c,U=g,B=f,$=d,D=b,Q=C,Z=E)):P>=T?(z=c,V=f,j=b,de=E,c>=0?(x=u,w=l,U=g,B=_,$=d,D=y,Q=C,Z=p):(x=l,w=u,U=_,B=g,$=y,D=d,Q=p,Z=C)):(z=u,V=g,j=d,de=C,u>=0?(x=l,w=c,U=_,B=f,$=y,D=b,Q=p,Z=E):(x=c,w=l,U=f,B=_,$=b,D=y,Q=E,Z=p)),z===0)return null;let K=x/z,oe=w/z,le=1/z,Ne=U-K*V,Xe=B-oe*V,ne=$-K*j,Te=D-oe*j,Se=Q-K*de,Fe=Z-oe*de,be=Se*Te-Fe*ne,qe=Ne*Fe-Xe*Se,Ct=ne*Xe-Te*Ne;if(s){if(be<0||qe<0||Ct<0)return null}else if((be<0||qe<0||Ct<0)&&(be>0||qe>0||Ct>0))return null;let ke=be+qe+Ct;if(ke===0)return null;let ht=le*(be*V+qe*j+Ct*de);return(ke>0?ht<0:ht>0)?null:this.at(ht/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=nr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=new St,bi=new zs,Lr=new ss,hc=new O,Dr=new O,Nr=new O,Ur=new O,Bo=new O,Fr=new O,uc=new O,Or=new O,Rt=class extends Qt{constructor(e=new mn,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],_=r[l];u!==0&&(Bo.fromBufferAttribute(_,e),a?Fr.addScaledVector(Bo,u):Fr.addScaledVector(Bo.sub(t),u))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Lr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Lr,hc)===null||bi.origin.distanceToSquared(hc)>(e.far-e.near)**2))&&(cc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(cc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,_=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,b=f.length;y<b;y++){let d=f[y],p=a[d.materialIndex],E=Math.max(d.start,g.start),C=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let A=E,P=C;A<P;A+=3){let T=o.getX(A),x=o.getX(A+1),w=o.getX(A+2);s=kr(this,p,e,n,c,u,_,T,x,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let d=y,p=b;d<p;d+=3){let E=o.getX(d),C=o.getX(d+1),A=o.getX(d+2);s=kr(this,a,e,n,c,u,_,E,C,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,b=f.length;y<b;y++){let d=f[y],p=a[d.materialIndex],E=Math.max(d.start,g.start),C=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let A=E,P=C;A<P;A+=3){let T=A,x=A+1,w=A+2;s=kr(this,p,e,n,c,u,_,T,x,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let d=y,p=b;d<p;d+=3){let E=d,C=d+1,A=d+2;s=kr(this,a,e,n,c,u,_,E,C,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Du(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Or);return c<t.near||c>t.far?null:{distance:c,point:Or.clone(),object:i}}function kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Ur);let u=Du(i,e,t,n,Dr,Nr,Ur,uc);if(u){let _=new O;li.getBarycoord(uc,Dr,Nr,Ur,_),s&&(u.uv=li.getInterpolatedAttribute(s,o,l,c,_,new Ye)),r&&(u.uv1=li.getInterpolatedAttribute(r,o,l,c,_,new Ye)),a&&(u.normal=li.getInterpolatedAttribute(a,o,l,c,_,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};li.getNormal(Dr,Nr,Ur,f.normal),u.face=f,u.barycoord=_}return u}var rs=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,u=Ft,_,f){super(null,a,o,l,c,u,s,r,_,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new ss,Nu=new Ye(.5,.5),Br=new O,ci=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],_=r[5],f=r[6],g=r[7],y=r[8],b=r[9],d=r[10],p=r[11],E=r[12],C=r[13],A=r[14],P=r[15];if(s[0].setComponents(c-a,g-u,p-y,P-E).normalize(),s[1].setComponents(c+a,g+u,p+y,P+E).normalize(),s[2].setComponents(c+o,g+_,p+b,P+C).normalize(),s[3].setComponents(c-o,g-_,p-b,P-C).normalize(),n)s[4].setComponents(l,f,d,A).normalize(),s[5].setComponents(c-l,g-f,p-d,P-A).normalize();else if(s[4].setComponents(c-l,g-f,p-d,P-A).normalize(),t===xn)s[5].setComponents(c+l,g+f,p+d,P+A).normalize();else if(t===$i)s[5].setComponents(l,f,d,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=Nu.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dc=new St,ra=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ci),n[s].setFromProjectionMatrix(dc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends Kt{constructor(e=[],t=Ci,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gs=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Kt{constructor(e,t,n=Cn,s,r,a,o=Ft,l=Ft,c,u=Kn,_=1){if(u!==Kn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:_};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends Qn{constructor(e,t=Cn,n=Ci,s,r,a=Ft,o=Ft,l,c=Kn){let u={width:e,height:e,depth:1},_=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],_=[],f=0,g=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(_,2));function y(b,d,p,E,C,A,P,T,x,w,z){let U=A/x,B=P/w,V=A/2,$=P/2,D=T/2,j=x+1,Q=w+1,Z=0,de=0,K=new O;for(let oe=0;oe<Q;oe++){let le=oe*B-$;for(let Ne=0;Ne<j;Ne++){let Xe=Ne*U-V;K[b]=Xe*E,K[d]=le*C,K[p]=D,c.push(K.x,K.y,K.z),K[b]=0,K[d]=0,K[p]=T>0?1:-1,u.push(K.x,K.y,K.z),_.push(Ne/x),_.push(1-oe/w),Z+=1}}for(let oe=0;oe<w;oe++)for(let le=0;le<x;le++){let Ne=f+le+j*oe,Xe=f+le+j*(oe+1),ne=f+(le+1)+j*(oe+1),Te=f+(le+1)+j*oe;l.push(Ne,Xe,Te),l.push(Xe,ne,Te),de+=6}o.addGroup(g,de,z),g+=de,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ti=class i extends mn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,u=new Ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let _=0,f=3;_<=t;_++,f+=3){let g=n+_/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let _=1;_<=t;_++)r.push(_,_+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends mn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],_=[],f=[],g=[],y=0,b=[],d=n/2,p=0;E(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(g,2));function E(){let A=new O,P=new O,T=0,x=(t-e)/n;for(let w=0;w<=r;w++){let z=[],U=w/r,B=U*(t-e)+e;for(let V=0;V<=s;V++){let $=V/s,D=$*l+o,j=Math.sin(D),Q=Math.cos(D);P.x=B*j,P.y=-U*n+d,P.z=B*Q,_.push(P.x,P.y,P.z),A.set(j,x,Q).normalize(),f.push(A.x,A.y,A.z),g.push($,1-U),z.push(y++)}b.push(z)}for(let w=0;w<s;w++)for(let z=0;z<r;z++){let U=b[z][w],B=b[z+1][w],V=b[z+1][w+1],$=b[z][w+1];(e>0||z!==0)&&(u.push(U,B,$),T+=3),(t>0||z!==r-1)&&(u.push(B,V,$),T+=3)}c.addGroup(p,T,0),p+=T}function C(A){let P=y,T=new Ye,x=new O,w=0,z=A===!0?e:t,U=A===!0?1:-1;for(let V=1;V<=s;V++)_.push(0,d*U,0),f.push(0,U,0),g.push(.5,.5),y++;let B=y;for(let V=0;V<=s;V++){let D=V/s*l+o,j=Math.cos(D),Q=Math.sin(D);x.x=z*Q,x.y=d*U,x.z=z*j,_.push(x.x,x.y,x.z),f.push(0,U,0),T.x=j*.5+.5,T.y=Q*.5*U+.5,g.push(T.x,T.y),y++}for(let V=0;V<s;V++){let $=P+V,D=B+V;A===!0?u.push(D,D+1,$):u.push(D+1,D,$),w+=3}c.addGroup(p,w,A===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xs=class i extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qs=class i extends mn{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,_=new O,f=new Ye,g=new O,y=new O,b=new O,d=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:d=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,g.x=p*1,g.y=-d,g.z=p*0,b.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:d=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,g.x=p*1,g.y=-d,g.z=p*0,y.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),l.push(g.x,g.y,g.z),b.copy(y)}for(let E=0;E<=t;E++){let C=n+E*u*s,A=Math.sin(C),P=Math.cos(C);for(let T=0;T<=e.length-1;T++){_.x=e[T].x*A,_.y=e[T].y,_.z=e[T].x*P,a.push(_.x,_.y,_.z),f.x=E/t,f.y=T/(e.length-1),o.push(f.x,f.y);let x=l[3*T+0]*A,w=l[3*T+1],z=l[3*T+0]*P;c.push(x,w,z)}}for(let E=0;E<t;E++)for(let C=0;C<e.length-1;C++){let A=C+E*e.length,P=A,T=A+e.length,x=A+e.length+1,w=A+1;r.push(P,T,w),r.push(x,w,T)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,_=e/o,f=t/l,g=[],y=[],b=[],d=[];for(let p=0;p<u;p++){let E=p*f-a;for(let C=0;C<c;C++){let A=C*_-r;y.push(A,-E,0),b.push(0,0,1),d.push(C/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let C=E+c*p,A=E+c*(p+1),P=E+1+c*(p+1),T=E+1+c*p;g.push(C,A,T),g.push(A,P,T)}this.setIndex(g),this.setAttribute("position",new xt(y,3)),this.setAttribute("normal",new xt(b,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qt=class i extends mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],_=new O,f=new O,g=[],y=[],b=[],d=[];for(let p=0;p<=n;p++){let E=[],C=p/n,A=a+C*o,P=e*Math.cos(A),T=Math.sqrt(e*e-P*P),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let z=w/t,U=s+z*r;_.x=-T*Math.cos(U),_.y=P,_.z=T*Math.sin(U),y.push(_.x,_.y,_.z),f.copy(_).normalize(),b.push(f.x,f.y,f.z),d.push(z+x,1-C),E.push(c++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let C=u[p][E+1],A=u[p][E],P=u[p+1][E],T=u[p+1][E+1];(p!==0||a>0)&&g.push(C,A,T),(p!==n-1||l<Math.PI)&&g.push(A,P,T)}this.setIndex(g),this.setAttribute("position",new xt(y,3)),this.setAttribute("normal",new xt(b,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends mn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],_=[],f=new O,g=new O,y=new O;for(let b=0;b<=n;b++){let d=a+b/n*o;for(let p=0;p<=s;p++){let E=p/s*r;g.x=(e+t*Math.cos(d))*Math.cos(E),g.y=(e+t*Math.cos(d))*Math.sin(E),g.z=t*Math.sin(d),c.push(g.x,g.y,g.z),f.x=e*Math.cos(E),f.y=e*Math.sin(E),y.subVectors(g,f).normalize(),u.push(y.x,y.y,y.z),_.push(p/s),_.push(b/n)}}for(let b=1;b<=n;b++)for(let d=1;d<=s;d++){let p=(s+1)*b+d-1,E=(s+1)*(b-1)+d-1,C=(s+1)*(b-1)+d,A=(s+1)*b+d;l.push(p,E,A),l.push(E,C,A)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Uu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var lh={clone:Ii,merge:en},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new St().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zs=class extends zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=nr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends zn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wi=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=nr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vo:r=e,o=2*t-n;break;case Wo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vo:a=e,l=2*n-t;break;case Wo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,_=this._offsetNext,f=this._weightPrev,g=this._weightNext,y=(n-t)/(s-t),b=y*y,d=b*y,p=-f*d+2*f*b-f*y,E=(1+f)*d+(-1.5-2*f)*b+(-.5+f)*y+1,C=(-1-g)*d+(1.5+g)*b+.5*y,A=g*d-g*b;for(let P=0;P!==o;++P)r[P]=p*a[u+P]+E*a[c+P]+C*a[l+P]+A*a[_+P];return r}},ha=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),_=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*u;return r}},ua=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,_=this.outTangents;if(!u||!_){let y=(n-t)/(s-t),b=1-y;for(let d=0;d!==o;++d)r[d]=a[c+d]*b+a[l+d]*y;return r}let f=o*2,g=e-1;for(let y=0;y!==o;++y){let b=a[c+y],d=a[l+y],p=g*f+y*2,E=_[p],C=_[p+1],A=e*f+y*2,P=u[A],T=u[A+1],x=Bu(n,t,E,P,s);r[y]=ch(x,b,C,T,d)}return r}};function ch(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ku(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ch(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ku(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),zr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Vr:t=this.InterpolantFactoryMethodSmooth;break;case Ho:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;zr(this.settings)&&(pc(this.settings.inTangents,e),pc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;zr(this.settings)&&(mc(this.settings.inTangents,e),mc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let _=o*n,f=_-n,g=_+n;for(let y=0;y!==n;++y){let b=t[_+y];if(b!==t[f+y]||b!==t[g+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let _=o*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[_+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ta;var di=class extends gn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Ns;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},js=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends gn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ns;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="vector";var Xr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _a=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,_){return c.push(u,_),this},this.removeHandler=function(u){let _=c.indexOf(u);return _!==-1&&c.splice(_,2),this},this.getHandler=function(u){for(let _=0,f=c.length;_<f;_+=2){let g=c[_],y=c[_+1];if(g.global&&(g.lastIndex=0),g.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hh=new _a,as=class{constructor(e){this.manager=e!==void 0?e:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,xa=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let _=Xi.get(a);_===void 0&&(_=[],Xi.set(a,_)),_.push({onLoad:t,onError:s})}return a}let o=Ji("img");function l(){u(),t&&t(this);let _=Xi.get(this)||[];for(let f=0;f<_.length;f++){let g=_[f];g.onLoad&&g.onLoad(this)}Xi.delete(this),r.manager.itemEnd(e)}function c(_){u(),s&&s(_),Xr.remove(`image:${e}`);let f=Xi.get(this)||[];for(let g=0;g<f.length;g++){let y=f[g];y.onError&&y.onError(_)}Xi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var $s=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},os=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zo=new St,_c=new O,xc=new O,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_c.setFromMatrixPosition(e.matrixWorld),t.position.copy(_c),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$i||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hr=new O,Gr=new kn,Nn=new O,Ks=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hr,Gr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hr,Gr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oi=new O,yc=new Ye,vc=new Ye,Jt=class extends Ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,yc,vc),t.subVectors(vc,yc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qs=class extends Ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xo=class extends ya{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Xo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=-90,Yi=1,cs=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(qi,Yi,e,t);s.layers=this.layers,this.add(s);let r=new Jt(qi,Yi,e,t);r.layers=this.layers,this.add(r);let a=new Jt(qi,Yi,e,t);a.layers=this.layers,this.add(a);let o=new Jt(qi,Yi,e,t);o.layers=this.layers,this.add(o);let l=new Jt(qi,Yi,e,t);l.layers=this.layers,this.add(l);let c=new Jt(qi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,_=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(_,f,g),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},va=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tl="\\[\\]\\.:\\/",zu=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",Hu="[^"+Tl.replace("\\.","")+"]",Gu=/((?:WC+[\/:])*)/.source.replace("WC",wl),Vu=/(WCOD+)?/.source.replace("WCOD",Hu),Wu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),Xu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),qu=new RegExp("^"+Gu+Vu+Wu+Xu+"$"),Yu=["material","materials","bones","map"],qo=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zu,"")}static parseTrackName(e){let t=qu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=qo;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xg=new Float32Array(1);var Mc=new St,er=class{constructor(e,t,n=0,s=1/0){this.ray=new zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mc),this}intersectObject(e,t=!0,n=[]){return Yo(e,this,n,t),n.sort(Sc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yo(e[s],this,n,t);return n.sort(Sc),n}};function Sc(i,e){return i.distance-e.distance}function Yo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yo(r[a],e,t,!0)}}var Ll=class Ll{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ll.prototype.isMatrix2=!0;var Zo=Ll;function Al(i,e,t,n){let s=Zu(n);switch(t){case fl:return i*e;case sr:return i*e/s.components*s.byteLength;case Ca:return i*e/s.components*s.byteLength;case mi:return i*e*2/s.components*s.byteLength;case Pa:return i*e*2/s.components*s.byteLength;case pl:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Ia:return i*e*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(e,8)/4;case La:case Na:return Math.max(i,8)*Math.max(e,8)/2;case Fa:case Oa:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case cr:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ro:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hr:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zu(i){switch(i){case ln:case cl:return{byteLength:1,components:1};case fs:case hl:case In:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case Cn:case wa:case Pn:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $u(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,_=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:_}}function n(o,l,c){let u=l.array,_=l.updateRanges;if(i.bindBuffer(c,o),_.length===0)i.bufferSubData(c,0,u);else{_.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<_.length;g++){let y=_[f],b=_[g];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++f,_[f]=b)}_.length=f+1;for(let g=0,y=_.length;g<y;g++){let b=_[g];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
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
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,id=`#ifdef USE_AOMAP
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
#endif`,sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rd=`#ifdef USE_BATCHING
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
#endif`,ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,ud=`#ifdef USE_BUMPMAP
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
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
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
}`,jd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,of=`#if defined( USE_POINTS_UV )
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
#endif`,lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uf=`#if defined( USE_MORPHCOLORS )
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
#endif`,df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`#ifdef USE_MORPHTARGETS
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
#endif`,pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ff=`float getShadowMask() {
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
}`,Of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kf=`uniform sampler2D t2D;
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform float backgroundBlurriness;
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,sp=`#if DEPTH_PACKING == 3200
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
}`,rp=`#define DISTANCE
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
}`,ap=`#define DISTANCE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#define LAMBERT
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define MATCAP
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
}`,gp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,xp=`#define NORMAL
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
}`,yp=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,Sp=`#define STANDARD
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
}`,bp=`#define TOON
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
}`,Ep=`#define TOON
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
}`,Tp=`uniform float size;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Rp=`uniform vec3 color;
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
}`,Cp=`uniform float rotation;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ju,alphahash_pars_fragment:Ku,alphamap_fragment:Qu,alphamap_pars_fragment:ed,alphatest_fragment:td,alphatest_pars_fragment:nd,aomap_fragment:id,aomap_pars_fragment:sd,batching_pars_vertex:rd,batching_vertex:ad,begin_vertex:od,beginnormal_vertex:ld,bsdfs:cd,iridescence_fragment:hd,bumpmap_pars_fragment:ud,clipping_planes_fragment:dd,clipping_planes_pars_fragment:fd,clipping_planes_pars_vertex:pd,clipping_planes_vertex:md,color_fragment:gd,color_pars_fragment:_d,color_pars_vertex:xd,color_vertex:yd,common:vd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:bd,emissivemap_fragment:Ed,emissivemap_pars_fragment:Td,colorspace_fragment:wd,colorspace_pars_fragment:Ad,envmap_fragment:Rd,envmap_common_pars_fragment:Cd,envmap_pars_fragment:Pd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Gd,envmap_vertex:Ld,fog_vertex:Dd,fog_pars_vertex:Nd,fog_fragment:Ud,fog_pars_fragment:Fd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:kd,lights_lambert_fragment:Bd,lights_lambert_pars_fragment:zd,lights_pars_begin:Hd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:qd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Zd,lights_fragment_begin:jd,lights_fragment_maps:$d,lights_fragment_end:Jd,lightprobes_pars_fragment:Kd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:ef,logdepthbuf_pars_vertex:tf,logdepthbuf_vertex:nf,map_fragment:sf,map_pars_fragment:rf,map_particle_fragment:af,map_particle_pars_fragment:of,metalnessmap_fragment:lf,metalnessmap_pars_fragment:cf,morphinstance_vertex:hf,morphcolor_vertex:uf,morphnormal_vertex:df,morphtarget_pars_vertex:ff,morphtarget_vertex:pf,normal_fragment_begin:mf,normal_fragment_maps:gf,normal_pars_fragment:_f,normal_pars_vertex:xf,normal_vertex:yf,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:Sf,clearcoat_pars_fragment:bf,iridescence_pars_fragment:Ef,opaque_fragment:Tf,packing:wf,premultiplied_alpha_fragment:Af,project_vertex:Rf,dithering_fragment:Cf,dithering_pars_fragment:Pf,roughnessmap_fragment:If,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Nf,shadowmap_vertex:Uf,shadowmask_pars_fragment:Ff,skinbase_vertex:Of,skinning_pars_vertex:kf,skinning_vertex:Bf,skinnormal_vertex:zf,specularmap_fragment:Hf,specularmap_pars_fragment:Gf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Wf,transmission_fragment:Xf,transmission_pars_fragment:qf,uv_pars_fragment:Yf,uv_pars_vertex:Zf,uv_vertex:jf,worldpos_vertex:$f,background_vert:Jf,background_frag:Kf,backgroundCube_vert:Qf,backgroundCube_frag:ep,cube_vert:tp,cube_frag:np,depth_vert:ip,depth_frag:sp,distance_vert:rp,distance_frag:ap,equirect_vert:op,equirect_frag:lp,linedashed_vert:cp,linedashed_frag:hp,meshbasic_vert:up,meshbasic_frag:dp,meshlambert_vert:fp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:_p,meshnormal_frag:xp,meshphong_vert:yp,meshphong_frag:vp,meshphysical_vert:Mp,meshphysical_frag:Sp,meshtoon_vert:bp,meshtoon_frag:Ep,points_vert:Tp,points_frag:wp,shadow_vert:Ap,shadow_frag:Rp,sprite_vert:Cp,sprite_frag:Pp},Re={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Wn={basic:{uniforms:en([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:en([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:en([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:en([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:en([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:en([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:en([Re.points,Re.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:en([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:en([Re.common,Re.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:en([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:en([Re.sprite,Re.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:en([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:en([Re.lights,Re.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Wn.physical={uniforms:en([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var lo={r:0,b:0,g:0},Ip=new St,Dh=new Ze;Dh.set(-1,0,0,0,1,0,0,0,1);function Lp(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,c,u=null,_=0,f=null;function g(E){let C=E.isScene===!0?E.background:null;if(C&&C.isTexture){let A=E.backgroundBlurriness>0;C=e.get(C,A)}return C}function y(E){let C=!1,A=g(E);A===null?d(a,o):A&&A.isColor&&(d(A,1),C=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,C){let A=g(C);A&&A.isCubeTexture?(c===void 0&&(c=new Rt(new an(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ii(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(C.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dh),c.material.toneMapped=rt.getTransfer(A.colorSpace)!==pt,(u!==A||_!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,_=A.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Rt(new Xt(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ii(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=rt.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||_!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,_=A.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,C){E.getRGB(lo,El(i)),t.buffers.color.setClear(lo.r,lo.g,lo.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,C=1){a.set(E),o=C,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,d(a,o)},render:y,addToRenderList:b,dispose:p}}function Dp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(B,V,$,D,j){let Q=!1,Z=_(B,D,$,V);r!==Z&&(r=Z,c(r.object)),Q=g(B,D,$,j),Q&&y(B,D,$,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,A(B,V,$,D),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function _(B,V,$,D){let j=D.wireframe===!0,Q=n[V.id];Q===void 0&&(Q={},n[V.id]=Q);let Z=B.isInstancedMesh===!0?B.id:0,de=Q[Z];de===void 0&&(de={},Q[Z]=de);let K=de[$.id];K===void 0&&(K={},de[$.id]=K);let oe=K[j];return oe===void 0&&(oe=f(l()),K[j]=oe),oe}function f(B){let V=[],$=[],D=[];for(let j=0;j<t;j++)V[j]=0,$[j]=0,D[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:$,attributeDivisors:D,object:B,attributes:{},index:null}}function g(B,V,$,D){let j=r.attributes,Q=V.attributes,Z=0,de=$.getAttributes();for(let K in de)if(de[K].location>=0){let le=j[K],Ne=Q[K];if(Ne===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Ne=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Ne=B.instanceColor)),le===void 0||le.attribute!==Ne||Ne&&le.data!==Ne.data)return!0;Z++}return r.attributesNum!==Z||r.index!==D}function y(B,V,$,D){let j={},Q=V.attributes,Z=0,de=$.getAttributes();for(let K in de)if(de[K].location>=0){let le=Q[K];le===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(le=B.instanceColor));let Ne={};Ne.attribute=le,le&&le.data&&(Ne.data=le.data),j[K]=Ne,Z++}r.attributes=j,r.attributesNum=Z,r.index=D}function b(){let B=r.newAttributes;for(let V=0,$=B.length;V<$;V++)B[V]=0}function d(B){p(B,0)}function p(B,V){let $=r.newAttributes,D=r.enabledAttributes,j=r.attributeDivisors;$[B]=1,D[B]===0&&(i.enableVertexAttribArray(B),D[B]=1),j[B]!==V&&(i.vertexAttribDivisor(B,V),j[B]=V)}function E(){let B=r.newAttributes,V=r.enabledAttributes;for(let $=0,D=V.length;$<D;$++)V[$]!==B[$]&&(i.disableVertexAttribArray($),V[$]=0)}function C(B,V,$,D,j,Q,Z){Z===!0?i.vertexAttribIPointer(B,V,$,j,Q):i.vertexAttribPointer(B,V,$,D,j,Q)}function A(B,V,$,D){b();let j=D.attributes,Q=$.getAttributes(),Z=V.defaultAttributeValues;for(let de in Q){let K=Q[de];if(K.location>=0){let oe=j[de];if(oe===void 0&&(de==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),de==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),oe!==void 0){let le=oe.normalized,Ne=oe.itemSize,Xe=e.get(oe);if(Xe===void 0)continue;let ne=Xe.buffer,Te=Xe.type,Se=Xe.bytesPerElement,Fe=Te===i.INT||Te===i.UNSIGNED_INT||oe.gpuType===wa;if(oe.isInterleavedBufferAttribute){let be=oe.data,qe=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Ct=oe.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ke=0;ke<K.locationSize;ke++)p(K.location+ke,be.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ke=0;ke<K.locationSize;ke++)d(K.location+ke);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ke=0;ke<K.locationSize;ke++)C(K.location+ke,Ne/K.locationSize,Te,le,qe*Se,(Ct+Ne/K.locationSize*ke)*Se,Fe)}else{if(oe.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)p(K.location+be,oe.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let be=0;be<K.locationSize;be++)d(K.location+be);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let be=0;be<K.locationSize;be++)C(K.location+be,Ne/K.locationSize,Te,le,Ne*Se,Ne/K.locationSize*be*Se,Fe)}}else if(Z!==void 0){let le=Z[de];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(K.location,le);break;case 3:i.vertexAttrib3fv(K.location,le);break;case 4:i.vertexAttrib4fv(K.location,le);break;default:i.vertexAttrib1fv(K.location,le)}}}}E()}function P(){z();for(let B in n){let V=n[B];for(let $ in V){let D=V[$];for(let j in D){let Q=D[j];for(let Z in Q)u(Q[Z].object),delete Q[Z];delete D[j]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let V=n[B.id];for(let $ in V){let D=V[$];for(let j in D){let Q=D[j];for(let Z in Q)u(Q[Z].object),delete Q[Z];delete D[j]}}delete n[B.id]}function x(B){for(let V in n){let $=n[V];for(let D in $){let j=$[D];if(j[B.id]===void 0)continue;let Q=j[B.id];for(let Z in Q)u(Q[Z].object),delete Q[Z];delete j[B.id]}}}function w(B){for(let V in n){let $=n[V],D=B.isInstancedMesh===!0?B.id:0,j=$[D];if(j!==void 0){for(let Q in j){let Z=j[Q];for(let de in Z)u(Z[de].object),delete Z[de];delete j[Q]}delete $[D],Object.keys($).length===0&&delete n[V]}}}function z(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:d,disableUnusedAttributes:E}}function Np(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Up(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ln&&x!==Pn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:A,maxSamples:P,samples:T}}function Fp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new An,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(_,f){let g=_.length!==0||f||n!==0||s;return s=f,n=_.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,f){t=u(_,f,0)},this.setState=function(_,f,g){let y=_.clippingPlanes,b=_.clipIntersection,d=_.clipShadows,p=i.get(_);if(!s||y===null||y.length===0||r&&!d)r?u(null):c();else{let E=r?0:n,C=E*4,A=p.clippingState||null;l.value=A,A=u(y,f,C,g);for(let P=0;P!==C;++P)A[P]=t[P];p.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(_,f,g,y){let b=_!==null?_.length:0,d=null;if(b!==0){if(d=l.value,y!==!0||d===null){let p=g+b*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(d===null||d.length<p)&&(d=new Float32Array(p));for(let C=0,A=g;C!==b;++C,A+=4)a.copy(_[C]).applyMatrix4(E,o),a.normal.toArray(d,A),d[A+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,d}}var fr=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Ai});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=nn),new cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uh=256,Op=3,kp=20,Nh=256,Uh=16,Bp=3,zp=new O,Hp=new ze,ho=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cs(1,10,null),this._boxMesh=new Rt(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let _=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Hp));let d=new cs(n,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=_,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=y,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uh,Ml(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===ds?this._setSize(e.image.length===0?uh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dh(e,!1,!1),n=Math.log2(e)-Op;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ci||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gp(),this._integrationMaterial=Vp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bp)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Nh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function dh(i,e,t){return new fr(i,{minFilter:ei,generateMipmaps:e,type:In,colorSpace:Us,depthBuffer:t})}function pr(i,e,t){return new Hn({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Yt,blending:Ai,depthTest:!1,depthWrite:!1})}function Gp(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nh}u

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
	`)}function Vp(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uh}},`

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
	`)}function Wp(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kp}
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
	`)}function fh(){return pr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ph(){return pr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===ba||g===Ea)if(e.has(f)){let y=e.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let b=new fr(y.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,y=g===ba||g===Ea,b=g===Ci||g===ds;if(y||b){let d=t.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new ho(i)),d=y?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let E=f.image;return y&&E&&E.height>0||b&&E&&l(E)?(n===null&&(n=new ho(i)),d=y?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,g){return g===ba?f.mapping=Ci:g===Ea&&(f.mapping=ds),f}function l(f){let g=0,y=6;for(let b=0;b<y;b++)f[b]!==void 0&&g++;return g===y}function c(f){let g=f.target;g.removeEventListener("dispose",c);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function qp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function Yp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let d in y.attributes)e.remove(y.attributes[d]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(e.remove(b),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(y){let b=y.attributes;for(let d in b)e.update(b[d],i.ARRAY_BUFFER)}function _(y){let b=y.index,d=y.attributes.position,p=0;if(d===void 0)return;let E=b!==null?b.array.length:d.array.length/3-1,C=d.count>=65535?Bs:ks,A=new C(Math.ceil(E/3)*6,1),P=A.array;if(b!==null){let x=b.array;p=b.version;for(let w=0,z=0;w<E;w+=3){let U=x[w+0],B=x[w+1],V=x[w+2];P[z++]=U,P[z++]=B,P[z++]=B,P[z++]=V,P[z++]=V,P[z++]=U}}else{p=d.version;for(let x=0,w=0;x<E;x+=3){let z=x+0,U=x+1,B=x+2;P[w++]=z,P[w++]=U,P[w++]=U,P[w++]=B,P[w++]=B,P[w++]=z}}A.version=p;let T=r.get(y);T&&e.remove(T),r.set(y,A)}function f(y){let b=r.get(y);if(b){let d=y.index;d!==null&&b.version<d.version&&_(y)}else _(y);return r.get(y)}function g(){for(let y in s){let b=s[y].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function Zp(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function l(_,f){i.drawElements(n,f,r,_*a),t.update(f,n,1)}function c(_,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,_*a,g),t.update(f,n,g))}function u(_,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,_,0,g);let b=0;for(let d=0;d<g;d++)b+=f[d];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,e,t){let n=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==_){let z=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],C=0;g===!0&&(C=1),y===!0&&(C=2),b===!0&&(C=3);let A=o.attributes.position.count*C,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let T=new Float32Array(A*P*4*_),x=new Os(T,A,P,_);x.type=Pn,x.needsUpdate=!0;let w=C*4;for(let U=0;U<_;U++){let B=d[U],V=p[U],$=E[U],D=A*P*4*U;for(let j=0;j<B.count;j++){let Q=j*w;g===!0&&(s.fromBufferAttribute(B,j),T[D+Q+0]=s.x,T[D+Q+1]=s.y,T[D+Q+2]=s.z,T[D+Q+3]=0),y===!0&&(s.fromBufferAttribute(V,j),T[D+Q+4]=s.x,T[D+Q+5]=s.y,T[D+Q+6]=s.z,T[D+Q+7]=0),b===!0&&(s.fromBufferAttribute($,j),T[D+Q+8]=s.x,T[D+Q+9]=s.y,T[D+Q+10]=s.z,T[D+Q+11]=$.itemSize===4?s.w:1)}}f={count:_,texture:x,size:new Ye(A,P)},n.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jp(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,_=c.geometry,f=e.get(c,_);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Kp={[tl]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function Qp(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new mn;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let _=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Rt(u,_),g=new Qs(-1,1,1,-1,0,1),y=null,b=null,d=!1,p,E=null,C=[],A=!1;this.setSize=function(P,T){a.setSize(P,T),o!==null&&o.setSize(P,T),l!==null&&l.setSize(P,T);for(let x=0;x<C.length;x++){let w=C[x];w.setSize&&w.setSize(P,T)}},this.setEffects=function(P){C=P,A=C.length>0&&C[0].isRenderPass===!0;let T=a.width,x=a.height;C.length>0&&o===null&&(o=new sn(T,x,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new sn(T,x,{type:In,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&C.some(z=>z.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Qn(T,x),r===!0&&(c.format=ti,c.type=Pi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let z=0;z<C.length;z++){let U=C[z];U.setSize&&U.setSize(T,x),w&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(P,T){if(d||P.toneMapping===Gn&&C.length===0)return!1;if(E=T,T!==null){let x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return A===!1&&P.setRenderTarget(a),p=P.toneMapping,P.toneMapping=Gn,!0},this.hasRenderPass=function(){return A},this.end=function(P,T){P.toneMapping=p,d=!0;let x=a,w=o;for(let z=0;z<C.length;z++){let U=C[z];U.enabled!==!1&&(U.render(P,w,x,T),U.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(y!==P.outputColorSpace||b!==P.toneMapping){y=P.outputColorSpace,b=P.toneMapping,_.defines={},rt.getTransfer(y)===pt&&(_.defines.SRGB_TRANSFER="");let z=Kp[b];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=x.texture,P.setRenderTarget(E),P.render(f,g),E=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),_.dispose()}}var Fh=new Kt,Oh=new Qn(1,1),kh=new Vs(1),Bh=new Os,zh=new sa,Hh=new Hs,mh=[],gh=[],_h=new Float32Array(16),xh=new Float32Array(9),yh=new Float32Array(4);function _s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Bt(t,n)}}function rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Bt(t,n)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),Bt(t,n)}}function om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function po(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function mm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=po(Oh):r=Fh,t.setTexture2D(e||r,s)}function gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zh,s)}function _m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=po(kh):r=Hh,t.setTextureCube(e||r,s)}function xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bh,s)}function ym(i){switch(i){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}function vm(i,e){i.uniform1fv(this.addr,e)}function Mm(i,e){let t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function Sm(i,e){let t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function bm(i,e){let t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function Em(i,e){let t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tm(i,e){let t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wm(i,e){let t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Am(i,e){i.uniform1iv(this.addr,e)}function Rm(i,e){i.uniform2iv(this.addr,e)}function Cm(i,e){i.uniform3iv(this.addr,e)}function Pm(i,e){i.uniform4iv(this.addr,e)}function Im(i,e){i.uniform1uiv(this.addr,e)}function Lm(i,e){i.uniform2uiv(this.addr,e)}function Dm(i,e){i.uniform3uiv(this.addr,e)}function Nm(i,e){i.uniform4uiv(this.addr,e)}function Um(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=po(Oh):a=Fh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fm(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zh,r[a])}function Om(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=po(kh):a=Hh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function km(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bh,r[a])}function Bm(i){switch(i){case 5126:return vm;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return Em;case 35675:return Tm;case 35676:return wm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Im;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return km}}var Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ym(t.type)}},Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bm(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function vh(i,e){i.seq.push(e),i.map[e.id]=e}function zm(i,e,t){let n=i.name,s=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),a=Dl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vh(t,c===void 0?new Ul(o,i,e):new Fl(o,i,e));break}else{let _=t.map[o];_===void 0&&(_=new Ol(o),vh(t,_)),t=_}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);zm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hm=37297,Gm=0;function Vm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Sh=new Ze;function Wm(i){rt._getMatrix(Sh,rt.workingColorSpace,i);let e=`mat3( ${Sh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Vm(i.getShaderSource(e),o)}else return r}function Xm(i,e){let t=Wm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qm={[tl]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[sl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function Ym(i,e){let t=qm[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new O;function Zm(){rt.getLuminanceCoefficients(co);let i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function $m(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function dr(i){return i!==""}function Eh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(Km,Qm)}function Qm(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(eg,tg)}function tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ng={[tr]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function ig(i){return ng[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[ds]:"ENVMAP_MODE_REFRACTION"};function rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ag={[nr]:"ENVMAP_BLENDING_MULTIPLY",[Vc]:"ENVMAP_BLENDING_MIX",[Wc]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ag[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ig(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rg(t),_=og(t),f=jm(t),g=$m(r),y=s.createProgram(),b,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(dr).join(`
`),b.length>0&&(b+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(dr).join(`
`),d.length>0&&(d+=`
`)):(b=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),d=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Xm("linearToOutputTexel",t.outputColorSpace),Zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dr).join(`
`)),a=kl(a),a=Eh(a,t),a=Th(a,t),o=kl(o),o=Eh(o,t),o=Th(o,t),a=wh(a),o=wh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,d=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=p+b+a,C=p+d+o,A=Mh(s,s.VERTEX_SHADER,E),P=Mh(s,s.FRAGMENT_SHADER,C);s.attachShader(y,A),s.attachShader(y,P),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(U){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(A)||"",$=s.getShaderInfoLog(P)||"",D=B.trim(),j=V.trim(),Q=$.trim(),Z=!0,de=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,P);else{let K=bh(s,A,"vertex"),oe=bh(s,P,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+K+`
`+oe)}else D!==""?Ge("WebGLProgram: Program Info Log:",D):(j===""||Q==="")&&(de=!1);de&&(U.diagnostics={runnable:Z,programLog:D,vertexShader:{log:j,prefix:b},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(A),s.deleteShader(P),x=new gs(s,y),w=Jm(s,y)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(y,Hm)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=P,this}var cg=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zl(e),t.set(e,n)),n}},zl=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function hg(i){return i===mi||i===cr||i===hr}function ug(i,e,t,n,s,r){let a=new ts,o=new Bl,l=new Set,c=[],u=new Map,_=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,w,z,U,B,V){let $=U.fog,D=B.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||j,Q),de=f[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let oe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=oe!==void 0?oe.length:0,Ne=0;D.morphAttributes.position!==void 0&&(Ne=1),D.morphAttributes.normal!==void 0&&(Ne=2),D.morphAttributes.color!==void 0&&(Ne=3);let Xe,ne,Te,Se;if(de){let Ae=Wn[de];Xe=Ae.vertexShader,ne=Ae.fragmentShader}else{Xe=x.vertexShader,ne=x.fragmentShader;let Ae=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Ae,lt),Te=Ae.id,Se=lt.id}let Fe=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),qe=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,ke=!!x.map,ht=!!x.matcap,at=!!Z,Je=at&&Z.isPMREMTexture===!0,Pt=!!x.aoMap,ut=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,hn=!!x.displacementMap,wt=!!x.emissiveMap,on=!!x.metalnessMap,Zt=!!x.roughnessMap,tn=x.anisotropy>0,k=x.clearcoat>0,F=x.diffuseRoughness>0,mt=x.dispersion>0,dt=x.retroreflectivity>0,me=x.iridescence>0,_t=x.sheen>0,Oe=x.transmission>0,Ve=tn&&!!x.anisotropyMap,R=k&&!!x.clearcoatMap,v=k&&!!x.clearcoatNormalMap,G=k&&!!x.clearcoatRoughnessMap,ce=F&&!!x.diffuseRoughnessMap,se=me&&!!x.iridescenceMap,he=me&&!!x.iridescenceThicknessMap,_e=_t&&!!x.sheenColorMap,ee=_t&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ge=!!x.specularColorMap,I=!!x.specularIntensityMap,te=Oe&&!!x.transmissionMap,J=Oe&&!!x.thicknessMap,ve=!!x.gradientMap,pe=!!x.alphaMap,xe=x.alphaTest>0,we=!!x.alphaHash,$e=!!x.extensions,ue=Gn;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ce=Je?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,je={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:ne,defines:x.defines,customVertexShaderID:Te,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:qe,instancingColor:qe&&B.instanceColor!==null,instancingMorph:qe&&B.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:ht,envMap:at,envMapMode:at&&Z.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ce.length-1:null,envMapSize:Je?Ce[0].width:null,aoMap:Pt,lightMap:ut,bumpMap:Ue,normalMap:gt,displacementMap:hn,emissiveMap:wt,normalMapObjectSpace:gt&&x.normalMapType===Yc,normalMapTangentSpace:gt&&x.normalMapType===ps,packedNormalMap:gt&&x.normalMapType===ps&&hg(x.normalMap.format),metalnessMap:on,roughnessMap:Zt,anisotropy:tn,anisotropyMap:Ve,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:F,diffuseRoughnessMap:ce,dispersion:mt,retroreflection:dt,iridescence:me,iridescenceMap:se,iridescenceThicknessMap:he,sheen:_t,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:ge,specularIntensityMap:I,transmission:Oe,transmissionMap:te,thicknessMap:J,gradientMap:ve,opaque:x.transparent===!1&&x.blending===us&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:we,combine:x.combine,mapUv:ke&&g(x.map.channel),aoMapUv:Pt&&g(x.aoMap.channel),lightMapUv:ut&&g(x.lightMap.channel),bumpMapUv:Ue&&g(x.bumpMap.channel),normalMapUv:gt&&g(x.normalMap.channel),displacementMapUv:hn&&g(x.displacementMap.channel),emissiveMapUv:wt&&g(x.emissiveMap.channel),metalnessMapUv:on&&g(x.metalnessMap.channel),roughnessMapUv:Zt&&g(x.roughnessMap.channel),anisotropyMapUv:Ve&&g(x.anisotropyMap.channel),clearcoatMapUv:R&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&g(x.sheenRoughnessMap.channel),specularMapUv:ie&&g(x.specularMap.channel),specularColorMapUv:ge&&g(x.specularColorMap.channel),specularIntensityMapUv:I&&g(x.specularIntensityMap.channel),transmissionMapUv:te&&g(x.transmissionMap.channel),thicknessMapUv:J&&g(x.thicknessMap.channel),alphaMapUv:pe&&g(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||tn),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(ke||pe),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:be,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ne,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)w.push(z),w.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(d(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function d(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){let w=f[x.type],z;if(w){let U=Wn[w];z=lh.clone(U.uniforms)}else z=x.uniforms;return z}function C(x,w){let z=u.get(w);return z!==void 0?++z.usedTimes:(z=new lg(i,w,x,s),c.push(z),u.set(w,z)),z}function A(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function T(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:E,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:T}}function dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ch(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,y,b,d,p){let E=i[e];return E===void 0?(E={id:f.id,object:f,geometry:g,material:y,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:d,group:p},i[e]=E):(E.id=f.id,E.object=f,E.geometry=g,E.material=y,E.materialVariant=a(f),E.groupOrder=b,E.renderOrder=f.renderOrder,E.z=d,E.group=p),e++,E}function l(f,g,y,b,d,p,E){E.reversedDepth===!0&&(d=-d);let C=o(f,g,y,b,d,p);y.transmission>0?n.push(C):y.transparent===!0?s.push(C):t.push(C)}function c(f,g,y,b,d,p){let E=o(f,g,y,b,d,p);y.transmission>0?n.unshift(E):y.transparent===!0?s.unshift(E):t.unshift(E)}function u(f,g){t.length>1&&t.sort(f||fg),n.length>1&&n.sort(g||Rh),s.length>1&&s.sort(g||Rh)}function _(){for(let f=e,g=i.length;f<g;f++){let y=i[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:_,sort:u}}function pg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ch,i.set(n,[a])):s>=r.length?(a=new Ch,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ze};break;case"SpotLight":t={position:new O,direction:new O,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _g=0;function xg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yg(i){let e=new mg,t=gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new St,a=new St;function o(c){let u=0,_=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let g=0,y=0,b=0,d=0,p=0,E=0,C=0,A=0,P=0,T=0,x=0,w=0,z=0,U=0;c.sort(xg);for(let V=0,$=c.length;V<$;V++){let D=c[V],j=D.color,Q=D.intensity,Z=D.distance,de=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===mi?de=D.shadow.map.texture:de=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=j.r*Q,_+=j.g*Q,f+=j.b*Q;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],Q);U++}else if(D.isSunLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,le=t.get(D);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[y]=le,n.sunShadowMap[y]=de;let Ne=oe.getViewportCount();for(let Xe=0;Xe<Ne;Xe++)n.sunShadowMatrix[b+Xe]=oe.getMatrix(Xe),n.sunShadowCascade[b+Xe]=oe._cascadeData[Xe];b+=Ne,y++}n.sun[g]=K,g++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,le=t.get(D);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize=oe.mapSize,n.directionalShadow[d]=le,n.directionalShadowMap[d]=de,n.directionalShadowMatrix[d]=D.shadow.matrix,P++}n.directional[d]=K,d++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(j).multiplyScalar(Q),K.distance=Z,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[E]=K;let oe=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,oe.updateMatrices(D),D.castShadow&&z++),n.spotLightMatrix[E]=oe.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize=oe.mapSize,n.spotShadow[E]=le,n.spotShadowMap[E]=de,x++}E++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(j).multiplyScalar(Q),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[C]=K,C++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let oe=D.shadow,le=t.get(D);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize=oe.mapSize,le.shadowCameraNear=oe.camera.near,le.shadowCameraFar=oe.camera.far,n.pointShadow[p]=le,n.pointShadowMap[p]=de,n.pointShadowMatrix[p]=D.shadow.matrix,T++}n.point[p]=K,p++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(Q),K.groundColor.copy(D.groundColor).multiplyScalar(Q),n.hemi[A]=K,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=_,n.ambient[2]=f;let B=n.hash;(B.sunLength!==g||B.directionalLength!==d||B.pointLength!==p||B.spotLength!==E||B.rectAreaLength!==C||B.hemiLength!==A||B.numSunShadows!==y||B.numDirectionalShadows!==P||B.numPointShadows!==T||B.numSpotShadows!==x||B.numSpotMaps!==w||B.numLightProbes!==U)&&(n.sun.length=g,n.directional.length=d,n.spot.length=E,n.rectArea.length=C,n.point.length=p,n.hemi.length=A,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=U,B.sunLength=g,B.directionalLength=d,B.pointLength=p,B.spotLength=E,B.rectAreaLength=C,B.hemiLength=A,B.numSunShadows=y,B.numDirectionalShadows=P,B.numPointShadows=T,B.numSpotShadows=x,B.numSpotMaps=w,B.numLightProbes=U,n.version=_g++)}function l(c,u){let _=0,f=0,g=0,y=0,b=0,d=0,p=u.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let A=c[E];if(A.isSunLight){let P=n.sun[_];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(p),_++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),f++}else if(A.isSpotLight){let P=n.spot[y];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),y++}else if(A.isRectAreaLight){let P=n.rectArea[b];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let P=n.point[g];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(p),g++}else if(A.isHemisphereLight){let P=n.hemi[d];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function Ph(i){let e=new yg(i),t=[],n=[],s=[];function r(_){u.camera=_,t.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):t.push(_)}function o(_){n.push(_)}function l(){e.setup(t),s.sort((_,f)=>_.priority-f.priority||_.id-f.id)}function c(_){e.setupView(t,_)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ph(i),e.set(s,[o])):r>=a.length?(o=new Ph(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,bg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Eg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ih=new St,ur=new O,Nl=new O;function Tg(i,e,t){let n=new ci,s=new Ye,r=new Ye,a=new Tt,o=new oa,l=new la,c={},u=t.maxTextureSize,_={[pi]:Yt,[Yt]:pi,[Gt]:Gt},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new mn;y.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Rt(y,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let p=this.type;this.render=function(T,x,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Sa&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let z=i.getRenderTarget(),U=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ai),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let $=p!==this.type;$&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(j=>j.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,j=T.length;D<j;D++){let Q=T[D],Z=Q.shadow;if(Z===void 0){Ge("WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let de=Z.getFrameExtents();s.multiply(de),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,Z.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=K,Z.map===null||$===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===hs){if(Q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new sn(s.x,s.y,{format:mi,type:In,minFilter:nn,magFilter:nn,generateMipmaps:!1}),Z.map.texture.name=Q.name+".shadowMap",Z.map.depthTexture=new Qn(s.x,s.y,Pn),Z.map.depthTexture.name=Q.name+".shadowMapDepth",Z.map.depthTexture.format=Kn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ft,Z.map.depthTexture.magFilter=Ft}else Q.isPointLight?(Z.map=new fr(s.x),Z.map.depthTexture=new Vs(s.x,Cn)):(Z.map=new sn(s.x,s.y),Z.map.depthTexture=new Qn(s.x,s.y,Cn)),Z.map.depthTexture.name=Q.name+".shadowMap",Z.map.depthTexture.format=Kn,this.type===tr?(Z.map.depthTexture.compareFunction=K?gl:ml,Z.map.depthTexture.minFilter=nn,Z.map.depthTexture.magFilter=nn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ft,Z.map.depthTexture.magFilter=Ft);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let oe=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();Q.isPointLight!==!0&&Z.updateMatrices(Q,w);let le=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let Ne=0;Ne<oe;Ne++){let Xe=Z.getCamera(Ne);if(Q.isPointLight){let ne=Z.camera,Te=Z.matrix,Se=Q.distance||ne.far;Se!==ne.far&&(ne.far=Se,ne.updateProjectionMatrix()),ur.setFromMatrixPosition(Q.matrixWorld),ne.position.copy(ur),Nl.copy(ne.position),Nl.add(bg[Ne]),ne.up.copy(Eg[Ne]),ne.lookAt(Nl),ne.updateMatrixWorld(),Te.makeTranslation(-ur.x,-ur.y,-ur.z),Ih.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Ih,ne.coordinateSystem,ne.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Ne),i.clear();else{Ne===0&&(i.setRenderTarget(Z.map),i.clear());let ne=Z.getViewport(Ne);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),V.viewport(a)}n=Z.getFrustum(Ne),A(x,w,Xe,Q,le,this.type)}Z.isPointLightShadow!==!0&&this.type===hs&&E(Z,w),Z.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(z,U,B)};function E(T,x){let w=e.update(b);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new sn(s.x,s.y,{format:mi,type:In}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,b,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,w,g,b,null)}function C(T,x,w,z){let U=null,B=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)U=B;else if(U=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=U.uuid,$=x.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let j=D[$];j===void 0&&(j=U.clone(),D[$]=j,x.addEventListener("dispose",P)),U=j}if(U.visible=x.visible,U.wireframe=x.wireframe,z===hs?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:_[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=i.properties.get(U);V.light=w}return U}function A(T,x,w,z,U,B){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===hs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let D=e.update(T),j=T.material;if(Array.isArray(j)){let Q=D.groups;for(let Z=0,de=Q.length;Z<de;Z++){let K=Q[Z],oe=j[K.materialIndex];if(oe&&oe.visible){let le=C(T,oe,z,B);T.onBeforeShadow(i,T,x,w,D,le,K),i.renderBufferDirect(w,null,D,le,T,K),T.onAfterShadow(i,T,x,w,D,le,K)}}}else if(j.visible){let Q=C(T,j,z,B);T.onBeforeShadow(i,T,x,w,D,Q,null),i.renderBufferDirect(w,null,D,Q,T,null),T.onAfterShadow(i,T,x,w,D,Q,null)}}let $=T.children;for(let D=0,j=$.length;D<j;D++)A($[D],x,w,z,U,B)}function P(T){T.target.removeEventListener("dispose",P);for(let w in c){let z=c[w],U=T.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function wg(i,e){function t(){let I=!1,te=new Tt,J=null,ve=new Tt(0,0,0,0);return{setMask:function(pe){J!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),J=pe)},setLocked:function(pe){I=pe},setClear:function(pe,xe,we,$e,ue){ue===!0&&(pe*=$e,xe*=$e,we*=$e),te.set(pe,xe,we,$e),ve.equals(te)===!1&&(i.clearColor(pe,xe,we,$e),ve.copy(te))},reset:function(){I=!1,J=null,ve.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,J=null,ve=null,pe=null;return{setReversed:function(xe){if(te!==xe){let we=e.get("EXT_clip_control");xe?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),te=xe;let $e=pe;pe=null,this.setClear($e)}},getReversed:function(){return te},setTest:function(xe){xe?be(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(xe){J!==xe&&!I&&(i.depthMask(xe),J=xe)},setFunc:function(xe){if(te&&(xe=sh[xe]),ve!==xe){switch(xe){case qr:i.depthFunc(i.NEVER);break;case Yr:i.depthFunc(i.ALWAYS);break;case Zr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case jr:i.depthFunc(i.EQUAL);break;case $r:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=xe}},setLocked:function(xe){I=xe},setClear:function(xe){pe!==xe&&(pe=xe,te&&(xe=1-xe),i.clearDepth(xe))},reset:function(){I=!1,J=null,ve=null,pe=null,te=!1}}}function s(){let I=!1,te=null,J=null,ve=null,pe=null,xe=null,we=null,$e=null,ue=null;return{setTest:function(Ce){I||(Ce?be(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Ce){te!==Ce&&!I&&(i.stencilMask(Ce),te=Ce)},setFunc:function(Ce,je,Ae){(J!==Ce||ve!==je||pe!==Ae)&&(i.stencilFunc(Ce,je,Ae),J=Ce,ve=je,pe=Ae)},setOp:function(Ce,je,Ae){(xe!==Ce||we!==je||$e!==Ae)&&(i.stencilOp(Ce,je,Ae),xe=Ce,we=je,$e=Ae)},setLocked:function(Ce){I=Ce},setClear:function(Ce){ue!==Ce&&(i.clearStencil(Ce),ue=Ce)},reset:function(){I=!1,te=null,J=null,ve=null,pe=null,xe=null,we=null,$e=null,ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},_={},f={},g=new WeakMap,y=[],b=null,d=!1,p=null,E=null,C=null,A=null,P=null,T=null,x=null,w=new ze(0,0,0),z=0,U=!1,B=null,V=null,$=null,D=null,j=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,de=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=de>=1):K.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=de>=2);let oe=null,le={},Ne=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),ne=new Tt().fromArray(Ne),Te=new Tt().fromArray(Xe);function Se(I,te,J,ve){let pe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(I,xe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<J;we++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(te+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return xe}let Fe={};Fe[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(ji),Ue(!1),gt(jo),be(i.CULL_FACE),Pt(Ai);function be(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function qe(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Ct(I,te){return f[I]!==te?(i.bindFramebuffer(I,te),f[I]=te,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function ke(I,te){let J=y,ve=!1;if(I){J=g.get(te),J===void 0&&(J=[],g.set(te,J));let pe=I.textures;if(J.length!==pe.length||J[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,we=pe.length;xe<we;xe++)J[xe]=i.COLOR_ATTACHMENT0+xe;J.length=pe.length,ve=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ve=!0);ve&&i.drawBuffers(J)}function ht(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let at={[Ri]:i.FUNC_ADD,[wc]:i.FUNC_SUBTRACT,[Ac]:i.FUNC_REVERSE_SUBTRACT};at[Rc]=i.MIN,at[Cc]=i.MAX;let Je={[Pc]:i.ZERO,[Ic]:i.ONE,[Lc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[kc]:i.SRC_ALPHA_SATURATE,[Fc]:i.DST_COLOR,[Nc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Oc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[Bc]:i.CONSTANT_COLOR,[zc]:i.ONE_MINUS_CONSTANT_COLOR,[Hc]:i.CONSTANT_ALPHA,[Gc]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(I,te,J,ve,pe,xe,we,$e,ue,Ce){if(I===Ai){d===!0&&(qe(i.BLEND),d=!1);return}if(d===!1&&(be(i.BLEND),d=!0),I!==Tc){if(I!==p||Ce!==U){if((E!==Ri||P!==Ri)&&(i.blendEquation(i.FUNC_ADD),E=Ri,P=Ri),Ce)switch(I){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jo:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}C=null,A=null,T=null,x=null,w.set(0,0,0),z=0,p=I,U=Ce}return}pe=pe||te,xe=xe||J,we=we||ve,(te!==E||pe!==P)&&(i.blendEquationSeparate(at[te],at[pe]),E=te,P=pe),(J!==C||ve!==A||xe!==T||we!==x)&&(i.blendFuncSeparate(Je[J],Je[ve],Je[xe],Je[we]),C=J,A=ve,T=xe,x=we),($e.equals(w)===!1||ue!==z)&&(i.blendColor($e.r,$e.g,$e.b,ue),w.copy($e),z=ue),p=I,U=!1}function ut(I,te){I.side===Gt?qe(i.CULL_FACE):be(i.CULL_FACE);let J=I.side===Yt;te&&(J=!J),Ue(J),I.blending===us&&I.transparent===!1?Pt(Ai):Pt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ve=I.stencilWrite;o.setTest(ve),ve&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function gt(I){I!==bc?(be(i.CULL_FACE),I!==V&&(I===jo?i.cullFace(i.BACK):I===Ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),V=I}function hn(I){I!==$&&(Z&&i.lineWidth(I),$=I)}function wt(I,te,J){I?(be(i.POLYGON_OFFSET_FILL),(D!==te||j!==J)&&(D=te,j=J,a.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):qe(i.POLYGON_OFFSET_FILL)}function on(I){I?be(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function Zt(I){I===void 0&&(I=i.TEXTURE0+Q-1),oe!==I&&(i.activeTexture(I),oe=I)}function tn(I,te,J){J===void 0&&(oe===null?J=i.TEXTURE0+Q-1:J=oe);let ve=le[J];ve===void 0&&(ve={type:void 0,texture:void 0},le[J]=ve),(ve.type!==I||ve.texture!==te)&&(oe!==J&&(i.activeTexture(J),oe=J),i.bindTexture(I,te||Fe[I]),ve.type=I,ve.texture=te)}function k(){let I=le[oe];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function dt(){try{i.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function me(){try{i.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Ve(){try{i.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function G(){try{i.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function ce(I){return _[I]!==void 0?_[I]:i.getParameter(I)}function se(I,te){_[I]!==te&&(i.pixelStorei(I,te),_[I]=te)}function he(I){ne.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function _e(I){Te.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Te.copy(I))}function ee(I,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let ve=J.get(I);ve===void 0&&(ve=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,ve,ve),J.set(I,ve))}function ie(I,te,J){let pe=c.get(te).get(I);l[pe]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,J),l[pe]=J)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},_={},oe=null,le={},f={},l={},g=new WeakMap,y=[],b=null,d=!1,p=null,E=null,C=null,A=null,P=null,T=null,x=null,w=new ze(0,0,0),z=0,U=!1,B=null,V=null,$=null,D=null,j=null,ne.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:qe,bindFramebuffer:Ct,drawBuffers:ke,useProgram:ht,setBlending:Pt,setMaterial:ut,setFlipSided:Ue,setCullFace:gt,setLineWidth:hn,setPolygonOffset:wt,setScissorTest:on,activeTexture:Zt,bindTexture:tn,unbindTexture:k,compressedTexImage2D:F,compressedTexImage3D:mt,texImage2D:v,texImage3D:G,pixelStorei:se,getParameter:ce,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:Ve,texStorage3D:R,texSubImage2D:dt,texSubImage3D:me,compressedTexSubImage2D:_t,compressedTexSubImage3D:Oe,scissor:he,viewport:_e,reset:ge}}function Ag(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,_=new Set,f,g=new WeakMap,y=new Set,b=new FinalizationRegistry(R=>y.delete(R)),d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return d?new OffscreenCanvas(R,v):Ji("canvas")}function E(R,v,G){let ce=1,se=Ve(R);if((se.width>G||se.height>G)&&(ce=G/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let he=Math.floor(ce*se.width),_e=Math.floor(ce*se.height);f===void 0&&(f=p(he,_e));let ee=v?p(he,_e):f;return ee.width=he,ee.height=_e,ee.getContext("2d").drawImage(R,0,0,he,_e),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+he+"x"+_e+")."),ee}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function C(R){return R.generateMipmaps}function A(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,v,G,ce,se,he=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;ce&&(_e=e.get("EXT_texture_norm16"),_e||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===i.RED&&(G===i.FLOAT&&(ee=i.R32F),G===i.HALF_FLOAT&&(ee=i.R16F),G===i.UNSIGNED_BYTE&&(ee=i.R8),G===i.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),G===i.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.R8UI),G===i.UNSIGNED_SHORT&&(ee=i.R16UI),G===i.UNSIGNED_INT&&(ee=i.R32UI),G===i.BYTE&&(ee=i.R8I),G===i.SHORT&&(ee=i.R16I),G===i.INT&&(ee=i.R32I)),v===i.RG&&(G===i.FLOAT&&(ee=i.RG32F),G===i.HALF_FLOAT&&(ee=i.RG16F),G===i.UNSIGNED_BYTE&&(ee=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),G===i.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RG8UI),G===i.UNSIGNED_SHORT&&(ee=i.RG16UI),G===i.UNSIGNED_INT&&(ee=i.RG32UI),G===i.BYTE&&(ee=i.RG8I),G===i.SHORT&&(ee=i.RG16I),G===i.INT&&(ee=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),G===i.UNSIGNED_INT&&(ee=i.RGB32UI),G===i.BYTE&&(ee=i.RGB8I),G===i.SHORT&&(ee=i.RGB16I),G===i.INT&&(ee=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),G===i.UNSIGNED_INT&&(ee=i.RGBA32UI),G===i.BYTE&&(ee=i.RGBA8I),G===i.SHORT&&(ee=i.RGBA16I),G===i.INT&&(ee=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),G===i.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),v===i.RGBA){let ie=he?Fs:rt.getTransfer(se);G===i.FLOAT&&(ee=i.RGBA32F),G===i.HALF_FLOAT&&(ee=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ee=ie===pt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),G===i.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(R,v){let G;return R?v===null||v===Cn||v===Pi?G=i.DEPTH24_STENCIL8:v===Pn?G=i.DEPTH32F_STENCIL8:v===fs&&(G=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===Pi?G=i.DEPTH_COMPONENT24:v===Pn?G=i.DEPTH_COMPONENT32F:v===fs&&(G=i.DEPTH_COMPONENT16),G}function w(R,v){return C(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ft&&R.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function z(R){let v=new WeakRef(R);n.get(R).__ref=v,y.add(v),b.register(R,v,v)}function U(R){let v=n.get(R).__ref;v!==void 0&&(y.delete(v),b.unregister(v))}function B(R){$(R.target)}function V(R){D(R.target)}function $(R){R.removeEventListener("dispose",B),U(R),Q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&_.delete(R)}function D(R){R.removeEventListener("dispose",V),U(R),de(R)}function j(){for(let R of y){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):$(v))}y.clear(),_.clear()}function Q(R){let v=n.get(R);if(v.__webglInit===void 0)return;let G=R.source,ce=g.get(G);if(ce){let se=ce[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&Z(R),Object.keys(ce).length===0&&g.delete(G)}n.remove(R)}function Z(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let G=R.source,ce=g.get(G);delete ce[v.__cacheKey],a.memory.textures--}function de(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&$(G),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let he=0;he<v.__webglFramebuffer[se].length;he++)i.deleteFramebuffer(v.__webglFramebuffer[se][he]);else i.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)i.deleteFramebuffer(v.__webglFramebuffer[se]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ce=R.textures;for(let se=0,he=ce.length;se<he;se++){let _e=n.get(ce[se]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(ce[se])}n.remove(R)}let K=0;function oe(){K=0}function le(){return K}function Ne(R){K=R}function Xe(){let R=K;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function ne(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function Te(R,v){let G=n.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ce=R.image;if(ce===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(G,R,v);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function Se(R,v){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ut(G,R,v);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Fe(R,v){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ut(G,R,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function be(R,v){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Ue(G,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let qe={[Qr]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},Ct={[Ft]:i.NEAREST,[Xc]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ke={[jc]:i.NEVER,[_l]:i.ALWAYS,[$c]:i.LESS,[ml]:i.LEQUAL,[Jc]:i.EQUAL,[gl]:i.GEQUAL,[Kc]:i.GREATER,[Qc]:i.NOTEQUAL};function ht(R,v){if(v.type===Pn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===Ta||v.magFilter===ir||v.magFilter===ei||v.minFilter===nn||v.minFilter===Ta||v.minFilter===ir||v.minFilter===ei)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,qe[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qe[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qe[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ct[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ct[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ft||v.minFilter!==ir&&v.minFilter!==ei||v.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function at(R,v){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",B),z(v));let ce=v.source,se=g.get(ce);se===void 0&&(se={},g.set(ce,se));let he=ne(v);if(he!==R.__cacheKey){se[he]===void 0&&(se[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[he].usedTimes++;let _e=se[R.__cacheKey];_e!==void 0&&(se[R.__cacheKey].usedTimes--,_e.usedTimes===0&&Z(v)),R.__cacheKey=he,R.__webglTexture=se[he].texture}return G}function Je(R,v,G){return Math.floor(Math.floor(R/G)/v)}function Pt(R,v,G,ce){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,ce,v.data);else{he.sort((I,te)=>I.start-te.start);let _e=0;for(let I=1;I<he.length;I++){let te=he[_e],J=he[I],ve=te.start+te.count,pe=Je(J.start,v.width,4),xe=Je(te.start,v.width,4);J.start<=ve+1&&pe===xe&&Je(J.start+J.count-1,v.width,4)===pe?te.count=Math.max(te.count,J.start+J.count-te.start):(++_e,he[_e]=J)}he.length=_e+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,te=he.length;I<te;I++){let J=he[I],ve=Math.floor(J.start/4),pe=Math.ceil(J.count/4),xe=ve%v.width,we=Math.floor(ve/v.width),$e=pe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,xe,we,$e,ue,G,ce,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function ut(R,v,G){let ce=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ce=i.TEXTURE_3D);let se=at(R,v),he=v.source;t.bindTexture(ce,R.__webglTexture,i.TEXTURE0+G);let _e=n.get(he);if(he.version!==_e.__version||se===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let ue=rt.getPrimaries(rt.workingColorSpace),Ce=v.colorSpace===ni?null:rt.getPrimaries(v.colorSpace),je=v.colorSpace===ni||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=E(v.image,!1,s.maxTextureSize);ie=Oe(v,ie);let ge=r.convert(v.format,v.colorSpace),I=r.convert(v.type),te=T(v.internalFormat,ge,I,v.normalized,v.colorSpace,v.isVideoTexture);ht(ce,v);let J,ve=v.mipmaps,pe=v.isVideoTexture!==!0,xe=_e.__version===void 0||se===!0,we=he.dataReady,$e=w(v,ie);if(v.isDepthTexture)te=x(v.format===ti,v.type),xe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,te,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,te,ie.width,ie.height,0,ge,I,null));else if(v.isDataTexture)if(ve.length>0){pe&&xe&&t.texStorage2D(i.TEXTURE_2D,$e,te,ve[0].width,ve[0].height);for(let ue=0,Ce=ve.length;ue<Ce;ue++)J=ve[ue],pe?we&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,I,J.data):t.texImage2D(i.TEXTURE_2D,ue,te,J.width,J.height,0,ge,I,J.data);v.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(i.TEXTURE_2D,$e,te,ie.width,ie.height),we&&Pt(v,ie,ge,I)):t.texImage2D(i.TEXTURE_2D,0,te,ie.width,ie.height,0,ge,I,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,te,ve[0].width,ve[0].height,ie.depth);for(let ue=0,Ce=ve.length;ue<Ce;ue++)if(J=ve[ue],v.format!==Ln)if(ge!==null)if(pe){if(we)if(v.layerUpdates.size>0){let je=Al(J.width,J.height,v.format,v.type);for(let Ae of v.layerUpdates){let lt=J.data.subarray(Ae*je/J.data.BYTES_PER_ELEMENT,(Ae+1)*je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ae,J.width,J.height,1,ge,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,ie.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,te,J.width,J.height,ie.depth,0,J.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,ie.depth,ge,I,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,te,J.width,J.height,ie.depth,0,ge,I,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(i.TEXTURE_2D,$e,te,ve[0].width,ve[0].height);for(let ue=0,Ce=ve.length;ue<Ce;ue++)J=ve[ue],v.format!==Ln?ge!==null?pe?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,te,J.width,J.height,0,J.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?we&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,I,J.data):t.texImage2D(i.TEXTURE_2D,ue,te,J.width,J.height,0,ge,I,J.data)}else if(v.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,te,ie.width,ie.height,ie.depth),we)if(v.layerUpdates.size>0){let ue=Al(ie.width,ie.height,v.format,v.type);for(let Ce of v.layerUpdates){let je=ie.data.subarray(Ce*ue/ie.data.BYTES_PER_ELEMENT,(Ce+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ie.width,ie.height,1,ge,I,je)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,I,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ie.width,ie.height,ie.depth,0,ge,I,ie.data);else if(v.isData3DTexture)pe?(xe&&t.texStorage3D(i.TEXTURE_3D,$e,te,ie.width,ie.height,ie.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,I,ie.data)):t.texImage3D(i.TEXTURE_3D,0,te,ie.width,ie.height,ie.depth,0,ge,I,ie.data);else if(v.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(i.TEXTURE_2D,$e,te,ie.width,ie.height);else{let ue=ie.width,Ce=ie.height;for(let je=0;je<$e;je++)t.texImage2D(i.TEXTURE_2D,je,te,ue,Ce,0,ge,I,null),ue>>=1,Ce>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),_.add(v),ue.onpaint=Ce=>{let je=Ce.changedElements;for(let Ae of _)je.includes(Ae.image)&&(Ae.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let je=i.RGBA,Ae=i.RGBA,lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,Ae,lt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(pe&&xe){let ue=Ve(ve[0]);t.texStorage2D(i.TEXTURE_2D,$e,te,ue.width,ue.height)}for(let ue=0,Ce=ve.length;ue<Ce;ue++)J=ve[ue],pe?we&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge,I,J):t.texImage2D(i.TEXTURE_2D,ue,te,ge,I,J);v.generateMipmaps=!1}else if(pe){if(xe){let ue=Ve(ie);t.texStorage2D(i.TEXTURE_2D,$e,te,ue.width,ue.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,I,ie)}else t.texImage2D(i.TEXTURE_2D,0,te,ge,I,ie);C(v)&&v.mipmapsAutoUpdate===!0&&A(ce),_e.__version=he.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ue(R,v,G){if(v.image.length!==6)return;let ce=at(R,v),se=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let he=n.get(se);if(se.version!==he.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);let _e=rt.getPrimaries(rt.workingColorSpace),ee=v.colorSpace===ni?null:rt.getPrimaries(v.colorSpace),ie=v.colorSpace===ni||_e===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ge=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!ge&&!I?te[Ae]=E(v.image[Ae],!0,s.maxCubemapSize):te[Ae]=I?v.image[Ae].image:v.image[Ae],te[Ae]=Oe(v,te[Ae]);let J=te[0],ve=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),xe=T(v.internalFormat,ve,pe,v.normalized,v.colorSpace),we=v.isVideoTexture!==!0,$e=he.__version===void 0||ce===!0,ue=se.dataReady,Ce=w(v,J);ht(i.TEXTURE_CUBE_MAP,v);let je;if(v.isDepthTexture){if(xe=x(v.format===ti,v.type),$e)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,J.width,J.height,0,ve,pe,null)}else if(ge){we&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,xe,J.width,J.height);for(let Ae=0;Ae<6;Ae++){je=te[Ae].mipmaps;for(let lt=0;lt<je.length;lt++){let Lt=je[lt];v.format!==Ln?ve!==null?we?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,Lt.width,Lt.height,ve,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,xe,Lt.width,Lt.height,0,Lt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,Lt.width,Lt.height,ve,pe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,xe,Lt.width,Lt.height,0,ve,pe,Lt.data)}}}else{if(je=v.mipmaps,we&&$e){je.length>0&&Ce++;let Ae=Ve(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,xe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(I){we?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,ve,pe,te[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,te[Ae].width,te[Ae].height,0,ve,pe,te[Ae].data);for(let lt=0;lt<je.length;lt++){let un=je[lt].image[Ae].image;we?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,un.width,un.height,ve,pe,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,xe,un.width,un.height,0,ve,pe,un.data)}}else{we?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve,pe,te[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,ve,pe,te[Ae]);for(let lt=0;lt<je.length;lt++){let Lt=je[lt];we?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,ve,pe,Lt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,xe,ve,pe,Lt.image[Ae])}}}C(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),he.__version=se.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function gt(R,v,G,ce,se,he){let _e=r.convert(G.format,G.colorSpace),ee=r.convert(G.type),ie=T(G.internalFormat,_e,ee,G.normalized,G.colorSpace),ge=n.get(v),I=n.get(G);if(I.__renderTarget=v,!ge.__hasExternalTextures){let te=Math.max(1,v.width>>he),J=Math.max(1,v.height>>he);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,he,ie,te,J,v.depth,0,_e,ee,null):t.texImage2D(se,he,ie,te,J,0,_e,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,se,I.__webglTexture,0,dt(v)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,se,I.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(R,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let ce=v.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,he=x(v.stencilBuffer,se),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(v),he,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,R)}else{let ce=v.textures;for(let se=0;se<ce.length;se++){let he=ce[se],_e=r.convert(he.format,he.colorSpace),ee=r.convert(he.type),ie=T(he.internalFormat,_e,ee,he.normalized,he.colorSpace);me(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(v),ie,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(R,v,G){let ce=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(v.depthTexture);se.__renderTarget=v;let he=ce?v.depthTexture.image[0]:v.depthTexture.image;(!se.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),ce?be(v.depthTexture,0):Te(v.depthTexture,0);let _e=se.__webglTexture,ee=dt(v),ie=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ge=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Kn)me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,_e,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,_e,0);else if(v.depthTexture.format===ti)me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,_e,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(R){let v=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ce){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=ce}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)wt(v.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?wt(v.__webglFramebuffer[0],R,0):wt(v.__webglFramebuffer,R,0);else if(G){v.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ce]),v.__webglDepthbuffer[ce]===void 0)v.__webglDepthbuffer[ce]=i.createRenderbuffer(),hn(v.__webglDepthbuffer[ce],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),hn(v.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(R,v,G){let ce=n.get(R);v!==void 0&&gt(ce.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&on(R)}function tn(R){let v=R.texture,G=n.get(R),ce=n.get(v);R.addEventListener("dispose",V),z(R);let se=R.textures,he=R.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=v.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){G.__webglFramebuffer[ee]=[];for(let ie=0;ie<v.mipmaps.length;ie++)G.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else G.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)G.__webglFramebuffer[ee]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ee=0,ie=se.length;ee<ie;ee++){let ge=n.get(se[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let ie=se[ee];G.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);let ge=r.convert(ie.format,ie.colorSpace),I=r.convert(ie.type),te=T(ie.internalFormat,ge,I,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),J=dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ht(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)gt(G.__webglFramebuffer[ee][ie],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else gt(G.__webglFramebuffer[ee],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);C(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,ie=se.length;ee<ie;ee++){let ge=se[ee],I=n.get(ge),te=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),ht(te,ge),gt(G.__webglFramebuffer,R,ge,i.COLOR_ATTACHMENT0+ee,te,0),C(ge)&&A(te)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),ht(ee,v),v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)gt(G.__webglFramebuffer[ie],R,v,i.COLOR_ATTACHMENT0,ee,ie);else gt(G.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,ee,0);C(v)?A(ee):v.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&on(R)}function k(R){let v=R.textures;for(let G=0,ce=v.length;G<ce;G++){let se=v[G];if(C(se)&&se.mipmapsAutoUpdate===!0){let he=P(R),_e=n.get(se).__webglTexture;t.bindTexture(he,_e),A(he),t.unbindTexture()}}}let F=[];function mt(R){if(R.samples>0){if(me(R)===!1){let v=R.textures,G=R.width,ce=R.height,se=i.COLOR_BUFFER_BIT,he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(R),ee=v.length>1;if(ee)for(let ge=0;ge<v.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let I=n.get(v[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,G,ce,0,0,G,ce,se,i.NEAREST),l===!0&&(F.length=0,F.push(i.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&F.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<v.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let I=n.get(v[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function me(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(R){let v=a.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function Oe(R,v){let G=R.colorSpace,ce=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Us&&G!==ni&&(rt.getTransfer(G)===pt?(ce!==Ln||se!==ln)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),v}function Ve(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=oe,this.getTextureUnits=le,this.setTextureUnits=Ne,this.setTexture2D=Te,this.setTexture2DArray=Se,this.setTexture3D=Fe,this.setTextureCube=be,this.rebindTextures=Zt,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=me,this.dispose=j}function Rg(i,e){function t(n,s=ni){let r,a=rt.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===Ln)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===sr)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===mi)return i.RG;if(n===Pa)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ua)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===ka||n===Ba||n===za||n===cr||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===ja||n===$a||n===Ja||n===Ka||n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ao||n===hr||n===oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends On{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,_=null,f=null,g=null,y=null,b=typeof XRWebGLBinding!="undefined",d=new Hl,p={},E=t.getContextAttributes(),C=null,A=null,P=[],T=[],x=new Ye,w=null,z=null,U=new Jt;U.viewport=new Tt;let B=new Jt;B.viewport=new Tt;let V=[U,B],$=new va,D=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Te=P[ne];return Te===void 0&&(Te=new ns,P[ne]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ne){let Te=P[ne];return Te===void 0&&(Te=new ns,P[ne]=Te),Te.getGripSpace()},this.getHand=function(ne){let Te=P[ne];return Te===void 0&&(Te=new ns,P[ne]=Te),Te.getHandSpace()};function Q(ne){let Te=T.indexOf(ne.inputSource);if(Te===-1)return;let Se=P[Te];Se!==void 0&&(Se.update(ne.inputSource,ne.frame,c||a),Se.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",de);for(let ne=0;ne<P.length;ne++){let Te=T[ne];Te!==null&&(T[ne]=null,P[ne].disconnect(Te))}D=null,j=null,d.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(C),g=null,f=null,_=null,s=null,A=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),z!==null){let ne=z.camera;ne.fov=z.fov,ne.zoom=z.zoom,ne.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return _===null&&b&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",de),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Fe=null,be=null;E.depth&&(be=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=E.stencil?ti:Kn,Fe=E.stencil?Pi:Cn);let qe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};_=this.getBinding(),f=_.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new sn(f.textureWidth,f.textureHeight,{format:Ln,type:ln,depthTexture:new Qn(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new sn(g.framebufferWidth,g.framebufferHeight,{format:Ln,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function de(ne){for(let Te=0;Te<ne.removed.length;Te++){let Se=ne.removed[Te],Fe=T.indexOf(Se);Fe>=0&&(T[Fe]=null,P[Fe].disconnect(Se))}for(let Te=0;Te<ne.added.length;Te++){let Se=ne.added[Te],Fe=T.indexOf(Se);if(Fe===-1){for(let qe=0;qe<P.length;qe++)if(qe>=T.length){T.push(Se),Fe=qe;break}else if(T[qe]===null){T[qe]=Se,Fe=qe;break}if(Fe===-1)break}let be=P[Fe];be&&be.connect(Se)}}function K(ne,Te){Te===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Te.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Te=ne.near,Se=ne.far;d.texture!==null&&(d.depthNear>0&&(Te=d.depthNear),d.depthFar>0&&(Se=d.depthFar)),$.near=B.near=U.near=Te,$.far=B.far=U.far=Se,(D!==$.near||j!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),D=$.near,j=$.far),$.layers.mask=ne.layers.mask|6,U.layers.mask=$.layers.mask&-5,B.layers.mask=$.layers.mask&-3;let Fe=ne.parent,be=$.cameras;K($,Fe);for(let qe=0;qe<be.length;qe++)K(be[qe],Fe);$.projectionMatrix.copy(U.projectionMatrix),$.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&ne.isPerspectiveCamera&&(z={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,$,Fe)};function oe(ne,Te,Se){Se===null?ne.matrix.copy(Te.matrixWorld):(ne.matrix.copy(Se.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Te.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Te.projectionMatrix),ne.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Qi*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ne)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh($)},this.getCameraTexture=function(ne){return p[ne]};let le=null;function Ne(ne,Te){if(u=Te.getViewerPose(c||a),y=Te,u!==null){let Se=u.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let Fe=!1;Se.length!==$.cameras.length&&($.cameras.length=0,Fe=!0);for(let ke=0;ke<Se.length;ke++){let ht=Se[ke],at=null;if(g!==null)at=g.getViewport(ht);else{let Pt=_.getViewSubImage(f,ht);at=Pt.viewport,ke===0&&(e.setRenderTargetTextures(A,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(A))}let Je=V[ke];Je===void 0&&(Je=new Jt,Je.layers.enable(ke),Je.viewport=new Tt,V[ke]=Je),Je.matrix.fromArray(ht.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ht.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(at.x,at.y,at.width,at.height),ke===0&&($.matrix.copy(Je.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Fe===!0&&$.cameras.push(Je)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){_=n.getBinding();let ke=_.getDepthInformation(Se[0]);ke&&ke.isValid&&ke.texture&&d.init(ke,s.renderState)}if(be&&be.includes("camera-access")&&b){e.state.unbindTexture(),_=n.getBinding();for(let ke=0;ke<Se.length;ke++){let ht=Se[ke].camera;if(ht){let at=p[ht];at||(at=new Ws,p[ht]=at);let Je=_.getCameraImage(ht);at.sourceTexture=Je}}}}for(let Se=0;Se<P.length;Se++){let Fe=T[Se],be=P[Se];Fe!==null&&be!==void 0&&be.update(Fe,Te,c||a)}le&&le(ne,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),y=null}let Xe=new Lh;Xe.setAnimationLoop(Ne),this.setAnimationLoop=function(ne){le=ne},this.dispose=function(){}}},Ig=new St,Gh=new Ze;Gh.set(-1,0,0,0,1,0,0,0,1);function Lg(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,El(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,E,C,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),_(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&g(d,p,A)):p.isMeshMatcapMaterial?(r(d,p),y(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),b(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,E,C):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Yt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Yt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let E=e.get(p),C=E.envMap,A=E.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Gh),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,E,C){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*E,d.scale.value=C*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function _(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,E){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=E.texture,d.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,p){p.matcap&&(d.matcap.value=p.matcap)}function b(d,p){let E=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(E.matrixWorld),d.nearDistance.value=E.shadow.camera.near,d.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,e,t,n){let s={},r={};function a(E,C){let A=C.program;n.uniformBlockBinding(E,A,s[E.id])}function o(E,C){let A=s[E.id];A===void 0&&(y(E),A=l(E),s[E.id]=A,E.addEventListener("dispose",d));let P=C.program;n.updateUBOMapping(E,P);let T=e.render.frame;r[E.id]!==T&&(c(E),r[E.id]=T)}function l(E){let C=i.createBuffer(),A=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(E){let C=s[E.id],A=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,x=A.length;T<x;T++){let w=A[T];if(Array.isArray(w))for(let z=0,U=w.length;z<U;z++)u(w[z],T,z,P);else u(w,T,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,C,A,P){if(f(E,C,A,P)===!0){let T=E.__offset,x=E.value;if(Array.isArray(x)){let w=0;for(let z=0;z<x.length;z++){let U=x[z],B=b(U,!0);_(U,E.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else _(x,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,E.__data)}}function _(E,C,A){typeof E=="number"||typeof E=="boolean"?C[A]=E:E.isMatrix3?(C[A]=E.elements[0],C[A+1]=E.elements[1],C[A+2]=E.elements[2],C[A+3]=0,C[A+4]=E.elements[3],C[A+5]=E.elements[4],C[A+6]=E.elements[5],C[A+7]=0,C[A+8]=E.elements[6],C[A+9]=E.elements[7],C[A+10]=E.elements[8],C[A+11]=0):ArrayBuffer.isView(E)?C.set(E.subarray(0,C.length-A),A):E.toArray(C,A)}function f(E,C,A,P){let T=E.value,x=C+"_"+A;if(Array.isArray(T)){P[x]===void 0&&(P[x]=[]);let w=P[x],z=!1;for(let U=0;U<T.length;U++)g(T[U],w,U)===!0&&(z=!0);return z}return g(T,P,x)}function g(E,C,A){if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:ArrayBuffer.isView(E)?C[A]=E.slice():C[A]=E.clone(),!0;{let P=C[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return C[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function y(E){let C=E.uniforms,A=0,P=16;for(let x=0,w=C.length;x<w;x++){let z=Array.isArray(C[x])?C[x]:[C[x]];for(let U=0,B=z.length;U<B;U++){let V=z[U],$=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(C[x])||Array.isArray(V.value),j=A;for(let Z=0,de=$.length;Z<de;Z++){let K=$[Z],oe=b(K,D),le=A%P,Ne=le%oe.boundary,Xe=le+Ne;A+=Ne,Xe!==0&&P-Xe<oe.storage&&(A+=P-Xe),Z===0&&(j=A),A+=oe.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((A-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}let T=A%P;return T>0&&(A+=P-T),E.__size=A,E.__cache={},this}function b(E,C){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",E),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function d(E){let C=E.target;C.removeEventListener("dispose",d),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:p}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function Ug(){return Vn===null&&(Vn=new rs(Ng,16,16,mi,In),Vn.name="DFG_LUT",Vn.minFilter=nn,Vn.magFilter=nn,Vn.wrapS=Un,Vn.wrapT=Un,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var uo=class{constructor(e={}){let{canvas:t=th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:f=!1,outputBufferType:g=ln}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let b=g,d=new Set([Ia,Pa,Ca]),p=new Set([ln,Cn,fs,Pi,Aa,Ra]),E=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},P=null,T=null,x=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,B=!1,V=null,$=null,D=null,j=null;this._outputColorSpace=Wt;let Q=0,Z=0,de=null,K=-1,oe=null,le=new Tt,Ne=new Tt,Xe=null,ne=new ze(0),Te=0,Se=t.width,Fe=t.height,be=1,qe=null,Ct=null,ke=new Tt(0,0,Se,Fe),ht=new Tt(0,0,Se,Fe),at=!1,Je=new ci,Pt=new ra,ut=!1,Ue=!1,gt=new St,hn=new O,wt=new Tt,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function tn(){return de===null?be:1}let k=n;function F(M,N){return t.getContext(M,N)}let mt,dt,me,_t,Oe,Ve,R,v,G,ce,se,he,_e,ee,ie,ge,I,te,J,ve,pe,xe,we;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){let N="webgl2";if(k=F(N,M),k===null)throw F(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(M){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),We("WebGLRenderer: "+M.message),M}function $e(){mt=new qp(k),mt.init(),pe=new Rg(k,mt),dt=new Up(k,mt,e,pe),me=new wg(k,mt),dt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),$=k.createFramebuffer(),D=k.createFramebuffer(),j=k.createFramebuffer(),_t=new jp(k),Oe=new dg,Ve=new Ag(k,mt,me,Oe,dt,pe,_t),R=new Xp(U),v=new $u(k),xe=new Dp(k,v),G=new Yp(k,v,_t,xe),ce=new Jp(k,G,v,xe,_t),te=new $p(k,dt,Ve),ie=new Fp(Oe),se=new ug(U,R,mt,dt,xe,ie),he=new Lg(U,Oe),_e=new pg,ee=new vg(mt),I=new Lp(U,R,me,ce,y,l),ge=new Tg(U,ce,dt),we=new Dg(k,_t,dt,me),J=new Np(k,mt,_t),ve=new Zp(k,mt,_t),_t.programs=se.programs,U.capabilities=dt,U.extensions=mt,U.properties=Oe,U.renderLists=_e,U.shadowMap=ge,U.state=me,U.info=_t}b!==ln&&(z=new Qp(b,t.width,t.height,o,s,r));let ue=new Gl(U,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(M){M!==void 0&&(be=M,this.setSize(Se,Fe,!1))},this.getSize=function(M){return M.set(Se,Fe)},this.setSize=function(M,N,q=!0){if(ue.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=M,Fe=N,t.width=Math.floor(M*be),t.height=Math.floor(N*be),q===!0&&(t.style.width=M+"px",t.style.height=N+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Se*be,Fe*be).floor()},this.setDrawingBufferSize=function(M,N,q){Se=M,Fe=N,be=q,t.width=Math.floor(M*q),t.height=Math.floor(N*q),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(b===ln){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(le)},this.getViewport=function(M){return M.copy(ke)},this.setViewport=function(M,N,q,H){M.isVector4?ke.set(M.x,M.y,M.z,M.w):ke.set(M,N,q,H),me.viewport(le.copy(ke).multiplyScalar(tn()).round())},this.getScissor=function(M){return M.copy(ht)},this.setScissor=function(M,N,q,H){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,N,q,H),me.scissor(Ne.copy(ht).multiplyScalar(tn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){me.setScissorTest(at=M)},this.setOpaqueSort=function(M){qe=M},this.setTransparentSort=function(M){Ct=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,q=!0){let H=0;if(M){let W=!1;if(de!==null){let ye=de.texture.format;W=d.has(ye)}if(W){let ye=de.texture.type,Ie=p.has(ye),fe=I.getClearColor(),Ee=I.getClearAlpha(),De=fe.r,He=fe.g,Qe=fe.b;Ie?(E[0]=De,E[1]=He,E[2]=Qe,E[3]=Ee,k.clearBufferuiv(k.COLOR,0,E)):(C[0]=De,C[1]=He,C[2]=Qe,C[3]=Ee,k.clearBufferiv(k.COLOR,0,C))}else H|=k.COLOR_BUFFER_BIT}N&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),I.dispose(),_e.dispose(),ee.dispose(),Ve.dispose(),Oe.dispose(),R.dispose(),ce.dispose(),G.dispose(),xe.dispose(),we.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",yn),ue.removeEventListener("sessionend",Ms),vn.stop()};function Ce(M){M.preventDefault(),yl("WebGLRenderer: Context Lost."),B=!0}function je(){yl("WebGLRenderer: Context Restored."),B=!1;let M=_t.autoReset,N=ge.enabled,q=ge.autoUpdate,H=ge.needsUpdate,W=ge.type;$e(),_t.autoReset=M,ge.enabled=N,ge.autoUpdate=q,ge.needsUpdate=H,ge.type=W}function Ae(M){We("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function lt(M){let N=M.target;N.removeEventListener("dispose",lt),Lt(N)}function Lt(M){un(M),Oe.remove(M)}function un(M){let N=Oe.get(M).programs;N!==void 0&&(N.forEach(function(q){se.releaseProgram(q)}),M.isShaderMaterial&&se.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,q,H,W,ye){N===null&&(N=on);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,fe=Vt(M,N,q,H,W);me.setMaterial(H,Ie);let Ee=q.index,De=1;if(H.wireframe===!0){if(Ee=G.getWireframeAttribute(q),Ee===void 0)return;De=2}let He=q.drawRange,Qe=q.attributes.position,Pe=He.start*De,tt=(He.start+He.count)*De;ye!==null&&(Pe=Math.max(Pe,ye.start*De),tt=Math.min(tt,(ye.start+ye.count)*De)),Ee!==null?(Pe=Math.max(Pe,0),tt=Math.min(tt,Ee.count)):Qe!=null&&(Pe=Math.max(Pe,0),tt=Math.min(tt,Qe.count));let At=tt-Pe;if(At<0||At===1/0)return;xe.setup(W,H,fe,q,Ee);let ct,ft=J;if(Ee!==null&&(ct=v.get(Ee),ft=ve,ft.setIndex(ct)),W.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*tn()),ft.setMode(k.LINES)):ft.setMode(k.TRIANGLES);else if(W.isLine){let Ot=H.linewidth;Ot===void 0&&(Ot=1),me.setLineWidth(Ot*tn()),W.isLineSegments?ft.setMode(k.LINES):W.isLineLoop?ft.setMode(k.LINE_LOOP):ft.setMode(k.LINE_STRIP)}else W.isPoints?ft.setMode(k.POINTS):W.isSprite&&ft.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ot=W._multiDrawStarts,Le=W._multiDrawCounts,zt=W._multiDrawCount,nt=Ee?v.get(Ee).bytesPerElement:1,Xn=Oe.get(H).currentProgram.getUniforms();for(let Dt=0;Dt<zt;Dt++)Xn.setValue(k,"_gl_DrawID",Dt),ft.render(Ot[Dt]/nt,Le[Dt])}else if(W.isInstancedMesh)ft.renderInstances(Pe,At,W.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,Ot);ft.renderInstances(Pe,At,Le)}else ft.render(Pe,At)};function ys(M,N,q,H){V!==null&&M.isNodeMaterial&&V.setObject(H,M),ut===!0&&ie.setState(M,q,!1),M.transparent===!0&&M.side===Gt&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,_i(M,N,H),M.side=pi,M.needsUpdate=!0,_i(M,N,H),M.side=Gt):_i(M,N,H)}this.compile=function(M,N,q=null){q===null&&(q=M),V!==null&&V.renderStart(M,N,q),T=ee.get(q),T.init(N),w.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),M!==q&&M.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Ue=this.localClippingEnabled,ut=ie.init(this.clippingPlanes,Ue),ut===!0&&ie.setGlobalState(this.clippingPlanes,N),V!==null&&ge.render(T.state.shadowsArray,q,N);let H=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let fe=ye[Ie];ys(fe,q,N,W),H.add(fe)}else ys(ye,q,N,W),H.add(ye)}),T=w.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(M,N,q=null){let H=this.compile(M,N,q);return new Promise(W=>{function ye(){if(H.forEach(function(Ie){let Ee=Oe.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(Ie)}),H.size===0){W(M);return}setTimeout(ye,10)}mt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vs=null;function _r(M){vs&&vs(M)}function yn(){vn.stop()}function Ms(){vn.start()}let vn=new Lh;vn.setAnimationLoop(_r),typeof self!="undefined"&&vn.setContext(self),this.setAnimationLoop=function(M){vs=M,ue.setAnimationLoop(M),M===null?vn.stop():vn.start()},ue.addEventListener("sessionstart",yn),ue.addEventListener("sessionend",Ms),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(M,N);let q=ue.enabled===!0&&ue.isPresenting===!0,H=z!==null&&(de===null||q)&&z.begin(U,de);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(N),N=ue.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,N,de),T=ee.get(M,w.length),T.init(N),T.state.textureUnits=Ve.getTextureUnits(),w.push(T),gt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Pt.setFromArrayCamera(N):Je.setFromProjectionMatrix(gt,xn,N.reversedDepth),Ue=this.localClippingEnabled,ut=ie.init(this.clippingPlanes,Ue),P=_e.get(M,x.length),P.init(),x.push(P),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ie=U.xr.getDepthSensingMesh();Ie!==null&&Li(Ie,N,-1/0,U.sortObjects)}Li(M,N,0,U.sortObjects),P.finish(),V!==null&&V.updateLights(T.state.lightsArray),U.sortObjects===!0&&P.sort(qe,Ct),Zt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Zt&&I.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ie.beginShadows();let W=T.state.shadowsArray;if(ge.render(W,M,N),ut===!0&&ie.endShadows(),(H&&z.hasRenderPass())===!1){let Ie=P.opaque,fe=P.transmissive;if(T.setupLights(),N.isArrayCamera){let Ee=N.cameras;if(fe.length>0)for(let De=0,He=Ee.length;De<He;De++){let Qe=Ee[De];Ss(Ie,fe,M,Qe)}Zt&&I.render(M);for(let De=0,He=Ee.length;De<He;De++){let Qe=Ee[De];xr(P,M,Qe,Qe.viewport)}}else fe.length>0&&Ss(Ie,fe,M,N),Zt&&I.render(M),xr(P,M,N)}de!==null&&Z===0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de)),H&&z.end(U),M.isScene===!0&&M.onAfterRender(U,M,N),xe.resetDefaultState(),K=-1,oe=null,w.pop(),w.length>0?(T=w[w.length-1],Ve.setTextureUnits(T.state.textureUnits),ut===!0&&ie.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,V!==null&&V.renderEnd()};function Li(M,N,q,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Ie=N.isArrayCamera?Pt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ie)){H&&wt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(gt);let fe=ce.update(M),Ee=M.material;Ee.visible&&P.push(M,fe,Ee,q,wt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ie=N.isArrayCamera?Pt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ie)){let fe=ce.update(M),Ee=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),wt.copy(M.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),wt.copy(fe.boundingSphere.center)),wt.applyMatrix4(M.matrixWorld).applyMatrix4(gt)),Array.isArray(Ee)){let De=fe.groups;for(let He=0,Qe=De.length;He<Qe;He++){let Pe=De[He],tt=Ee[Pe.materialIndex];tt&&tt.visible&&P.push(M,fe,tt,q,wt.z,Pe,N)}}else Ee.visible&&P.push(M,fe,Ee,q,wt.z,null,N)}}}let ye=M.children;for(let Ie=0,fe=ye.length;Ie<fe;Ie++)Li(ye[Ie],N,q,H)}function xr(M,N,q,H){let{opaque:W,transmissive:ye,transparent:Ie}=M;T.setupLightsView(q),ut===!0&&ie.setGlobalState(U.clippingPlanes,q),H&&me.viewport(le.copy(H)),W.length>0&&gi(W,N,q),ye.length>0&&gi(ye,N,q),Ie.length>0&&gi(Ie,N,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ss(M,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Pe=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:Pe?In:ln,minFilter:ei,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ye=T.state.transmissionRenderTarget[H.id],Ie=H.viewport||le;ye.setSize(Ie.z*U.transmissionResolutionScale,Ie.w*U.transmissionResolutionScale);let fe=U.getRenderTarget(),Ee=U.getActiveCubeFace(),De=U.getActiveMipmapLevel();U.setRenderTarget(ye),U.getClearColor(ne),Te=U.getClearAlpha(),Te<1&&U.setClearColor(16777215,.5),U.clear(),Zt&&I.render(q);let He=U.toneMapping;U.toneMapping=Gn;let Qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),ut===!0&&ie.setGlobalState(U.clippingPlanes,H),gi(M,q,H),Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let tt=0,At=N.length;tt<At;tt++){let ct=N[tt],{object:ft,geometry:Ot,material:Le,group:zt}=ct;if(Le.side===Gt&&ft.layers.test(H.layers)){let nt=Le.side;Le.side=Yt,Le.needsUpdate=!0,bs(ft,q,H,Ot,Le,zt),Le.side=nt,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye))}U.setRenderTarget(fe,Ee,De),U.setClearColor(ne,Te),Qe!==void 0&&(H.viewport=Qe),U.toneMapping=He}function gi(M,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ye=M.length;W<ye;W++){let Ie=M[W],{object:fe,geometry:Ee,group:De}=Ie,He=Ie.material;He.allowOverride===!0&&H!==null&&(He=H),fe.layers.test(q.layers)&&bs(fe,N,q,Ee,He,De)}}function bs(M,N,q,H,W,ye){V!==null&&W.isNodeMaterial&&V.setObject(M,W),M.onBeforeRender(U,N,q,H,W,ye),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(U,N,q,H,M,ye),W.transparent===!0&&W.side===Gt&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,U.renderBufferDirect(q,N,H,W,M,ye),W.side=pi,W.needsUpdate=!0,U.renderBufferDirect(q,N,H,W,M,ye),W.side=Gt):U.renderBufferDirect(q,N,H,W,M,ye),M.onAfterRender(U,N,q,H,W,ye)}function Mn(M){let N=0;for(let q of M)q.texture!==null&&N++;return N}function _i(M,N,q){N.isScene!==!0&&(N=on);let H=Oe.get(M),W=T.state.lights,ye=T.state.shadowsArray,Ie=W.state.version,fe=se.getParameters(M,W.state,ye,N,q,T.state.lightProbeGridArray),Ee=se.getProgramCacheKey(fe),De=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let He=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=R.get(M.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",lt),De=new Map,H.programs=De,H.programVariants=new Map);let Qe=De.get(Ee);if(Qe!==void 0){if(H.currentProgram===Qe&&H.lightsStateVersion===Ie)return vr(M,fe),Qe}else fe.uniforms=se.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,q,fe),M.onBeforeCompile(fe,U),Qe=se.acquireProgram(fe,Ee),De.set(Ee,Qe),H.uniforms=fe.uniforms;let Pe=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),vr(M,fe),H.needsLights=xo(M),H.lightsStateVersion=Ie,H.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.sunLights.value=W.state.sun,Pe.sunLightShadows.value=W.state.sunShadow,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.sunShadowMatrix.value=W.state.sunShadowMatrix,Pe.sunShadowCascade.value=W.state.sunShadowCascade,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Mn(T.state.lightProbeGridArray),H.currentProgram=Qe,H.uniformsList=null,Qe}function yr(M,N,q,H,W){let ye=Oe.get(M),Ie=ye.currentProgram.id+","+H+","+W,fe=ye.programVariants.get(Ie);return fe===void 0?(fe=_i(M,N,q),ye.programVariants.set(Ie,fe)):(ye.currentProgram=fe,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=W),fe}function Es(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function vr(M,N){let q=Oe.get(M);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Vt(M,N,q,H,W){N.isScene!==!0&&(N=on),Ve.resetTextureUnits();let ye=N.fog,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,fe=de===null?U.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:rt.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=R.get(H.envMap||Ie,Ee),He=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qe=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,At=!!q.morphAttributes.color,ct=Gn;H.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ct=U.toneMapping);let ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ot=ft!==void 0?ft.length:0,Le=Oe.get(H),zt=T.state.lights;if(ut===!0&&(Ue===!0||M!==oe)){let vt=M===oe&&H.id===K;ie.setState(H,M,vt)}let nt=!1,Xn=!1;H.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==zt.state.version||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==De||H.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Qe||Le.morphTargets!==Pe||Le.morphNormals!==tt||Le.morphColors!==At||Le.morphTargetsCount!==Ot||Le.numLightProbeGrids!==Mn(T.state.lightProbeGridArray)?nt=!0:(Le.outputColorSpace!==fe||Le.toneMapping!==ct)&&(Xn=!0):(nt=!0,Le.__version=H.version);let Dt=Le.currentProgram;(nt===!0||Xn===!0)&&(Dt=Xn===!0?yr(H,N,W,fe,ct):_i(H,N,W),V&&H.isNodeMaterial&&V.onUpdateProgram(H,Dt,Le));let Di=!1,Sn=!1,Dn=!1,ot=Dt.getUniforms(),yt=Le.uniforms;if(me.useProgram(Dt.program)&&(Di=!0,Sn=!0,Dn=!0),H.id!==K&&(K=H.id,Sn=!0),Di||oe!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(k,"projectionMatrix",M.projectionMatrix),ot.setValue(k,"viewMatrix",M.matrixWorldInverse);let Nt=ot.map.cameraPosition;Nt!==void 0&&Nt.setValue(k,hn.setFromMatrixPosition(M.matrixWorld)),dt.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ot.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),oe!==M&&(oe=M,Sn=!0,Dn=!0)}if(Le.needsLights&&(zt.state.sunShadowMap.length>0&&ot.setValue(k,"sunShadowMap",zt.state.sunShadowMap,Ve),zt.state.directionalShadowMap.length>0&&ot.setValue(k,"directionalShadowMap",zt.state.directionalShadowMap,Ve),zt.state.spotShadowMap.length>0&&ot.setValue(k,"spotShadowMap",zt.state.spotShadowMap,Ve),zt.state.pointShadowMap.length>0&&ot.setValue(k,"pointShadowMap",zt.state.pointShadowMap,Ve)),W.isSkinnedMesh){ot.setOptional(k,W,"bindMatrix"),ot.setOptional(k,W,"bindMatrixInverse");let vt=W.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),ot.setValue(k,"boneTexture",vt.boneTexture,Ve))}W.isBatchedMesh&&(ot.setOptional(k,W,"batchingTexture"),ot.setValue(k,"batchingTexture",W._matricesTexture,Ve),ot.setOptional(k,W,"batchingIdTexture"),ot.setValue(k,"batchingIdTexture",W._indirectTexture,Ve),ot.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(k,"batchingColorTexture",W._colorsTexture,Ve));let dn=q.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(W,q,Dt),(Sn||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,ot.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(yt.envMapIntensity.value=N.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Ug()),Sn){if(ot.setValue(k,"toneMappingExposure",U.toneMappingExposure),Le.needsLights&&_o(yt,Dn),ye&&H.fog===!0&&he.refreshFogUniforms(yt,ye),he.refreshMaterialUniforms(yt,H,be,Fe,T.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.numLightProbeGrids>0){let vt=A,Nt=0;for(let bn of T.state.lightProbeGridArray)bn.texture!==null&&(vt.textures[Nt]=bn.texture,vt.min[Nt]=bn.boundingBox.min,vt.max[Nt]=bn.boundingBox.max,vt.resolution[Nt]=bn.resolution,Nt++);for(let bn in vt)vt[bn].length=Nt;yt.probesSH.value=vt.textures,yt.probesMin.value=vt.min,yt.probesMax.value=vt.max,yt.probesResolution.value=vt.resolution}gs.upload(k,Es(Le),yt,Ve)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(gs.upload(k,Es(Le),yt,Ve),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ot.setValue(k,"center",W.center),ot.setValue(k,"modelViewMatrix",W.modelViewMatrix),ot.setValue(k,"normalMatrix",W.normalMatrix),ot.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let vt=H.uniformsGroups;for(let Nt=0,bn=vt.length;Nt<bn;Nt++){let Ts=vt[Nt];we.update(Ts,Dt),we.bind(Ts,Dt)}}return Dt}function _o(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function xo(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(M,N,q){let H=Oe.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Oe.get(M.texture).__webglTexture=N,Oe.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let q=Oe.get(M);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,q=0){de=M,Q=N,Z=q;let H=null,W=!1,ye=!1;if(M){let fe=Oe.get(M);if(fe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(k.FRAMEBUFFER,fe.__webglFramebuffer),le.copy(M.viewport),Ne.copy(M.scissor),Xe=M.scissorTest,me.viewport(le),me.scissor(Ne),me.setScissorTest(Xe),K=-1;return}else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(M);else if(fe.__hasExternalTextures)Ve.rebindTextures(M,Oe.get(M.texture).__webglTexture,Oe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let He=M.depthTexture;if(fe.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(M.width!==He.image.width||M.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(M)}}let Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let De=Oe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[N])?H=De[N][q]:H=De[N],W=!0):M.samples>0&&Ve.useMultisampledRTT(M)===!1?H=Oe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[q]:H=De,le.copy(M.viewport),Ne.copy(M.scissor),Xe=M.scissorTest}else le.copy(ke).multiplyScalar(be).floor(),Ne.copy(ht).multiplyScalar(be).floor(),Xe=at;if(q!==0&&(H=$),me.bindFramebuffer(k.FRAMEBUFFER,H)&&me.drawBuffers(M,H),me.viewport(le),me.scissor(Ne),me.setScissorTest(Xe),W){let fe=Oe.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,q)}else if(ye){let fe=N;for(let Ee=0;Ee<M.textures.length;Ee++){let De=Oe.get(M.textures[Ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ee,De.__webglTexture,q,fe)}}else if(M!==null&&q!==0){let fe=Oe.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,q)}K=-1};function Mr(M){let N=Oe.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=dt.textureFormatReadable(M.format),N.__typeReadable=dt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,q,H,W,ye,Ie,fe=0){if(!(M&&M.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){me.bindFramebuffer(k.FRAMEBUFFER,Ee);try{let De=M.textures[fe],He=De.format,Qe=De.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe);let Pe=Mr(De);if(Pe.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&q>=0&&q<=M.height-W&&k.readPixels(N,q,H,W,pe.convert(He),pe.convert(Qe),ye)}finally{let De=de!==null?Oe.get(de).__webglFramebuffer:null;me.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,N,q,H,W,ye,Ie,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(N>=0&&N<=M.width-H&&q>=0&&q<=M.height-W){me.bindFramebuffer(k.FRAMEBUFFER,Ee);let De=M.textures[fe],He=De.format,Qe=De.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe);let Pe=Mr(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(N,q,H,W,pe.convert(He),pe.convert(Qe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let At=de!==null?Oe.get(de).__webglFramebuffer:null;me.bindFramebuffer(k.FRAMEBUFFER,At);let ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ih(k,ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(tt),k.deleteSync(ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,q=0){let H=Math.pow(2,-q),W=Math.floor(M.image.width*H),ye=Math.floor(M.image.height*H),Ie=N!==null?N.x:0,fe=N!==null?N.y:0;Ve.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Ie,fe,W,ye),me.unbindTexture()},this.copyTextureToTexture=function(M,N,q=null,H=null,W=0,ye=0){let Ie,fe,Ee,De,He,Qe,Pe,tt,At,ct=M.isCompressedTexture?M.mipmaps[ye]:M.image;if(q!==null)Ie=q.max.x-q.min.x,fe=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,He=q.min.y,Qe=q.isBox3?q.min.z:0;else{let ot=Math.pow(2,-W);Ie=Math.floor(ct.width*ot),fe=Math.floor(ct.height*ot),M.isDataArrayTexture?Ee=ct.depth:M.isData3DTexture?Ee=Math.floor(ct.depth*ot):Ee=1,De=0,He=0,Qe=0}H!==null?(Pe=H.x,tt=H.y,At=H.z):(Pe=0,tt=0,At=0);let ft=pe.convert(N.format),Ot=pe.convert(N.type),Le;N.isData3DTexture?(Ve.setTexture3D(N,0),Le=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),Le=k.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),Le=k.TEXTURE_2D),me.activeTexture(k.TEXTURE0),me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let zt=me.getParameter(k.UNPACK_ROW_LENGTH),nt=me.getParameter(k.UNPACK_IMAGE_HEIGHT),Xn=me.getParameter(k.UNPACK_SKIP_PIXELS),Dt=me.getParameter(k.UNPACK_SKIP_ROWS),Di=me.getParameter(k.UNPACK_SKIP_IMAGES);me.pixelStorei(k.UNPACK_ROW_LENGTH,ct.width),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct.height),me.pixelStorei(k.UNPACK_SKIP_PIXELS,De),me.pixelStorei(k.UNPACK_SKIP_ROWS,He),me.pixelStorei(k.UNPACK_SKIP_IMAGES,Qe);let Sn=M.isDataArrayTexture||M.isData3DTexture,Dn=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let ot=Oe.get(M),yt=Oe.get(N),dn=Oe.get(ot.__renderTarget),vt=Oe.get(yt.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,dn.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Nt=0;Nt<Ee;Nt++)Sn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(M).__webglTexture,W,Qe+Nt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(N).__webglTexture,ye,At+Nt)),k.blitFramebuffer(De,He,De+Ie,He+fe,Pe,tt,Pe+Ie,tt+fe,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Oe.has(M)){let ot=Oe.get(M),yt=Oe.get(N);me.bindFramebuffer(k.READ_FRAMEBUFFER,D),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,j);for(let dn=0;dn<Ee;dn++)Sn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.__webglTexture,W,Qe+dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ot.__webglTexture,W),Dn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,ye,At+dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,ye),W!==0?k.blitFramebuffer(De,He,De+Ie,He+fe,Pe,tt,Pe+Ie,tt+fe,k.COLOR_BUFFER_BIT,k.NEAREST):Dn?k.copyTexSubImage3D(Le,ye,Pe,tt,At+dn,De,He,Ie,fe):k.copyTexSubImage2D(Le,ye,Pe,tt,De,He,Ie,fe);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Dn?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Le,ye,Pe,tt,At,Ie,fe,Ee,ft,Ot,ct.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,ye,Pe,tt,At,Ie,fe,Ee,ft,ct.data):k.texSubImage3D(Le,ye,Pe,tt,At,Ie,fe,Ee,ft,Ot,ct):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Pe,tt,Ie,fe,ft,Ot,ct.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Pe,tt,ct.width,ct.height,ft,ct.data):k.texSubImage2D(k.TEXTURE_2D,ye,Pe,tt,Ie,fe,ft,Ot,ct);me.pixelStorei(k.UNPACK_ROW_LENGTH,zt),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,nt),me.pixelStorei(k.UNPACK_SKIP_PIXELS,Xn),me.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),me.pixelStorei(k.UNPACK_SKIP_IMAGES,Di),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Le),me.unbindTexture()},this.initRenderTarget=function(M){Oe.get(M).__webglFramebuffer===void 0&&Ve.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ve.setTextureCube(M,0):M.isData3DTexture?Ve.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ve.setTexture2DArray(M,0):Ve.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){Q=0,Z=0,de=null,me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Vh={\u4E09\u8272\u7CF0\u5B50:{"zh-Hans":"\u4E09\u8272\u56E2\u5B50",en:"Tricolor Dango",ja:"\u4E09\u8272\u56E3\u5B50",ko:"\uC0BC\uC0C9 \uB2F9\uACE0",id:"Dango Tiga Warna"},\u91AC\u6CB9\u7CF0\u5B50:{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50",en:"Mitarashi Dango",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0",id:"Dango Mitarashi"},\u8349\u8393\u5927\u798F:{"zh-Hans":"\u8349\u8393\u5927\u798F",en:"Strawberry Daifuku",ja:"\u3044\u3061\u3054\u5927\u798F",ko:"\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Stroberi"},\u62B9\u8336:{"zh-Hans":"\u62B9\u8336",en:"Matcha",ja:"\u62B9\u8336",ko:"\uB9D0\uCC28",id:"Matcha"},"\u96A8\u4FBF\u505A\uFF01":{"zh-Hans":"\u968F\u4FBF\u505A\uFF01",en:"Surprise me!",ja:"\u304A\u307E\u304B\u305B\uFF01",ko:"\uC544\uBB34\uAC70\uB098!",id:"Terserah!"},\u5275\u4F5C\u548C\u83D3\u5B50:{"zh-Hans":"\u521B\u4F5C\u548C\u83D3\u5B50",en:"Original Creation",ja:"\u5275\u4F5C\u548C\u83D3\u5B50",ko:"\uCC3D\uC791 \uD654\uACFC\uC790",id:"Kreasi Wagashi"},\u795E\u79D8\u5927\u798F:{"zh-Hans":"\u795E\u79D8\u5927\u798F",en:"Mystery Daifuku",ja:"\u30CA\u30BE\u5927\u798F",ko:"\uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Misteri"},\u5C55\u793A\u6AC3\u52A0\u5927:{"zh-Hans":"\u5C55\u793A\u67DC\u52A0\u5927",en:"Bigger Display Case",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u62E1\u5F35",ko:"\uC9C4\uC5F4\uC7A5 \uD655\uC7A5",id:"Etalase Lebih Besar"},"\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C":{"zh-Hans":"\u5C55\u793A\u67DC\u4ECE 6 \u683C\u53D8 8 \u683C",en:"Display case goes from 6 to 8 slots",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C6\u67A0\u304B\u30898\u67A0\u306B",ko:"\uC9C4\uC5F4\uC7A5\uC774 6\uCE78\uC5D0\uC11C 8\uCE78\uC73C\uB85C",id:"Etalase dari 6 jadi 8 slot"},\u9577\u70AD\u706B:{"zh-Hans":"\u957F\u70AD\u706B",en:"Long Grill",ja:"\u9577\u3044\u70AD\u706B\u53F0",ko:"\uAE34 \uC22F\uBD88",id:"Panggangan Panjang"},"\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32":{"zh-Hans":"\u70AD\u706B\u53EF\u4EE5\u540C\u65F6\u70E4 3 \u4E32",en:"Grill 3 skewers at once",ja:"\u4E00\u5EA6\u306B3\u672C\u713C\u3051\u308B",ko:"\uD55C \uBC88\uC5D0 \uAF2C\uCE58 3\uAC1C \uAD7D\uAE30",id:"Bisa memanggang 3 tusuk sekaligus"},\u4FDD\u9BAE\u73BB\u7483\u6AC3:{"zh-Hans":"\u4FDD\u9C9C\u73BB\u7483\u67DC",en:"Fresh-Keeping Case",ja:"\u4FDD\u51B7\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9",ko:"\uC2E0\uC120 \uC9C4\uC5F4\uC7A5",id:"Etalase Penjaga Kesegaran"},"\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC":{"zh-Hans":"\u9EBB\u7CEC\u66F4\u665A\u53D8\u786C\u3001\u62B9\u8336\u66F4\u665A\u53D8\u51C9",en:"Mochi hardens later, matcha cools later",ja:"\u9905\u304C\u56FA\u304F\u306A\u308A\u306B\u304F\u304F\u3001\u62B9\u8336\u304C\u51B7\u3081\u306B\u304F\u3044",ko:"\uB5A1\uC774 \uB2A6\uAC8C \uAD73\uACE0 \uB9D0\uCC28\uAC00 \uB2A6\uAC8C \uC2DD\uC74C",id:"Mochi lebih lama mengeras, matcha lebih lama dingin"},\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577:{"zh-Hans":"\u4FDD\u9C9C\u65F6\u95F4\u518D\u52A0\u957F",en:"Stays fresh even longer",ja:"\u3055\u3089\u306B\u9577\u6301\u3061",ko:"\uC2E0\uC120\uD568\uC774 \uB354 \uC624\uB798 \uAC10",id:"Tetap segar lebih lama lagi"},\u7B49\u5019\u9577\u6905:{"zh-Hans":"\u7B49\u5019\u957F\u6905",en:"Waiting Bench",ja:"\u5F85\u5408\u30D9\u30F3\u30C1",ko:"\uB300\uAE30 \uBCA4\uCE58",id:"Bangku Tunggu"},"\u5BA2\u4EBA\u8010\u5FC3 +20%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +20%",en:"Customer patience +20%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +20%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +20%",id:"Kesabaran pelanggan +20%"},"\u5BA2\u4EBA\u8010\u5FC3 +40%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +40%",en:"Customer patience +40%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +40%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +40%",id:"Kesabaran pelanggan +40%"},\u624B\u5BEB\u62DB\u724C:{"zh-Hans":"\u624B\u5199\u62DB\u724C",en:"Handwritten Sign",ja:"\u624B\u66F8\u304D\u306E\u770B\u677F",ko:"\uC190\uAE00\uC528 \uAC04\uD310",id:"Papan Nama Tulisan Tangan"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +15%",en:"Wagashi sell for +15%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +15%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +15%",id:"Harga wagashi +15%"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +30%",en:"Wagashi sell for +30%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +30%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +30%",id:"Harga wagashi +30%"},\u62DB\u8CA1\u8C93:{"zh-Hans":"\u62DB\u8D22\u732B",en:"Lucky Cat",ja:"\u62DB\u304D\u732B",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54",id:"Kucing Keberuntungan"},"\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322":{"zh-Hans":"\u732B\u54AA\u6765\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8D22\u732B\u6253\u62DB\u547C\uFF0C\u8FD8\u4F1A\u7559\u4E0B\u9999\u6CB9\u94B1",en:"Visiting cats greet the lucky cat instead of stealing, and leave a coin",ja:"\u732B\u304C\u3064\u307E\u307F\u98DF\u3044\u305B\u305A\u62DB\u304D\u732B\u306B\u3042\u3044\u3055\u3064\u3057\u3066\u3001\u304A\u8CFD\u92AD\u3092\u7F6E\u3044\u3066\u3044\u304F",ko:"\uACE0\uC591\uC774\uAC00 \uD6D4\uCCD0 \uBA39\uC9C0 \uC54A\uACE0 \uB9C8\uB124\uD0A4\uB124\uCF54\uC5D0\uAC8C \uC778\uC0AC\uD558\uACE0 \uB3D9\uC804\uC744 \uB450\uACE0 \uAC10",id:"Kucing tidak mencuri, malah menyapa kucing keberuntungan dan meninggalkan koin"},\u5C0F\u6625:{"zh-Hans":"\u5C0F\u6625",en:"Koharu",ja:"\u5C0F\u6625",ko:"\uCF54\uD558\uB8E8",id:"Koharu"},\u770B\u5E97:{"zh-Hans":"\u770B\u5E97",en:"Shopkeeper",ja:"\u5E97\u756A",ko:"\uAC00\uAC8C \uB2F4\uB2F9",id:"Penjaga Toko"},"\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93":{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u4F1A\u8D76\u8D70\u5077\u5403\u7684\u732B",en:"Hands display-case wagashi to the customers who ordered them, and chases off cats",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3057\u3001\u3064\u307E\u307F\u98DF\u3044\u732B\u3082\u8FFD\u3044\u6255\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uACE0, \uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774\uB3C4 \uCAD3\uC544\uB0C4",id:"Memberikan wagashi di etalase ke pelanggan yang memesan, dan mengusir kucing"},\u624B\u8173\u66F4\u5FEB:{"zh-Hans":"\u624B\u811A\u66F4\u5FEB",en:"Works faster",ja:"\u3082\u3063\u3068\u7D20\u65E9\u304F",ko:"\uB354 \uBE68\uB77C\uC9D0",id:"Lebih cepat"},\u963F\u8AA0:{"zh-Hans":"\u963F\u8BDA",en:"Makoto",ja:"\u8AA0",ko:"\uB9C8\uCF54\uD1A0",id:"Makoto"},\u8077\u4EBA:{"zh-Hans":"\u804C\u4EBA",en:"Craftsman",ja:"\u8077\u4EBA",ko:"\uC7A5\uC778",id:"Pengrajin"},"\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B":{"zh-Hans":"\u5BA2\u4EBA\u70B9\u7684\u4E09\u8272\u56E2\u5B50\u3001\u9171\u6CB9\u56E2\u5B50\u3001\u8349\u8393\u5927\u798F\u67DC\u5B50\u91CC\u6CA1\u6709\u65F6\uFF0C\u5E2E\u5FD9\u505A\u4E00\u4E2A",en:"Makes a Tricolor Dango, Mitarashi Dango or Strawberry Daifuku when a customer orders one that is not in the case",ja:"\u6CE8\u6587\u3055\u308C\u305F\u4E09\u8272\u56E3\u5B50\u30FB\u307F\u305F\u3089\u3057\u56E3\u5B50\u30FB\u3044\u3061\u3054\u5927\u798F\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u306A\u3044\u3068\u304D\u3001\u4F5C\u3063\u3066\u304F\u308C\u308B",ko:"\uC8FC\uBB38\uD55C \uC0BC\uC0C9 \uB2F9\uACE0, \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0, \uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0\uAC00 \uC9C4\uC5F4\uC7A5\uC5D0 \uC5C6\uC73C\uBA74 \uD558\uB098 \uB9CC\uB4E4\uC5B4 \uC90C",id:"Membuat Dango Tiga Warna, Dango Mitarashi, atau Daifuku Stroberi yang dipesan tapi tidak ada di etalase"},\u505A\u5F97\u66F4\u5FEB:{"zh-Hans":"\u505A\u5F97\u66F4\u5FEB",en:"Makes them faster",ja:"\u3082\u3063\u3068\u65E9\u304F\u4F5C\u308B",ko:"\uB354 \uBE68\uB9AC \uB9CC\uB4E6",id:"Membuat lebih cepat"},"\u2190 \u56DE\u904A\u6232":{"zh-Hans":"\u2190 \u56DE\u6E38\u620F",en:"\u2190 Back to game",ja:"\u2190 \u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\u2190 \uAC8C\uC784\uC73C\uB85C",id:"\u2190 Kembali ke game"},"\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411":{"zh-Hans":"\u{1F4F1} \u8BF7\u628A\u624B\u673A\u8F6C\u6210\u6A2A\u5411",en:"\u{1F4F1} Please rotate your phone to landscape",ja:"\u{1F4F1} \u30B9\u30DE\u30DB\u3092\u6A2A\u5411\u304D\u306B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\u{1F4F1} \uD734\uB300\uD3F0\uC744 \uAC00\uB85C\uB85C \uB3CC\uB824 \uC8FC\uC138\uC694",id:"\u{1F4F1} Putar ponsel ke mode lanskap"},\u548C\u679C\u5B50\u5C4B:{"zh-Hans":"\u548C\u679C\u5B50\u5C4B",en:"Wagashi Shop",ja:"\u548C\u83D3\u5B50\u5C4B",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C",id:"Toko Wagashi"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B",en:"Kanpai! Izakaya",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C",id:"Kanpai! Izakaya"},\u7C89\u767D\u7389:{"zh-Hans":"\u7C89\u767D\u7389",en:"Pink Mochi",ja:"\u30D4\u30F3\u30AF\u767D\u7389",ko:"\uBD84\uD64D \uACBD\uB2E8",id:"Mochi Pink"},\u767D\u767D\u7389:{"zh-Hans":"\u767D\u767D\u7389",en:"White Mochi",ja:"\u767D\u3044\u767D\u7389",ko:"\uD770 \uACBD\uB2E8",id:"Mochi Putih"},\u7DA0\u767D\u7389:{"zh-Hans":"\u7EFF\u767D\u7389",en:"Green Mochi",ja:"\u7DD1\u306E\u767D\u7389",ko:"\uCD08\uB85D \uACBD\uB2E8",id:"Mochi Hijau"},\u7AF9\u7C64:{"zh-Hans":"\u7AF9\u7B7E",en:"Skewer",ja:"\u7AF9\u4E32",ko:"\uAF2C\uCE58",id:"Tusuk Sate"},\u9905\u76AE:{"zh-Hans":"\u997C\u76AE",en:"Mochi Wrap",ja:"\u9905\u306E\u76AE",ko:"\uB5A1\uD53C",id:"Kulit Mochi"},\u7D05\u8C46\u9921:{"zh-Hans":"\u7EA2\u8C46\u9985",en:"Red Bean",ja:"\u3042\u3093\u3053",ko:"\uD325\uC18C",id:"Pasta Kacang Merah"},\u8349\u8393:{"zh-Hans":"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054",ko:"\uB538\uAE30",id:"Stroberi"},\u62B9\u8336\u7C89:{"zh-Hans":"\u62B9\u8336\u7C89",en:"Matcha Powder",ja:"\u62B9\u8336\u7C89",ko:"\uB9D0\uCC28 \uAC00\uB8E8",id:"Bubuk Matcha"},\u71B1\u6C34:{"zh-Hans":"\u70ED\u6C34",en:"Hot Water",ja:"\u304A\u6E6F",ko:"\uB728\uAC70\uC6B4 \uBB3C",id:"Air Panas"},\u70AD\u706B:{"zh-Hans":"\u70AD\u706B",en:"Charcoal Grill",ja:"\u70AD\u706B",ko:"\uC22F\uBD88",id:"Panggangan"},\u4F5C\u696D\u677F:{"zh-Hans":"\u4F5C\u4E1A\u677F",en:"Work Board",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uD310",id:"Papan Kerja"},\u91AC\u6C41:{"zh-Hans":"\u9171\u6C41",en:"Sauce",ja:"\u305F\u308C",ko:"\uC18C\uC2A4",id:"Saus"},\u8336\u5E2D:{"zh-Hans":"\u8336\u5E2D",en:"Tea Mat",ja:"\u8336\u5E2D",ko:"\uB2E4\uC11D",id:"Tikar Teh"},\u4E1F\u6389:{"zh-Hans":"\u4E22\u6389",en:"Trash",ja:"\u6368\u3066\u308B",ko:"\uBC84\uB9AC\uAE30",id:"Buang"},\u505A\u6CD5:{"zh-Hans":"\u505A\u6CD5",en:"Recipes",ja:"\u4F5C\u308A\u65B9",ko:"\uB9CC\uB4DC\uB294 \uBC95",id:"Resep"},"<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"<b>\u4E09\u8272\u56E2\u5B50</b>\uFF1A\u70B9\u7AF9\u7B7E \u2192 \u4F9D\u5E8F\u70B9\u7C89\u30FB\u767D\u30FB\u7EFF \u2192 \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"<b>Tricolor Dango</b>: tap Skewer \u2192 Pink, White, Green in order \u2192 tap the Work Board",ja:"<b>\u4E09\u8272\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u30D4\u30F3\u30AF\u30FB\u767D\u30FB\u7DD1\u306E\u9806\u306B \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"<b>\uC0BC\uC0C9 \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uBD84\uD64D\xB7\uD770\xB7\uCD08\uB85D \uC21C\uC11C\uB85C \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD558\uBA74 \uC644\uC131",id:"<b>Dango Tiga Warna</b>: ketuk Tusuk Sate \u2192 Pink, Putih, Hijau berurutan \u2192 ketuk Papan Kerja"},"<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210":{"zh-Hans":"<b>\u9171\u6CB9\u56E2\u5B50</b>\uFF1A\u7AF9\u7B7E \u2192 \u767D\u767D\u767D \u2192 \u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC4\uFF08\u95EA\u5149\uFF09\u65F6\u70B9\u5B83\uFF0C\u6CBE\u9171\u5B8C\u6210",en:"<b>Mitarashi Dango</b>: Skewer \u2192 White \xD73 \u2192 tap the Work Board to put it on the grill \u2192 tap it when golden (sparkling) to dip in sauce",ja:"<b>\u307F\u305F\u3089\u3057\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u767D\xD73 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u70AD\u706B\u3078 \u2192 \u3053\u3093\u304C\u308A\uFF08\u30AD\u30E9\u30C3\uFF09\u3057\u305F\u3089\u30BF\u30C3\u30D7\u3001\u305F\u308C\u3092\u4ED8\u3051\u3066\u5B8C\u6210",ko:"<b>\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uD770\uC0C9 \xD73 \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC22F\uBD88\uC5D0 \uC62C\uB9AC\uAE30 \u2192 \uB178\uB987\uD574\uC9C0\uBA74(\uBC18\uC9DD) \uD0ED\uD574\uC11C \uC18C\uC2A4 \uBB3B\uD788\uAE30",id:"<b>Dango Mitarashi</b>: Tusuk Sate \u2192 Putih \xD73 \u2192 ketuk Papan Kerja untuk dipanggang \u2192 ketuk saat keemasan (berkilau) untuk dicelup saus"},"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86":{"zh-Hans":"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u70B9\u997C\u76AE \u2192 \u7EA2\u8C46\u9985 \u2192 \u8349\u8393 \u2192 \u8FDE\u70B9\u4F5C\u4E1A\u677F 3 \u4E0B\u5305\u8D77\u6765",en:"<b>Strawberry Daifuku</b>: Mochi Wrap \u2192 Red Bean Paste \u2192 Strawberry \u2192 tap the Work Board 3 times to wrap it",ja:"<b>\u3044\u3061\u3054\u5927\u798F</b>\uFF1A\u9905\u306E\u76AE \u2192 \u3042\u3093\u3053 \u2192 \u3044\u3061\u3054 \u2192 \u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\u3067\u5305\u3080",ko:"<b>\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0</b>: \uB5A1\uD53C \u2192 \uD325\uC18C \u2192 \uB538\uAE30 \u2192 \uC791\uC5C5\uD310\uC744 3\uBC88 \uD0ED\uD574\uC11C \uAC10\uC2F8\uAE30",id:"<b>Daifuku Stroberi</b>: Kulit Mochi \u2192 Pasta Kacang Merah \u2192 Stroberi \u2192 ketuk Papan Kerja 3 kali untuk membungkus"},"<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1":{"zh-Hans":"<b>\u62B9\u8336</b>\uFF1A\u70B9\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u70ED\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u6765\u56DE\u5237</b>\u5230\u8D77\u6CE1",en:"<b>Matcha</b>: tap the Tea Mat for a bowl \u2192 Matcha Powder \u2192 Hot Water \u2192 <b>swipe left and right</b> over the bowl until frothy",ja:"<b>\u62B9\u8336</b>\uFF1A\u8336\u5E2D\u306B\u8336\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u304A\u6E6F \u2192 \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092<b>\u5DE6\u53F3\u306B\u5F80\u5FA9</b>\u3057\u3066\u6CE1\u7ACB\u3066\u308B",ko:"<b>\uB9D0\uCC28</b>: \uB2E4\uC11D\uC744 \uD0ED\uD574 \uADF8\uB987 \uB193\uAE30 \u2192 \uB9D0\uCC28 \uAC00\uB8E8 \u2192 \uB728\uAC70\uC6B4 \uBB3C \u2192 \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 <b>\uC88C\uC6B0\uB85C \uC655\uBCF5</b>\uD574 \uAC70\uD488 \uB0B4\uAE30",id:"<b>Matcha</b>: ketuk Tikar Teh untuk mangkuk \u2192 Bubuk Matcha \u2192 Air Panas \u2192 <b>geser kiri-kanan</b> di atas mangkuk sampai berbusa"},"\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002":{"zh-Hans":"\u505A\u597D\u7684\u4F1A\u8FDB\u5C55\u793A\u67DC\uFF1B<b>\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u4F1A\u53D8\u786C\u3001\u62B9\u8336\u4F1A\u53D8\u51C9\uFF08\u53EA\u5356\u534A\u4EF7\uFF09\u3002",en:"Finished items go into the display case; <b>tap a wagashi in the case</b> to give it to the customer who ordered it. Left too long, mochi hardens and matcha cools (half price).",ja:"\u3067\u304D\u305F\u3082\u306E\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3078\u3002<b>\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u30BF\u30C3\u30D7</b>\u3059\u308B\u3068\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305B\u308B\u3002\u7F6E\u304D\u3059\u304E\u308B\u3068\u9905\u306F\u56FA\u304F\u3001\u62B9\u8336\u306F\u51B7\u3081\u308B\uFF08\u534A\u984D\uFF09\u3002",ko:"\uC644\uC131\uD488\uC740 \uC9C4\uC5F4\uC7A5\uC73C\uB85C \uAC11\uB2C8\uB2E4. <b>\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uD0ED</b>\uD558\uBA74 \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC804\uB2EC\uB3FC\uC694. \uB108\uBB34 \uC624\uB798 \uB450\uBA74 \uB5A1\uC740 \uAD73\uACE0 \uB9D0\uCC28\uB294 \uC2DD\uC5B4\uC694(\uBC18\uAC12).",id:"Yang sudah jadi masuk etalase; <b>ketuk wagashi di etalase</b> untuk memberikannya ke pemesan. Kalau terlalu lama, mochi mengeras dan matcha dingin (setengah harga)."},"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002":{"zh-Hans":"<b>\u81EA\u7531\u521B\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u4E1A\u677F\u4E0A\u53E0\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u7AF9\u7B7E\u60F3\u4E32\u591A\u957F\u5C31\u591A\u957F\uFF1B\u997C\u76AE\u5F00\u5934\u5305\u522B\u7684\u4E1C\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u521B\u4F5C\u54C1\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u5938\u5F20\u8D8A\u503C\u94B1\uFF09\uFF0C\u6CA1\u4EBA\u70B9\u5C31\u5F53\u62DB\u5F85\u9001\u7ED9\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8BA9\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002",en:'<b>Free creation</b>: stack any ingredient on the Work Board (the taller, the wobblier \u2014 too tall and it falls); skewers can be as long as you like; wrap anything in a Mochi Wrap for a Mystery Daifuku. Give creations to "Surprise me!" customers (the crazier, the pricier), or treat the customer who has waited longest so they wait a bit more.',ja:"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u3069\u3093\u306A\u98DF\u6750\u3082\u4F5C\u696D\u53F0\u306B\u7A4D\u3081\u308B\uFF08\u9AD8\u3044\u307B\u3069\u63FA\u308C\u3066\u3001\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u7AF9\u4E32\u306F\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B\u3002\u9905\u306E\u76AE\u3067\u4F55\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\u3002\u5275\u4F5C\u54C1\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u3078\uFF08\u6D3E\u624B\u306A\u307B\u3069\u9AD8\u3044\uFF09\u3002\u3044\u306A\u3051\u308C\u3070\u4E00\u756A\u5F85\u3063\u3066\u3044\u308B\u4EBA\u3078\u30B5\u30FC\u30D3\u30B9\u3059\u308B\u3068\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066\u304F\u308C\u308B\u3002",ko:'<b>\uC790\uC720 \uCC3D\uC791</b>: \uC5B4\uB5A4 \uC7AC\uB8CC\uB4E0 \uC791\uC5C5\uD310\uC5D0 \uC313\uC744 \uC218 \uC788\uC5B4\uC694(\uB192\uC744\uC218\uB85D \uD754\uB4E4\uB9AC\uACE0 \uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694). \uAF2C\uCE58\uB294 \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C, \uB5A1\uD53C\uB85C \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0. \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C(\uACFC\uD560\uC218\uB85D \uBE44\uC2F8\uC694), \uC5C6\uC73C\uBA74 \uAC00\uC7A5 \uC624\uB798 \uAE30\uB2E4\uB9B0 \uC190\uB2D8\uC5D0\uAC8C \uC11C\uBE44\uC2A4\uB85C \uC8FC\uBA74 \uC870\uAE08 \uB354 \uAE30\uB2E4\uB824 \uC918\uC694.',id:'<b>Kreasi bebas</b>: tumpuk bahan apa pun di Papan Kerja (makin tinggi makin goyang, terlalu tinggi bisa roboh); tusuk sate boleh sepanjang apa pun; bungkus apa saja dengan Kulit Mochi jadi Daifuku Misteri. Berikan kreasi ke pelanggan "Terserah!" (makin heboh makin mahal), atau jadikan bonus untuk pelanggan yang menunggu paling lama agar ia mau menunggu sedikit lagi.'},"\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01":{"zh-Hans":"\u5C0F\u5FC3\u5077\u5403\u7684\u732B\uFF0C\u770B\u5230\u5C31\u70B9\u7260\uFF01",en:"Watch out for the snack-stealing cat \u2014 tap it when you see it!",ja:"\u3064\u307E\u307F\u98DF\u3044\u732B\u306B\u6CE8\u610F\u3001\u898B\u3064\u3051\u305F\u3089\u30BF\u30C3\u30D7\uFF01",ko:"\uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774 \uC870\uC2EC, \uBCF4\uC774\uBA74 \uD0ED!",id:"Awas kucing pencuri camilan, ketuk kalau terlihat!"},\u77E5\u9053\u4E86:{"zh-Hans":"\u77E5\u9053\u4E86",en:"Got it",ja:"\u308F\u304B\u3063\u305F",ko:"\uC54C\uACA0\uC5B4\uC694",id:"Mengerti"},"\u7B2C {0} \u5929":{"zh-Hans":"\u7B2C {0} \u5929",en:"Day {0}",ja:"{0}\u65E5\u76EE",ko:"{0}\uC77C\uCC28",id:"Hari ke-{0}"},\u9322\u5305:{"zh-Hans":"\u94B1\u5305",en:"Wallet",ja:"\u8CA1\u5E03",ko:"\uC9C0\uAC11",id:"Dompet"},"\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002":{"zh-Hans":"\u5BA2\u4EBA\u5728\u5C55\u793A\u67DC\u540E\u9762\u70B9\u5355\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u4EB2\u624B\u505A\uFF1A\u4E32\u56E2\u5B50\u3001\u70E4\u9171\u6CB9\u56E2\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002",en:"Customers order behind the display case, and you make everything by hand at the counter: skewer dango, grill mitarashi, wrap daifuku, whisk matcha.",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5411\u3053\u3046\u3067\u6CE8\u6587\u3002\u3042\u306A\u305F\u306F\u4F5C\u696D\u53F0\u3067\u624B\u4F5C\u308A\uFF1A\u56E3\u5B50\u3092\u4E32\u306B\u523A\u3057\u3001\u307F\u305F\u3089\u3057\u3092\u713C\u304D\u3001\u5927\u798F\u3092\u5305\u307F\u3001\u62B9\u8336\u3092\u70B9\u3066\u308B\u3002",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0\uC11C \uC8FC\uBB38\uD558\uACE0, \uB2F9\uC2E0\uC740 \uC791\uC5C5\uB300\uC5D0\uC11C \uC9C1\uC811 \uB9CC\uB4E4\uC5B4\uC694: \uB2F9\uACE0 \uAF2C\uCE58, \uBBF8\uD0C0\uB77C\uC2DC \uAD7D\uAE30, \uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uAE30, \uB9D0\uCC28 \uC813\uAE30.",id:"Pelanggan memesan di balik etalase, dan kamu membuat semuanya dengan tangan: tusuk dango, panggang mitarashi, bungkus daifuku, kocok matcha."},"\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\u3002\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\uFF0C\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u5F53\u62DB\u5F85\u9001\u4EBA\uFF5E",en:'The Work Board is <b>free</b>: stack anything, skewer anything, wrap anything. Give your weird creations to "Surprise me!" customers, or hand them out as treats~',ja:"\u4F5C\u696D\u53F0\u306F<b>\u81EA\u7531</b>\uFF1A\u4F55\u3067\u3082\u7A4D\u3081\u308B\u3001\u4F55\u3067\u3082\u523A\u305B\u308B\u3001\u4F55\u3067\u3082\u5305\u3081\u308B\u3002\u3067\u304D\u305F\u5909\u306A\u3082\u306E\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u3059\u304B\u3001\u30B5\u30FC\u30D3\u30B9\u3067\u30D7\u30EC\u30BC\u30F3\u30C8\uFF5E",ko:'\uC791\uC5C5\uD310\uC740 <b>\uC790\uC720</b>\uC608\uC694: \uBB50\uB4E0 \uC313\uACE0, \uBB50\uB4E0 \uAFF0\uACE0, \uBB50\uB4E0 \uAC10\uC300 \uC218 \uC788\uC5B4\uC694. \uC774\uC0C1\uD55C \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAC70\uB098 \uC11C\uBE44\uC2A4\uB85C \uC8FC\uC138\uC694~',id:'Papan Kerja itu <b>bebas</b>: tumpuk apa saja, tusuk apa saja, bungkus apa saja. Kreasi anehmu bisa diberikan ke pelanggan "Terserah!" atau dijadikan bonus~'},\u958B\u5E97:{"zh-Hans":"\u5F00\u5E97",en:"Open shop",ja:"\u958B\u5E97",ko:"\uAC1C\uC810",id:"Buka toko"},\u5546\u5E97:{"zh-Hans":"\u5546\u5E97",en:"Shop",ja:"\u30B7\u30E7\u30C3\u30D7",ko:"\uC0C1\uC810",id:"Toko"},\u5347\u7D1A:{"zh-Hans":"\u5347\u7EA7",en:"Upgrades",ja:"\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9",ko:"\uC5C5\uADF8\uB808\uC774\uB4DC",id:"Peningkatan"},\u5E97\u54E1:{"zh-Hans":"\u5E97\u5458",en:"Staff",ja:"\u5E97\u54E1",ko:"\uC9C1\uC6D0",id:"Staf"},\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A:{"zh-Hans":"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7",en:"Already at max level",ja:"\u6700\u9AD8\u30EC\u30D9\u30EB\u3067\u3059",ko:"\uC774\uBBF8 \uCD5C\uACE0 \uB808\uBCA8",id:"Sudah level maksimum"},\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548:{"zh-Hans":"\u4E70\u4E86\u7684\u4E1C\u897F\u4E0B\u4E00\u6B21\u5F00\u5E97\u751F\u6548",en:"Purchases take effect the next time you open",ja:"\u8CFC\u5165\u3057\u305F\u3082\u306E\u306F\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4\uD55C \uAC83\uC740 \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Pembelian berlaku saat toko dibuka berikutnya"},\u95DC\u9589:{"zh-Hans":"\u5173\u95ED",en:"Close",ja:"\u9589\u3058\u308B",ko:"\uB2EB\uAE30",id:"Tutup"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u751F\u6548",en:"Bought! Takes effect next opening",ja:"\u8CFC\u5165\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Dibeli! Berlaku saat buka berikutnya"},"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED":{"zh-Hans":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u4F1A\u6765\u4E0A\u73ED",en:"Hired! They start next opening",ja:"\u96C7\u3063\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u51FA\u52E4",ko:"\uACE0\uC6A9 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uCD9C\uADFC",id:"Direkrut! Mulai kerja saat buka berikutnya"},"\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B":{"zh-Hans":"\u5C55\u793A\u67DC\u6EE1\u4E86\uFF01\u5148\u5356\u6389\u4E00\u4E9B",en:"The display case is full! Sell some first",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C\u3044\u3063\u3071\u3044\uFF01\u5148\u306B\u58F2\u308D\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC774 \uAF49 \uCC3C\uC5B4\uC694! \uBA3C\uC800 \uC880 \uD314\uC544\uC694",id:"Etalase penuh! Jual dulu sebagian"},"\u5B8C\u6210\uFF01{0}":{"zh-Hans":"\u5B8C\u6210\uFF01{0}",en:"Done! {0}",ja:"\u5B8C\u6210\uFF01{0}",ko:"\uC644\uC131! {0}",id:"Jadi! {0}"},"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09":{"zh-Hans":"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u70B9\u4F5C\u4E1A\u677F\uFF09",en:"Wrapping a daifuku \u2014 finish it first (tap the Work Board)",ja:"\u5927\u798F\u3092\u5305\u307F\u4E2D\u3001\u5148\u306B\u5305\u307F\u7D42\u3048\u3066\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uB294 \uC911, \uBA3C\uC800 \uB05D\uB0B4\uC694(\uC791\uC5C5\uD310 \uD0ED)",id:"Sedang membungkus daifuku, selesaikan dulu (ketuk Papan Kerja)"},"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB":{"zh-Hans":"\u5DF2\u7ECF\u6709\u7AF9\u7B7E\u4E86\uFF0C\u518D\u70B9\u767D\u7389\u3001\u7EA2\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB",en:"There is already a skewer \u2014 add mochi, red bean or strawberry",ja:"\u3082\u3046\u7AF9\u4E32\u304C\u3042\u308B\u3088\u3001\u767D\u7389\u30FB\u3042\u3093\u3053\u30FB\u3044\u3061\u3054\u3092\u523A\u305D\u3046",ko:"\uC774\uBBF8 \uAF2C\uCE58\uAC00 \uC788\uC5B4\uC694, \uACBD\uB2E8\xB7\uD325\xB7\uB538\uAE30\uB97C \uAFF0\uC5B4\uC694",id:"Sudah ada tusuk sate, tambahkan mochi, kacang merah, atau stroberi"},"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09":{"zh-Hans":"\u997C\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",en:"Mochi wrap won't go on a skewer (\xB4\u30FB\u03C9\u30FB`)",ja:"\u9905\u306E\u76AE\u306F\u4E32\u306B\u523A\u305B\u306A\u3044\u3088\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",ko:"\uB5A1\uD53C\uB294 \uAF2C\uCE58\uC5D0 \uC548 \uAFF0\uC838\uC694 (\xB4\u30FB\u03C9\u30FB`)",id:"Kulit mochi tidak bisa ditusuk (\xB4\u30FB\u03C9\u30FB`)"},"\u4E32\u597D\u9577\uFF01":{"zh-Hans":"\u4E32\u597D\u957F\uFF01",en:"So long!",ja:"\u9577\u3063\uFF01",ko:"\uC5C4\uCCAD \uAE38\uB2E4!",id:"Panjang banget!"},"\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09":{"zh-Hans":"\u8FD9\u4E32\u5DF2\u7ECF\u6BD4\u4F5C\u4E1A\u677F\u957F\u4E86\uFF08\u7B11\uFF09",en:"This skewer is longer than the board now (lol)",ja:"\u4F5C\u696D\u53F0\u3088\u308A\u9577\u304F\u306A\u3063\u305F\uFF08\u7B11\uFF09",ko:"\uC791\uC5C5\uD310\uBCF4\uB2E4 \uAE38\uC5B4\uC84C\uC5B4\uC694 (\u314B\u314B)",id:"Tusuknya sudah lebih panjang dari papan (wkwk)"},"\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427":{"zh-Hans":"\u2026\u53EF\u4EE5\u62FF\u53BB\u9493\u9C7C\u4E86\u5427",en:"\u2026you could go fishing with that",ja:"\u2026\u3082\u3046\u91E3\u308A\u306B\u4F7F\u3048\u308B\u3067\u3057\u3087",ko:"\u2026\uC774\uC81C \uB09A\uC2DC\uD574\uB3C4 \uB418\uACA0\uB294\uB370",id:"\u2026bisa dipakai mancing nih"},"\u758A\u597D\u9AD8\uFF01":{"zh-Hans":"\u53E0\u597D\u9AD8\uFF01",en:"So tall!",ja:"\u9AD8\u3063\uFF01",ko:"\uC5C4\uCCAD \uB192\uB2E4!",id:"Tinggi banget!"},"\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09":{"zh-Hans":"\u518D\u53E0\u4E0B\u53BB\u4F1A\u5012\u5594\u2026\uFF08\u8981\u8BD5\u8BD5\u770B\u5417\uFF09",en:"Any higher and it'll fall\u2026 (wanna try?)",ja:"\u3053\u308C\u4EE5\u4E0A\u7A4D\u3080\u3068\u5012\u308C\u308B\u3088\u2026\uFF08\u8A66\u3057\u3066\u307F\u308B\uFF1F\uFF09",ko:"\uB354 \uC313\uC73C\uBA74 \uBB34\uB108\uC9C8\uAC78\u2026(\uD574 \uBCFC\uB798?)",id:"Kalau ditambah bisa roboh\u2026 (mau coba?)"},"\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09":{"zh-Hans":"\u8F70\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",en:"CRASH \u2014 the tower fell (\xB4\uFF1B\u03C9\uFF1B`)",ja:"\u30AC\u30E9\u30AC\u30E9\u2014\u2014\u5854\u304C\u5012\u308C\u305F\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",ko:"\uC640\uB974\uB974 \u2014 \uD0D1\uC774 \uBB34\uB108\uC84C\uB2E4 (\xB4\uFF1B\u03C9\uFF1B`)",id:"BRUK \u2014 menaranya roboh (\xB4\uFF1B\u03C9\uFF1B`)"},\u54C8\u54C8\u54C8\u54C8\u54C8:{"zh-Hans":"\u54C8\u54C8\u54C8\u54C8\u54C8",en:"Hahahaha",ja:"\u3042\u306F\u306F\u306F\u306F\u306F",ko:"\u314B\u314B\u314B\u314B\u314B",id:"Wkwkwkwk"},"\u6211\u6709\u9304\u5230\uFF01":{"zh-Hans":"\u6211\u6709\u5F55\u5230\uFF01",en:"I got that on video!",ja:"\u64AE\u3063\u3061\u3083\u3063\u305F\uFF01",ko:"\uBC29\uAE08 \uCC0D\uC5C8\uC5B4!",id:"Aku rekam tadi!"},"\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u8001\u677F\u4F60\u8FD8\u597D\u5417\uFF08\u7B11\uFF09",en:"Boss, you okay? (lol)",ja:"\u5E97\u9577\u3001\u5927\u4E08\u592B\uFF1F\uFF08\u7B11\uFF09",ko:"\uC0AC\uC7A5\uB2D8 \uAD1C\uCC2E\uC544\uC694? (\u314B\u314B)",id:"Bos, kamu nggak apa-apa? (wkwk)"},"\u9019\u662F\u8868\u6F14\u55CE\uFF1F":{"zh-Hans":"\u8FD9\u662F\u8868\u6F14\u5417\uFF1F",en:"Is this a show?",ja:"\u3053\u308C\u3063\u3066\u30B7\u30E7\u30FC\uFF1F",ko:"\uC774\uAC70 \uACF5\uC5F0\uC774\uC5D0\uC694?",id:"Ini pertunjukan ya?"},"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F\u7A7A\u7684\uFF1A\u70B9\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u6765",en:"The Work Board is empty: tap any ingredient to put it on",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u3063\u307D\uFF1A\u597D\u304D\u306A\u98DF\u6750\u3092\u30BF\u30C3\u30D7\u3057\u3066\u8F09\u305B\u3088\u3046",ko:"\uC791\uC5C5\uD310\uC774 \uBE44\uC5C8\uC5B4\uC694: \uC544\uBB34 \uC7AC\uB8CC\uB098 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Papan Kerja kosong: ketuk bahan apa saja untuk menaruhnya"},\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F:{"zh-Hans":"\u7AF9\u7B7E\u4E0A\u8FD8\u6CA1\u6709\u4E1C\u897F",en:"Nothing on the skewer yet",ja:"\u7AF9\u4E32\u306B\u307E\u3060\u4F55\u3082\u306A\u3044",ko:"\uAF2C\uCE58\uC5D0 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC5B4\uC694",id:"Tusuk sate masih kosong"},"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u70AD\u706B\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The grill is full \u2014 take the ready ones off first",ja:"\u70AD\u706B\u304C\u3044\u3063\u3071\u3044\u3001\u713C\u3051\u305F\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uC22F\uBD88\uC774 \uAF49 \uCC3C\uC5B4\uC694, \uB2E4 \uAD6C\uC6B4 \uAC78 \uBA3C\uC800 \uAEBC\uB0B4\uC694",id:"Panggangan penuh, angkat yang sudah matang dulu"},"\u8D85\u9577\u4E32\uFF01":{"zh-Hans":"\u8D85\u957F\u4E32\uFF01",en:"Super-long skewer!",ja:"\u8D85\u30ED\u30F3\u30B0\u4E32\uFF01",ko:"\uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58!",id:"Tusuk super panjang!"},\u5275\u4F5C\u4E32:{"zh-Hans":"\u521B\u4F5C\u4E32",en:"Original Skewer",ja:"\u5275\u4F5C\u4E32",ko:"\uCC3D\uC791 \uAF2C\uCE58",id:"Tusuk Kreasi"},"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09":{"zh-Hans":"\u997C\u76AE\u4E0A\u653E\u70B9\u4E1C\u897F\u518D\u5305\uFF08\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09",en:"Put something on the wrap first (red bean \u2192 strawberry = Strawberry Daifuku)",ja:"\u76AE\u306B\u4F55\u304B\u8F09\u305B\u3066\u304B\u3089\u5305\u3082\u3046\uFF08\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\uFF09",ko:"\uB5A1\uD53C \uC704\uC5D0 \uBB54\uAC00 \uC62C\uB9AC\uACE0 \uAC10\uC2F8\uC694(\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0)",id:"Taruh sesuatu di kulit dulu (kacang merah \u2192 stroberi = Daifuku Stroberi)"},"{0} \u5C64\u9AD8\u5854\uFF01":{"zh-Hans":"{0} \u5C42\u9AD8\u5854\uFF01",en:"{0}-layer tower!",ja:"{0}\u6BB5\u30BF\u30EF\u30FC\uFF01",ko:"{0}\uCE35 \uD0D1!",id:"Menara {0} tingkat!"},"\u634F\uFF01":{"zh-Hans":"\u634F\uFF01",en:"Pinch!",ja:"\u3064\u307E\u3093\u3067\uFF01",ko:"\uAF2C\uC9D1\uACE0!",id:"Cubit!"},"\u5305\uFF01":{"zh-Hans":"\u5305\uFF01",en:"Wrap!",ja:"\u5305\u3093\u3067\uFF01",ko:"\uAC10\uC2F8\uACE0!",id:"Bungkus!"},"\u63C9\u5713\uFF01":{"zh-Hans":"\u63C9\u5706\uFF01",en:"Roll!",ja:"\u307E\u308B\u3081\u3066\uFF01",ko:"\uB3D9\uAE00\uAC8C!",id:"Bulatkan!"},"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":{"zh-Hans":"\u5DE8\u65E0\u9738\u795E\u79D8\u5927\u798F\uFF01",en:"Giant Mystery Daifuku!",ja:"\u5DE8\u5927\u30CA\u30BE\u5927\u798F\uFF01",ko:"\uCD08\uB300\uD615 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0!",id:"Daifuku Misteri Raksasa!"},"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":{"zh-Hans":"\u2026\u91CC\u9762\u4EC0\u4E48\u90FD\u6CA1\u6709",en:"\u2026there's nothing inside",ja:"\u2026\u4E2D\u306B\u4F55\u3082\u5165\u3063\u3066\u306A\u3044",ko:"\u2026\uC548\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uB124",id:"\u2026isinya kosong"},"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":{"zh-Hans":"\u54AC\u4E86\u4E09\u53E3\u8FD8\u6CA1\u54AC\u5230\u5E95\uFF01",en:"Three bites and I still haven't hit the bottom!",ja:"3\u53E3\u304B\u3058\u3063\u3066\u3082\u307E\u3060\u5E95\u306B\u5C4A\u304B\u306A\u3044\uFF01",ko:"\uC138 \uC785 \uBA39\uC5C8\uB294\uB370 \uC544\uC9C1 \uBC14\uB2E5\uC774 \uC548 \uBCF4\uC5EC!",id:"Sudah tiga gigitan belum sampai dasar!"},"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u53D1\uFF01",en:"One bite\u2026 strawberry explosion!",ja:"\u304B\u3058\u3063\u305F\u3089\u2026\u3044\u3061\u3054\u5927\u7206\u767A\uFF01",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 \uB538\uAE30 \uB300\uD3ED\uBC1C!",id:"Sekali gigit\u2026 ledakan stroberi!"},"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u5927\u798F\u91CC\u9762\u5305\u56E2\u5B50\uFF1F\uFF01\u5957\u5A03\u5417\uFF08\u7B11\uFF09",en:"Dango inside a daifuku?! Is this a nesting doll? (lol)",ja:"\u5927\u798F\u306E\u4E2D\u306B\u56E3\u5B50\uFF1F\uFF01\u30DE\u30C8\u30EA\u30E7\u30FC\u30B7\u30AB\uFF1F\uFF08\u7B11\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uC548\uC5D0 \uB2F9\uACE0?! \uB9C8\uD2B8\uB8CC\uC2DC\uCE74\uC57C? (\u314B\u314B)",id:"Dango di dalam daifuku?! Boneka matryoshka ya? (wkwk)"},"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u591A\u5230\u6EE1\u51FA\u6765\u4E86\uFF5E",en:"So much red bean it's spilling out~",ja:"\u3042\u3093\u3053\u304C\u3042\u3075\u308C\u305D\u3046\uFF5E",ko:"\uD325\uC774 \uB118\uCCD0\uD758\uB7EC~",id:"Kacang merahnya sampai tumpah~"},"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":{"zh-Hans":"\u54AC\u5F00\u8FD8\u6709\u4E00\u5C42\u76AE\u2026\u5343\u5C42\u5927\u798F\uFF1F",en:"Another wrap inside\u2026 a mille-feuille daifuku?",ja:"\u4E2D\u306B\u3082\u3046\u4E00\u679A\u76AE\u2026\u30DF\u30EB\u30D5\u30A3\u30FC\u30E6\u5927\u798F\uFF1F",ko:"\uC548\uC5D0 \uB610 \uB5A1\uD53C\uAC00\u2026 \uBC00\uD440\uC720 \uB2E4\uC774\uD6C4\uCFE0?",id:"Di dalamnya ada kulit lagi\u2026 daifuku mille-feuille?"},"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":{"zh-Hans":"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01",en:"Just strawberry? The refreshing kind!",ja:"\u3044\u3061\u3054\u3060\u3051\uFF1F\u3055\u3063\u3071\u308A\u6D3E\u3060\u306D\uFF01",ko:"\uB538\uAE30\uB9CC? \uC0C1\uD07C\uD30C\uAD6C\uB098!",id:"Cuma stroberi? Tipe segar!"},"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",en:"One bite\u2026 it's {0}! Didn't see that coming",ja:"\u304B\u3058\u3063\u305F\u3089\u2026{0}\uFF01\u610F\u5916\uFF5E",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 {0}! \uC758\uC678\uB124",id:"Sekali gigit\u2026 ternyata {0}! Tak terduga"},\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427:{"zh-Hans":"\u8FD9\u53EF\u4EE5\u5F53\u9493\u7AFF\u4E86\u5427",en:"You could use this as a fishing rod",ja:"\u3053\u308C\u91E3\u308A\u7AFF\u306B\u306A\u308B\u3067\u3057\u3087",ko:"\uC774\uAC70 \uB09A\uC2EF\uB300\uB85C \uC368\uB3C4 \uB418\uACA0\uB2E4",id:"Ini bisa jadi joran pancing"},"\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01":{"zh-Hans":"\u8FD9\u4E32\u6BD4\u6211\u7684\u624B\u8FD8\u957F\uFF01",en:"This skewer is longer than my arm!",ja:"\u3053\u306E\u4E32\u3001\u79C1\u306E\u8155\u3088\u308A\u9577\u3044\uFF01",ko:"\uC774 \uAF2C\uCE58 \uB0B4 \uD314\uBCF4\uB2E4 \uAE38\uC5B4!",id:"Tusuk ini lebih panjang dari lenganku!"},"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u597D\u957F\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u5417\uFF08\u7B11\uFF09",en:"Such a long skewer \u2014 can I finish it? (lol)",ja:"\u9577\u3044\u4E32\u3001\u98DF\u3079\u304D\u308C\u308B\u304B\u306A\uFF08\u7B11\uFF09",ko:"\uC5C4\uCCAD \uAE34 \uAF2C\uCE58, \uB2E4 \uBA39\uC744 \uC218 \uC788\uC744\uAE4C (\u314B\u314B)",id:"Panjang sekali, bisa habis nggak ya (wkwk)"},"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":{"zh-Hans":"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u9519\u8036",en:"A strawberry skewer?! Actually not bad",ja:"\u3044\u3061\u3054\u4E32\uFF1F\uFF01\u610F\u5916\u3068\u3044\u3044\u304B\u3082",ko:"\uB538\uAE30 \uAF2C\uCE58?! \uC758\uC678\uB85C \uAD1C\uCC2E\uC740\uB370",id:"Tusuk stroberi?! Lumayan juga"},"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u521B\u610F\uFF5E",en:"Red bean on a skewer? Creative~",ja:"\u3042\u3093\u3053\u3082\u523A\u305B\u308B\u306E\uFF1F\u72EC\u5275\u7684\uFF5E",ko:"\uD325\uB3C4 \uAFF8 \uC218 \uC788\uC5B4? \uCC3D\uC758\uC801\uC774\uB124~",id:"Kacang merah bisa ditusuk? Kreatif~"},"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":{"zh-Hans":"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01",en:"All one color! Jackpot!",ja:"\u5168\u90E8\u540C\u3058\u8272\uFF01\u3042\u304C\u308A\uFF01",ko:"\uC62C \uD55C \uC0C9\uAE54! \uB300\uBC15!",id:"Semua satu warna! Jackpot!"},"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":{"zh-Hans":"\u4E09\u8272\u56E2\u5B50\u2026\u5012\u8FC7\u6765\uFF1F",en:"Tricolor dango\u2026 upside down?",ja:"\u4E09\u8272\u56E3\u5B50\u2026\u9006\u3055\u307E\uFF1F",ko:"\uC0BC\uC0C9 \uB2F9\uACE0\u2026 \uAC70\uAFB8\uB85C?",id:"Dango tiga warna\u2026 terbalik?"},\u9019\u914D\u8272\u5F88\u6709\u500B\u6027:{"zh-Hans":"\u8FD9\u914D\u8272\u5F88\u6709\u4E2A\u6027",en:"What a bold color combo",ja:"\u500B\u6027\u7684\u306A\u914D\u8272\u3060\u306D",ko:"\uBC30\uC0C9\uC774 \uAC1C\uC131 \uC788\uB124",id:"Kombinasi warnanya unik"},\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594:{"zh-Hans":"\u8001\u677F\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594",en:"Boss is in a good mood today",ja:"\u5E97\u9577\u3001\u4ECA\u65E5\u306F\u3054\u6A5F\u5ACC\u3060\u306D",ko:"\uC0AC\uC7A5\uB2D8 \uC624\uB298 \uAE30\uBD84 \uC88B\uC73C\uC2DC\uB124",id:"Bos lagi senang hari ini ya"},"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":{"zh-Hans":"\u8FD9\u662F\u548C\u83D3\u5B50\u8FD8\u662F\u5EFA\u7B51\u7269\uFF1F",en:"Is this wagashi or architecture?",ja:"\u3053\u308C\u306F\u548C\u83D3\u5B50\uFF1F\u305D\u308C\u3068\u3082\u5EFA\u7BC9\uFF1F",ko:"\uC774\uAC74 \uD654\uACFC\uC790\uC57C, \uAC74\uCD95\uBB3C\uC774\uC57C?",id:"Ini wagashi atau bangunan?"},"\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09":{"zh-Hans":"\u8FD9\u8981\u4ECE\u54EA\u91CC\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09",en:"Where do I even start\u2026 (photo first)",ja:"\u3069\u3053\u304B\u3089\u98DF\u3079\u308C\u3070\u2026\uFF08\u307E\u305A\u5199\u771F\uFF09",ko:"\uC5B4\uB514\uBD80\uD130 \uBA39\uC5B4\uC57C \uD558\uC9C0\u2026(\uC0AC\uC9C4 \uBA3C\uC800)",id:"Mulai makan dari mana\u2026 (foto dulu)"},"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5":{"zh-Hans":"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u4F20\u9650\u52A8",en:"So tall! Posting this to my story",ja:"\u9AD8\u3044\uFF01\u30B9\u30C8\u30FC\u30EA\u30FC\u306B\u8F09\u305B\u3088\u3046",ko:"\uB192\uB2E4! \uC2A4\uD1A0\uB9AC\uC5D0 \uC62C\uB824\uC57C\uC9C0",id:"Tinggi! Mau aku unggah ke story"},"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":{"zh-Hans":"\u4E0A\u9762\u8FD8\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09",en:"There is even a flag on top (lol)",ja:"\u3066\u3063\u307A\u3093\u306B\u65D7\u307E\u3067\uFF08\u7B11\uFF09",ko:"\uC704\uC5D0 \uAE43\uBC1C\uAE4C\uC9C0 \uAF42\uD600 \uC788\uC5B4 (\u314B\u314B)",id:"Ada benderanya juga di atas (wkwk)"},"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":{"zh-Hans":"\u8349\u8393\u6D3E\u5BF9\uFF5E\uFF01",en:"Strawberry party~!",ja:"\u3044\u3061\u3054\u30D1\u30FC\u30C6\u30A3\u30FC\uFF5E\uFF01",ko:"\uB538\uAE30 \uD30C\uD2F0~!",id:"Pesta stroberi~!"},"\u5C31\u2026\u4E00\u9846{0}\uFF1F":{"zh-Hans":"\u5C31\u2026\u4E00\u9897{0}\uFF1F",en:"Just\u2026 one {0}?",ja:"\u2026{0}\u3072\u3068\u3064\u3060\u3051\uFF1F",ko:"\uADF8\uB0E5\u2026 {0} \uD558\uB098?",id:"Cuma\u2026 satu {0}?"},"\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027":{"zh-Hans":"\u770B\u8D77\u6765\u2026\u5F88\u6709\u4E2A\u6027",en:"It looks\u2026 very unique",ja:"\u898B\u305F\u76EE\u304C\u2026\u500B\u6027\u7684",ko:"\uBCF4\uAE30\uC5D0\u2026 \uAC1C\uC131 \uB118\uCE58\uB124",id:"Kelihatannya\u2026 unik sekali"},"\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86":{"zh-Hans":"\u8FD9\u662F\u827A\u672F\uFF0C\u6211\u6536\u4E0B\u4E86",en:"This is art. I'll take it",ja:"\u3053\u308C\u306F\u82B8\u8853\u3001\u3044\u305F\u3060\u304D\u307E\u3059",ko:"\uC774\uAC74 \uC608\uC220\uC774\uC57C, \uBC1B\uC744\uAC8C",id:"Ini seni, aku terima"},"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":{"zh-Hans":"\u6B38\uFF1F\u9001\u6211\u7684\u5417\uFF01",en:"Huh? For me?!",ja:"\u3048\uFF1F\u304F\u308C\u308B\u306E\uFF01",ko:"\uC5B4? \uB098 \uC8FC\uB294 \uAC70\uC57C!",id:"Eh? Buat aku?!"},"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA":{"zh-Hans":"\u60CA\u559C\uFF01\u5C31\u662F\u8FD9\u79CD\u611F\u89C9",en:"Surprise! That's exactly the vibe",ja:"\u30B5\u30D7\u30E9\u30A4\u30BA\uFF01\u3053\u3046\u3044\u3046\u306E\u3060\u3088",ko:"\uC11C\uD504\uB77C\uC774\uC988! \uBC14\uB85C \uC774 \uB290\uB08C",id:"Kejutan! Ini dia rasanya"},"\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u597D\uFF0C\u7B49\u5B83\u53D8\u91D1\u9EC4",en:"Not ready \u2014 wait until it turns golden",ja:"\u307E\u3060\u713C\u3051\u3066\u306A\u3044\u3001\u3053\u3093\u304C\u308A\u3059\u308B\u307E\u3067\u5F85\u3063\u3066",ko:"\uC544\uC9C1 \uB35C \uAD6C\uC6CC\uC84C\uC5B4\uC694, \uB178\uB987\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sampai keemasan"},"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86":{"zh-Hans":"\u8981\u5148\u4E32\u4E09\u9897\u767D\u56E2\u5B50\uFF0C\u518D\u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u6765",en:"Skewer three white mochi first, then tap the Work Board to put it here",ja:"\u767D\u3044\u56E3\u5B50\u30923\u3064\u4E32\u306B\u523A\u3057\u3066\u304B\u3089\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3053\u3053\u3078",ko:"\uD770 \uACBD\uB2E8 3\uAC1C\uB97C \uAFF0\uACE0 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Tusuk tiga mochi putih dulu, lalu ketuk Papan Kerja untuk menaruhnya"},"\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E4\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt, into the trash~",ja:"\u7126\u3052\u3061\u3083\u3063\u305F\u3001\u30DD\u30A4\uFF5E",ko:"\uD0D4\uB2E4, \uBC84\uB9AC\uC790~",id:"Gosong, buang~"},"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u70B9\u300C\u62B9\u8336\u7C89\u300D",en:'Tap "Matcha Powder"',ja:"\u300C\u62B9\u8336\u7C89\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uD0ED',id:'Ketuk "Bubuk Matcha"'},"\u9EDE\u300C\u71B1\u6C34\u300D":{"zh-Hans":"\u70B9\u300C\u70ED\u6C34\u300D",en:'Tap "Hot Water"',ja:"\u300C\u304A\u6E6F\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB728\uAC70\uC6B4 \uBB3C"\uC744 \uD0ED',id:'Ketuk "Air Panas"'},"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01":{"zh-Hans":"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF01",en:"Swipe left and right over the bowl!",ja:"\u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\uFF01",ko:"\uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C!",id:"Geser kiri-kanan di atas mangkuk!"},"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897":{"zh-Hans":"\u5148\u70B9\u300C\u8336\u5E2D\u300D\u653E\u7897",en:'Tap the "Tea Mat" for a bowl first',ja:"\u5148\u306B\u300C\u8336\u5E2D\u300D\u3067\u8336\u7897\u3092\u7F6E\u3053\u3046",ko:'\uBA3C\uC800 "\uB2E4\uC11D"\uC744 \uD0ED\uD574 \uADF8\uB987\uC744 \uB193\uC544\uC694',id:'Ketuk "Tikar Teh" dulu untuk mangkuk'},\u7C89\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7C89\u5DF2\u7ECF\u653E\u4E86",en:"Powder is already in",ja:"\u7C89\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uAC00\uB8E8\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Bubuknya sudah masuk"},"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D",en:'Add "Matcha Powder" first',ja:"\u5148\u306B\u300C\u62B9\u8336\u7C89\u300D\u3092\u5165\u308C\u3066",ko:'\uBA3C\uC800 "\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uB123\uC5B4\uC694',id:'Masukkan "Bubuk Matcha" dulu'},\u6C34\u5DF2\u7D93\u5012\u4E86:{"zh-Hans":"\u6C34\u5DF2\u7ECF\u5012\u4E86",en:"Water is already in",ja:"\u304A\u6E6F\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uBB3C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Airnya sudah dituang"},"\u8D77\u6CE1\u4E86\uFF01":{"zh-Hans":"\u8D77\u6CE1\u4E86\uFF01",en:"Frothy!",ja:"\u6CE1\u7ACB\u3063\u305F\uFF01",ko:"\uAC70\uD488 \uC644\uC131!",id:"Berbusa!"},\u9019\u683C\u662F\u7A7A\u7684:{"zh-Hans":"\u8FD9\u683C\u662F\u7A7A\u7684",en:"This slot is empty",ja:"\u3053\u306E\u67A0\u306F\u7A7A\u3063\u307D",ko:"\uC774 \uCE78\uC740 \uBE44\uC5B4 \uC788\uC5B4\uC694",id:"Slot ini kosong"},\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001:{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001",en:"No customer to give it to right now",ja:"\u4ECA\u306F\u6E21\u305B\u308B\u304A\u5BA2\u3055\u3093\u304C\u3044\u306A\u3044",ko:"\uC9C0\uAE08 \uC904 \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada pelanggan untuk diberi sekarang"},"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}":{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u70B9{0}",en:"Nobody ordered {0} right now",ja:"\u4ECA{0}\u3092\u983C\u3093\u3067\u3044\u308B\u304A\u5BA2\u3055\u3093\u306F\u3044\u306A\u3044",ko:"\uC9C0\uAE08 {0}\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada yang memesan {0} sekarang"},"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9":{"zh-Hans":"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u590D",en:"On the house! Patience restored",ja:"\u30B5\u30FC\u30D3\u30B9\uFF01\u6211\u6162\u304C\u56DE\u5FA9",ko:"\uC11C\uBE44\uC2A4! \uC778\uB0B4\uC2EC \uD68C\uBCF5",id:"Gratis! Kesabaran pulih"},"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u51C9\u4E86\uFF09+\xA5{0}",en:"(cold) +\xA5{0}",ja:"\uFF08\u51B7\u3081\u305F\uFF09+\xA5{0}",ko:"(\uC2DD\uC74C) +\xA5{0}",id:"(dingin) +\xA5{0}"},"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u53D8\u786C\uFF09+\xA5{0}",en:"(hardened) +\xA5{0}",ja:"\uFF08\u56FA\u304F\u306A\u3063\u305F\uFF09+\xA5{0}",ko:"(\uAD73\uC74C) +\xA5{0}",id:"(keras) +\xA5{0}"},"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01":{"zh-Hans":"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01",en:"Koharu: No snacking!",ja:"\u5C0F\u6625\uFF1A\u3064\u307E\u307F\u98DF\u3044\u30C0\u30E1\uFF01",ko:"\uCF54\uD558\uB8E8: \uD6D4\uCCD0 \uBA39\uC73C\uBA74 \uC548 \uB3FC!",id:"Koharu: Jangan mencuri!"},"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01":{"zh-Hans":"\u963F\u8BDA\uFF1A\u505A\u597D\u4E86\uFF01",en:"Makoto: Done!",ja:"\u8AA0\uFF1A\u3067\u304D\u305F\u3088\uFF01",ko:"\uB9C8\uCF54\uD1A0: \uB2E4 \uB410\uC5B4!",id:"Makoto: Sudah jadi!"},"\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01":{"zh-Hans":"\u6709\u53EA\u732B\u6E9C\u8FDB\u6765\u4E86\u2026\u5FEB\u70B9\u7260\uFF01",en:"A cat snuck in\u2026 tap it, quick!",ja:"\u732B\u304C\u5165\u3063\u3066\u304D\u305F\u2026\u65E9\u304F\u30BF\u30C3\u30D7\uFF01",ko:"\uACE0\uC591\uC774\uAC00 \uB4E4\uC5B4\uC654\uC5B4\u2026 \uBE68\uB9AC \uD0ED!",id:"Ada kucing masuk\u2026 cepat ketuk!"},"\u55B5\uFF5E":{"zh-Hans":"\u55B5\uFF5E",en:"Meow~",ja:"\u30CB\u30E3\uFF5E",ko:"\uC57C\uC639~",id:"Meong~"},"\u55B5\uFF01":{"zh-Hans":"\u55B5\uFF01",en:"Meow!",ja:"\u30CB\u30E3\u30C3\uFF01",ko:"\uC57C\uC639!",id:"Meong!"},"\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09":{"zh-Hans":"\u55B5\uFF5E\uFF08\u62DB\u8D22\u732B\u524D\u8F88\u597D\uFF09",en:"Meow~ (hello, Lucky Cat senpai)",ja:"\u30CB\u30E3\uFF5E\uFF08\u62DB\u304D\u732B\u5148\u8F29\u3053\u3093\u306B\u3061\u306F\uFF09",ko:"\uC57C\uC639~(\uB9C8\uB124\uD0A4\uB124\uCF54 \uC120\uBC30\uB2D8 \uC548\uB155\uD558\uC138\uC694)",id:"Meong~ (halo, senpai Kucing Keberuntungan)"},"\u9999\u6CB9\u9322 +\xA5{0}":{"zh-Hans":"\u9999\u6CB9\u94B1 +\xA5{0}",en:"Offering +\xA5{0}",ja:"\u304A\u8CFD\u92AD +\xA5{0}",ko:"\uC0C8\uC804 +\xA5{0}",id:"Koin persembahan +\xA5{0}"},"\u55B5\u266A":{"zh-Hans":"\u55B5\u266A",en:"Meow\u266A",ja:"\u30CB\u30E3\u266A",ko:"\uC57C\uC639\u266A",id:"Meong\u266A"},"\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09":{"zh-Hans":"\u88AB\u732B\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09",en:"The cat ate it (=\u2180\u03C9\u2180=)",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F\uFF08=\u2180\u03C9\u2180=\uFF09",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC5B4 \uBC84\uB838\uC5B4 (=\u2180\u03C9\u2180=)",id:"Dimakan kucing (=\u2180\u03C9\u2180=)"},"\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC":{"zh-Hans":"\u70E4\u597D\u7684\u9171\u6CB9\u56E2\u5B50\u70B9\u4E00\u4E0B\uFF0C\u4F1A\u81EA\u5DF1\u6CBE\u9171",en:"Tap a grilled mitarashi dango and it dips itself in sauce",ja:"\u713C\u3051\u305F\u307F\u305F\u3089\u3057\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u81EA\u52D5\u3067\u305F\u308C\u304C\u4ED8\u304F",ko:"\uB2E4 \uAD6C\uC6B4 \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uB97C \uD0ED\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC18C\uC2A4\uB97C \uBB3B\uD600\uC694",id:"Ketuk dango mitarashi yang matang, otomatis dicelup saus"},"\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E":{"zh-Hans":"\u597D\u4E0D\u5BB9\u6613\u53E0\u7684\u2026\u597D\u53EF\u60DC\uFF5E",en:"All that stacking\u2026 what a waste~",ja:"\u305B\u3063\u304B\u304F\u7A4D\u3093\u3060\u306E\u306B\u2026\u3082\u3063\u305F\u3044\u306A\u3044\uFF5E",ko:"\uD798\uB4E4\uAC8C \uC313\uC558\uB294\uB370\u2026 \uC544\uAE5D\uB2E4~",id:"Sudah susah payah ditumpuk\u2026 sayang sekali~"},\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F:{"zh-Hans":"\u6CA1\u6709\u8981\u4E22\u7684\u4E1C\u897F",en:"Nothing to throw away",ja:"\u6368\u3066\u308B\u3082\u306E\u304C\u306A\u3044",ko:"\uBC84\uB9B4 \uAC8C \uC5C6\uC5B4\uC694",id:"Tidak ada yang dibuang"},"\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70":{"zh-Hans":"\u{1F408} \u732B\u8981\u5077\u5403\u5C55\u793A\u67DC\uFF01\u70B9\u7260\u8D76\u8D70",en:"\u{1F408} The cat is going for the display case! Tap it to shoo it away",ja:"\u{1F408} \u732B\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3092\u72D9\u3063\u3066\u308B\uFF01\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u6255\u304A\u3046",ko:"\u{1F408} \uACE0\uC591\uC774\uAC00 \uC9C4\uC5F4\uC7A5\uC744 \uB178\uB824\uC694! \uD0ED\uD574\uC11C \uCAD3\uC544\uB0B4\uC694",id:"\u{1F408} Kucing mengincar etalase! Ketuk untuk mengusirnya"},"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1":{"zh-Hans":"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1",en:"\u{1F375} Swipe left and right over the bowl until it froths",ja:"\u{1F375} \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\u3001\u6CE1\u7ACB\u3064\u307E\u3067",ko:"\u{1F375} \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C, \uAC70\uD488\uC774 \uB0A0 \uB54C\uAE4C\uC9C0",id:"\u{1F375} Geser kiri-kanan di atas mangkuk sampai berbusa"},"\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09":{"zh-Hans":"\u{1F353} \u8FDE\u70B9\u4F5C\u4E1A\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u6765\uFF08{0}/3\uFF09",en:"\u{1F353} Keep tapping the Work Board to wrap the daifuku ({0}/3)",ja:"\u{1F353} \u4F5C\u696D\u53F0\u3092\u9023\u6253\u3057\u3066\u5927\u798F\u3092\u5305\u3082\u3046\uFF08{0}/3\uFF09",ko:"\u{1F353} \uC791\uC5C5\uD310\uC744 \uC5F0\uD0C0\uD574\uC11C \uB2E4\uC774\uD6C4\uCFE0\uB97C \uAC10\uC2F8\uC694({0}/3)",id:"\u{1F353} Ketuk Papan Kerja terus untuk membungkus daifuku ({0}/3)"},"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":{"zh-Hans":"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7EFF\u3001\u9171\u6CB9\u56E2\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u957F\u90FD\u53EF\u4EE5",en:"\u{1F361} Tricolor is Pink\u2192White\u2192Green, Mitarashi is White\xD73; skewer as long as you like",ja:"\u{1F361} \u4E09\u8272\u306F\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\u3001\u307F\u305F\u3089\u3057\u306F\u767D\u767D\u767D\u3002\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B",ko:"\u{1F361} \uC0BC\uC0C9\uC740 \uBD84\uD64D\u2192\uD770\u2192\uCD08\uB85D, \uBBF8\uD0C0\uB77C\uC2DC\uB294 \uD770\uD770\uD770; \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C",id:"\u{1F361} Tiga Warna: Pink\u2192Putih\u2192Hijau, Mitarashi: Putih\xD73; tusuk sepanjang apa pun"},"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32":{"zh-Hans":"\u{1F361} \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210\uFF0C\u6216\u7EE7\u7EED\u4E32\u6210\u8D85\u957F\u4E32",en:"\u{1F361} Tap the Work Board to finish, or keep going for a super-long skewer",ja:"\u{1F361} \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210\u3001\u7D9A\u3051\u3066\u8D85\u30ED\u30F3\u30B0\u4E32\u306B\u3057\u3066\u3082OK",ko:"\u{1F361} \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131\uD558\uAC70\uB098 \uACC4\uC18D \uAFF0\uC5B4 \uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58\uB85C",id:"\u{1F361} Ketuk Papan Kerja untuk selesai, atau lanjutkan jadi tusuk super panjang"},"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":{"zh-Hans":"\u{1F353} \u997C\u76AE\u2192\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u522B\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u70B9\u4F5C\u4E1A\u677F\u5305\uFF09",en:"\u{1F353} Wrap \u2192 Red Bean \u2192 Strawberry = Strawberry Daifuku; wrap anything else for a Mystery Daifuku (tap the Work Board to wrap)",ja:"\u{1F353} \u76AE\u2192\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\u3002\u307B\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5305\u3080\uFF09",ko:"\u{1F353} \uB5A1\uD53C\u2192\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0; \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0(\uC791\uC5C5\uD310 \uD0ED)",id:"\u{1F353} Kulit \u2192 Kacang Merah \u2192 Stroberi = Daifuku Stroberi; bungkus yang lain jadi Daifuku Misteri (ketuk Papan Kerja)"},"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"\u{1F5FC} \u60F3\u53E0\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"\u{1F5FC} Stack as high as you like (too high and it falls); tap the Work Board to finish",ja:"\u{1F5FC} \u3044\u304F\u3089\u3067\u3082\u7A4D\u3081\u308B\uFF08\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"\u{1F5FC} \uC6D0\uD558\uB294 \uB9CC\uD07C \uC313\uC544\uC694(\uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694); \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131",id:"\u{1F5FC} Tumpuk setinggi apa pun (terlalu tinggi bisa roboh); ketuk Papan Kerja untuk selesai"},"\u6C23\u8D70\u4E86\u2026":{"zh-Hans":"\u6C14\u8D70\u4E86\u2026",en:"Stormed off\u2026",ja:"\u6012\u3063\u3066\u5E30\u3063\u305F\u2026",ko:"\uD654\uB098\uC11C \uAC14\uC5B4\u2026",id:"Pergi dengan kesal\u2026"},"\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01":{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50\u70E4\u7126\u4E86\uFF01",en:"The mitarashi dango got burnt!",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50\u304C\u7126\u3052\u305F\uFF01",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uAC00 \uD0D4\uC5B4\uC694!",id:"Dango mitarashi gosong!"},\u6DBC\u6389\u4E86:{"zh-Hans":"\u51C9\u6389\u4E86",en:"Gone cold",ja:"\u51B7\u3081\u305F",ko:"\uC2DD\uC5C8\uC5B4\uC694",id:"Sudah dingin"},\u8B8A\u786C\u4E86:{"zh-Hans":"\u53D8\u786C\u4E86",en:"Hardened",ja:"\u56FA\u304F\u306A\u3063\u305F",ko:"\uAD73\uC5C8\uC5B4\uC694",id:"Mengeras"},"\u{1F3EE} \u6253\u70CA\u4E2D":{"zh-Hans":"\u{1F3EE} \u6253\u70CA\u4E2D",en:"\u{1F3EE} Closing",ja:"\u{1F3EE} \u9589\u5E97\u4E2D",ko:"\u{1F3EE} \uB9C8\uAC10 \uC911",id:"\u{1F3EE} Tutup"},"\u5012\u584C {0} \u6B21":{"zh-Hans":"\u5012\u584C {0} \u6B21",en:"{0} collapses",ja:"\u5012\u58CA {0} \u56DE",ko:"\uBD95\uAD34 {0}\uD68C",id:"Roboh {0} kali"},"\u8D95\u8D70\u8C93 {0} \u6B21":{"zh-Hans":"\u8D76\u8D70\u732B {0} \u6B21",en:"Shooed cats {0} times",ja:"\u732B\u3092\u8FFD\u3044\u6255\u3063\u305F {0} \u56DE",ko:"\uACE0\uC591\uC774 \uCAD3\uC544\uB0C4 {0}\uD68C",id:"Mengusir kucing {0} kali"},"\u88AB\u8C93\u5077\u5403 {0} \u500B":{"zh-Hans":"\u88AB\u732B\u5077\u5403 {0} \u4E2A",en:"{0} eaten by the cat",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F {0} \u500B",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC740 \uAC83 {0}\uAC1C",id:"{0} dimakan kucing"},"\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}":{"zh-Hans":"\u62DB\u8D22\u732B\u6536\u5230\u9999\u6CB9\u94B1 \xA5{0}",en:"Lucky-cat offerings \xA5{0}",ja:"\u62DB\u304D\u732B\u306E\u304A\u8CFD\u92AD \xA5{0}",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54 \uC0C8\uC804 \xA5{0}",id:"Koin kucing keberuntungan \xA5{0}"},\u6253\u70CA\u56C9:{"zh-Hans":"\u6253\u70CA\u5570",en:"Closing time",ja:"\u9589\u5E97\uFF5E",ko:"\uB9C8\uAC10~",id:"Tutup~"},"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>":{"zh-Hans":"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u94B1\u5305 <b>\xA5{1}</b>",en:"Today's income <b>\xA5{0}</b>\u3000Wallet <b>\xA5{1}</b>",ja:"\u4ECA\u65E5\u306E\u58F2\u4E0A <b>\xA5{0}</b>\u3000\u8CA1\u5E03 <b>\xA5{1}</b>",ko:"\uC624\uB298 \uC218\uC785 <b>\xA5{0}</b>\u3000\uC9C0\uAC11 <b>\xA5{1}</b>",id:"Pendapatan hari ini <b>\xA5{0}</b>\u3000Dompet <b>\xA5{1}</b>"},"\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D":{"zh-Hans":"\u5F00\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C14\u8D70 {1} \u4F4D",en:"{0} happy customers \xB7 {1} stormed off",ja:"\u6E80\u8DB3\u3057\u305F\u304A\u5BA2\u3055\u3093 {0} \u4EBA\u30FB\u6012\u3063\u3066\u5E30\u3063\u305F {1} \u4EBA",ko:"\uB9CC\uC871\uD55C \uC190\uB2D8 {0}\uBA85 \xB7 \uD654\uB098\uC11C \uAC04 \uC190\uB2D8 {1}\uBA85",id:"{0} pelanggan senang \xB7 {1} pergi kesal"},"\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64":{"zh-Hans":"\u521B\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u53E0\u4E86 {1} \u5C42",en:"{0} creations \xB7 tallest stack {1} layers",ja:"\u5275\u4F5C {0} \u500B\u30FB\u6700\u9AD8 {1} \u6BB5",ko:"\uCC3D\uC791 {0}\uAC1C \xB7 \uCD5C\uACE0 {1}\uCE35",id:"{0} kreasi \xB7 tumpukan tertinggi {1} tingkat"},\u958B\u4E0B\u4E00\u5929:{"zh-Hans":"\u5F00\u4E0B\u4E00\u5929",en:"Next day",ja:"\u6B21\u306E\u65E5\u3078",ko:"\uB2E4\uC74C \uB0A0",id:"Hari berikutnya"},\u66AB\u505C\u4E2D:{"zh-Hans":"\u6682\u505C\u4E2D",en:"Paused",ja:"\u4E00\u6642\u505C\u6B62\u4E2D",ko:"\uC77C\uC2DC\uC815\uC9C0",id:"Dijeda"},\u7E7C\u7E8C:{"zh-Hans":"\u7EE7\u7EED",en:"Resume",ja:"\u518D\u958B",ko:"\uACC4\uC18D",id:"Lanjut"},\u56DE\u904A\u6232:{"zh-Hans":"\u56DE\u6E38\u620F",en:"Back to game",ja:"\u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\uAC8C\uC784\uC73C\uB85C",id:"Kembali ke game"},"{0}\uFF08{1}\uFF09":{"zh-Hans":"{0}\uFF08{1}\uFF09",en:"{0} ({1})",ja:"{0}\uFF08{1}\uFF09",ko:"{0} ({1})",id:"{0} ({1})"}};var Vl=["zh-Hant","zh-Hans","en","ja","ko","id"],gr="zh-Hant";function Wh(i){if(i&&Vl.indexOf(i)>=0)return i;try{let t=localStorage.getItem("izakaya-lang");if(t&&Vl.indexOf(t)>=0)return t}catch{}let e=(navigator.language||"").toLowerCase();return/^zh-(tw|hk|mo|hant)/.test(e)?"zh-Hant":e.startsWith("zh")?"zh-Hans":e.startsWith("ja")?"ja":e.startsWith("ko")?"ko":e.startsWith("id")||e.startsWith("ms")?"id":e.startsWith("en")?"en":"zh-Hant"}function Be(i,...e){let t=i;if(gr!=="zh-Hant"){let n=Vh[i];n&&n[gr]&&(t=n[gr])}return e.length?t.replace(/\{(\d)\}/g,(n,s)=>e[s]):t}var Og={sanshoku:120,mitarashi:140,daifuku:220,matcha:180},mo={sanshoku:"\u4E09\u8272\u7CF0\u5B50",mitarashi:"\u91AC\u6CB9\u7CF0\u5B50",daifuku:"\u8349\u8393\u5927\u798F",matcha:"\u62B9\u8336",omakase:"\u96A8\u4FBF\u505A\uFF01",sozo:"\u5275\u4F5C\u548C\u83D3\u5B50",nazo:"\u795E\u79D8\u5927\u798F"},xs=150,Xh="izakaya-wagashi3d-v1";function kg(){let i=null;try{i=JSON.parse(localStorage.getItem(Xh))}catch{}return i=i&&typeof i=="object"?i:{},i.v=1,i.day=Math.max(1,i.day|0),i.wallet=Math.max(0,+i.wallet||0),i.up=Object.assign({case:0,grill:0,fresh:0,seat:0,sign:0,maneki:0},i.up||{}),i.staff=Object.assign({girl:0,boy:0},i.staff||{}),i.best=Object.assign({tower:0,money:0},i.best||{}),i.tot=Object.assign({served:0,made:0,falls:0},i.tot||{}),i}var Wl=[{k:"case",e:"\u{1F5C4}\uFE0F",n:"\u5C55\u793A\u6AC3\u52A0\u5927",d:["\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C"],p:[2500]},{k:"grill",e:"\u{1F525}",n:"\u9577\u70AD\u706B",d:["\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32"],p:[1800]},{k:"fresh",e:"\u2744\uFE0F",n:"\u4FDD\u9BAE\u73BB\u7483\u6AC3",d:["\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC","\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577"],p:[1500,4e3]},{k:"seat",e:"\u{1FA91}",n:"\u7B49\u5019\u9577\u6905",d:["\u5BA2\u4EBA\u8010\u5FC3 +20%","\u5BA2\u4EBA\u8010\u5FC3 +40%"],p:[1200,3500]},{k:"sign",e:"\u{1F3EE}",n:"\u624B\u5BEB\u62DB\u724C",d:["\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%","\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%"],p:[3e3,7e3]},{k:"maneki",e:"\u{1F431}",n:"\u62DB\u8CA1\u8C93",d:["\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322"],p:[2e3]}],go=[{k:"girl",img:"staff-girl-2",n:"\u5C0F\u6625",role:"\u770B\u5E97",d:["\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93","\u624B\u8173\u66F4\u5FEB"],p:[3e3,6e3]},{k:"boy",img:"staff-boy-2",n:"\u963F\u8AA0",role:"\u8077\u4EBA",d:["\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B","\u505A\u5F97\u66F4\u5FEB"],p:[5e3,9e3]}],Bg=3810326,mr={pink:16165309,white:16512748,green:10471290};function zg(i,e){e=e||{},gr=Wh(e.lang),document.documentElement.lang=gr;{let h=document.querySelector(".cback");h&&(h.textContent=Be("\u2190 \u56DE\u904A\u6232"));let m=document.getElementById("rot");m&&(m.textContent=Be("\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411")),document.title=Be("\u548C\u679C\u5B50\u5C4B")+"\uFF5C"+Be("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B")}let t=e.root||document.body;{let h=document.querySelector(".cback");h&&(h.style.display="none")}let n=e.chars||{},s=Object.keys(n).filter(h=>n[h].ok&&n[h].walk),r=e.test?Gg(7):Math.random,a=kg(),o=()=>{try{localStorage.setItem(Xh,JSON.stringify(a))}catch{}},l=a.up,c=l.case?8:6,u=48*[1,1.2,1.4][l.seat],_=[55,80,110][l.fresh],f=[28,42,60][l.fresh],g=[1,1.15,1.3][l.sign],y=l.grill?3:2,b=new uo({canvas:i,antialias:!0});b.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),b.outputColorSpace=Wt,b.shadowMap.enabled=!0,b.shadowMap.type=Sa;let d=new is;d.background=new ze(15983560);let p=new Jt(32,2,.1,60),E=(()=>{let h=new Uint8Array([90,170,255]),m=new rs(h,3,1,sr);return m.needsUpdate=!0,m.minFilter=m.magFilter=Ft,m})(),C=(h,m)=>new hi(Object.assign({color:h,gradientMap:E},m||{})),A=new rn({color:Bg,side:Yt});function P(h,m){let S=new Rt(h.geometry,A);return S.scale.setScalar(m||1.07),S.raycast=()=>{},h.add(S),h}function T(h,m,S){let L=new Rt(h,m);return S!==!1&&(L.castShadow=!0,L.receiveShadow=!0),L}function x(h,m,S){let L=document.createElement("canvas");L.width=h,L.height=m,S(L.getContext("2d"),h,m);let X=new Gs(L);return X.colorSpace=Wt,X.anisotropy=4,X}let w=(h,m,S)=>x(512,128,(L,X,ae)=>{L.fillStyle=h,L.fillRect(0,0,X,ae);for(let re=0;re<(S||40);re++){L.strokeStyle=m,L.globalAlpha=.15+Math.random()*.25,L.lineWidth=1+Math.random()*3,L.beginPath();let Y=Math.random()*ae;L.moveTo(0,Y);for(let Me=0;Me<=8;Me++)L.lineTo(Me*X/8,Y+Math.sin(Me+re)*4);L.stroke()}L.globalAlpha=1}),z=new os(16774112,10122328,1.25);d.add(z);let U=new ls(16771012,1.6);U.position.set(-4,9,6),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),Object.assign(U.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:1,far:25}),U.shadow.bias=-.0015,d.add(U);let B=T(new Xt(30,12),new wi({map:w("#b98a5e","#6b4429",70)}));B.rotation.x=-Math.PI/2,B.position.set(0,0,-1),d.add(B);let V=x(1024,512,(h,m,S)=>{h.fillStyle="#efe2c8",h.fillRect(0,0,m,S),h.fillStyle="#fbf4e6";for(let L=0;L<8;L++)for(let X=0;X<4;X++)h.fillRect(L*m/8+6,X*S/4+6,m/8-12,S/4-12);h.fillStyle="#7a4f2e",h.fillRect(0,S-70,m,70),h.fillRect(0,0,m,16);for(let L=0;L<=4;L++)h.fillRect(L*m/4-8,0,16,S)}),$=T(new Xt(16,6),new wi({map:V}),!1);$.position.set(0,3,-2.8),d.add($);let D=x(512,256,(h,m,S)=>{h.fillStyle="#3f4f86",h.fillRect(0,0,m,S),h.fillStyle="#2f3c6b";for(let L=1;L<4;L++)h.fillRect(L*m/4-3,40,6,S);h.fillStyle="#fff6e6",h.font='bold 96px "Hiragino Mincho ProN","Noto Serif TC",serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u548C \u83D3 \u5B50",m/2,S/2+6),h.beginPath(),h.arc(m/2,34,18,0,7),h.fill()}),j=T(new Xt(4.2,1.1),new wi({map:D,side:Gt}),!1);j.position.set(0,3.95,-2.7),d.add(j);let Q=T(new bt(.05,.05,4.6,8),C(5978658));Q.rotation.z=Math.PI/2,Q.position.set(0,4.52,-2.68),d.add(Q);function Z(h){let m=new It,S=P(T(new qt(.36,20,14),C(15223356,{emissive:8002058,emissiveIntensity:.6})),1.05);S.scale.y=1.25,m.add(S);let L=T(new bt(.2,.2,.08,14),C(2758672));L.position.y=.46,m.add(L);let X=L.clone();return X.position.y=-.46,m.add(X),m.position.set(h,3.4,-2.4),d.add(m),m}let de=[Z(-4.9),Z(4.9)],K=T(new an(3,.12,.5),C(8015662));K.position.set(-4.6,2.5,-2.55),d.add(K);for(let h=0;h<3;h++){let m=P(T(new bt(.18,.22,.42,16),C([6258511,13216110,9062970][h])),1.06);m.position.set(-5.4+h*.6,2.77,-2.5),d.add(m)}let oe=[-2.6,0,2.6],le=new It;d.add(le);let Ne=T(new an(8.6,1,1.2),new hi({map:w("#9b6a42","#5a3820"),gradientMap:E}));Ne.position.set(0,.5,-.45),le.add(Ne);let Xe=T(new an(8.4,.06,1.05),C(16248801));Xe.position.set(0,1.03,-.45),le.add(Xe);let ne=new Rt(new an(8.4,.75,1.05),new Zs({color:13625842,transparent:!0,opacity:.1,shininess:120,depthWrite:!1}));ne.position.set(0,1.43,-.45),ne.raycast=()=>{},le.add(ne);let Te=c===8?[-3.6,-2.57,-1.54,-.51,.51,1.54,2.57,3.6]:[-3.45,-2.1,-.75,.75,2.1,3.45],Se=Te.map((h,m)=>{let S=P(T(new bt(c===8?.38:.42,c===8?.34:.38,.05,24),C(16644851)),1.04);return S.position.set(h,1.09,-.35),S.userData.act="case",S.userData.i=m,le.add(S),{plate:S,item:null}}),Fe=T(new an(10.2,.3,2.8),new hi({map:w("#d9b07c","#9a6a3e",50),gradientMap:E}));Fe.position.set(0,.85,1.95),d.add(Fe);let be=1,qe=[];function Ct(h,m,S){return h.userData.act=m,Object.assign(h.userData,S||{}),qe.push(h),h}Se.forEach(h=>qe.push(h.plate));let ke=[];function ht(h,m,S,L,X){let ae=x(256,64,(Y,Me,it)=>{Y.fillStyle="#fff8ea",Hg(Y,4,4,Me-8,it-8,18),Y.fill(),Y.lineWidth=5,Y.strokeStyle="#3a2416",Y.stroke(),Y.fillStyle="#3a2416",Y.font='bold 44px "Noto Sans TC",sans-serif',Y.textAlign="center",Y.textBaseline="middle";let et=Be(h);Y.font="bold "+Math.min(44,Math.floor(44*(Me-30)/Math.max(1,Y.measureText(et).width)))+'px "Noto Sans TC",sans-serif',Y.fillText(et,Me/2,it/2+2)}),re=new Rt(new Xt(L||.8,(L||.8)/4),new rn({map:ae,transparent:!0}));return X?(re.rotation.x=-.35,re.position.set(m,be+.62,S)):(ke.push(re),re.rotation.x=-1.05,re.position.set(m,be+.14,S)),re.raycast=()=>{},d.add(re),re}let at=.98,Je=2.35;function Pt(h,m){let S=[];for(let X=0;X<=10;X++){let ae=X/10*Math.PI/2;S.push(new Ye(Math.sin(ae)*(m||.34)+.02,-Math.cos(ae)*(m||.34)*.7))}let L=T(new qs(S,28),C(h,{side:Gt}));return P(L,1.05)}function ut(h,m,S,L,X){let ae=new It;return ae.position.set(m,be,S),L(ae),d.add(ae),Ct(ae,h),X&&(ae.userData.lbl=S>1.5?ht(X,m,S+.62,.86):ht(X,m,S-.47,.74,!0)),ae.userData.base=ae.position.clone(),ae}let Ue={};Ue.skewer=ut("skewer",-4.35,at,h=>{let m=P(T(new bt(.2,.17,.4,16),C(7311194)),1.06);m.position.y=.2,h.add(m);for(let S=0;S<6;S++){let L=T(new bt(.012,.012,.7,5),C(15257498));L.position.set((S%3-1)*.06,.55,(S/3|0)*.06-.03),L.rotation.z=(S-2.5)*.06,h.add(L)}},"\u7AF9\u7C64");for(let[h,m,S]of[["pink",-3.62,"\u7C89"],["white",-2.92,"\u767D"],["green",-2.22,"\u7DA0"]])Ue[h]=ut("dough",m,at,L=>{let X=Pt(14273461,.33);X.position.y=.24,L.add(X);for(let ae=0;ae<5;ae++){let re=P(T(new qt(.11,16,12),C(mr[h])),1.08),Y=ae*1.3;re.position.set(Math.cos(Y)*.14*(ae?1:0),.2+(ae?0:.06),Math.sin(Y)*.12*(ae?1:0)),re.scale.y=.85,L.add(re)}},S+"\u767D\u7389"),Ue[h].userData.c=h;Ue.skin=ut("skin",.3,at,h=>{for(let m=0;m<4;m++){let S=P(T(new bt(.3,.3,.035,26),C(16645110)),1.05);S.position.y=.03+m*.045,S.rotation.y=m,h.add(S)}},"\u9905\u76AE"),Ue.anko=ut("anko",1.08,at,h=>{let m=Pt(3090986,.32);m.position.y=.23,h.add(m);let S=T(new qt(.27,20,12,0,Math.PI*2,0,Math.PI/2),C(5908002));S.scale.y=.4,S.position.y=.2,h.add(S)},"\u7D05\u8C46\u9921"),Ue.berry=ut("berry",1.86,at,h=>{let m=P(T(new bt(.34,.28,.2,8),C(13214823)),1.05);m.position.y=.1,h.add(m);for(let S=0;S<5;S++){let L=gt();L.position.set(Math.cos(S*1.3)*.15*(S?1:0),.28,Math.sin(S*1.3)*.12*(S?1:0)),L.rotation.z=(S-2)*.4,h.add(L)}},"\u8349\u8393"),Ue.tin=ut("tin",3.05,at,h=>{let m=P(T(new bt(.2,.2,.44,18),C(4025146)),1.06);m.position.y=.22,h.add(m);let S=T(new bt(.21,.21,.07,18),C(13149007));S.position.y=.47,h.add(S)},"\u62B9\u8336\u7C89"),Ue.kettle=ut("kettle",3.85,at,h=>{let m=P(T(new qt(.3,20,14),C(4209206)),1.05);m.scale.y=.8,m.position.y=.26,h.add(m);let S=T(new bt(.035,.06,.32,8),C(4209206));S.position.set(.32,.36,0),S.rotation.z=-.9,h.add(S);let L=T(new Ys(.18,.025,6,16,Math.PI),C(9071162));L.position.y=.5,h.add(L)},"\u71B1\u6C34"),Ue.grill=ut("grill",-3.25,Je,h=>{let m=P(T(new an(1.55,.32,.7),C(4867394)),1.03);m.position.y=.16,h.add(m);let S=T(new an(1.35,.04,.5),C(16742970,{emissive:16730640,emissiveIntensity:.9}),!1);S.position.y=.31,h.add(S),h.userData.coal=S;for(let L=0;L<7;L++){let X=T(new bt(.012,.012,.62,4),C(2762278),!1);X.rotation.x=Math.PI/2,X.position.set(-.6+L*.2,.36,0),h.add(X)}},"\u70AD\u706B"),Ue.board=ut("board",-.95,Je,h=>{let m=T(new an(1.9,.1,.95),new hi({map:w("#f0d7a8","#c39b62",30),gradientMap:E}));m.position.y=.05,h.add(m),P(m,1.02)},"\u4F5C\u696D\u677F"),Ue.sauce=ut("sauce",.75,Je,h=>{let m=Pt(7027234,.3);m.position.y=.21,h.add(m);let S=T(new Ti(.28,24),C(12088366));S.rotation.x=-Math.PI/2,S.position.y=.17,h.add(S)},"\u91AC\u6C41"),Ue.tea=ut("tea",2.2,Je,h=>{let m=T(new bt(.55,.55,.02,30),C(9058874));m.position.y=.01,h.add(m)},"\u8336\u5E2D"),Ue.trash=ut("trash",3.5,Je,h=>{let m=P(T(new bt(.3,.25,.5,16,1,!0),C(9075306,{side:Gt})),1.05);m.position.y=.25,h.add(m)},"\u4E1F\u6389");function gt(){let h=new It,m=P(T(new qt(.1,14,10),C(14823997)),1.08);m.scale.set(1,1.25,1),h.add(m);let S=m.geometry,L=S.attributes.position;for(let ae=0;ae<L.count;ae++){let re=L.getY(ae);re<0&&(L.setX(ae,L.getX(ae)*(1+re*4)),L.setZ(ae,L.getZ(ae)*(1+re*4)))}L.needsUpdate=!0,S.computeVertexNormals();let X=T(new Xs(.09,.06,6),C(5216828));return X.position.y=.13,X.rotation.x=Math.PI,h.add(X),h}function hn(h){let m=P(T(new qt(.15,20,14),C(mr[h])),1.07);return m.scale.set(1,.92,1),m}function wt(h){let m=new It,S=T(new bt(.018,.018,1.25,6),C(15257498));return S.rotation.z=Math.PI/2,S.position.x=.1,m.add(S),m.userData.balls=[],(h||[]).forEach((L,X)=>on(m,L,X)),m}function on(h,m,S){let L=hn(m);return L.position.set(-.32+S*.3,0,0),h.add(L),h.userData.balls.push(L),me(L),L}function Zt(){let h=new It,m=P(T(new qt(.33,28,18),C(16644852)),1.05);m.scale.set(1,.72,1),m.position.y=.2,h.add(m);let S=gt();S.position.set(.02,.43,.02),S.scale.setScalar(1.15),h.add(S);for(let L=0;L<9;L++){let X=T(new qt(.018,5,4),C(16777215),!1),ae=L*.7;X.position.set(Math.cos(ae)*.22,.34+L%3*.02,Math.sin(ae)*.2),h.add(X)}return h}function tn(){let h=new It,m=Pt(3099194,.36);m.position.y=.26,h.add(m);let S=T(new bt(.15,.16,.06,18),C(3099194));S.position.y=.03,h.add(S);let L=T(new Ti(.33,28),C(10189392));L.rotation.x=-Math.PI/2,L.position.y=.2,L.visible=!1,h.add(L),h.userData.surf=L;let X=new It;h.add(X),h.userData.foam=X;for(let ae=0;ae<26;ae++){let re=T(new qt(.03+ae%3*.008,6,5),C(14281384),!1),Y=ae*2.4,Me=Math.sqrt(ae/26)*.28;re.position.set(Math.cos(Y)*Me,.21,Math.sin(Y)*Me),re.scale.y=.5,re.visible=!1,X.add(re)}return h}function k(){let h=new It,m=P(T(new bt(.045,.05,.45,10),C(14205066)),1.08);m.position.y=.42,h.add(m);let S=T(new bt(.13,.05,.22,14,1,!0),C(15654064,{side:Gt}));return S.position.y=.1,h.add(S),h}let F={t:0,money:0,served:0,angry:0,over:!1,paused:!1,started:!1,board:null,grill:y===3?[null,null,null]:[null,null],tea:null,cust:[null,null,null],nextCust:2,combo:0,maxTower:0,falls:0,made:0,treats:0,shoo:0,catAte:0,nextCat:35,lucky:0};window.__wg3=F,F._resize=()=>yo(),F._lblMinY=()=>Math.min(...ke.map(h=>new Rn().setFromObject(h).min.y)),F._lblN=()=>ke.length,F._sv=a,F._nslots=()=>Se.length,F._end=()=>{F.t=xs,F.cust.forEach(h=>{h&&(h.st="done")})},F._case=()=>Se.filter(h=>h.item).map(h=>h.item.kind),F._clearCase=()=>Se.forEach(h=>{h.item&&(d.remove(h.item.o),h.item=null)});let mt=[];function dt(h,m,S){mt.push({t:0,dur:h,fn:m,done:S})}function me(h){let m=h.scale.clone();dt(.22,S=>{let L=1+Math.sin(S*Math.PI)*.35;h.scale.set(m.x*L,m.y*(2-L)*1,m.z*L)},()=>h.scale.copy(m))}function _t(h,m,S,L,X){let ae=h.position.clone(),re=X==null?.8:X;dt(S||.35,Y=>{h.position.lerpVectors(ae,m,Y),h.position.y+=Math.sin(Y*Math.PI)*re},L)}function Oe(h){let m=h.position.clone();dt(.3,S=>{h.position.x=m.x+Math.sin(S*30)*.06*(1-S)},()=>h.position.copy(m))}let Ve=cn("div","wg-hud",t);Ve.innerHTML='<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';let R=cn("div","wg-bubs",t),v=cn("div","wg-fx",t),G=cn("div","wg-hint",t),ce=cn("div","wg-toast",t),se=cn("div","wg-book",t);se.style.display="none";let he=(h,...m)=>"<p>"+Be(h,...m)+"</p>";se.innerHTML=`<div class="card"><h3>\u{1F4D6} ${Be("\u505A\u6CD5")}</h3>
    ${he("<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210")}
    ${he("<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210")}
    ${he("<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86")}
    ${he("<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1")}
    ${he("\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002")}
    ${he("<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002")}
    ${he("\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01")}
    <button data-x="book">${Be("\u77E5\u9053\u4E86")}</button></div>`;let _e=cn("div","wg-end",t);_e.style.display="none";let ee=cn("div","wg-end",t);function ie(){return`<div class="card"><h2>\u{1F361} ${Be("\u548C\u679C\u5B50\u5C4B")}\u3000<small>${Be("\u7B2C {0} \u5929",a.day)}</small></h2>
      <p class="wal">\u{1F4B0} ${Be("\u9322\u5305")} \xA5${a.wallet.toLocaleString()}</p>
      ${he("\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002")}
      ${he("\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E")}
      <button data-x="go">${Be("\u958B\u5E97")}</button> <button data-x="shop" class="sub">\u{1F3EA} ${Be("\u5546\u5E97")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Be("\u505A\u6CD5")}</button> <a class="sub" href="../../index.html">${Be("\u56DE\u904A\u6232")}</a></div>`}ee.innerHTML=ie();let ge=cn("div","wg-end",t);ge.style.display="none",ge.style.zIndex=7,ge.innerHTML=`<div class="card"><h2>\u23F8 ${Be("\u66AB\u505C\u4E2D")}</h2><button data-x="resume">${Be("\u7E7C\u7E8C")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Be("\u505A\u6CD5")}</button> <a class="sub" href="../../index.html">${Be("\u56DE\u904A\u6232")}</a></div>`;let I=cn("div","wg-end",t);I.style.display="none";let te="up",J=!1;function ve(){let h=te==="up"?Wl.map(m=>({k:m.k,e:m.e,n:Be(m.n),d:m.d,p:m.p,lv:l[m.k],t:"up"})):go.map(m=>({k:m.k,img:m.img,n:Be("{0}\uFF08{1}\uFF09",Be(m.n),Be(m.role)),d:m.d,p:m.p,lv:a.staff[m.k],t:"st"}));return`<div class="card shop"><h3>\u{1F3EA} ${Be("\u5546\u5E97")} <span class="wal">\u{1F4B0} \xA5${a.wallet.toLocaleString()}</span></h3>
      <div class="tabs"><button data-x="stab" data-t="up" class="${te==="up"?"on":""}">\u2B06\uFE0F ${Be("\u5347\u7D1A")}</button><button data-x="stab" data-t="st" class="${te==="st"?"on":""}">\u{1F64B} ${Be("\u5E97\u54E1")}</button></div>
      <div class="list">${h.map(m=>{let S=m.lv>=m.p.length,L=S?0:m.p[m.lv];return`<div class="row"><div class="ic">${m.img?`<img src="../../img/${m.img}.webp" alt="">`:m.e}</div>
          <div class="tx"><b>${m.n}</b> <span class="lv">${"\u25CF".repeat(m.lv)}${"\u25CB".repeat(m.p.length-m.lv)}</span><br><small>${S?Be("\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A"):(m.t==="st"&&m.lv?"\u2B06\uFE0F ":"")+Be(m.d[m.lv])}</small></div>
          ${S?'<span class="max">MAX</span>':`<button data-x="buy" data-t="${m.t}" data-k="${m.k}" ${a.wallet<L?"disabled":""}>\xA5${L.toLocaleString()}</button>`}</div>`}).join("")}</div>
      <p class="note">${Be("\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548")}</p><button data-x="shopx">${Be("\u95DC\u9589")}</button></div>`}function pe(){I.innerHTML=ve(),I.style.display="flex"}let xe=cn("div","wg-ctl",t);xe.innerHTML='<button data-x="book">\u{1F4D6}</button><button data-x="pause">\u23F8</button>',t.addEventListener("click",h=>{let m=h.target.closest("[data-x]");if(!m)return;let S=m.dataset.x;if(S==="go"&&(ee.style.display="none",F.started=!0),S==="book2"&&(se.style.display="flex"),S==="book"){let L=se.style.display==="none";se.style.display=L?"flex":"none",F.paused=L?F.started:ge.style.display!=="none"}if(S==="pause"){if(!F.started||F.over)return;F.paused=!0,ge.style.display="flex"}if(S==="resume"&&(F.paused=!1,ge.style.display="none"),S==="again"&&location.reload(),S==="shop"&&pe(),S==="stab"&&(te=m.dataset.t,pe()),S==="buy"){let L=m.dataset.t==="up",X=m.dataset.k,ae=(L?Wl:go).find(Y=>Y.k===X),re=L?l[X]:a.staff[X];if(!ae||re>=ae.p.length||a.wallet<ae.p[re])return;a.wallet-=ae.p[re],L?l[X]=re+1:a.staff[X]=re+1,o(),J=!0,pe(),we(L?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED")}if(S==="shopx"){if(I.style.display="none",J&&!F.started){location.reload();return}F.over&&(_e.innerHTML=Zl())}});function we(h,...m){ce.textContent=Be(h,...m),ce.classList.remove("on"),ce.offsetWidth,ce.classList.add("on")}let $e=new O;function ue(h){$e.copy(h).project(p);let m=i.getBoundingClientRect();return[($e.x+1)/2*m.width,(1-$e.y)/2*m.height]}function Ce(h,m,S,...L){let[X,ae]=ue(m),re=cn("div","ft "+(S||""),v);re.textContent=Be(h,...L),re.style.left=X+"px",re.style.top=ae+"px",setTimeout(()=>re.remove(),1100)}let je={};function Ae(){let h=new sn(128,128),m=new is;m.add(new os(16777215,10122328,1.6));let S=new ls(16777215,1.2);S.position.set(-2,4,3),m.add(S);let L=new Jt(30,1,.1,20),X={sanshoku:()=>{let Me=wt(["pink","white","green"]);return Me.rotation.z=.5,Me},mitarashi:()=>{let Me=wt(["white","white","white"]);return H(Me,1,!0),Me.rotation.z=.5,Me},daifuku:()=>Zt(),matcha:()=>{let Me=tn();return ye(Me,3,1),Me}},ae=new Uint8Array(16384*4);for(let Me in X){let it=X[Me]();m.add(it);let et=new Rn().setFromObject(it),Et=et.getCenter(new O),yi=et.getSize(new O).length();L.position.set(Et.x,Et.y+yi*.9,Et.z+yi*1.5),L.lookAt(Et),b.setRenderTarget(h),b.setClearColor(0,0),b.clear(),b.render(m,L),b.setRenderTarget(null),b.readRenderTargetPixels(h,0,0,128,128,ae);let vi=document.createElement("canvas");vi.width=vi.height=128;let Sr=vi.getContext("2d"),jl=Sr.createImageData(128,128);for(let ws=0;ws<128;ws++)jl.data.set(ae.subarray((127-ws)*512,(128-ws)*512),ws*512);Sr.putImageData(jl,0,0),je[Me]=vi.toDataURL(),m.remove(it)}h.dispose(),b.setClearColor(15983560,1);let re=document.createElement("canvas");re.width=re.height=128;let Y=re.getContext("2d");Y.lineWidth=6,Y.strokeStyle="#3a2416",[["#9fc77a",64,100,34],["#fbf6ec",64,70,28],["#f6a9bd",64,44,22]].forEach(([Me,it,et,Et])=>{Y.beginPath(),Y.ellipse(it,et,Et,Et*.8,0,0,7),Y.fillStyle=Me,Y.fill(),Y.stroke()}),Y.font="bold 56px sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.lineWidth=8,Y.strokeText("?",100,34),Y.fillStyle="#ffd54a",Y.fillText("?",100,34),je.omakase=re.toDataURL()}let lt={},Lt=new $s;function un(h){return lt[h]||(lt[h]=Lt.load(h),lt[h].colorSpace=Wt),lt[h]}s.forEach(h=>["ok","walk","happy","worry","angry"].forEach(m=>n[h][m]&&un(n[h][m])));let ys=["sanshoku","mitarashi","daifuku","matcha"];function vs(){let h=[0,1,2].filter(et=>!F.cust[et]);if(!h.length||!s.length)return;let m=F.cust.filter(Boolean).map(et=>et.name),S=s.filter(et=>m.indexOf(et)<0),L=S[Math.floor(r()*S.length)],X=h[Math.floor(r()*h.length)],ae=r()<.35?2:1,re=[];for(let et=0;et<ae;et++)re.push(F.t>10&&r()<.2?"omakase":ys[Math.floor(r()*Math.min(ys.length,2+Math.floor(F.t/25)))]);let Y=new Rt(new Xt(2.24,2.8),new rn({map:un(n[L].walk),transparent:!0,alphaTest:.4}));Y.position.set(-7,1.4,-1.65),Y.rotation.x=-.12,d.add(Y);let Me=cn("div","bub",R),it={name:L,i:X,m:Y,b:Me,want:re,got:[],pat:u,st:"walk",face:"walk",anim:0};F.cust[X]=it,_r(it)}function _r(h){let m=h.b.querySelector(".pat i"),S=m?m.style.width:"100%",L=m?m.style.background:"";h.b.innerHTML=`<div class="ord"><div class="row">${h.want.map((X,ae)=>`<span class="${h.got[ae]?"done":""}"><img src="${je[X]}" alt="${Be(mo[X])}"><em>${Be(mo[X])}</em></span>`).join("")}</div><div class="pat"><i style="width:${S};background:${L}"></i></div></div>`}function yn(h,m){h.face===m||!n[h.name][m]||(h.face=m,h.m.material.map=un(n[h.name][m]),h.m.material.needsUpdate=!0)}function Ms(h,m){h.st="leave",yn(h,m?"happy":"angry"),h.b.classList.add("bye"),setTimeout(()=>{yn(h,"walk"),h.m.scale.x=1},900),setTimeout(()=>{d.remove(h.m),h.b.remove(),h.sy&&h.sy.remove(),F.cust[h.i]===h&&(F.cust[h.i]=null)},2600)}let vn=()=>Ue.board.position.clone().add(new O(0,.11,0)),Li=h=>Ue.grill.position.clone().add(new O(y===3?-.5+h*.5:-.38+h*.76,.48,0)),xr={pink:.27,white:.27,green:.27,anko:.3,berry:.3,skin:.05,skewer:.55},Ss={pink:"\u7C89\u767D\u7389",white:"\u767D\u767D\u7389",green:"\u7DA0\u767D\u7389",anko:"\u7D05\u8C46\u9921",berry:"\u8349\u8393",skin:"\u9905\u76AE",skewer:"\u7AF9\u7C64"};function gi(h){if(mr[h])return hn(h);if(h==="anko"){let m=P(T(new qt(.19,18,12),C(5908002)),1.06);return m.scale.y=.82,m}if(h==="berry"){let m=gt();return m.scale.setScalar(1.3),m}if(h==="skin")return P(T(new bt(.42,.42,.04,30),C(16645110)),1.04);if(h==="skewer"){let m=new It,S=T(new bt(.016,.016,.62,6),C(15257498));S.position.y=.2,m.add(S);let L=new Rt(new Xt(.22,.14),new rn({color:16777215,side:Gt}));L.position.set(.12,.44,0),m.add(L);let X=new Rt(new Ti(.035,16),new rn({color:14169146,side:Gt}));return X.position.set(.12,.44,.002),m.add(X),m}}function bs(){return Se.findIndex(h=>!h.item)}function Mn(h,m,S){let L=bs();if(L<0)return we("\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B"),!1;let X=Se[L];X.item=Object.assign({o:h,kind:m,age:0,stale:!1},S||{}),d.attach(h);let ae=X.plate.getWorldPosition(new O).add(new O(0,m==="matcha"?.03:.12,0)),re=S&&S.h?Math.max(.55,Math.min(1.18,1.25/S.h)):1.18,Y=h.scale.x;return _t(h,ae,.45,()=>{me(h)},1.1),dt(.45,Me=>h.scale.setScalar(Y+(re-Y)*Me)),Ce("\u5B8C\u6210\uFF01{0}",ae.clone().add(new O(0,.6,0)),"ok",S&&S.title?Be(...[].concat(S.title)):Be(mo[m])),!0}function _i(h){let m=new It;m.position.copy(vn()),d.add(m);let S={mode:h,o:m,parts:[],h:0,wrap:0};if(h==="skewer"){let L=wt([]);L.position.y=.15,m.add(L),S.d=L,S.stick=L.children[0]}return F.board=S,S}function yr(h,m){let S=F.board;if(S||(S=_i(h==="skewer"?"skewer":"tower")),S.wrap)return Vt(m,"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09");if(S.mode==="skewer"){if(h==="skewer")return Vt(m,"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB");if(h==="skin")return Vt(m,"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09");let Me=S.parts.length;S.parts.push(h);let it=gi(h);h==="berry"&&(it.rotation.z=Math.PI/2,it.scale.setScalar(1.15)),h==="anko"&&it.scale.set(.8,.75,.8),it.position.set(-.32+Me*.3,0,0),S.d.add(it),S.d.userData.balls.push(it),me(it);let et=Math.max(1.25,Me*.3+.75);S.stick.scale.y=et/1.25,S.stick.position.x=-.47+et/2,S.d.position.x=-Math.max(0,Me-2)*.15,S.d.userData.balls.forEach((Et,yi)=>{Et.position.y=-Math.pow(Math.max(0,yi-4),2)*.006*Math.max(0,Me-4)/3}),Me+1===6&&Es("\u4E32\u597D\u9577\uFF01"),Me+1===10&&we("\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09"),Me+1===15&&we("\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427");return}let L=gi(h),X=xr[h],ae=new It;ae.position.y=S.h+(h==="skewer"?0:X/2),ae.add(L),S.o.add(ae),ae.userData.k=h,S.parts.push(h),S.h+=X,ae.position.y+=.7;let re=ae.position.y-.7;dt(.18,Me=>{ae.position.y=re+.7*(1-Me)*(1-Me)},()=>{ae.position.y=re,me(ae)}),F.maxTower=Math.max(F.maxTower,S.parts.length);let Y=S.parts.length;if(Y===6&&Es("\u758A\u597D\u9AD8\uFF01"),Y>=9&&r()<(Y-8)*.14){setTimeout(vr,220);return}Y===8&&we("\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09")}function Es(h){Ce(h,vn().add(new O(0,1.1+(F.board?F.board.h:0)*.6,0)))}function vr(){let h=F.board;if(!h)return;F.board=null,F.falls++,we("\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09"),h.o.children.slice().forEach((S,L)=>{d.attach(S);let X=S.position.clone(),ae=new O(X.x+(r()-.5)*3.2,be+.12,X.z+.2+r()*.9),re=S.rotation.z,Y=(r()-.5)*6;dt(.55+L*.03,Me=>{S.position.lerpVectors(X,ae,Me),S.position.y=X.y+(ae.y-X.y)*Me*Me+Math.sin(Me*Math.PI)*.4,S.rotation.z=re+Y*Me},()=>dt(.8,Me=>S.scale.setScalar(1-Me),()=>d.remove(S)))}),d.remove(h.o),F.cust.forEach(S=>{S&&S.st==="wait"&&(yn(S,"happy"),S.laugh=1.4)});let m=F.cust.find(S=>S&&S.st==="wait");m&&q(m,M(["\u54C8\u54C8\u54C8\u54C8\u54C8","\u6211\u6709\u9304\u5230\uFF01","\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09","\u9019\u662F\u8868\u6F14\u55CE\uFF1F"]))}function Vt(h,m,...S){Oe(h),we(m,...S)}function _o(){let h=F.board;if(!h)return Vt(Ue.board,"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86");if(h.mode==="skewer"){if(!h.parts.length)return Vt(Ue.board,"\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F");let m=h.parts.join();if(m==="pink,white,green"){F.board=null,Mn(h.o,"sanshoku");return}if(m==="white,white,white"){let S=F.grill.findIndex(X=>!X);if(S<0)return Vt(Ue.grill,"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");F.board=null;let L=h.d;d.attach(L),d.remove(h.o),_t(L,Li(S),.4,null,.6),F.grill[S]={o:L,t:0,burnt:!1};return}F.board=null,F.made++,Mn(h.o,"sozo",{parts:h.parts.slice(),mode:"skewer",h:.5,title:h.parts.length>=6?"\u8D85\u9577\u4E32\uFF01":"\u5275\u4F5C\u4E32"});return}if(h.parts[0]==="skin"&&h.parts.length>1&&h.parts.indexOf("skewer")<0)return xo(h);if(h.parts[0]==="skin"&&h.parts.length===1)return Vt(Ue.board,"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09");F.board=null,F.made++,Mn(h.o,"sozo",{parts:h.parts.slice(),mode:"tower",h:h.h,title:h.parts.length>=6?["{0} \u5C64\u9AD8\u5854\uFF01",h.parts.length]:"\u5275\u4F5C\u548C\u83D3\u5B50"})}function xo(h){h.wrap++;let m=h.wrap/3,S=h.parts.slice(1),L=Math.max(.3,h.h-.05),X=.3+Math.min(.25,S.length*.03);if(h.wrapM||(h.wrapM=P(T(new qt(1,28,18,0,Math.PI*2,Math.PI/2,Math.PI/2),C(16644852,{side:Gt})),1.04),h.o.add(h.wrapM)),h.wrapM.geometry.dispose(),h.wrapM.geometry=new qt(1,28,18,0,Math.PI*2,Math.PI/2-m*Math.PI/2*.98,Math.PI/2+m*Math.PI/2*.98),h.wrapM.children[0].geometry=h.wrapM.geometry,h.wrapM.scale.set(X+.05,L/2+.05,X+.05),h.wrapM.position.y=L/2,me(h.o),Ce(["\u634F\uFF01","\u5305\uFF01","\u63C9\u5713\uFF01"][h.wrap-1],vn().add(new O(0,.6+L,0))),h.wrap<3)return;F.board=null;let ae=h.o.position.clone();if(d.remove(h.o),S.join()==="anko,berry"){let Y=Zt();Y.position.copy(ae),d.add(Y),me(Y),setTimeout(()=>Mn(Y,"daifuku"),300);return}F.made++;let re=Mr(S.length);re.position.copy(ae),d.add(re),me(re),setTimeout(()=>Mn(re,"nazo",{parts:S,h:.35+S.length*.08,title:S.length>=5?"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":"\u795E\u79D8\u5927\u798F"}),300)}function Mr(h){let m=new It,S=1+Math.min(.9,h*.09),L=P(T(new qt(.33,28,18),C(16644852)),1.05);L.scale.set(S,.72*S,S),L.position.y=.2*S,m.add(L);let X=x(64,64,re=>{re.fillStyle="#e46b8a",re.font="bold 52px sans-serif",re.textAlign="center",re.textBaseline="middle",re.fillText("?",32,36)}),ae=new Rt(new Xt(.26,.26),new rn({map:X,transparent:!0}));return ae.position.set(0,.2*S+.12,.33*S+.01),ae.raycast=()=>{},m.add(ae),m}let M=h=>h[Math.floor(r()*h.length)];function N(h,m){let S=h.parts||[],L=S.length,X=ae=>S.filter(re=>re===ae).length;return h.kind==="nazo"?L?L>=5?"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":X("berry")>=2?"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":S.some(ae=>mr[ae])?"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":X("anko")>=2?"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":X("skin")>=1?"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":S.join()==="berry"?"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":["\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",Be(Ss[S[0]])]:"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":h.mode==="skewer"?L>=10?M(["\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427","\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01"]):L>=6?"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":X("berry")===L?"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":X("anko")?"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":new Set(S).size===1&&L>=3?"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":S.join()==="green,white,pink"?"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":M(["\u9019\u914D\u8272\u5F88\u6709\u500B\u6027","\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594"]):L>=10?"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":L>=6?M(["\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09","\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5"]):S[L-1]==="skewer"?"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":X("berry")>=3?"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":L===1?["\u5C31\u2026\u4E00\u9846{0}\uFF1F",Be(Ss[S[0]])]:M(["\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027","\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86",m?"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA"])}function q(h,m){h.sy||(h.sy=cn("div","say",R)),h.sy.textContent=Be(...[].concat(m)),h.sy.classList.remove("on"),h.sy.offsetWidth,h.sy.classList.add("on"),clearTimeout(h.syT),h.syT=setTimeout(()=>h.sy&&h.sy.classList.remove("on"),2800)}function H(h,m,S){h.userData.balls.forEach(L=>{let X=new ze(mr.white).lerp(new ze(14721104),Math.min(1,m)).lerp(new ze(2759186),Math.max(0,m-1.4));S&&X.set(12614190),L.material=L.material.clone(),L.material.color.copy(X),S&&(L.material.emissive=new ze(3807744),L.material.emissiveIntensity=.3)})}function W(h){let m=F.grill.findIndex(X=>X&&Pe(X.o,h));if(m<0&&(m=F.grill.findIndex(X=>X&&X.t>=4&&!X.burnt)),m<0){F.grill.some(Boolean)?we("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"):Vt(Ue.grill,"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86");return}let S=F.grill[m];if(S.burnt){F.grill[m]=null,_t(S.o,Ue.trash.position.clone().add(new O(0,.6,0)),.4,()=>d.remove(S.o)),we("\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(S.t<4){we("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"),Oe(S.o);return}F.grill[m]=null;let L=S.o;_t(L,Ue.sauce.position.clone().add(new O(0,.35,0)),.3,()=>{H(L,1,!0),me(L);let X=()=>{Mn(L,"mitarashi")||setTimeout(X,1500)};setTimeout(X,250)},.5)}function ye(h,m,S){let L=h.userData.surf;L.visible=m>=1,L.material=L.material.clone(),L.material.color.set(m===1?8037194:m>=2?new ze(6261299).lerp(new ze(12179322),S||0):10189392),L.position.y=m===1?.09:.2,L.scale.setScalar(m===1?.74:1),h.userData.foam.children.forEach((X,ae)=>X.visible=m>=2&&ae<(S||0)*26)}function Ie(h){let m=F.tea;if(h==="tea"){if(!m){let S=tn();S.position.copy(Ue.tea.position),S.position.y+=.02,d.add(S),me(S),F.tea={o:S,stage:0,foam:0};return}return m.stage<2?we(m.stage===0?"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":"\u9EDE\u300C\u71B1\u6C34\u300D"):m.foam<1?we("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01"):void 0}if(h==="tin"){if(!m)return Vt(Ue.tin,"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(m.stage>0)return Vt(Ue.tin,"\u7C89\u5DF2\u7D93\u653E\u4E86");m.stage=1,ye(m.o,1),me(m.o);return}if(h==="kettle"){if(!m||m.stage<1)return Vt(Ue.kettle,m?"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(m.stage>1)return Vt(Ue.kettle,"\u6C34\u5DF2\u7D93\u5012\u4E86");m.stage=2,ye(m.o,2,0),me(m.o),we("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01");return}}let fe=null,Ee=null,De=0,He=0;function Qe(h){let m=F.tea;if(!m||m.stage<2||m.foam>=1)return;fe||(fe=k(),d.add(fe)),fe.visible=!0;let S=i.getBoundingClientRect(),L=Ee==null?0:(h-Ee)/S.width;Ee=h;let X=Math.sign(L);if(Math.abs(L)>.002&&(He+=Math.abs(L),X&&X!==De&&(He>.02&&(m.foam=Math.min(1,m.foam+.09),ye(m.o,2,m.foam)),De=X,He=0)),fe.position.copy(m.o.position).add(new O(Math.sin(performance.now()/60)*.12*(He>0?1:.3),.18,0)),m.foam>=1){fe.visible=!1,Ce("\u8D77\u6CE1\u4E86\uFF01",m.o.position.clone().add(new O(0,.8,0)),"ok");let ae=m.o;m.done=!0;let re=()=>{Mn(ae,"matcha")?F.tea&&F.tea.o===ae&&(F.tea=null):setTimeout(re,1500)};setTimeout(re,350)}}function Pe(h,m){for(;m;){if(m===h)return!0;m=m.parent}return!1}function tt(h){return At(h,!1)}function At(h,m){let S=Se[h];if(!S.item)return m?!1:Vt(S.plate,"\u9019\u683C\u662F\u7A7A\u7684");if(!m&&F.cat&&F.cat.slot===h&&F.cat.st==="eat")return Dt();if(m&&F.cat&&F.cat.slot===h&&F.cat.st==="eat")return!1;let L=S.item,X=L.kind,ae=X==="sozo"||X==="nazo";if(m&&ae)return!1;let re=null,Y=-1;F.cust.forEach(Et=>{if(!Et||Et.st!=="wait")return;let yi=Et.want.findIndex((vi,Sr)=>(vi===X||ae&&vi==="omakase")&&!Et.got[Sr]);yi>=0&&(!re||Et.pat<re.pat)&&(re=Et,Y=yi)});let Me=!1;if(!re&&ae&&(F.cust.forEach(Et=>{Et&&Et.st==="wait"&&(!re||Et.pat<re.pat)&&(re=Et)}),Me=!!re),!re)return m?!1:ae?Vt(L.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001"):Vt(L.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}",Be(mo[X]));S.item=null,_t(L.o,re.m.position.clone().add(new O(0,-.1,.4)),.4,()=>d.remove(L.o),.9);let it=re.m.position.clone().add(new O(0,.6,.6));if(Me)return re.pat=Math.min(u,re.pat+16),F.treats++,yn(re,"happy"),re.laugh=1.6,q(re,N(L,!0)),Ce("\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9",it,"ok"),!0;re.got[Y]=1;let et;if(ae){let Et=(L.parts||[]).length;et=Math.min(700,90+Et*35+(Et>=6?120:0))*g,q(re,N(L)),yn(re,"happy"),re.laugh=1.4}else et=Og[X]*g*(L.stale?.5:1)*(1+Math.max(0,re.pat/u-.5)*.4);return ae&&L.stale&&(et*=.5),et=Math.round(et),F.money+=et,Ce(L.stale?X==="matcha"?"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":"+\xA5{0}",it,L.stale?"meh":"money",et),_r(re),re.got.filter(Boolean).length===re.want.length&&(F.served++,F.combo++,re.st="done",setTimeout(()=>Ms(re,!0),ae?1600:0)),!0}let ct={};go.forEach((h,m)=>{if(!a.staff[h.k])return;let S=new Rt(new Xt(.92,2.55),new rn({map:un("../../img/"+h.img+".webp"),transparent:!0,alphaTest:.4}));S.position.set(m?5:-4.85,1.28,-1.75),S.rotation.x=-.12,d.add(S),ct[h.k]={m:S,cd:2+m*3,lv:a.staff[h.k],hop:0,name:h.n}});function ft(h){h.hop=.35}function Ot(h,m){Ce(m,h.m.position.clone().add(new O(h===ct.girl?.9:-.9,1,.5)),"ok")}function Le(h){let m=ct.girl;if(m){if(m.cd-=h,F.cat&&!l.maneki&&F.cat.st!=="run"&&F.cat.t>1.3&&(F.cat.st==="eat"||F.cat.t>2.5))Dt(),Ot(m,"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01"),ft(m);else if(m.cd<=0){m.cd=m.lv>=2?2:3.6;for(let L=0;L<Se.length;L++)if(At(L,!0)){ft(m);break}}}let S=ct.boy;if(S&&(S.cd-=h,S.cd<=0)){S.cd=S.lv>=2?6.5:11;let L=[];F.cust.forEach(re=>{re&&re.st==="wait"&&re.want.forEach((Y,Me)=>{!re.got[Me]&&(Y==="sanshoku"||Y==="mitarashi"||Y==="daifuku")&&L.push(Y)})});let X=Se.filter(re=>re.item).map(re=>re.item.kind),ae=L.find(re=>{let Y=X.indexOf(re);return Y>=0?(X.splice(Y,1),!1):!0});if(ae&&bs()>=0){let re;ae==="daifuku"?re=Zt():(re=wt(ae==="sanshoku"?["pink","white","green"]:["white","white","white"]),ae==="mitarashi"&&H(re,1,!0)),re.position.copy(S.m.position).add(new O(-.5,.1,.7)),d.add(re),Mn(re,ae),Ot(S,"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01"),ft(S)}else S.cd=2}for(let L in ct){let X=ct[L];X.hop>0&&(X.hop=Math.max(0,X.hop-h),X.m.position.y=1.28+Math.sin((.35-X.hop)/.35*Math.PI)*.14)}}let zt=x(256,256,h=>{h.lineWidth=9,h.strokeStyle="#3a2416",h.lineJoin="round";let m=(S,L)=>{h.beginPath(),L(),h.fillStyle=S,h.fill(),h.stroke()};m("#fffaf2",()=>h.ellipse(128,180,72,62,0,0,7)),m("#fffaf2",()=>{h.moveTo(66,70),h.lineTo(80,18),h.lineTo(112,52),h.closePath()}),m("#f0a050",()=>{h.moveTo(190,70),h.lineTo(176,18),h.lineTo(144,52),h.closePath()}),m("#fffaf2",()=>h.ellipse(128,92,70,58,0,0,7)),h.save(),h.beginPath(),h.ellipse(128,92,66,54,0,0,7),h.clip(),h.fillStyle="#f0a050",h.beginPath(),h.ellipse(178,70,40,34,0,0,7),h.fill(),h.fillStyle="#3d3330",h.beginPath(),h.ellipse(78,60,30,22,0,0,7),h.fill(),h.restore(),h.beginPath(),h.ellipse(128,92,70,58,0,0,7),h.stroke(),h.lineWidth=7,h.beginPath(),h.arc(98,98,13,Math.PI*1.1,Math.PI*1.9),h.stroke(),h.beginPath(),h.arc(158,98,13,Math.PI*1.1,Math.PI*1.9),h.stroke(),h.fillStyle="#f29aa8",h.beginPath(),h.ellipse(86,116,11,7,0,0,7),h.ellipse(170,116,11,7,0,0,7),h.fill(),h.lineWidth=5,h.beginPath(),h.moveTo(118,112),h.quadraticCurveTo(123,120,128,112),h.quadraticCurveTo(133,120,138,112),h.stroke(),h.lineWidth=9,h.fillStyle="#3d3330",h.beginPath(),h.moveTo(196,200),h.quadraticCurveTo(250,190,232,130),h.stroke()}),nt=null;if(l.maneki){let h=x(256,320,m=>{m.lineWidth=9,m.strokeStyle="#3a2416",m.lineJoin="round";let S=(L,X)=>{m.beginPath(),X(),m.fillStyle=L,m.fill(),m.stroke()};S("#fffaf2",()=>m.ellipse(128,225,80,82,0,0,7)),S("#fffaf2",()=>m.ellipse(70,92,22,46,-.3,0,7)),S("#fffaf2",()=>{m.moveTo(70,70),m.lineTo(82,16),m.lineTo(112,50),m.closePath()}),S("#fffaf2",()=>{m.moveTo(186,70),m.lineTo(174,16),m.lineTo(144,50),m.closePath()}),S("#fffaf2",()=>m.ellipse(128,98,74,62,0,0,7)),m.lineWidth=7,m.beginPath(),m.arc(100,100,13,Math.PI*1.1,Math.PI*1.9),m.stroke(),m.beginPath(),m.arc(156,100,13,Math.PI*1.1,Math.PI*1.9),m.stroke(),m.fillStyle="#f29aa8",m.beginPath(),m.ellipse(86,120,11,7,0,0,7),m.ellipse(170,120,11,7,0,0,7),m.fill(),m.lineWidth=9,S("#d8343a",()=>{m.rect(70,152,116,16)}),S("#f2c94c",()=>m.arc(128,178,15,0,7)),S("#f2c94c",()=>m.ellipse(165,240,34,44,0,0,7)),m.fillStyle="#3a2416",m.font="bold 26px serif",m.textAlign="center",m.fillText("\u798F",165,250)});nt=new Rt(new Xt(.62,.78),new rn({map:h,transparent:!0,alphaTest:.3})),nt.position.set(4.72,be+.38,1.05),nt.rotation.x=-.3,nt.raycast=()=>{},d.add(nt)}function Xn(){if(nt){let L=new Rt(new Xt(.75,.75),new rn({map:zt,transparent:!0,alphaTest:.3}));L.position.set(5.6,2.18,-.45),L.rotation.x=-.15,L.userData.act="cat",d.add(L),F.cat={m:L,slot:-1,st:"walk",t:0};return}let h=Se.map((L,X)=>L.item?X:-1).filter(L=>L>=0);if(!h.length)return;let m=h[Math.floor(r()*h.length)],S=new Rt(new Xt(.75,.75),new rn({map:zt,transparent:!0,alphaTest:.3}));S.position.set(5.4,2.18,-.45),S.rotation.x=-.15,S.userData.act="cat",d.add(S),F.cat={m:S,slot:m,st:"walk",t:0},we("\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01")}function Dt(){let h=F.cat;if(!h||h.st==="run")return;if(h.slot<0){Ce("\u55B5\uFF5E",h.m.position.clone().add(new O(0,.4,0)));return}let m=Se[h.slot].item;m&&h.st==="eat"&&m.o.scale.setScalar(m.s0||m.o.scale.x),h.st="run",F.shoo++,Ce("\u55B5\uFF01",h.m.position.clone().add(new O(0,.4,0)),"ok")}function Di(h){let m=F.cat;if(m)if(m.t+=h,m.m.position.y=2.18+(m.st==="eat"?Math.abs(Math.sin(m.t*10))*.03:Math.abs(Math.sin(m.t*8))*.06),m.st==="walk"&&m.slot<0)m.m.position.x-=Math.min(1.6*h,m.m.position.x-4.8),m.m.position.x-4.8<.02&&(m.st="greet",m.t=0,Ce("\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09",m.m.position.clone().add(new O(-.3,.5,0))));else if(m.st==="greet")m.m.rotation.z=Math.sin(m.t*6)*.08,m.t>=2.4&&(m.m.rotation.z=0,F.money+=100,F.lucky+=100,Ce("\u9999\u6CB9\u9322 +\xA5{0}",m.m.position.clone().add(new O(0,.5,0)),"money",100),m.st="run");else if(m.st==="walk"){let S=Te[m.slot];if(m.m.position.x-=Math.min(1.6*h,m.m.position.x-S),!Se[m.slot].item){m.st="run";return}if(Math.abs(m.m.position.x-S)<.02){m.st="eat",m.t=0;let L=Se[m.slot].item;L.s0=L.o.scale.x,Ce("\u55B5\u266A",m.m.position.clone().add(new O(0,.4,0)))}}else if(m.st==="eat"){let S=Se[m.slot].item;if(!S){m.st="run";return}S.o.scale.setScalar(S.s0*(1-Math.min(.6,m.t/4*.6))),m.t>=4&&(d.remove(S.o),Se[m.slot].item=null,F.catAte++,we("\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09"),m.st="run")}else m.m.position.x+=5*h,m.m.scale.x=-1,m.m.position.x>6.5&&(d.remove(m.m),F.cat=null)}let Sn=new er,Dn=new Ye;function ot(h){let m=i.getBoundingClientRect();Dn.set((h.clientX-m.left)/m.width*2-1,-(h.clientY-m.top)/m.height*2+1),Sn.setFromCamera(Dn,p);let S=qe.slice();Se.forEach(ae=>ae.item&&S.push(ae.item.o)),F.grill.forEach(ae=>ae&&S.push(ae.o)),F.board&&S.push(F.board.o),F.tea&&S.push(F.tea.o),F.cat&&S.push(F.cat.m);let L=Sn.intersectObjects(S,!0)[0];if(!L)return null;let X=L.object;for(let[ae,re]of Se.entries())if(re.item&&Pe(re.item.o,X))return{act:"case",i:ae};for(let ae of F.grill)if(ae&&Pe(ae.o,X))return{act:"grill",o:X};if(F.cat&&X===F.cat.m)return{act:"cat"};if(F.board&&Pe(F.board.o,X))return{act:"board"};if(F.tea&&Pe(F.tea.o,X))return{act:"tea"};for(;X&&!X.userData.act;)X=X.parent;return X?{act:X.userData.act,o:X,i:X.userData.i}:null}let yt=null;i.addEventListener("pointerdown",h=>{if(!F.started||F.paused||F.over)return;let m=ot(h);if(yt={p:m,x:h.clientX,moved:0},m&&m.act==="tea"&&F.tea&&F.tea.stage>=2&&F.tea.foam<1){Ee=h.clientX,De=0,He=0,yt.whisk=!0;try{i.setPointerCapture(h.pointerId)}catch{}}}),i.addEventListener("pointermove",h=>{yt&&yt.whisk&&Qe(h.clientX)});let dn=h=>{if(!yt)return;let m=yt;if(yt=null,fe&&(fe.visible=!1),m.whisk){Ee=null;return}let S=m.p;S&&vt(S)};i.addEventListener("pointerup",dn),i.addEventListener("pointercancel",()=>{yt=null,fe&&(fe.visible=!1)});function vt(h){switch(h.act){case"skewer":case"skin":case"anko":case"berry":yr(h.act,h.o);break;case"dough":yr(h.o.userData.c,h.o);break;case"cat":Dt();break;case"board":_o();break;case"grill":W(h.o);break;case"sauce":we("\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC");break;case"tea":case"tin":case"kettle":Ie(h.act);break;case"trash":if(F.board){let m=F.board.o,S=F.board.parts.length>=6;F.board=null,S&&we("\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E"),_t(m,Ue.trash.position.clone().add(new O(0,.5,0)),.35,()=>d.remove(m))}else if(F.tea&&!F.tea.done){let m=F.tea.o;F.tea=null,_t(m,Ue.trash.position.clone().add(new O(0,.5,0)),.35,()=>d.remove(m))}else we("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break;case"case":tt(h.i);break}}window.__wg3act=(h,m)=>vt(Object.assign({act:h,o:Ue[h]||(h==="dough"?Ue[m]:null)},h==="dough"?{o:Ue[m]}:{},h==="case"?{i:m}:{})),window.__wg3whisk=h=>Qe(h),window.__wg3pos=(h,m)=>{let S;h==="case"?S=Se[m].plate.getWorldPosition(new O).add(new O(0,.15,0)):h==="grillitem"?S=F.grill[m].o.position.clone():h==="teabowl"?S=F.tea.o.position.clone().add(new O(0,.2,0)):S=Ue[h].position.clone().add(new O(0,h==="board"||h==="tea"?.08:.25,0));let L=i.getBoundingClientRect(),[X,ae]=ue(S);return[X+L.left,ae+L.top]};function Nt(){let h=F.board,m=[];if(h&&h.mode==="skewer"&&(h.parts.length<3?m.push(Ue.pink,Ue.white,Ue.green):m.push(Ue.board)),h&&h.mode==="tower"){let S=h.parts.join();S==="skin"?m.push(Ue.anko):S==="skin,anko"?m.push(Ue.berry):m.push(Ue.board)}return F.tea&&(F.tea.stage===0?m.push(Ue.tin):F.tea.stage===1&&m.push(Ue.kettle)),F.grill.forEach(S=>S&&S.t>=4&&!S.burnt&&m.push(S.o)),F.cat&&m.push(F.cat.m),m}function bn(){let h=F.board;return F.cat&&F.cat.st!=="run"&&F.cat.slot>=0?["\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70"]:F.tea&&F.tea.stage>=2&&F.tea.foam<1?["\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1"]:h&&h.wrap?["\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09",h.wrap]:h&&h.mode==="skewer"?[h.parts.length<3?"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32"]:h&&h.mode==="tower"?[h.parts[0]==="skin"?"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210"]:null}Ae();let Ts=performance.now(),xi=0,Xl=[];function yo(){{let it=document.querySelector(".cback");it&&(Ve.style.left=it.getBoundingClientRect().right+8+"px")}let h=t.clientWidth||innerWidth,m=t.clientHeight||innerHeight;b.setSize(h,m,!1),p.aspect=h/m;let S=window.__wgcam||{need:11.3,min:8,h:.47,z:.85,ly:1.92,lz:1.1},L=S.need/2/Math.tan(bl.degToRad(p.fov)/2)/p.aspect,X=Math.max(S.min,L),ae=S.ly+Math.min(1.1,Math.max(0,2.16-p.aspect)),re=()=>{p.position.set(0,S.h*X,S.z*X+S.lz),p.lookAt(0,ae,S.lz),p.updateProjectionMatrix(),p.updateMatrixWorld()};re();let Y=new O(0,be,3.12),Me=new O;for(let it=0;it<40&&(Me.copy(Y).project(p),!(Me.y>-.9));it++)X*=1.03,re()}addEventListener("resize",yo),yo();function ql(h){let m=Math.min(.05,(h-Ts)/1e3);Ts=h,document.hidden||qh(F.started&&!F.paused&&!F.over?m:0,m),b.render(d,p),requestAnimationFrame(ql)}function qh(h,m){for(let Y=mt.length-1;Y>=0;Y--){let Me=mt[Y];Me.t+=m;let it=Math.min(1,Me.t/Me.dur);Me.fn(it),it>=1&&(mt.splice(Y,1),Me.done&&Me.done())}xi+=m,de.forEach((Y,Me)=>Y.rotation.z=Math.sin(xi*1.3+Me)*.04),Ue.grill.userData.coal.material.emissiveIntensity=.7+Math.sin(xi*5)*.2,Xl.forEach(Y=>{Y.userData.base&&(Y.position.y=Y.userData.base.y)});let S=Nt();if(S.forEach(Y=>{Y.userData.base&&(Y.position.y=Y.userData.base.y+Math.abs(Math.sin(xi*6))*.08)}),Xl=S,G.textContent=(Y=>Y?Be(...Y):"")(bn()),G.style.display=G.textContent?"block":"none",!h){Yl();return}F.t+=h,F.nextCust-=h,F.nextCust<=0&&F.t<xs-10&&(vs(),F.nextCust=Math.max(4.5,9-F.t/30)+r()*3),F.cust.forEach(Y=>{if(!Y)return;Y.anim+=h;let Me=oe[Y.i];if(Y.st==="walk")Y.m.position.x+=Math.min(4*h,Me-Y.m.position.x),Y.m.position.y=1.4+Math.abs(Math.sin(Y.anim*9))*.06,yn(Y,"walk"),Math.abs(Me-Y.m.position.x)<.02&&(Y.st="wait",Y.m.position.y=1.4,yn(Y,"ok"),Y.b.classList.add("on"));else if(Y.st==="wait"){Y.pat-=h;let it=Y.pat/u;Y.laugh>0?Y.laugh-=h:yn(Y,it<.35?"worry":"ok");let et=Y.b.querySelector(".pat i");et&&(et.style.width=Math.max(0,it*100)+"%",et.style.background=it<.35?"#e85a4a":it<.6?"#f0b43a":"#7cc06a"),Y.pat<=0&&(F.angry++,F.combo=0,Ms(Y,!1),Ce("\u6C23\u8D70\u4E86\u2026",Y.m.position.clone().add(new O(0,.8,.5)),"bad"))}else Y.st==="leave"&&Y.face==="walk"&&(Y.m.position.x+=4*h,Y.m.position.y=1.4+Math.abs(Math.sin(Y.anim*9))*.06)}),F.board&&F.board.mode==="tower"&&F.board.o.children.forEach((Y,Me)=>{Y!==F.board.wrapM&&(Y.position.x=Math.sin(xi*2.3)*.0035*Math.pow(Me,1.7),Y.rotation.z=Math.sin(xi*2.3+.4)*.004*Math.pow(Me,1.2))}),F.nextCat-=h,F.nextCat<=0&&!F.cat&&F.t<xs-15&&(Xn(),F.nextCat=38+r()*20),Di(h),Le(h),F.grill.forEach(Y=>{if(!Y)return;Y.t+=h;let Me=Y.t/4;H(Y.o,Me),Y.t>=11&&!Y.burnt&&(Y.burnt=!0,we("\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01")),Y.o.position.y=Li(0).y+(Y.t>=4&&!Y.burnt?Math.abs(Math.sin(xi*6))*.05:0)}),Se.forEach(Y=>{let Me=Y.item;if(!Me)return;Me.age+=h;let it=Me.kind==="matcha"?f:_;!Me.stale&&Me.age>it&&(Me.stale=!0,Me.o.traverse(et=>{et.isMesh&&et.material&&et.material.color&&et.material!==A&&(et.material=et.material.clone(),et.material.color.lerp(new ze(10130054),.35))}),Ce(Me.kind==="matcha"?"\u6DBC\u6389\u4E86":"\u8B8A\u786C\u4E86",Me.o.position.clone().add(new O(0,.5,0)),"meh"))}),F.t>=xs&&!F.over&&!F.cust.some(Y=>Y&&Y.st==="wait")&&Yh(),Yl();let L=Math.max(0,xs-F.t),X=16+Math.min(1,F.t/xs)*8.5,ae=Math.floor(X)%24,re=Math.floor((X-Math.floor(X))*60/5)*5;document.getElementById("wgT").textContent=L>0?Be("\u7B2C {0} \u5929",a.day)+" \u{1F552} "+String(ae).padStart(2,"0")+":"+String(re).padStart(2,"0"):Be("\u{1F3EE} \u6253\u70CA\u4E2D"),document.getElementById("wgM").textContent="\u{1F4B0} \xA5"+F.money.toLocaleString(),document.getElementById("wgS").textContent="\u{1F60A} "+F.served+(F.angry?"\u3000\u{1F620} "+F.angry:"")}function Yl(){let h=i.getBoundingClientRect();F.cust.forEach(m=>{if(!m)return;let[S,L]=ue(m.m.position.clone().add(new O(.78,.55,0)));if(m.b.style.transform=`translate(${S}px,${L}px)`,m.sy){let[X,ae]=ue(m.m.position.clone().add(new O(0,1.5,0)));m.sy.style.transform=`translate(${X}px,${ae}px)`}m.b.style.setProperty("--s",Math.min(1.25,Math.max(.7,h.height/420)))})}function Zl(){let h=[F.falls?Be("\u5012\u584C {0} \u6B21",F.falls):"",F.shoo?Be("\u8D95\u8D70\u8C93 {0} \u6B21",F.shoo):"",F.catAte?Be("\u88AB\u8C93\u5077\u5403 {0} \u500B",F.catAte):"",F.lucky?Be("\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}",F.lucky):""].filter(Boolean).join("\u30FB");return`<div class="card"><h2>\u{1F3EE} ${Be("\u6253\u70CA\u56C9")}</h2>
      ${he("\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>",F.money.toLocaleString(),a.wallet.toLocaleString())}
      ${he("\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D",F.served,F.angry)}
      ${he("\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64",F.made,F.maxTower)}${h?"<p>"+h+"</p>":""}
      <button data-x="shop" class="sub">\u{1F3EA} ${Be("\u5546\u5E97")}</button> <button data-x="again">${Be("\u958B\u4E0B\u4E00\u5929")}</button> <a class="sub" href="../../index.html">${Be("\u56DE\u904A\u6232")}</a></div>`}function Yh(){F.over=!0,a.wallet+=F.money,a.day+=1,a.best.tower=Math.max(a.best.tower,F.maxTower),a.best.money=Math.max(a.best.money,F.money),a.tot.served+=F.served,a.tot.made+=F.made,a.tot.falls+=F.falls,o(),_e.innerHTML=Zl(),_e.style.display="flex"}return requestAnimationFrame(ql),F}function cn(i,e,t){let n=document.createElement(i);return n.className=e,t.appendChild(n),n}function Hg(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Gg(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}return Qh(Vg);})();
