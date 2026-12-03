var Wagashi3D=(()=>{var Lo=Object.defineProperty;var Su=Object.getOwnPropertyDescriptor;var wu=Object.getOwnPropertyNames;var Tu=Object.prototype.hasOwnProperty;var Eu=(i,e)=>{for(var t in e)Lo(i,t,{get:e[t],enumerable:!0})},Au=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of wu(e))!Tu.call(i,s)&&s!==t&&Lo(i,s,{get:()=>e[s],enumerable:!(n=Su(e,s))||n.enumerable});return i};var Ru=i=>Au(Lo({},"__esModule",{value:!0}),i);var v0={};Eu(v0,{L:()=>Xe,LANGS:()=>nc,STAFF:()=>ko,UPG:()=>sc,pickLang:()=>du,start:()=>_0});var Vc=0,ll=1,Wc=2;var _a=1,Ur=2,Is=3,Pi=0,ln=1,Xt=2,Xi=0,Ls=1,cl=2,hl=3,ul=4,jc=5;var qi=100,Xc=101,qc=102,Yc=103,Kc=104,$c=200,Zc=201,Jc=202,Qc=203,dl=204,fl=205,eh=206,th=207,nh=208,ih=209,sh=210,ah=211,rh=212,oh=213,lh=214,rr=0,or=1,lr=2,_s=3,cr=4,hr=5,ur=6,dr=7,xa=0,ch=1,hh=2,ni=0,pl=1,ml=2,gl=3,_l=4,xl=5,yl=6,vl=7;var bl=300,Yi=301,Ds=302,Fr=303,Or=304,fr=1e3,Kn=1001,pr=1002,Zt=1003,uh=1004;var ya=1005;var yn=1006,Br=1007;var mi=1008;var Mn=1009,Ml=1010,Sl=1011,Ns=1012,zr=1013,zn=1014,Hn=1015,Gn=1016,Hr=1017,Gr=1018,Ki=1020,wl=35902,Tl=35899,El=1021,Al=1022,Vn=1023,fi=1026,gi=1027,va=1028,Vr=1029,Ii=1030,Wr=1031;var jr=1033,ba=33776,Ma=33777,Sa=33778,wa=33779,Xr=35840,qr=35841,Yr=35842,Kr=35843,$r=36196,Zr=37492,Jr=37496,Qr=37488,eo=37489,Ta=37490,to=37491,no=37808,io=37809,so=37810,ao=37811,ro=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,xo=36494,yo=36495,vo=36283,bo=36284,Ea=36285,Mo=36286;var Js=2300,mr=2301,ir=2302,el=2303,tl=2400,nl=2401,il=2402;var dh=3200;var Us=0,fh=1,_i="",rn="srgb",Qs="srgb-linear",ea="linear",Pt="srgb";var sr=7680;var ph=519,mh=512,gh=513,_h=514,Rl=515,xh=516,yh=517,Cl=518,kl=519,vh=35044;var Pl="300 es",Ln=2e3,xs=2001;function Cu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=ys("canvas");return i.style.display="block",i}var gc={},vs=null;function Il(...i){let e="THREE."+i.shift();vs?vs("log",e,...i):console.log(e,...i)}function Mh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Mh(i);let e="THREE."+i.shift();if(vs)vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Mh(i);let e="THREE."+i.shift();if(vs)vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ks(...i){let e=i.join(" ");e in gc||(gc[e]=!0,rt(...i))}function Sh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var wh={[rr]:rr,[lr]:ur,[cr]:cr,[_s]:hr,[or]:or,[ur]:lr,[dr]:dr,[hr]:_s},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=1234567,$s=Math.PI/180,bs=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function Pu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Iu(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function Lu(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function Du(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function Nu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ou(i,e){return i+Math.random()*(e-i)}function Bu(i){return i*(.5-Math.random())}function zu(i){i!==void 0&&(_c=i);let e=_c+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hu(i){return i*$s}function Gu(i){return i*bs}function Vu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ju(i,e,t,n,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),f=r((e+n)/2),p=a((e-n)/2),d=r((e-n)/2),m=a((n-e)/2),S=r((n-e)/2);switch(s){case"XYX":i.set(o*f,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*S,l*m,o*c);break;case"YXY":i.set(l*m,o*f,l*S,o*c);break;case"ZYZ":i.set(l*S,l*m,o*f,o*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,e){if(e.constructor===Float32Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Eh(i,e){if(e.constructor===Float32Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ul={DEG2RAD:$s,RAD2DEG:bs,generateUUID:Fs,clamp:yt,euclideanModulo:Ll,mapLinear:Pu,inverseLerp:Iu,lerp:Zs,damp:Lu,pingpong:Du,smoothstep:Nu,smootherstep:Uu,randInt:Fu,randFloat:Ou,randFloatSpread:Bu,seededRandom:zu,degToRad:Hu,radToDeg:Gu,isPowerOfTwo:Vu,ceilPowerOfTwo:Wu,floorPowerOfTwo:Dl,setQuaternionFromProperEuler:ju,normalize:Eh,denormalize:Th},Hl=class Hl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hl.prototype.isVector2=!0;var lt=Hl,Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=a[r+0],m=a[r+1],S=a[r+2],R=a[r+3];if(p!==R||l!==d||c!==m||f!==S){let g=l*d+c*m+f*S+p*R;g<0&&(d=-d,m=-m,S=-S,R=-R,g=-g);let u=1-o;if(g<.9995){let v=Math.acos(g),D=Math.sin(v);u=Math.sin(u*v)/D,o=Math.sin(o*v)/D,l=l*u+d*o,c=c*u+m*o,f=f*u+S*o,p=p*u+R*o}else{l=l*u+d*o,c=c*u+m*o,f=f*u+S*o,p=p*u+R*o;let v=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=v,c*=v,f*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=a[r],d=a[r+1],m=a[r+2],S=a[r+3];return e[t]=o*S+f*p+l*m-c*d,e[t+1]=l*S+f*d+c*p-o*m,e[t+2]=c*S+f*m+o*d-l*p,e[t+3]=f*S-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(a/2),d=l(n/2),m=l(s/2),S=l(a/2);switch(r){case"XYZ":this._x=d*f*p+c*m*S,this._y=c*m*p-d*f*S,this._z=c*f*S+d*m*p,this._w=c*f*p-d*m*S;break;case"YXZ":this._x=d*f*p+c*m*S,this._y=c*m*p-d*f*S,this._z=c*f*S-d*m*p,this._w=c*f*p+d*m*S;break;case"ZXY":this._x=d*f*p-c*m*S,this._y=c*m*p+d*f*S,this._z=c*f*S+d*m*p,this._w=c*f*p-d*m*S;break;case"ZYX":this._x=d*f*p-c*m*S,this._y=c*m*p+d*f*S,this._z=c*f*S-d*m*p,this._w=c*f*p+d*m*S;break;case"YZX":this._x=d*f*p+c*m*S,this._y=c*m*p+d*f*S,this._z=c*f*S-d*m*p,this._w=c*f*p-d*m*S;break;case"XZY":this._x=d*f*p-c*m*S,this._y=c*m*p-d*f*S,this._z=c*f*S+d*m*p,this._w=c*f*p+d*m*S;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(f-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-n*c,this._z=a*f+r*c+n*l-s*o,this._w=r*f-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gl=class Gl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),f=2*(o*t-a*s),p=2*(a*n-r*t);return this.x=t+l*c+r*p-o*f,this.y=n+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gl.prototype.isVector3=!0;var j=Gl,Do=new j,xc=new Jn,Vl=class Vl{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],m=n[5],S=n[8],R=s[0],g=s[3],u=s[6],v=s[1],D=s[4],A=s[7],k=s[2],N=s[5],_=s[8];return a[0]=r*R+o*v+l*k,a[3]=r*g+o*D+l*N,a[6]=r*u+o*A+l*_,a[1]=c*R+f*v+p*k,a[4]=c*g+f*D+p*N,a[7]=c*u+f*A+p*_,a[2]=d*R+m*v+S*k,a[5]=d*g+m*D+S*N,a[8]=d*u+m*A+S*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*r*f-t*o*c-n*a*f+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*r-o*c,d=o*l-f*a,m=c*a-r*l,S=t*p+n*d+s*m;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=p*R,e[1]=(s*c-f*n)*R,e[2]=(o*n-s*r)*R,e[3]=d*R,e[4]=(f*t-s*l)*R,e[5]=(s*a-o*t)*R,e[6]=m*R,e[7]=(n*l-c*t)*R,e[8]=(r*t-n*a)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vl.prototype.isMatrix3=!0;var ht=Vl,No=new ht,yc=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Pt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Pt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:yc,fromXYZ:vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:yc,fromXYZ:vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var vt=Xu();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,gr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=ys("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=di(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Uo(s[r].image)):a.push(Uo(s[r]))}else a=Uo(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?gr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Yu=0,Fo=new j,mn=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,a=yn,r=mi,o=Vn,l=Mn,c=i.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Fs(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=bl;mn.DEFAULT_ANISOTROPY=1;var Wl=class Wl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],m=l[5],S=l[9],R=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-R)<.01&&Math.abs(S-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+R)<.1&&Math.abs(S+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,A=(m+1)/2,k=(u+1)/2,N=(f+d)/4,_=(p+R)/4,E=(S+g)/4;return D>A&&D>k?D<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(D),s=N/n,a=_/n):A>k?A<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),n=N/s,a=E/s):k<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(k),n=_/a,s=E/a),this.set(n,s,a,t),this}let v=Math.sqrt((g-S)*(g-S)+(p-R)*(p-R)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-S)/v,this.y=(p-R)/v,this.z=(d-f)/v,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wl.prototype.isVector4=!0;var Wt=Wl,_r=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new mn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends _r{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nr=class Nr{constructor(e,t,n,s,a,r,o,l,c,f,p,d,m,S,R,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,f,p,d,m,S,R,g)}set(e,t,n,s,a,r,o,l,c,f,p,d,m,S,R,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=m,u[7]=S,u[11]=R,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),a=1/is.setFromMatrixColumn(e,1).length(),r=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let d=r*f,m=r*p,S=o*f,R=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=m+S*c,t[5]=d-R*c,t[9]=-o*l,t[2]=R-d*c,t[6]=S+m*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*f,m=l*p,S=c*f,R=c*p;t[0]=d+R*o,t[4]=S*o-m,t[8]=r*c,t[1]=r*p,t[5]=r*f,t[9]=-o,t[2]=m*o-S,t[6]=R+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*f,m=l*p,S=c*f,R=c*p;t[0]=d-R*o,t[4]=-r*p,t[8]=S+m*o,t[1]=m+S*o,t[5]=r*f,t[9]=R-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*f,m=r*p,S=o*f,R=o*p;t[0]=l*f,t[4]=S*c-m,t[8]=d*c+R,t[1]=l*p,t[5]=R*c+d,t[9]=m*c-S,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,m=r*c,S=o*l,R=o*c;t[0]=l*f,t[4]=R-d*p,t[8]=S*p+m,t[1]=p,t[5]=r*f,t[9]=-o*f,t[2]=-c*f,t[6]=m*p+S,t[10]=d-R*p}else if(e.order==="XZY"){let d=r*l,m=r*c,S=o*l,R=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+R,t[5]=r*f,t[9]=m*p-S,t[2]=S*p-m,t[6]=o*f,t[10]=R*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ku,e,$u)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),yi.crossVectors(n,Tn),yi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),yi.crossVectors(n,Tn)),yi.normalize(),Fa.crossVectors(Tn,yi),s[0]=yi.x,s[4]=Fa.x,s[8]=Tn.x,s[1]=yi.y,s[5]=Fa.y,s[9]=Tn.y,s[2]=yi.z,s[6]=Fa.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],m=n[13],S=n[2],R=n[6],g=n[10],u=n[14],v=n[3],D=n[7],A=n[11],k=n[15],N=s[0],_=s[4],E=s[8],X=s[12],G=s[1],O=s[5],V=s[9],$=s[13],L=s[2],ie=s[6],le=s[10],ne=s[14],ge=s[3],ee=s[7],pe=s[11],xe=s[15];return a[0]=r*N+o*G+l*L+c*ge,a[4]=r*_+o*O+l*ie+c*ee,a[8]=r*E+o*V+l*le+c*pe,a[12]=r*X+o*$+l*ne+c*xe,a[1]=f*N+p*G+d*L+m*ge,a[5]=f*_+p*O+d*ie+m*ee,a[9]=f*E+p*V+d*le+m*pe,a[13]=f*X+p*$+d*ne+m*xe,a[2]=S*N+R*G+g*L+u*ge,a[6]=S*_+R*O+g*ie+u*ee,a[10]=S*E+R*V+g*le+u*pe,a[14]=S*X+R*$+g*ne+u*xe,a[3]=v*N+D*G+A*L+k*ge,a[7]=v*_+D*O+A*ie+k*ee,a[11]=v*E+D*V+A*le+k*pe,a[15]=v*X+D*$+A*ne+k*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],m=e[14],S=e[3],R=e[7],g=e[11],u=e[15],v=l*m-c*d,D=o*m-c*p,A=o*d-l*p,k=r*m-c*f,N=r*d-l*f,_=r*p-o*f;return t*(R*v-g*D+u*A)-n*(S*v-g*k+u*N)+s*(S*D-R*k+u*_)-a*(S*A-R*N+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(r*f-o*c)-n*(a*f-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],m=e[11],S=e[12],R=e[13],g=e[14],u=e[15],v=t*o-n*r,D=t*l-s*r,A=t*c-a*r,k=n*l-s*o,N=n*c-a*o,_=s*c-a*l,E=f*R-p*S,X=f*g-d*S,G=f*u-m*S,O=p*g-d*R,V=p*u-m*R,$=d*u-m*g,L=v*$-D*V+A*O+k*G-N*X+_*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/L;return e[0]=(o*$-l*V+c*O)*ie,e[1]=(s*V-n*$-a*O)*ie,e[2]=(R*_-g*N+u*k)*ie,e[3]=(d*N-p*_-m*k)*ie,e[4]=(l*G-r*$-c*X)*ie,e[5]=(t*$-s*G+a*X)*ie,e[6]=(g*A-S*_-u*D)*ie,e[7]=(f*_-d*A+m*D)*ie,e[8]=(r*V-o*G+c*E)*ie,e[9]=(n*G-t*V-a*E)*ie,e[10]=(S*N-R*A+u*v)*ie,e[11]=(p*A-f*N-m*v)*ie,e[12]=(o*X-r*O-l*E)*ie,e[13]=(t*O-n*X+s*E)*ie,e[14]=(R*D-S*k-g*v)*ie,e[15]=(f*k-p*D+d*v)*ie,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,f=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,f=r+r,p=o+o,d=a*c,m=a*f,S=a*p,R=r*f,g=r*p,u=o*p,v=l*c,D=l*f,A=l*p,k=n.x,N=n.y,_=n.z;return s[0]=(1-(R+u))*k,s[1]=(m+A)*k,s[2]=(S-D)*k,s[3]=0,s[4]=(m-A)*N,s[5]=(1-(d+u))*N,s[6]=(g+v)*N,s[7]=0,s[8]=(S+D)*_,s[9]=(g-v)*_,s[10]=(1-(d+R))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Nn.copy(this);let c=1/r,f=1/o,p=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=p,Nn.elements[9]*=p,Nn.elements[10]*=p,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=Ln,l=!1){let c=this.elements,f=2*a/(t-e),p=2*a/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),S,R;if(l)S=a/(r-a),R=r*a/(r-a);else if(o===Ln)S=-(r+a)/(r-a),R=-2*r*a/(r-a);else if(o===xs)S=-r/(r-a),R=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=S,c[14]=R,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Ln,l=!1){let c=this.elements,f=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),S,R;if(l)S=1/(r-a),R=r/(r-a);else if(o===Ln)S=-2/(r-a),R=-(r+a)/(r-a);else if(o===xs)S=-1/(r-a),R=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=S,c[14]=R,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Nr.prototype.isMatrix4=!0;var Vt=Nr,is=new j,Nn=new Vt,Ku=new j(0,0,0),$u=new j(1,1,1),yi=new j,Fa=new j,Tn=new j,bc=new Vt,Mc=new Jn,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,m),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zu=0,Sc=new j,ss=new Jn,oi=new Vt,Oa=new j,js=new j,Ju=new j,Qu=new Jn,wc=new j(1,0,0),Tc=new j(0,1,0),Ec=new j(0,0,1),Ac={type:"added"},ed={type:"removed"},as={type:"childadded",child:null},Oo={type:"childremoved",child:null},gn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Qn,n=new Jn,s=new j(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ht}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return Sc.copy(e).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(js,Oa,this.up):oi.lookAt(Oa,js,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(oi),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),as.child=e,this.dispatchEvent(as),as.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),f=r(e.images),p=r(e.shapes),d=r(e.skeletons),m=r(e.animations),S=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),S.length>0&&(n.nodes=S)}return n.object=s,n;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new j(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},td={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let R of e.hand.values()){let g=t.getJointPose(R,n),u=this._getHandJoint(c,R);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),m=.02,S=.005;c.inputState.pinching&&d>m+S?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-S&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(td)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Ll(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Bo(r,a,e+1/3),this.g=Bo(r,a,e),this.b=Bo(r,a,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(a){a!==void 0&&parseFloat(a)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return vt.workingToColorSpace(fn.copy(this),e),Math.round(yt(fn.r*255,0,255))*65536+Math.round(yt(fn.g*255,0,255))*256+Math.round(yt(fn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,a=fn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-n)/p+2;break;case a:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=rn){vt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ba);let n=Zs(vi.h,Ba.h,t),s=Zs(vi.s,Ba.s,t),a=Zs(vi.l,Ba.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new et;et.NAMES=Ah;var Ts=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new j,li=new j,zo=new j,ci=new j,rs=new j,os=new j,Rc=new j,Ho=new j,Go=new j,Vo=new j,Wo=new Wt,jo=new Wt,Xo=new Wt,wi=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Un.subVectors(s,t),li.subVectors(n,t),zo.subVectors(e,t);let r=Un.dot(Un),o=Un.dot(li),l=Un.dot(zo),c=li.dot(li),f=li.dot(zo),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let d=1/p,m=(c*l-o*f)*d,S=(r*f-o*l)*d;return a.set(1-m-S,S,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ci.x),l.addScaledVector(r,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Wo.setScalar(0),jo.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(e,t),jo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Wo,a.x),r.addScaledVector(jo,a.y),r.addScaledVector(Xo,a.z),r}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),li.subVectors(e,t),Un.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;rs.subVectors(s,n),os.subVectors(a,n),Ho.subVectors(e,n);let l=rs.dot(Ho),c=os.dot(Ho);if(l<=0&&c<=0)return t.copy(n);Go.subVectors(e,s);let f=rs.dot(Go),p=os.dot(Go);if(f>=0&&p<=f)return t.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),t.copy(n).addScaledVector(rs,r);Vo.subVectors(e,a);let m=rs.dot(Vo),S=os.dot(Vo);if(S>=0&&m<=S)return t.copy(a);let R=m*c-l*S;if(R<=0&&c>=0&&S<=0)return o=c/(c-S),t.copy(n).addScaledVector(os,o);let g=f*S-m*p;if(g<=0&&p-f>=0&&m-S>=0)return Rc.subVectors(a,s),o=(p-f)/(p-f+(m-S)),t.copy(s).addScaledVector(Rc,o);let u=1/(g+R+d);return r=R*u,o=d*u,t.copy(n).addScaledVector(rs,r).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Fn):Fn.fromBufferAttribute(a,r),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Ha.subVectors(this.max,Xs),ls.subVectors(e.a,Xs),cs.subVectors(e.b,Xs),hs.subVectors(e.c,Xs),bi.subVectors(cs,ls),Mi.subVectors(hs,cs),Bi.subVectors(ls,hs);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return!qo(t,ls,cs,hs,Ha)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,ls,cs,hs,Ha))?!1:(Ga.crossVectors(bi,Mi),t=[Ga.x,Ga.y,Ga.z],qo(t,ls,cs,hs,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new j,new j,new j,new j,new j,new j,new j,new j],Fn=new j,za=new Bn,ls=new j,cs=new j,hs=new j,bi=new j,Mi=new j,Bi=new j,Xs=new j,Ha=new j,Ga=new j,zi=new j;function qo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){zi.fromArray(i,a);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),f=n.dot(zi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var $t=new j,Va=new lt,nd=0,$n=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eh(e,this.array)}};var na=class extends $n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends $n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends $n{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=new Bn,qs=new j,Yo=new j,Es=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Yo)),this.expandByPoint(qs.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,In=new Vt,Ko=new gn,us=new j,En=new Bn,Ys=new Bn,sn=new j,An=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ht().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];En.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(En.min,Ys.min),En.expandByPoint(sn),sn.addVectors(En.max,Ys.max),En.expandByPoint(sn)):(En.expandByPoint(Ys.min),En.expandByPoint(Ys.max))}En.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)sn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)sn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),sn.add(us)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new $n(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new j,l[X]=new j;let f=new j,p=new j,d=new j,m=new lt,S=new lt,R=new lt,g=new j,u=new j;function v(X,G,O){c[X]=c[G]=c[O]=1,f.fromBufferAttribute(n,X),p.fromBufferAttribute(n,G),d.fromBufferAttribute(n,O),m.fromBufferAttribute(a,X),S.fromBufferAttribute(a,G),R.fromBufferAttribute(a,O),p.sub(f),d.sub(f),S.sub(m),R.sub(m);let V=1/(S.x*R.y-R.x*S.y);isFinite(V)&&(g.copy(p).multiplyScalar(R.y).addScaledVector(d,-S.y).multiplyScalar(V),u.copy(d).multiplyScalar(S.x).addScaledVector(p,-R.x).multiplyScalar(V),o[X].add(g),o[G].add(g),o[O].add(g),l[X].add(u),l[G].add(u),l[O].add(u))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let X=0,G=D.length;X<G;++X){let O=D[X],V=O.start,$=O.count;for(let L=V,ie=V+$;L<ie;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let A=new j,k=new j,N=new j,_=new j;function E(X){N.fromBufferAttribute(s,X),_.copy(N);let G=o[X];A.copy(G),A.sub(N.multiplyScalar(N.dot(G))).normalize(),k.crossVectors(_,G);let V=k.dot(l[X])<0?-1:1;r.setXYZW(X,A.x,A.y,A.z,V)}for(let X=0,G=n.count;X<G;++X)c[X]&&E(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new j,a=new j,r=new j,o=new j,l=new j,c=new j,f=new j,p=new j;if(e)for(let d=0,m=e.count;d<m;d+=3){let S=e.getX(d+0),R=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,R),r.fromBufferAttribute(t,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),m=0,S=0;for(let R=0,g=l.length;R<g;R++){o.isInterleavedBufferAttribute?m=l[R]*o.data.stride+o.offset:m=l[R]*f;for(let u=0;u<f;u++)d[S++]=c[m++]}return new $n(d,f,p)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let a=e.morphAttributes;for(let c in a){let f=[],p=a[c];for(let d=0,m=p.length;d<m;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=new j,ad=new j,rd=new ht,On=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$o.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($o),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),s=this.coplanarPoint($o).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,ei=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Ls,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=new j,Zo=new j,Wa=new j,ja=new j,sa=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zo.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(Zo);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Wa),o=ja.dot(this.direction),l=-ja.dot(Wa),c=ja.lengthSq(),f=Math.abs(1-r*r),p,d,m,S;if(f>0)if(p=r*l-o,d=r*o-l,S=a*f,p>=0)if(d>=-S)if(d<=S){let R=1/f;p*=R,d*=R,m=p*(p+r*d+2*o)+d*(r*p+d+2*l)+c}else d=a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;else d=-a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-S?(p=Math.max(0,-(-r*a+o)),d=p>0?-a:Math.min(Math.max(-a,-l),a),m=-p*p+d*(d+2*l)+c):d<=S?(p=0,d=Math.min(Math.max(-a,-l),a),m=d*(d+2*l)+c):(p=Math.max(0,-(r*a+o)),d=p>0?a:Math.min(Math.max(-a,-l),a),m=-p*p+d*(d+2*l)+c);else d=r>0?-a:a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Zo).addScaledVector(Wa,d),m}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(a=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(a=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-r.x,d=e.y-r.y,m=e.z-r.z,S=t.x-r.x,R=t.y-r.y,g=t.z-r.z,u=n.x-r.x,v=n.y-r.y,D=n.z-r.z,A=Math.abs(l),k=Math.abs(c),N=Math.abs(f),_,E,X,G,O,V,$,L,ie,le,ne,ge;if(A>=k&&A>=N?(X=l,V=p,ie=S,ge=u,l>=0?(_=c,E=f,G=d,O=m,$=R,L=g,le=v,ne=D):(_=f,E=c,G=m,O=d,$=g,L=R,le=D,ne=v)):k>=N?(X=c,V=d,ie=R,ge=v,c>=0?(_=f,E=l,G=m,O=p,$=g,L=S,le=D,ne=u):(_=l,E=f,G=p,O=m,$=S,L=g,le=u,ne=D)):(X=f,V=m,ie=g,ge=D,f>=0?(_=l,E=c,G=p,O=d,$=S,L=R,le=u,ne=v):(_=c,E=l,G=d,O=p,$=R,L=S,le=v,ne=u)),X===0)return null;let ee=_/X,pe=E/X,xe=1/X,Ge=G-ee*V,it=O-pe*V,de=$-ee*ie,Ne=L-pe*ie,ze=le-ee*ge,nt=ne-pe*ge,we=ze*Ne-nt*de,st=Ge*nt-it*ze,Lt=de*it-Ne*Ge;if(s){if(we<0||st<0||Lt<0)return null}else if((we<0||st<0||Lt<0)&&(we>0||st>0||Lt>0))return null;let tt=we+st+Lt;if(tt===0)return null;let St=xe*(we*V+st*ie+Lt*ge);return(tt>0?St<0:St>0)?null:this.at(St/tt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cc=new Vt,Hi=new sa,Xa=new Es,kc=new j,qa=new j,Ya=new j,Ka=new j,Jo=new j,$a=new j,Pc=new j,Za=new j,Ot=class extends gn{constructor(e=new An,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){$a.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(Jo.fromBufferAttribute(p,e),r?$a.addScaledVector(Jo,f):$a.addScaledVector(Jo.sub(t),f))}t.add($a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(a),Hi.copy(e.ray).recast(e.near),!(Xa.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Xa,kc)===null||Hi.origin.distanceToSquared(kc)>(e.far-e.near)**2))&&(Cc.copy(a).invert(),Hi.copy(e.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,d=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let S=0,R=d.length;S<R;S++){let g=d[S],u=r[g.materialIndex],v=Math.max(g.start,m.start),D=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let A=v,k=D;A<k;A+=3){let N=o.getX(A),_=o.getX(A+1),E=o.getX(A+2);s=Ja(this,u,e,n,c,f,p,N,_,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let S=Math.max(0,m.start),R=Math.min(o.count,m.start+m.count);for(let g=S,u=R;g<u;g+=3){let v=o.getX(g),D=o.getX(g+1),A=o.getX(g+2);s=Ja(this,r,e,n,c,f,p,v,D,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let S=0,R=d.length;S<R;S++){let g=d[S],u=r[g.materialIndex],v=Math.max(g.start,m.start),D=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let A=v,k=D;A<k;A+=3){let N=A,_=A+1,E=A+2;s=Ja(this,u,e,n,c,f,p,N,_,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let S=Math.max(0,m.start),R=Math.min(l.count,m.start+m.count);for(let g=S,u=R;g<u;g+=3){let v=g,D=g+1,A=g+2;s=Ja(this,r,e,n,c,f,p,v,D,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ld(i,e,t,n,s,a,r,o){let l;if(e.side===ln?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Pi,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:i}}function Ja(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,qa),i.getVertexPosition(l,Ya),i.getVertexPosition(c,Ka);let f=ld(i,e,t,n,qa,Ya,Ka,Pc);if(f){let p=new j;wi.getBarycoord(Pc,qa,Ya,Ka,p),s&&(f.uv=wi.getInterpolatedAttribute(s,o,l,c,p,new lt)),a&&(f.uv1=wi.getInterpolatedAttribute(a,o,l,c,p,new lt)),r&&(f.normal=wi.getInterpolatedAttribute(r,o,l,c,p,new j),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new j,materialIndex:0};wi.getNormal(qa,Ya,Ka,d.normal),f.face=d,f.barycoord=p}return f}var As=class extends mn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=Zt,f=Zt,p,d){super(null,r,o,l,c,f,s,a,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=new Es,cd=new lt(.5,.5),Qa=new j,Ti=class{constructor(e=new On,t=new On,n=new On,s=new On,a=new On,r=new On){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],d=a[6],m=a[7],S=a[8],R=a[9],g=a[10],u=a[11],v=a[12],D=a[13],A=a[14],k=a[15];if(s[0].setComponents(c-r,m-f,u-S,k-v).normalize(),s[1].setComponents(c+r,m+f,u+S,k+v).normalize(),s[2].setComponents(c+o,m+p,u+R,k+D).normalize(),s[3].setComponents(c-o,m-p,u-R,k-D).normalize(),n)s[4].setComponents(l,d,g,A).normalize(),s[5].setComponents(c-l,m-d,u-g,k-A).normalize();else if(s[4].setComponents(c-l,m-d,u-g,k-A).normalize(),t===Ln)s[5].setComponents(c+l,m+d,u+g,k+A).normalize();else if(t===xs)s[5].setComponents(l,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=cd.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new Vt,yr=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Ic.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(Ic,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ti),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends mn{constructor(e=[],t=Yi,n,s,a,r,o,l,c,f){super(e,t,n,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends mn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends mn{constructor(e,t,n=zn,s,a,r,o=Zt,l=Zt,c,f=fi,p=1){if(f!==fi&&f!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,a,r,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends pi{constructor(e,t=zn,n=Yi,s,a,r=Zt,o=Zt,l,c=fi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class i extends An{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],d=0,m=0;S("z","y","x",-1,-1,n,t,e,r,a,0),S("z","y","x",1,-1,n,t,-e,r,a,1),S("x","z","y",1,1,e,n,t,s,r,2),S("x","z","y",1,-1,e,n,-t,s,r,3),S("x","y","z",1,-1,e,t,n,s,a,4),S("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function S(R,g,u,v,D,A,k,N,_,E,X){let G=A/_,O=k/E,V=A/2,$=k/2,L=N/2,ie=_+1,le=E+1,ne=0,ge=0,ee=new j;for(let pe=0;pe<le;pe++){let xe=pe*O-$;for(let Ge=0;Ge<ie;Ge++){let it=Ge*G-V;ee[R]=it*v,ee[g]=xe*D,ee[u]=L,c.push(ee.x,ee.y,ee.z),ee[R]=0,ee[g]=0,ee[u]=N>0?1:-1,f.push(ee.x,ee.y,ee.z),p.push(Ge/_),p.push(1-pe/E),ne+=1}}for(let pe=0;pe<E;pe++)for(let xe=0;xe<_;xe++){let Ge=d+xe+ie*pe,it=d+xe+ie*(pe+1),de=d+(xe+1)+ie*(pe+1),Ne=d+(xe+1)+ie*pe;l.push(Ge,it,Ne),l.push(it,de,Ne),ge+=6}o.addGroup(m,ge,X),m+=ge,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vi=class i extends An{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new j,f=new lt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(r[d]/e+1)/2,f.y=(r[d+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class i extends An{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],d=[],m=[],S=0,R=[],g=n/2,u=0;v(),r===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(m,2));function v(){let A=new j,k=new j,N=0,_=(t-e)/n;for(let E=0;E<=a;E++){let X=[],G=E/a,O=G*(t-e)+e;for(let V=0;V<=s;V++){let $=V/s,L=$*l+o,ie=Math.sin(L),le=Math.cos(L);k.x=O*ie,k.y=-G*n+g,k.z=O*le,p.push(k.x,k.y,k.z),A.set(ie,_,le).normalize(),d.push(A.x,A.y,A.z),m.push($,1-G),X.push(S++)}R.push(X)}for(let E=0;E<s;E++)for(let X=0;X<a;X++){let G=R[X][E],O=R[X+1][E],V=R[X+1][E+1],$=R[X][E+1];(e>0||X!==0)&&(f.push(G,O,$),N+=3),(t>0||X!==a-1)&&(f.push(O,V,$),N+=3)}c.addGroup(u,N,0),u+=N}function D(A){let k=S,N=new lt,_=new j,E=0,X=A===!0?e:t,G=A===!0?1:-1;for(let V=1;V<=s;V++)p.push(0,g*G,0),d.push(0,G,0),m.push(.5,.5),S++;let O=S;for(let V=0;V<=s;V++){let L=V/s*l+o,ie=Math.cos(L),le=Math.sin(L);_.x=X*le,_.y=g*G,_.z=X*ie,p.push(_.x,_.y,_.z),d.push(0,G,0),N.x=ie*.5+.5,N.y=le*.5*G+.5,m.push(N.x,N.y),S++}for(let V=0;V<s;V++){let $=k+V,L=O+V;A===!0?f.push(L,L+1,$):f.push(L+1,L,$),E+=3}c.addGroup(u,E,A===!0?1:2),u+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class i extends It{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ei=class i extends An{constructor(e=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],f=1/t,p=new j,d=new lt,m=new j,S=new j,R=new j,g=0,u=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,m.x=u*1,m.y=-g,m.z=u*0,R.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:R.normalize(),l.push(R.x,R.y,R.z);break;default:g=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,m.x=u*1,m.y=-g,m.z=u*0,S.copy(m),m.x+=R.x,m.y+=R.y,m.z+=R.z,m.normalize(),l.push(m.x,m.y,m.z),R.copy(S)}for(let v=0;v<=t;v++){let D=n+v*f*s,A=Math.sin(D),k=Math.cos(D);for(let N=0;N<=e.length-1;N++){p.x=e[N].x*A,p.y=e[N].y,p.z=e[N].x*k,r.push(p.x,p.y,p.z),d.x=v/t,d.y=N/(e.length-1),o.push(d.x,d.y);let _=l[3*N+0]*A,E=l[3*N+1],X=l[3*N+0]*k;c.push(_,E,X)}}for(let v=0;v<t;v++)for(let D=0;D<e.length-1;D++){let A=D+v*e.length,k=A,N=A+e.length,_=A+e.length+1,E=A+1;a.push(k,N,E),a.push(_,E,N)}this.setIndex(a),this.setAttribute("position",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var on=class i extends An{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=e/o,d=t/l,m=[],S=[],R=[],g=[];for(let u=0;u<f;u++){let v=u*d-r;for(let D=0;D<c;D++){let A=D*p-a;S.push(A,-v,0),R.push(0,0,1),g.push(D/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let D=v+c*u,A=v+c*(u+1),k=v+1+c*(u+1),N=v+1+c*u;m.push(D,A,N),m.push(A,k,N)}this.setIndex(m),this.setAttribute("position",new Ft(S,3)),this.setAttribute("normal",new Ft(R,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yt=class i extends An{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new j,d=new j,m=[],S=[],R=[],g=[];for(let u=0;u<=n;u++){let v=[],D=u/n,A=r+D*o,k=e*Math.cos(A),N=Math.sqrt(e*e-k*k),_=0;u===0&&r===0?_=.5/t:u===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let X=E/t,G=s+X*a;p.x=-N*Math.cos(G),p.y=k,p.z=N*Math.sin(G),S.push(p.x,p.y,p.z),d.copy(p).normalize(),R.push(d.x,d.y,d.z),g.push(X+_,1-D),v.push(c++)}f.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let D=f[u][v+1],A=f[u][v],k=f[u+1][v],N=f[u+1][v+1];(u!==0||r>0)&&m.push(D,A,N),(u!==n-1||l<Math.PI)&&m.push(A,k,N)}this.setIndex(m),this.setAttribute("position",new Ft(S,3)),this.setAttribute("normal",new Ft(R,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ca=class i extends An{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new j,m=new j,S=new j;for(let R=0;R<=n;R++){let g=r+R/n*o;for(let u=0;u<=s;u++){let v=u/s*a;m.x=(e+t*Math.cos(g))*Math.cos(v),m.y=(e+t*Math.cos(g))*Math.sin(v),m.z=t*Math.sin(g),c.push(m.x,m.y,m.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),S.subVectors(m,d).normalize(),f.push(S.x,S.y,S.z),p.push(u/s),p.push(R/n)}}for(let R=1;R<=n;R++)for(let g=1;g<=s;g++){let u=(s+1)*R+g-1,v=(s+1)*(R-1)+g-1,D=(s+1)*(R-1)+g,A=(s+1)*R+g;l.push(u,v,A),l.push(v,D,A)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $i(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lc(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=$i(i[t]);for(let s in n)e[s]=n[s]}return e}function Lc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Rh={clone:$i,merge:xn},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vr=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ha=class extends ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new et(16777215),this.specular=new et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ai=class extends ei{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new et(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ji=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},br=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mr=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function er(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tl,endingEnd:tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case nl:a=e,o=2*t-n;break;case il:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:r=e,l=2*n-t;break;case il:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,S=(n-t)/(s-t),R=S*S,g=R*S,u=-d*g+2*d*R-d*S,v=(1+d)*g+(-1.5-2*d)*R+(-.5+d)*S+1,D=(-1-m)*g+(1.5+m)*R+.5*S,A=m*g-m*R;for(let k=0;k!==o;++k)a[k]=u*r[f+k]+v*r[c+k]+D*r[l+k]+A*r[p+k];return a}},wr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),p=1-f;for(let d=0;d!==o;++d)a[d]=r[c+d]*p+r[l+d]*f;return a}},Tr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Er=class extends Ri{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let S=(n-t)/(s-t),R=1-S;for(let g=0;g!==o;++g)a[g]=r[c+g]*R+r[l+g]*S;return a}let d=o*2,m=e-1;for(let S=0;S!==o;++S){let R=r[c+S],g=r[l+S],u=m*d+S*2,v=p[u],D=p[u+1],A=e*d+S*2,k=f[A],N=f[A+1],_=pd(n,t,v,k,s);a[S]=Ch(_,R,D,N,g)}return a}};function Ch(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function fd(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function pd(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=Ch(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fd(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),er(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Er(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case ir:t=this.InterpolantFactoryMethodSmooth;break;case el:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ir;case this.InterpolantFactoryMethodBezier:return el}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;er(this.settings)&&(Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;er(this.settings)&&(Nc(this.settings.inTangents,e),Nc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){ct("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&ku(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ir,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,m=p+n;for(let S=0;S!==n;++S){let R=t[p+S];if(R!==t[d+S]||R!==t[m+S]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,d=r*n;for(let m=0;m!==n;++m)t[d+m]=t[p+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,er(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=mr;var Ci=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Js;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Ar.prototype.ValueTypeName="color";var Rr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Rr.prototype.ValueTypeName="number";var Cr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Jn.slerpFlat(a,0,r,c-o,r,c,l);return a}},ua=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cr(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Rn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Js;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};kr.prototype.ValueTypeName="vector";var ar={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Uc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Uc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Uc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pr=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],S=c[p+1];if(m.global&&(m.lastIndex=0),m.test(f))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kh=new Pr,Rs=class{constructor(e){this.manager=e!==void 0?e:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=new WeakMap,Ir=class extends Rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=ar.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let p=fs.get(r);p===void 0&&(p=[],fs.set(r,p)),p.push({onLoad:t,onError:s})}return r}let o=ys("img");function l(){f(),t&&t(this);let p=fs.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onLoad&&m.onLoad(this)}fs.delete(this),a.manager.itemEnd(e)}function c(p){f(),s&&s(p),ar.remove(`image:${e}`);let d=fs.get(this)||[];for(let m=0;m<d.length;m++){let S=d[m];S.onError&&S.onError(p)}fs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ar.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var da=class extends Rs{constructor(e){super(e)}load(e,t,n,s){let a=new mn,r=new Ir(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}},fa=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cs=class extends fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qo=new Vt,Fc=new j,Oc=new j,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qo,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tr=new j,nr=new Jn,Yn=new j,pa=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tr,nr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tr,nr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new j,Bc=new lt,zc=new lt,pn=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,zc),t.subVectors(zc,Bc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ma=class extends pa{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sl=class extends Lr{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new sl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,ms=1,Ps=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ps,ms,e,t);s.layers=this.layers,this.add(s);let a=new pn(ps,ms,e,t);a.layers=this.layers,this.add(a);let r=new pn(ps,ms,e,t);r.layers=this.layers,this.add(r);let o=new pn(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new pn(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new pn(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,m),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Dr=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ol="\\[\\]\\.:\\/",md=new RegExp("["+Ol+"]","g"),Bl="[^"+Ol+"]",gd="[^"+Ol.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",Bl),xd=/(WCOD+)?/.source.replace("WCOD",gd),yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),bd=new RegExp("^"+_d+xd+yd+vd+"$"),Md=["material","materials","bones","map"],al=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(md,"")}static parseTrackName(e){let t=bd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Md.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=al;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M0=new Float32Array(1);var Hc=new Vt,ga=class{constructor(e,t,n=0,s=1/0){this.ray=new sa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,n=[]){return rl(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)rl(e[s],this,n,t);return n.sort(Gc),n}};function Gc(i,e){return i.distance-e.distance}function rl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let a=i.children;for(let r=0,o=a.length;r<o;r++)rl(a[r],e,t,!0)}}var jl=class jl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};jl.prototype.isMatrix2=!0;var ol=jl;function zl(i,e,t,n){let s=Sd(n);switch(t){case El:return i*e;case va:return i*e/s.components*s.byteLength;case Vr:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case Wr:return i*e*2/s.components*s.byteLength;case Al:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case jr:return i*e*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qr:case Kr:return Math.max(i,16)*Math.max(e,8)/4;case Xr:case Yr:return Math.max(i,8)*Math.max(e,8)/2;case $r:case Zr:case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Ta:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case xo:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sd(i){switch(i){case Mn:case Ml:return{byteLength:1,components:1};case Ns:case Sl:case Gn:return{byteLength:2,components:1};case Hr:case Gr:return{byteLength:2,components:4};case zn:case zr:case Hn:return{byteLength:4,components:1};case wl:case Tl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jh(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Td(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let f=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,f);else{p.sort((m,S)=>m.start-S.start);let d=0;for(let m=1;m<p.length;m++){let S=p[d],R=p[m];R.start<=S.start+S.count+1?S.count=Math.max(S.count,R.start+R.count-S.start):(++d,p[d]=R)}p.length=d+1;for(let m=0,S=p.length;m<S;m++){let R=p[m];i.bufferSubData(c,R.start*f.BYTES_PER_ELEMENT,f,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,wf=`uniform sampler2D dfgLUT;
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
}`,Tf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ap=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform float backgroundBlurriness;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Dp=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,em=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Ed,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:kd,alphatest_pars_fragment:Pd,aomap_fragment:Id,aomap_pars_fragment:Ld,batching_pars_vertex:Dd,batching_vertex:Nd,begin_vertex:Ud,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Wd,color_fragment:jd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:Kd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:ef,colorspace_fragment:tf,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:af,envmap_pars_fragment:rf,envmap_pars_vertex:of,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:_f,lights_toon_fragment:yf,lights_toon_pars_fragment:vf,lights_phong_fragment:bf,lights_phong_pars_fragment:Mf,lights_physical_fragment:Sf,lights_physical_pars_fragment:wf,lights_fragment_begin:Tf,lights_fragment_maps:Ef,lights_fragment_end:Af,lightprobes_pars_fragment:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:If,map_fragment:Lf,map_pars_fragment:Df,map_particle_fragment:Nf,map_particle_pars_fragment:Uf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:zf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Vf,normal_fragment_begin:Wf,normal_fragment_maps:jf,normal_pars_fragment:Xf,normal_pars_vertex:qf,normal_vertex:Yf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Qf,opaque_fragment:ep,packing:tp,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:ap,roughnessmap_fragment:rp,roughnessmap_pars_fragment:op,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:cp,shadowmap_vertex:hp,shadowmask_pars_fragment:up,skinbase_vertex:dp,skinning_pars_vertex:fp,skinning_vertex:pp,skinnormal_vertex:mp,specularmap_fragment:gp,specularmap_pars_fragment:_p,tonemapping_fragment:xp,tonemapping_pars_fragment:yp,transmission_fragment:vp,transmission_pars_fragment:bp,uv_pars_fragment:Mp,uv_pars_vertex:Sp,uv_vertex:wp,worldpos_vertex:Tp,background_vert:Ep,background_frag:Ap,backgroundCube_vert:Rp,backgroundCube_frag:Cp,cube_vert:kp,cube_frag:Pp,depth_vert:Ip,depth_frag:Lp,distance_vert:Dp,distance_frag:Np,equirect_vert:Up,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:zp,meshbasic_frag:Hp,meshlambert_vert:Gp,meshlambert_frag:Vp,meshmatcap_vert:Wp,meshmatcap_frag:jp,meshnormal_vert:Xp,meshnormal_frag:qp,meshphong_vert:Yp,meshphong_frag:Kp,meshphysical_vert:$p,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Qp,points_vert:em,points_frag:tm,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:am},Be={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},si={basic:{uniforms:xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:xn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:xn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new et(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:xn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:xn([Be.points,Be.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:xn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:xn([Be.common,Be.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:xn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:xn([Be.sprite,Be.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:xn([Be.common,Be.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:xn([Be.lights,Be.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};si.physical={uniforms:xn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var So={r:0,b:0,g:0},rm=new Vt,Qh=new ht;Qh.set(-1,0,0,0,1,0,0,0,1);function om(i,e,t,n,s,a){let r=new et(0),o=s===!0?0:1,l,c,f=null,p=0,d=null;function m(v){let D=v.isScene===!0?v.background:null;if(D&&D.isTexture){let A=v.backgroundBlurriness>0;D=e.get(D,A)}return D}function S(v){let D=!1,A=m(v);A===null?g(r,o):A&&A.isColor&&(g(A,1),D=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?t.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(v,D){let A=m(D);A&&A.isCubeTexture?(c===void 0&&(c=new Ot(new an(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:$i(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,N,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(D.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qh),c.material.toneMapped=vt.getTransfer(A.colorSpace)!==Pt,(f!==A||p!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,p=A.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ot(new on(2,2),new ti({name:"BackgroundMaterial",uniforms:$i(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=vt.getTransfer(A.colorSpace)!==Pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||p!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,p=A.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,D){v.getRGB(So,Fl(i)),t.buffers.color.setClear(So.r,So.g,So.b,D,a)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,D=1){r.set(v),o=D,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(r,o)},render:S,addToRenderList:R,dispose:u}}function lm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(O,V,$,L,ie){let le=!1,ne=p(O,L,$,V);a!==ne&&(a=ne,c(a.object)),le=m(O,L,$,ie),le&&S(O,L,$,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(le||r)&&(r=!1,A(O,V,$,L),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function p(O,V,$,L){let ie=L.wireframe===!0,le=n[V.id];le===void 0&&(le={},n[V.id]=le);let ne=O.isInstancedMesh===!0?O.id:0,ge=le[ne];ge===void 0&&(ge={},le[ne]=ge);let ee=ge[$.id];ee===void 0&&(ee={},ge[$.id]=ee);let pe=ee[ie];return pe===void 0&&(pe=d(l()),ee[ie]=pe),pe}function d(O){let V=[],$=[],L=[];for(let ie=0;ie<t;ie++)V[ie]=0,$[ie]=0,L[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:$,attributeDivisors:L,object:O,attributes:{},index:null}}function m(O,V,$,L){let ie=a.attributes,le=V.attributes,ne=0,ge=$.getAttributes();for(let ee in ge)if(ge[ee].location>=0){let xe=ie[ee],Ge=le[ee];if(Ge===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(Ge=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(Ge=O.instanceColor)),xe===void 0||xe.attribute!==Ge||Ge&&xe.data!==Ge.data)return!0;ne++}return a.attributesNum!==ne||a.index!==L}function S(O,V,$,L){let ie={},le=V.attributes,ne=0,ge=$.getAttributes();for(let ee in ge)if(ge[ee].location>=0){let xe=le[ee];xe===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor));let Ge={};Ge.attribute=xe,xe&&xe.data&&(Ge.data=xe.data),ie[ee]=Ge,ne++}a.attributes=ie,a.attributesNum=ne,a.index=L}function R(){let O=a.newAttributes;for(let V=0,$=O.length;V<$;V++)O[V]=0}function g(O){u(O,0)}function u(O,V){let $=a.newAttributes,L=a.enabledAttributes,ie=a.attributeDivisors;$[O]=1,L[O]===0&&(i.enableVertexAttribArray(O),L[O]=1),ie[O]!==V&&(i.vertexAttribDivisor(O,V),ie[O]=V)}function v(){let O=a.newAttributes,V=a.enabledAttributes;for(let $=0,L=V.length;$<L;$++)V[$]!==O[$]&&(i.disableVertexAttribArray($),V[$]=0)}function D(O,V,$,L,ie,le,ne){ne===!0?i.vertexAttribIPointer(O,V,$,ie,le):i.vertexAttribPointer(O,V,$,L,ie,le)}function A(O,V,$,L){R();let ie=L.attributes,le=$.getAttributes(),ne=V.defaultAttributeValues;for(let ge in le){let ee=le[ge];if(ee.location>=0){let pe=ie[ge];if(pe===void 0&&(ge==="instanceMatrix"&&O.instanceMatrix&&(pe=O.instanceMatrix),ge==="instanceColor"&&O.instanceColor&&(pe=O.instanceColor)),pe!==void 0){let xe=pe.normalized,Ge=pe.itemSize,it=e.get(pe);if(it===void 0)continue;let de=it.buffer,Ne=it.type,ze=it.bytesPerElement,nt=Ne===i.INT||Ne===i.UNSIGNED_INT||pe.gpuType===zr;if(pe.isInterleavedBufferAttribute){let we=pe.data,st=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Lt=pe.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let tt=0;tt<ee.locationSize;tt++)u(ee.location+tt,we.meshPerAttribute);O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let tt=0;tt<ee.locationSize;tt++)g(ee.location+tt);i.bindBuffer(i.ARRAY_BUFFER,de);for(let tt=0;tt<ee.locationSize;tt++)D(ee.location+tt,Ge/ee.locationSize,Ne,xe,st*ze,(Lt+Ge/ee.locationSize*tt)*ze,nt)}else{if(pe.isInstancedBufferAttribute){for(let we=0;we<ee.locationSize;we++)u(ee.location+we,pe.meshPerAttribute);O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let we=0;we<ee.locationSize;we++)g(ee.location+we);i.bindBuffer(i.ARRAY_BUFFER,de);for(let we=0;we<ee.locationSize;we++)D(ee.location+we,Ge/ee.locationSize,Ne,xe,Ge*ze,Ge/ee.locationSize*we*ze,nt)}}else if(ne!==void 0){let xe=ne[ge];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(ee.location,xe);break;case 3:i.vertexAttrib3fv(ee.location,xe);break;case 4:i.vertexAttrib4fv(ee.location,xe);break;default:i.vertexAttrib1fv(ee.location,xe)}}}}v()}function k(){X();for(let O in n){let V=n[O];for(let $ in V){let L=V[$];for(let ie in L){let le=L[ie];for(let ne in le)f(le[ne].object),delete le[ne];delete L[ie]}}delete n[O]}}function N(O){if(n[O.id]===void 0)return;let V=n[O.id];for(let $ in V){let L=V[$];for(let ie in L){let le=L[ie];for(let ne in le)f(le[ne].object),delete le[ne];delete L[ie]}}delete n[O.id]}function _(O){for(let V in n){let $=n[V];for(let L in $){let ie=$[L];if(ie[O.id]===void 0)continue;let le=ie[O.id];for(let ne in le)f(le[ne].object),delete le[ne];delete ie[O.id]}}}function E(O){for(let V in n){let $=n[V],L=O.isInstancedMesh===!0?O.id:0,ie=$[L];if(ie!==void 0){for(let le in ie){let ne=ie[le];for(let ge in ne)f(ne[ge].object),delete ne[ge];delete ie[le]}delete $[L],Object.keys($).length===0&&delete n[V]}}}function X(){G(),r=!0,a!==s&&(a=s,c(a.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:G,dispose:k,releaseStatesOfGeometry:N,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:R,enableAttribute:g,disableUnusedAttributes:v}}function cm(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function hm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Vn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Hn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(rt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:S,maxTextureSize:R,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:D,maxFragmentUniforms:A,maxSamples:k,samples:N}}function um(i){let e=this,t=null,n=0,s=!1,a=!1,r=new On,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,m){let S=p.clippingPlanes,R=p.clipIntersection,g=p.clipShadows,u=i.get(p);if(!s||S===null||S.length===0||a&&!g)a?f(null):c();else{let v=a?0:n,D=v*4,A=u.clippingState||null;l.value=A,A=f(S,d,D,m);for(let k=0;k!==D;++k)A[k]=t[k];u.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,m,S){let R=p!==null?p.length:0,g=null;if(R!==0){if(g=l.value,S!==!0||g===null){let u=m+R*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let D=0,A=m;D!==R;++D,A+=4)r.copy(p[D]).applyMatrix4(v,o),r.normal.toArray(g,A),g[A+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,g}}var Ca=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),a=new ti({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Xi});a.uniforms.tEquirect.value=t;let r=new Ot(s,a),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=yn),new Ps(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},Ph=256,dm=3,fm=20,eu=256,tu=16,pm=3,mm=new j,gm=new et,To=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Ot(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=mm}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,S=l.autoClearStencil,R=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(e.background=l.getClearColor(gm));let g=new Ps(n,s,f);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=S,e.background=R,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ph,Dl(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===Ds?this._setSize(e.image.length===0?Ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ih(e,!1,!1),n=Math.log2(e)-dm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ih(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yi||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=xm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/tu);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-pm)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(eu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}};function Ih(i,e,t){return new Ca(i,{minFilter:mi,generateMipmaps:e,type:Gn,colorSpace:Qs,depthBuffer:t})}function ka(i,e,t){return new ti({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:ln,blending:Xi,depthTest:!1,depthWrite:!1})}function _m(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eu}u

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
	`)}function xm(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tu}},`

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
	`)}function ym(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function Lh(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dh(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?r(d):a(d)}function a(d){if(d&&d.isTexture){let m=d.mapping;if(m===Fr||m===Or)if(e.has(d)){let S=e.get(d).texture;return o(S,d.mapping)}else{let S=d.image;if(S&&S.height>0){let R=new Ca(S.height);return R.fromEquirectangularTexture(i,d),e.set(d,R),d.addEventListener("dispose",c),o(R.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,S=m===Fr||m===Or,R=m===Yi||m===Ds;if(S||R){let g=t.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new To(i)),g=S?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return S&&v&&v.height>0||R&&v&&l(v)?(n===null&&(n=new To(i)),g=S?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,m){return m===Fr?d.mapping=Yi:m===Or&&(d.mapping=Ds),d}function l(d){let m=0,S=6;for(let R=0;R<S;R++)d[R]!==void 0&&m++;return m===S}function c(d){let m=d.target;m.removeEventListener("dispose",c);let S=e.get(m);S!==void 0&&(e.delete(m),S.dispose())}function f(d){let m=d.target;m.removeEventListener("dispose",f);let S=t.get(m);S!==void 0&&(t.delete(m),S.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function bm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,e,t,n){let s={},a=new WeakMap,r=new FinalizationRegistry(S=>delete s[S]);function o(S){l(S.target)}function l(S){S.index!==null&&e.remove(S.index);for(let g in S.attributes)e.remove(S.attributes[g]);S.removeEventListener("dispose",o),delete s[S.id],r.unregister(S);let R=a.get(S);R&&(e.remove(R),a.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function c(S,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),r.register(R,R.id,R),t.memory.geometries++),R}function f(S){let R=S.attributes;for(let g in R)e.update(R[g],i.ARRAY_BUFFER)}function p(S){let R=S.index,g=S.attributes.position,u=0;if(g===void 0)return;let v=R!==null?R.array.length:g.array.length/3-1,D=g.count>=65535?ia:na,A=new D(Math.ceil(v/3)*6,1),k=A.array;if(R!==null){let _=R.array;u=R.version;for(let E=0,X=0;E<v;E+=3){let G=_[E+0],O=_[E+1],V=_[E+2];k[X++]=G,k[X++]=O,k[X++]=O,k[X++]=V,k[X++]=V,k[X++]=G}}else{u=g.version;for(let _=0,E=0;_<v;_+=3){let X=_+0,G=_+1,O=_+2;k[E++]=X,k[E++]=G,k[E++]=G,k[E++]=O,k[E++]=O,k[E++]=X}}A.version=u;let N=a.get(S);N&&e.remove(N),a.set(S,A)}function d(S){let R=a.get(S);if(R){let g=S.index;g!==null&&R.version<g.version&&p(S)}else p(S);return a.get(S)}function m(){for(let S in s){let R=s[S].deref();R!==void 0&&l(R)}}return{get:c,update:f,getWireframeAttribute:d,dispose:m}}function Sm(i,e,t){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,d){i.drawElements(n,d,a,p*r),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,a,p*r,m),t.update(d,n,m))}function f(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,p,0,m);let R=0;for(let g=0;g<m;g++)R+=d[g];t.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:ct("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,e,t){let n=new WeakMap,s=new Wt;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==p){let X=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",X)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],D=0;m===!0&&(D=1),S===!0&&(D=2),R===!0&&(D=3);let A=o.attributes.position.count*D,k=1;A>e.maxTextureSize&&(k=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let N=new Float32Array(A*k*4*p),_=new ta(N,A,k,p);_.type=Hn,_.needsUpdate=!0;let E=D*4;for(let G=0;G<p;G++){let O=g[G],V=u[G],$=v[G],L=A*k*4*G;for(let ie=0;ie<O.count;ie++){let le=ie*E;m===!0&&(s.fromBufferAttribute(O,ie),N[L+le+0]=s.x,N[L+le+1]=s.y,N[L+le+2]=s.z,N[L+le+3]=0),S===!0&&(s.fromBufferAttribute(V,ie),N[L+le+4]=s.x,N[L+le+5]=s.y,N[L+le+6]=s.z,N[L+le+7]=0),R===!0&&(s.fromBufferAttribute($,ie),N[L+le+8]=s.x,N[L+le+9]=s.y,N[L+le+10]=s.z,N[L+le+11]=$.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new lt(A,k)},n.set(o,d),o.addEventListener("dispose",X)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let R=0;R<c.length;R++)m+=c[R];let S=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Em(i,e,t,n,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,d=e.get(c,p);if(a.get(d)!==f&&(e.update(d),a.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==f&&(m.update(),a.set(m,f))}return d}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}var Am={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[_l]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function Rm(i,e,t,n,s,a){let r=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new An;f.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let p=new vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ot(f,p),m=new ma(-1,1,1,-1,0,1),S=null,R=null,g=!1,u,v=null,D=[],A=!1;this.setSize=function(k,N){r.setSize(k,N),o!==null&&o.setSize(k,N),l!==null&&l.setSize(k,N);for(let _=0;_<D.length;_++){let E=D[_];E.setSize&&E.setSize(k,N)}},this.setEffects=function(k){D=k,A=D.length>0&&D[0].isRenderPass===!0;let N=r.width,_=r.height;D.length>0&&o===null&&(o=new vn(N,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(N,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&D.some(X=>X.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new pi(N,_),a===!0&&(c.format=gi,c.type=Ki)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let X=0;X<D.length;X++){let G=D[X];G.setSize&&G.setSize(N,_),E&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(k,N){if(g||k.toneMapping===ni&&D.length===0)return!1;if(v=N,N!==null){let _=N.width,E=N.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return A===!1&&k.setRenderTarget(r),u=k.toneMapping,k.toneMapping=ni,!0},this.hasRenderPass=function(){return A},this.end=function(k,N){k.toneMapping=u,g=!0;let _=r,E=o;for(let X=0;X<D.length;X++){let G=D[X];G.enabled!==!1&&(G.render(k,E,_,N),G.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(S!==k.outputColorSpace||R!==k.toneMapping){S=k.outputColorSpace,R=k.toneMapping,p.defines={},vt.getTransfer(S)===Pt&&(p.defines.SRGB_TRANSFER="");let X=Am[R];X&&(p.defines[X]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,k.setRenderTarget(v),k.render(d,m),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var nu=new mn,iu=new pi(1,1),su=new oa(1),au=new ta,ru=new xr,ou=new aa,Nh=[],Uh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=Nh[s];if(a===void 0&&(a=new Float32Array(s),Nh[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ao(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),tn(t,n)}}function Dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),tn(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),tn(t,n)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Ro(i){return i.version===0&&(i.compareFunction=kl,i.needsUpdate=!0),i}function Wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ro(iu):a=nu,t.setTexture2D(e||a,s)}function jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ro(su):a=ou,t.setTextureCube(e||a,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||au,s)}function Ym(i){switch(i){case 5126:return Cm;case 35664:return km;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return Hm;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Km(i,e){i.uniform1fv(this.addr,e)}function $m(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Zm(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Jm(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Qm(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function ag(i,e){i.uniform4iv(this.addr,e)}function rg(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function hg(i,e,t){let n=this.cache,s=e.length,a=Ao(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ro(iu):r=nu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function ug(i,e,t){let n=this.cache,s=e.length,a=Ao(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||ru,a[r])}function dg(i,e,t){let n=this.cache,s=e.length,a=Ao(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ro(su):r=ou;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function fg(i,e,t){let n=this.cache,s=e.length,a=Ao(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||au,a[r])}function pg(i){switch(i){case 5126:return Km;case 35664:return $m;case 35665:return Zm;case 35666:return Jm;case 35674:return Qm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return ag;case 5125:return rg;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function zh(i,e){i.seq.push(e),i.map[e.id]=e}function mg(i,e,t){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let a=Xl.exec(n),r=Xl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){zh(t,c===void 0?new Yl(o,i,e):new Kl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new $l(o),zh(t,p)),t=p}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);mg(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Hh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gg=37297,_g=0;function xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Gh=new ht;function yg(i){vt._getMatrix(Gh,vt.workingColorSpace,i);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+xg(i.getShaderSource(e),o)}else return a}function vg(i,e){let t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bg={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[_l]:"ACESFilmic",[yl]:"AgX",[vl]:"Neutral",[xl]:"Custom"};function Mg(i,e){let t=bg[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wo=new j;function Sg(){vt.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Ra(i){return i!==""}function Wh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(Ag,Rg)}function Rg(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zl(t)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Cg,kg)}function kg(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Pg={[_a]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Ig(i){return Pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[Ds]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ng={[xa]:"ENVMAP_BLENDING_MULTIPLY",[ch]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Ig(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Dg(t),p=Ug(t),d=wg(t),m=Tg(a),S=s.createProgram(),R,g,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ra).join(`
`),R.length>0&&(R+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(R=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?_t.tonemapping_pars_fragment:"",t.toneMapping!==ni?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,vg("linearToOutputTexel",t.outputColorSpace),Sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),r=Zl(r),r=Wh(r,t),r=jh(r,t),o=Zl(o),o=Wh(o,t),o=jh(o,t),r=Xh(r),o=Xh(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,R=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=u+R+r,D=u+g+o,A=Hh(s,s.VERTEX_SHADER,v),k=Hh(s,s.FRAGMENT_SHADER,D);s.attachShader(S,A),s.attachShader(S,k),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function N(G){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(S)||"",V=s.getShaderInfoLog(A)||"",$=s.getShaderInfoLog(k)||"",L=O.trim(),ie=V.trim(),le=$.trim(),ne=!0,ge=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,A,k);else{let ee=Vh(s,A,"vertex"),pe=Vh(s,k,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+L+`
`+ee+`
`+pe)}else L!==""?rt("WebGLProgram: Program Info Log:",L):(ie===""||le==="")&&(ge=!1);ge&&(G.diagnostics={runnable:ne,programLog:L,vertexShader:{log:ie,prefix:R},fragmentShader:{log:le,prefix:g}})}s.deleteShader(A),s.deleteShader(k),_=new Os(s,S),E=Eg(s,S)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(S,gg)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_g++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=A,this.fragmentShader=k,this}var Og=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ql(e),t.set(e,n)),n}},Ql=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Bg(i){return i===Ii||i===Ta||i===Ea}function zg(i,e,t,n,s,a){let r=new Ss,o=new Jl,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function S(_,E,X,G,O,V){let $=G.fog,L=O.geometry,ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,le=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ne=e.get(_.envMap||ie,le),ge=d[_.type],ee=n.precision;_.precision!==null&&(ee=n.getMaxPrecision(_.precision),ee!==_.precision&&rt("WebGLProgram.getParameters:",_.precision,"not supported, using",ee,"instead."));let pe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,xe=pe!==void 0?pe.length:0,Ge=0;L.morphAttributes.position!==void 0&&(Ge=1),L.morphAttributes.normal!==void 0&&(Ge=2),L.morphAttributes.color!==void 0&&(Ge=3);let it,de,Ne,ze;if(ge){let ke=si[ge];it=ke.vertexShader,de=ke.fragmentShader}else{it=_.vertexShader,de=_.fragmentShader;let ke=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,ke,ft),Ne=ke.id,ze=ft.id}let nt=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),st=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,tt=!!_.map,St=!!_.matcap,wt=!!ne,dt=wt&&ne.isPMREMTexture===!0,Rt=!!_.aoMap,Ct=!!_.lightMap,qt=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,Oe=!!_.displacementMap,at=!!_.emissiveMap,Bt=!!_.metalnessMap,Nt=!!_.roughnessMap,hn=_.anisotropy>0,W=_.clearcoat>0,Ye=_.diffuseRoughness>0,gt=_.dispersion>0,z=_.retroreflectivity>0,Re=_.iridescence>0,Tt=_.sheen>0,We=_.transmission>0,Je=hn&&!!_.anisotropyMap,I=W&&!!_.clearcoatMap,M=W&&!!_.clearcoatNormalMap,K=W&&!!_.clearcoatRoughnessMap,ye=Ye&&!!_.diffuseRoughnessMap,fe=Re&&!!_.iridescenceMap,Ee=Re&&!!_.iridescenceThicknessMap,Se=Tt&&!!_.sheenColorMap,te=Tt&&!!_.sheenRoughnessMap,ce=!!_.specularMap,Ae=!!_.specularColorMap,F=!!_.specularIntensityMap,he=We&&!!_.transmissionMap,se=We&&!!_.thicknessMap,Me=!!_.gradientMap,ve=!!_.alphaMap,Ce=_.alphaTest>0,$e=!!_.alphaHash,je=!!_.extensions,be=ni;_.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(be=i.toneMapping);let Fe=dt?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,ot={shaderID:ge,shaderType:_.type,shaderName:_.name,vertexShader:it,fragmentShader:de,defines:_.defines,customVertexShaderID:Ne,customFragmentShaderID:ze,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ee,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:st,instancingColor:st&&O.instanceColor!==null,instancingMorph:st&&O.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:St,envMap:wt,envMapMode:wt&&ne.mapping,envMapPMREM:dt,envMapMaxLod:dt?Fe.length-1:null,envMapSize:dt?Fe[0].width:null,aoMap:Rt,lightMap:Ct,bumpMap:qt,normalMap:Te,displacementMap:Oe,emissiveMap:at,normalMapObjectSpace:Te&&_.normalMapType===fh,normalMapTangentSpace:Te&&_.normalMapType===Us,packedNormalMap:Te&&_.normalMapType===Us&&Bg(_.normalMap.format),metalnessMap:Bt,roughnessMap:Nt,anisotropy:hn,anisotropyMap:Je,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:Ye,diffuseRoughnessMap:ye,dispersion:gt,retroreflection:z,iridescence:Re,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:Tt,sheenColorMap:Se,sheenRoughnessMap:te,specularMap:ce,specularColorMap:Ae,specularIntensityMap:F,transmission:We,transmissionMap:he,thicknessMap:se,gradientMap:Me,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:$e,combine:_.combine,mapUv:tt&&m(_.map.channel),aoMapUv:Rt&&m(_.aoMap.channel),lightMapUv:Ct&&m(_.lightMap.channel),bumpMapUv:qt&&m(_.bumpMap.channel),normalMapUv:Te&&m(_.normalMap.channel),displacementMapUv:Oe&&m(_.displacementMap.channel),emissiveMapUv:at&&m(_.emissiveMap.channel),metalnessMapUv:Bt&&m(_.metalnessMap.channel),roughnessMapUv:Nt&&m(_.roughnessMap.channel),anisotropyMapUv:Je&&m(_.anisotropyMap.channel),clearcoatMapUv:I&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(_.sheenRoughnessMap.channel),specularMapUv:ce&&m(_.specularMap.channel),specularColorMapUv:Ae&&m(_.specularColorMap.channel),specularIntensityMapUv:F&&m(_.specularIntensityMap.channel),transmissionMapUv:he&&m(_.transmissionMap.channel),thicknessMapUv:se&&m(_.thicknessMap.channel),alphaMapUv:ve&&m(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Te||hn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(tt||ve),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:we,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ge,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:V.filter(ke=>ke.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:at&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function R(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let X in _.defines)E.push(X),E.push(_.defines[X]);return _.isRawShaderMaterial===!1&&(g(E,_),u(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function u(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function v(_){let E=d[_.type],X;if(E){let G=si[E];X=Rh.clone(G.uniforms)}else X=_.uniforms;return X}function D(_,E){let X=f.get(E);return X!==void 0?++X.usedTimes:(X=new Fg(i,E,_,s),c.push(X),f.set(E,X)),X}function A(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function k(_){o.remove(_)}function N(){o.dispose()}return{getParameters:S,getProgramCacheKey:R,getUniforms:v,acquireProgram:D,releaseProgram:A,releaseShaderCache:k,programs:c,dispose:N}}function Hg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kh(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,S,R,g,u){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:m,material:S,materialVariant:r(d),groupOrder:R,renderOrder:d.renderOrder,z:g,group:u},i[e]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=S,v.materialVariant=r(d),v.groupOrder=R,v.renderOrder=d.renderOrder,v.z=g,v.group=u),e++,v}function l(d,m,S,R,g,u,v){v.reversedDepth===!0&&(g=-g);let D=o(d,m,S,R,g,u);S.transmission>0?n.push(D):S.transparent===!0?s.push(D):t.push(D)}function c(d,m,S,R,g,u){let v=o(d,m,S,R,g,u);S.transmission>0?n.unshift(v):S.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,m){t.length>1&&t.sort(d||Gg),n.length>1&&n.sort(m||Yh),s.length>1&&s.sort(m||Yh)}function p(){for(let d=e,m=i.length;d<m;d++){let S=i[d];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function Vg(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Kh,i.set(n,[r])):s>=a.length?(r=new Kh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new et};break;case"SpotLight":t={position:new j,direction:new j,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xg=0;function qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yg(i){let e=new Wg,t=jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,a=new Vt,r=new Vt;function o(c){let f=0,p=0,d=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let m=0,S=0,R=0,g=0,u=0,v=0,D=0,A=0,k=0,N=0,_=0,E=0,X=0,G=0;c.sort(qg);for(let V=0,$=c.length;V<$;V++){let L=c[V],ie=L.color,le=L.intensity,ne=L.distance,ge=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ii?ge=L.shadow.map.texture:ge=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=ie.r*le,p+=ie.g*le,d+=ie.b*le;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(L.sh.coefficients[ee],le);G++}else if(L.isSunLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let pe=L.shadow,xe=t.get(L);xe.shadowIntensity=pe.intensity,xe.shadowBias=pe.bias,xe.shadowNormalBias=pe.normalBias,xe.shadowRadius=pe.radius,xe.shadowMapSize.copy(pe.mapSize).multiply(pe.getFrameExtents()),n.sunShadow[S]=xe,n.sunShadowMap[S]=ge;let Ge=pe.getViewportCount();for(let it=0;it<Ge;it++)n.sunShadowMatrix[R+it]=pe.getMatrix(it),n.sunShadowCascade[R+it]=pe._cascadeData[it];R+=Ge,S++}n.sun[m]=ee,m++}else if(L.isDirectionalLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let pe=L.shadow,xe=t.get(L);xe.shadowIntensity=pe.intensity,xe.shadowBias=pe.bias,xe.shadowNormalBias=pe.normalBias,xe.shadowRadius=pe.radius,xe.shadowMapSize=pe.mapSize,n.directionalShadow[g]=xe,n.directionalShadowMap[g]=ge,n.directionalShadowMatrix[g]=L.shadow.matrix,k++}n.directional[g]=ee,g++}else if(L.isSpotLight){let ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(ie).multiplyScalar(le),ee.distance=ne,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,n.spot[v]=ee;let pe=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,pe.updateMatrices(L),L.castShadow&&X++),n.spotLightMatrix[v]=pe.matrix,L.castShadow){let xe=t.get(L);xe.shadowIntensity=pe.intensity,xe.shadowBias=pe.bias,xe.shadowNormalBias=pe.normalBias,xe.shadowRadius=pe.radius,xe.shadowMapSize=pe.mapSize,n.spotShadow[v]=xe,n.spotShadowMap[v]=ge,_++}v++}else if(L.isRectAreaLight){let ee=e.get(L);ee.color.copy(ie).multiplyScalar(le),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),n.rectArea[D]=ee,D++}else if(L.isPointLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let pe=L.shadow,xe=t.get(L);xe.shadowIntensity=pe.intensity,xe.shadowBias=pe.bias,xe.shadowNormalBias=pe.normalBias,xe.shadowRadius=pe.radius,xe.shadowMapSize=pe.mapSize,xe.shadowCameraNear=pe.camera.near,xe.shadowCameraFar=pe.camera.far,n.pointShadow[u]=xe,n.pointShadowMap[u]=ge,n.pointShadowMatrix[u]=L.shadow.matrix,N++}n.point[u]=ee,u++}else if(L.isHemisphereLight){let ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(le),ee.groundColor.copy(L.groundColor).multiplyScalar(le),n.hemi[A]=ee,A++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let O=n.hash;(O.sunLength!==m||O.directionalLength!==g||O.pointLength!==u||O.spotLength!==v||O.rectAreaLength!==D||O.hemiLength!==A||O.numSunShadows!==S||O.numDirectionalShadows!==k||O.numPointShadows!==N||O.numSpotShadows!==_||O.numSpotMaps!==E||O.numLightProbes!==G)&&(n.sun.length=m,n.directional.length=g,n.spot.length=v,n.rectArea.length=D,n.point.length=u,n.hemi.length=A,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-X,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=G,O.sunLength=m,O.directionalLength=g,O.pointLength=u,O.spotLength=v,O.rectAreaLength=D,O.hemiLength=A,O.numSunShadows=S,O.numDirectionalShadows=k,O.numPointShadows=N,O.numSpotShadows=_,O.numSpotMaps=E,O.numLightProbes=G,n.version=Xg++)}function l(c,f){let p=0,d=0,m=0,S=0,R=0,g=0,u=f.matrixWorldInverse;for(let v=0,D=c.length;v<D;v++){let A=c[v];if(A.isSunLight){let k=n.sun[p];k.direction.setFromMatrixPosition(A.matrixWorld),k.direction.transformDirection(u),p++}else if(A.isDirectionalLight){let k=n.directional[d];k.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(u),d++}else if(A.isSpotLight){let k=n.spot[S];k.position.setFromMatrixPosition(A.matrixWorld),k.position.applyMatrix4(u),k.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(u),S++}else if(A.isRectAreaLight){let k=n.rectArea[R];k.position.setFromMatrixPosition(A.matrixWorld),k.position.applyMatrix4(u),r.identity(),a.copy(A.matrixWorld),a.premultiply(u),r.extractRotation(a),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),k.halfWidth.applyMatrix4(r),k.halfHeight.applyMatrix4(r),R++}else if(A.isPointLight){let k=n.point[m];k.position.setFromMatrixPosition(A.matrixWorld),k.position.applyMatrix4(u),m++}else if(A.isHemisphereLight){let k=n.hemi[g];k.direction.setFromMatrixPosition(A.matrixWorld),k.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:n}}function $h(i){let e=new Yg(i),t=[],n=[],s=[];function a(p){f.camera=p,t.length=0,n.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Kg(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new $h(i),e.set(s,[o])):a>=r.length?(o=new $h(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
}`,Jg=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Qg=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Zh=new Vt,Aa=new j,ql=new j;function e0(i,e,t){let n=new Ti,s=new lt,a=new lt,r=new Wt,o=new br,l=new Mr,c={},f=t.maxTextureSize,p={[Pi]:ln,[ln]:Pi,[Xt]:Xt},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:$g,fragmentShader:Zg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let S=new An;S.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Ot(S,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let u=this.type;this.render=function(N,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;this.type===Ur&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let X=i.getRenderTarget(),G=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Xi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let $=u!==this.type;$&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(ie=>ie.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,ie=N.length;L<ie;L++){let le=N[L],ne=le.shadow;if(ne===void 0){rt("WebGLShadowMap:",le,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let ge=ne.getFrameExtents();s.multiply(ge),a.copy(ne.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/ge.x),s.x=a.x*ge.x,ne.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/ge.y),s.y=a.y*ge.y,ne.mapSize.y=a.y));let ee=i.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=ee,ne.map===null||$===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===Is){if(le.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new vn(s.x,s.y,{format:Ii,type:Gn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),ne.map.texture.name=le.name+".shadowMap",ne.map.depthTexture=new pi(s.x,s.y,Hn),ne.map.depthTexture.name=le.name+".shadowMapDepth",ne.map.depthTexture.format=fi,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Zt,ne.map.depthTexture.magFilter=Zt}else le.isPointLight?(ne.map=new Ca(s.x),ne.map.depthTexture=new oa(s.x,zn)):(ne.map=new vn(s.x,s.y),ne.map.depthTexture=new pi(s.x,s.y,zn)),ne.map.depthTexture.name=le.name+".shadowMap",ne.map.depthTexture.format=fi,this.type===_a?(ne.map.depthTexture.compareFunction=ee?Cl:Rl,ne.map.depthTexture.minFilter=yn,ne.map.depthTexture.magFilter=yn):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Zt,ne.map.depthTexture.magFilter=Zt);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==s.x||ne.map.height!==s.y)&&ne.map.setSize(s.x,s.y);let pe=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();le.isPointLight!==!0&&ne.updateMatrices(le,E);let xe=(ne.camera.layers.mask&4294967294)!==0?ne.camera.layers:E.layers;for(let Ge=0;Ge<pe;Ge++){let it=ne.getCamera(Ge);if(le.isPointLight){let de=ne.camera,Ne=ne.matrix,ze=le.distance||de.far;ze!==de.far&&(de.far=ze,de.updateProjectionMatrix()),Aa.setFromMatrixPosition(le.matrixWorld),de.position.copy(Aa),ql.copy(de.position),ql.add(Jg[Ge]),de.up.copy(Qg[Ge]),de.lookAt(ql),de.updateMatrixWorld(),Ne.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Zh.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),ne._frustum.setFromProjectionMatrix(Zh,de.coordinateSystem,de.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)i.setRenderTarget(ne.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(ne.map),i.clear());let de=ne.getViewport(Ge);r.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),V.viewport(r)}n=ne.getFrustum(Ge),A(_,E,it,le,xe,this.type)}ne.isPointLightShadow!==!0&&this.type===Is&&v(ne,E),ne.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(X,G,O)};function v(N,_){let E=e.update(R);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,m.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),N.mapPass===null?N.mapPass=new vn(s.x,s.y,{format:Ii,type:Gn}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),d.uniforms.shadow_pass.value=N.map.depthTexture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,R,null),m.uniforms.shadow_pass.value=N.mapPass.texture,m.uniforms.resolution.value.set(N.map.width,N.map.height),m.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(_,null,E,m,R,null)}function D(N,_,E,X){let G=null,O=E.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)G=O;else if(G=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=G.uuid,$=_.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let ie=L[$];ie===void 0&&(ie=G.clone(),L[$]=ie,_.addEventListener("dispose",k)),G=ie}if(G.visible=_.visible,G.wireframe=_.wireframe,X===Is?G.side=_.shadowSide!==null?_.shadowSide:_.side:G.side=_.shadowSide!==null?_.shadowSide:p[_.side],G.alphaMap=_.alphaMap,G.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,G.map=_.map,G.clipShadows=_.clipShadows,G.clippingPlanes=_.clippingPlanes,G.clipIntersection=_.clipIntersection,G.displacementMap=_.displacementMap,G.displacementScale=_.displacementScale,G.displacementBias=_.displacementBias,G.wireframeLinewidth=_.wireframeLinewidth,G.linewidth=_.linewidth,E.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let V=i.properties.get(G);V.light=E}return G}function A(N,_,E,X,G,O){if(N.visible===!1)return;if(N.layers.test(G)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&O===Is)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,N.matrixWorld);let L=e.update(N),ie=N.material;if(Array.isArray(ie)){let le=L.groups;for(let ne=0,ge=le.length;ne<ge;ne++){let ee=le[ne],pe=ie[ee.materialIndex];if(pe&&pe.visible){let xe=D(N,pe,X,O);N.onBeforeShadow(i,N,_,E,L,xe,ee),i.renderBufferDirect(E,null,L,xe,N,ee),N.onAfterShadow(i,N,_,E,L,xe,ee)}}}else if(ie.visible){let le=D(N,ie,X,O);N.onBeforeShadow(i,N,_,E,L,le,null),i.renderBufferDirect(E,null,L,le,N,null),N.onAfterShadow(i,N,_,E,L,le,null)}}let $=N.children;for(let L=0,ie=$.length;L<ie;L++)A($[L],_,E,X,G,O)}function k(N){N.target.removeEventListener("dispose",k);for(let E in c){let X=c[E],G=N.target.uuid;G in X&&(X[G].dispose(),delete X[G])}}}function t0(i,e){function t(){let F=!1,he=new Wt,se=null,Me=new Wt(0,0,0,0);return{setMask:function(ve){se!==ve&&!F&&(i.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){F=ve},setClear:function(ve,Ce,$e,je,be){be===!0&&(ve*=je,Ce*=je,$e*=je),he.set(ve,Ce,$e,je),Me.equals(he)===!1&&(i.clearColor(ve,Ce,$e,je),Me.copy(he))},reset:function(){F=!1,se=null,Me.set(-1,0,0,0)}}}function n(){let F=!1,he=!1,se=null,Me=null,ve=null;return{setReversed:function(Ce){if(he!==Ce){let $e=e.get("EXT_clip_control");Ce?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),he=Ce;let je=ve;ve=null,this.setClear(je)}},getReversed:function(){return he},setTest:function(Ce){Ce?we(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Ce){se!==Ce&&!F&&(i.depthMask(Ce),se=Ce)},setFunc:function(Ce){if(he&&(Ce=wh[Ce]),Me!==Ce){switch(Ce){case rr:i.depthFunc(i.NEVER);break;case or:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case hr:i.depthFunc(i.GEQUAL);break;case ur:i.depthFunc(i.GREATER);break;case dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ce}},setLocked:function(Ce){F=Ce},setClear:function(Ce){ve!==Ce&&(ve=Ce,he&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){F=!1,se=null,Me=null,ve=null,he=!1}}}function s(){let F=!1,he=null,se=null,Me=null,ve=null,Ce=null,$e=null,je=null,be=null;return{setTest:function(Fe){F||(Fe?we(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Fe){he!==Fe&&!F&&(i.stencilMask(Fe),he=Fe)},setFunc:function(Fe,ot,ke){(se!==Fe||Me!==ot||ve!==ke)&&(i.stencilFunc(Fe,ot,ke),se=Fe,Me=ot,ve=ke)},setOp:function(Fe,ot,ke){(Ce!==Fe||$e!==ot||je!==ke)&&(i.stencilOp(Fe,ot,ke),Ce=Fe,$e=ot,je=ke)},setLocked:function(Fe){F=Fe},setClear:function(Fe){be!==Fe&&(i.clearStencil(Fe),be=Fe)},reset:function(){F=!1,he=null,se=null,Me=null,ve=null,Ce=null,$e=null,je=null,be=null}}}let a=new t,r=new n,o=new s,l={},c=new WeakMap,f={},p={},d={},m=new WeakMap,S=[],R=null,g=!1,u=null,v=null,D=null,A=null,k=null,N=null,_=null,E=new et(0,0,0),X=0,G=!1,O=null,V=null,$=null,L=null,ie=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ge=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ee)[1]),ne=ge>=1):ee.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),ne=ge>=2);let pe=null,xe={},Ge=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),de=new Wt().fromArray(Ge),Ne=new Wt().fromArray(it);function ze(F,he,se,Me){let ve=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(F,Ce),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<se;$e++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(he+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Ce}let nt={};nt[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),we(i.DEPTH_TEST),r.setFunc(_s),qt(!1),Te(ll),we(i.CULL_FACE),Rt(Xi);function we(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function st(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Lt(F,he){return d[F]!==he?(i.bindFramebuffer(F,he),d[F]=he,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function tt(F,he){let se=S,Me=!1;if(F){se=m.get(he),se===void 0&&(se=[],m.set(he,se));let ve=F.textures;if(se.length!==ve.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,$e=ve.length;Ce<$e;Ce++)se[Ce]=i.COLOR_ATTACHMENT0+Ce;se.length=ve.length,Me=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Me=!0);Me&&i.drawBuffers(se)}function St(F){return R!==F?(i.useProgram(F),R=F,!0):!1}let wt={[qi]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};wt[Yc]=i.MIN,wt[Kc]=i.MAX;let dt={[$c]:i.ZERO,[Zc]:i.ONE,[Jc]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[sh]:i.SRC_ALPHA_SATURATE,[nh]:i.DST_COLOR,[eh]:i.DST_ALPHA,[Qc]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[ih]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[oh]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(F,he,se,Me,ve,Ce,$e,je,be,Fe){if(F===Xi){g===!0&&(st(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),F!==jc){if(F!==u||Fe!==G){if((v!==qi||k!==qi)&&(i.blendEquation(i.FUNC_ADD),v=qi,k=qi),Fe)switch(F){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",F);break}else switch(F){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",F);break}D=null,A=null,N=null,_=null,E.set(0,0,0),X=0,u=F,G=Fe}return}ve=ve||he,Ce=Ce||se,$e=$e||Me,(he!==v||ve!==k)&&(i.blendEquationSeparate(wt[he],wt[ve]),v=he,k=ve),(se!==D||Me!==A||Ce!==N||$e!==_)&&(i.blendFuncSeparate(dt[se],dt[Me],dt[Ce],dt[$e]),D=se,A=Me,N=Ce,_=$e),(je.equals(E)===!1||be!==X)&&(i.blendColor(je.r,je.g,je.b,be),E.copy(je),X=be),u=F,G=!1}function Ct(F,he){F.side===Xt?st(i.CULL_FACE):we(i.CULL_FACE);let se=F.side===ln;he&&(se=!se),qt(se),F.blending===Ls&&F.transparent===!1?Rt(Xi):Rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);let Me=F.stencilWrite;o.setTest(Me),Me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),at(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(F){O!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),O=F)}function Te(F){F!==Vc?(we(i.CULL_FACE),F!==V&&(F===ll?i.cullFace(i.BACK):F===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),V=F}function Oe(F){F!==$&&(ne&&i.lineWidth(F),$=F)}function at(F,he,se){F?(we(i.POLYGON_OFFSET_FILL),(L!==he||ie!==se)&&(L=he,ie=se,r.getReversed()&&(he=-he,se=-se),i.polygonOffset(he,se))):st(i.POLYGON_OFFSET_FILL)}function Bt(F){F?we(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Nt(F){F===void 0&&(F=i.TEXTURE0+le-1),pe!==F&&(i.activeTexture(F),pe=F)}function hn(F,he,se){se===void 0&&(pe===null?se=i.TEXTURE0+le-1:se=pe);let Me=xe[se];Me===void 0&&(Me={type:void 0,texture:void 0},xe[se]=Me),(Me.type!==F||Me.texture!==he)&&(pe!==se&&(i.activeTexture(se),pe=se),i.bindTexture(F,he||nt[F]),Me.type=F,Me.texture=he)}function W(){let F=xe[pe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ye(){try{i.compressedTexImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function z(){try{i.texSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Re(){try{i.texSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Je(){try{i.texStorage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function I(){try{i.texStorage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function M(){try{i.texImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function ye(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function fe(F,he){p[F]!==he&&(i.pixelStorei(F,he),p[F]=he)}function Ee(F){de.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),de.copy(F))}function Se(F){Ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ne.copy(F))}function te(F,he){let se=c.get(he);se===void 0&&(se=new WeakMap,c.set(he,se));let Me=se.get(F);Me===void 0&&(Me=i.getUniformBlockIndex(he,F.name),i.uniformBlockBinding(he,Me,Me),se.set(F,Me))}function ce(F,he,se){let ve=c.get(he).get(F);l[ve]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},pe=null,xe={},d={},l={},m=new WeakMap,S=[],R=null,g=!1,u=null,v=null,D=null,A=null,k=null,N=null,_=null,E=new et(0,0,0),X=0,G=!1,O=null,V=null,$=null,L=null,ie=null,de.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:we,disable:st,bindFramebuffer:Lt,drawBuffers:tt,useProgram:St,setBlending:Rt,setMaterial:Ct,setFlipSided:qt,setCullFace:Te,setLineWidth:Oe,setPolygonOffset:at,setScissorTest:Bt,activeTexture:Nt,bindTexture:hn,unbindTexture:W,compressedTexImage2D:Ye,compressedTexImage3D:gt,texImage2D:M,texImage3D:K,pixelStorei:fe,getParameter:ye,updateUBOMapping:te,uniformBlockBinding:ce,texStorage2D:Je,texStorage3D:I,texSubImage2D:z,texSubImage3D:Re,compressedTexSubImage2D:Tt,compressedTexSubImage3D:We,scissor:Ee,viewport:Se,reset:Ae}}function n0(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,f=new WeakMap,p=new Set,d,m=new WeakMap,S=new Set,R=new FinalizationRegistry(I=>S.delete(I)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,M){return g?new OffscreenCanvas(I,M):ys("canvas")}function v(I,M,K){let ye=1,fe=Je(I);if((fe.width>K||fe.height>K)&&(ye=K/Math.max(fe.width,fe.height)),ye<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let Ee=Math.floor(ye*fe.width),Se=Math.floor(ye*fe.height);d===void 0&&(d=u(Ee,Se));let te=M?u(Ee,Se):d;return te.width=Ee,te.height=Se,te.getContext("2d").drawImage(I,0,0,Ee,Se),rt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+Se+")."),te}else return"data"in I&&rt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),I;return I}function D(I){return I.generateMipmaps}function A(I){i.generateMipmap(I)}function k(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(I,M,K,ye,fe,Ee=!1){if(I!==null){if(i[I]!==void 0)return i[I];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;ye&&(Se=e.get("EXT_texture_norm16"),Se||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=M;if(M===i.RED&&(K===i.FLOAT&&(te=i.R32F),K===i.HALF_FLOAT&&(te=i.R16F),K===i.UNSIGNED_BYTE&&(te=i.R8),K===i.UNSIGNED_SHORT&&Se&&(te=Se.R16_EXT),K===i.SHORT&&Se&&(te=Se.R16_SNORM_EXT)),M===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.R8UI),K===i.UNSIGNED_SHORT&&(te=i.R16UI),K===i.UNSIGNED_INT&&(te=i.R32UI),K===i.BYTE&&(te=i.R8I),K===i.SHORT&&(te=i.R16I),K===i.INT&&(te=i.R32I)),M===i.RG&&(K===i.FLOAT&&(te=i.RG32F),K===i.HALF_FLOAT&&(te=i.RG16F),K===i.UNSIGNED_BYTE&&(te=i.RG8),K===i.UNSIGNED_SHORT&&Se&&(te=Se.RG16_EXT),K===i.SHORT&&Se&&(te=Se.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RG8UI),K===i.UNSIGNED_SHORT&&(te=i.RG16UI),K===i.UNSIGNED_INT&&(te=i.RG32UI),K===i.BYTE&&(te=i.RG8I),K===i.SHORT&&(te=i.RG16I),K===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RGB8UI),K===i.UNSIGNED_SHORT&&(te=i.RGB16UI),K===i.UNSIGNED_INT&&(te=i.RGB32UI),K===i.BYTE&&(te=i.RGB8I),K===i.SHORT&&(te=i.RGB16I),K===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),K===i.UNSIGNED_INT&&(te=i.RGBA32UI),K===i.BYTE&&(te=i.RGBA8I),K===i.SHORT&&(te=i.RGBA16I),K===i.INT&&(te=i.RGBA32I)),M===i.RGB&&(K===i.UNSIGNED_SHORT&&Se&&(te=Se.RGB16_EXT),K===i.SHORT&&Se&&(te=Se.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let ce=Ee?ea:vt.getTransfer(fe);K===i.FLOAT&&(te=i.RGBA32F),K===i.HALF_FLOAT&&(te=i.RGBA16F),K===i.UNSIGNED_BYTE&&(te=ce===Pt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Se&&(te=Se.RGBA16_EXT),K===i.SHORT&&Se&&(te=Se.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(I,M){let K;return I?M===null||M===zn||M===Ki?K=i.DEPTH24_STENCIL8:M===Hn?K=i.DEPTH32F_STENCIL8:M===Ns&&(K=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zn||M===Ki?K=i.DEPTH_COMPONENT24:M===Hn?K=i.DEPTH_COMPONENT32F:M===Ns&&(K=i.DEPTH_COMPONENT16),K}function E(I,M){return D(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function X(I){let M=new WeakRef(I);n.get(I).__ref=M,S.add(M),R.register(I,M,M)}function G(I){let M=n.get(I).__ref;M!==void 0&&(S.delete(M),R.unregister(M))}function O(I){$(I.target)}function V(I){L(I.target)}function $(I){I.removeEventListener("dispose",O),G(I),le(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&p.delete(I)}function L(I){I.removeEventListener("dispose",V),G(I),ge(I)}function ie(){for(let I of S){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):$(M))}S.clear(),p.clear()}function le(I){let M=n.get(I);if(M.__webglInit===void 0)return;let K=I.source,ye=m.get(K);if(ye){let fe=ye[M.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&ne(I),Object.keys(ye).length===0&&m.delete(K)}n.remove(I)}function ne(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let K=I.source,ye=m.get(K);delete ye[M.__cacheKey],r.memory.textures--}function ge(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&$(K),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(M.__webglFramebuffer[fe]))for(let Ee=0;Ee<M.__webglFramebuffer[fe].length;Ee++)i.deleteFramebuffer(M.__webglFramebuffer[fe][Ee]);else i.deleteFramebuffer(M.__webglFramebuffer[fe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[fe])}else{if(Array.isArray(M.__webglFramebuffer))for(let fe=0;fe<M.__webglFramebuffer.length;fe++)i.deleteFramebuffer(M.__webglFramebuffer[fe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let fe=0;fe<M.__webglColorRenderbuffer.length;fe++)M.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[fe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ye=I.textures;for(let fe=0,Ee=ye.length;fe<Ee;fe++){let Se=n.get(ye[fe]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),r.memory.textures--),n.remove(ye[fe])}n.remove(I)}let ee=0;function pe(){ee=0}function xe(){return ee}function Ge(I){ee=I}function it(){let I=ee;return I>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,I}function de(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Ne(I,M){let K=n.get(I);if(I.isVideoTexture&&Tt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let ye=I.image;if(ye===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(K,I,M);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+M)}function ze(I,M){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Ct(K,I,M);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+M)}function nt(I,M){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Ct(K,I,M);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+M)}function we(I,M){let K=n.get(I);if(I.version>0&&K.__version!==I.version){qt(K,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+M)}let st={[fr]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},Lt={[Zt]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},tt={[mh]:i.NEVER,[kl]:i.ALWAYS,[gh]:i.LESS,[Rl]:i.LEQUAL,[_h]:i.EQUAL,[Cl]:i.GEQUAL,[xh]:i.GREATER,[yh]:i.NOTEQUAL};function St(I,M){if(M.type===Hn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===Br||M.magFilter===ya||M.magFilter===mi||M.minFilter===yn||M.minFilter===Br||M.minFilter===ya||M.minFilter===mi)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,st[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Lt[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Lt[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,tt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zt||M.minFilter!==ya&&M.minFilter!==mi||M.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function wt(I,M){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",O),X(M));let ye=M.source,fe=m.get(ye);fe===void 0&&(fe={},m.set(ye,fe));let Ee=de(M);if(Ee!==I.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),fe[Ee].usedTimes++;let Se=fe[I.__cacheKey];Se!==void 0&&(fe[I.__cacheKey].usedTimes--,Se.usedTimes===0&&ne(M)),I.__cacheKey=Ee,I.__webglTexture=fe[Ee].texture}return K}function dt(I,M,K){return Math.floor(Math.floor(I/K)/M)}function Rt(I,M,K,ye){let Ee=I.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,K,ye,M.data);else{Ee.sort((F,he)=>F.start-he.start);let Se=0;for(let F=1;F<Ee.length;F++){let he=Ee[Se],se=Ee[F],Me=he.start+he.count,ve=dt(se.start,M.width,4),Ce=dt(he.start,M.width,4);se.start<=Me+1&&ve===Ce&&dt(se.start+se.count-1,M.width,4)===ve?he.count=Math.max(he.count,se.start+se.count-he.start):(++Se,Ee[Se]=se)}Ee.length=Se+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let F=0,he=Ee.length;F<he;F++){let se=Ee[F],Me=Math.floor(se.start/4),ve=Math.ceil(se.count/4),Ce=Me%M.width,$e=Math.floor(Me/M.width),je=ve,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Ce,$e,je,be,K,ye,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Ct(I,M,K){let ye=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ye=i.TEXTURE_3D);let fe=wt(I,M),Ee=M.source;t.bindTexture(ye,I.__webglTexture,i.TEXTURE0+K);let Se=n.get(Ee);if(Ee.version!==Se.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let be=vt.getPrimaries(vt.workingColorSpace),Fe=M.colorSpace===_i?null:vt.getPrimaries(M.colorSpace),ot=M.colorSpace===_i||be===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=v(M.image,!1,s.maxTextureSize);ce=We(M,ce);let Ae=a.convert(M.format,M.colorSpace),F=a.convert(M.type),he=N(M.internalFormat,Ae,F,M.normalized,M.colorSpace,M.isVideoTexture);St(ye,M);let se,Me=M.mipmaps,ve=M.isVideoTexture!==!0,Ce=Se.__version===void 0||fe===!0,$e=Ee.dataReady,je=E(M,ce);if(M.isDepthTexture)he=_(M.format===gi,M.type),Ce&&(ve?t.texStorage2D(i.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Ae,F,null));else if(M.isDataTexture)if(Me.length>0){ve&&Ce&&t.texStorage2D(i.TEXTURE_2D,je,he,Me[0].width,Me[0].height);for(let be=0,Fe=Me.length;be<Fe;be++)se=Me[be],ve?$e&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,se.width,se.height,Ae,F,se.data):t.texImage2D(i.TEXTURE_2D,be,he,se.width,se.height,0,Ae,F,se.data);M.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(i.TEXTURE_2D,je,he,ce.width,ce.height),$e&&Rt(M,ce,Ae,F)):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Ae,F,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,he,Me[0].width,Me[0].height,ce.depth);for(let be=0,Fe=Me.length;be<Fe;be++)if(se=Me[be],M.format!==Vn)if(Ae!==null)if(ve){if($e)if(M.layerUpdates.size>0){let ot=zl(se.width,se.height,M.format,M.type);for(let ke of M.layerUpdates){let ft=se.data.subarray(ke*ot/se.data.BYTES_PER_ELEMENT,(ke+1)*ot/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,ke,se.width,se.height,1,Ae,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,se.width,se.height,ce.depth,Ae,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,he,se.width,se.height,ce.depth,0,se.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,se.width,se.height,ce.depth,Ae,F,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,he,se.width,se.height,ce.depth,0,Ae,F,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(i.TEXTURE_2D,je,he,Me[0].width,Me[0].height);for(let be=0,Fe=Me.length;be<Fe;be++)se=Me[be],M.format!==Vn?Ae!==null?ve?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,se.width,se.height,Ae,se.data):t.compressedTexImage2D(i.TEXTURE_2D,be,he,se.width,se.height,0,se.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?$e&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,se.width,se.height,Ae,F,se.data):t.texImage2D(i.TEXTURE_2D,be,he,se.width,se.height,0,Ae,F,se.data)}else if(M.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,he,ce.width,ce.height,ce.depth),$e)if(M.layerUpdates.size>0){let be=zl(ce.width,ce.height,M.format,M.type);for(let Fe of M.layerUpdates){let ot=ce.data.subarray(Fe*be/ce.data.BYTES_PER_ELEMENT,(Fe+1)*be/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,ce.width,ce.height,1,Ae,F,ot)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,F,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,Ae,F,ce.data);else if(M.isData3DTexture)ve?(Ce&&t.texStorage3D(i.TEXTURE_3D,je,he,ce.width,ce.height,ce.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,F,ce.data)):t.texImage3D(i.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,Ae,F,ce.data);else if(M.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(i.TEXTURE_2D,je,he,ce.width,ce.height);else{let be=ce.width,Fe=ce.height;for(let ot=0;ot<je;ot++)t.texImage2D(i.TEXTURE_2D,ot,he,be,Fe,0,Ae,F,null),be>>=1,Fe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),ce.parentNode!==be){be.appendChild(ce),p.add(M),be.onpaint=Fe=>{let ot=Fe.changedElements;for(let ke of p)ot.includes(ke.image)&&(ke.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let ot=i.RGBA,ke=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,ke,ft,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ve&&Ce){let be=Je(Me[0]);t.texStorage2D(i.TEXTURE_2D,je,he,be.width,be.height)}for(let be=0,Fe=Me.length;be<Fe;be++)se=Me[be],ve?$e&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Ae,F,se):t.texImage2D(i.TEXTURE_2D,be,he,Ae,F,se);M.generateMipmaps=!1}else if(ve){if(Ce){let be=Je(ce);t.texStorage2D(i.TEXTURE_2D,je,he,be.width,be.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,F,ce)}else t.texImage2D(i.TEXTURE_2D,0,he,Ae,F,ce);D(M)&&M.mipmapsAutoUpdate===!0&&A(ye),Se.__version=Ee.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function qt(I,M,K){if(M.image.length!==6)return;let ye=wt(I,M),fe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let Ee=n.get(fe);if(fe.version!==Ee.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let Se=vt.getPrimaries(vt.workingColorSpace),te=M.colorSpace===_i?null:vt.getPrimaries(M.colorSpace),ce=M.colorSpace===_i||Se===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,F=M.image[0]&&M.image[0].isDataTexture,he=[];for(let ke=0;ke<6;ke++)!Ae&&!F?he[ke]=v(M.image[ke],!0,s.maxCubemapSize):he[ke]=F?M.image[ke].image:M.image[ke],he[ke]=We(M,he[ke]);let se=he[0],Me=a.convert(M.format,M.colorSpace),ve=a.convert(M.type),Ce=N(M.internalFormat,Me,ve,M.normalized,M.colorSpace),$e=M.isVideoTexture!==!0,je=Ee.__version===void 0||ye===!0,be=fe.dataReady,Fe=E(M,se);St(i.TEXTURE_CUBE_MAP,M);let ot;if(M.isDepthTexture){if(Ce=_(M.format===gi,M.type),je)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,se.width,se.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,se.width,se.height,0,Me,ve,null)}else if(Ae){$e&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ce,se.width,se.height);for(let ke=0;ke<6;ke++){ot=he[ke].mipmaps;for(let ft=0;ft<ot.length;ft++){let Ut=ot[ft];M.format!==Vn?Me!==null?$e?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,0,0,Ut.width,Ut.height,Me,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,Ce,Ut.width,Ut.height,0,Ut.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,0,0,Ut.width,Ut.height,Me,ve,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,Ce,Ut.width,Ut.height,0,Me,ve,Ut.data)}}}else{if(ot=M.mipmaps,$e&&je){ot.length>0&&Fe++;let ke=Je(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(F){$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,he[ke].width,he[ke].height,Me,ve,he[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,he[ke].width,he[ke].height,0,Me,ve,he[ke].data);for(let ft=0;ft<ot.length;ft++){let Cn=ot[ft].image[ke].image;$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,0,0,Cn.width,Cn.height,Me,ve,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,Ce,Cn.width,Cn.height,0,Me,ve,Cn.data)}}else{$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Me,ve,he[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,Me,ve,he[ke]);for(let ft=0;ft<ot.length;ft++){let Ut=ot[ft];$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,0,0,Me,ve,Ut.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,Ce,Me,ve,Ut.image[ke])}}}D(M)&&M.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Ee.__version=fe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Te(I,M,K,ye,fe,Ee){let Se=a.convert(K.format,K.colorSpace),te=a.convert(K.type),ce=N(K.internalFormat,Se,te,K.normalized,K.colorSpace),Ae=n.get(M),F=n.get(K);if(F.__renderTarget=M,!Ae.__hasExternalTextures){let he=Math.max(1,M.width>>Ee),se=Math.max(1,M.height>>Ee);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,ce,he,se,M.depth,0,Se,te,null):t.texImage2D(fe,Ee,ce,he,se,0,Se,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Re(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,F.__webglTexture,0,z(M)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,F.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(I,M,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ye=M.depthTexture,fe=ye&&ye.isDepthTexture?ye.type:null,Ee=_(M.stencilBuffer,fe),Se=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z(M),Ee,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,z(M),Ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,I)}else{let ye=M.textures;for(let fe=0;fe<ye.length;fe++){let Ee=ye[fe],Se=a.convert(Ee.format,Ee.colorSpace),te=a.convert(Ee.type),ce=N(Ee.internalFormat,Se,te,Ee.normalized,Ee.colorSpace);Re(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z(M),ce,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,z(M),ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ce,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(I,M,K){let ye=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(M.depthTexture);fe.__renderTarget=M;let Ee=ye?M.depthTexture.image[0]:M.depthTexture.image;(!fe.__webglTexture||Ee.width!==M.width||Ee.height!==M.height)&&(Ee.width=M.width,Ee.height=M.height,M.depthTexture.needsUpdate=!0),ye?we(M.depthTexture,0):Ne(M.depthTexture,0);let Se=fe.__webglTexture,te=z(M),ce=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ae=M.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===fi)Re(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,Se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,Se,0);else if(M.depthTexture.format===gi)Re(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,Se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(I){let M=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ye=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ye){let fe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ye.removeEventListener("dispose",fe)};ye.addEventListener("dispose",fe),M.__depthDisposeCallback=fe}M.__boundDepthTexture=ye}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)at(M.__webglFramebuffer[ye],I,ye);else I.texture.mipmaps.length>0?at(M.__webglFramebuffer[0],I,0):at(M.__webglFramebuffer,I,0);else if(K){M.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ye]),M.__webglDepthbuffer[ye]===void 0)M.__webglDepthbuffer[ye]=i.createRenderbuffer(),Oe(M.__webglDepthbuffer[ye],I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=M.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Oe(M.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(I,M,K){let ye=n.get(I);M!==void 0&&Te(ye.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Bt(I)}function hn(I){let M=I.texture,K=n.get(I),ye=n.get(M);I.addEventListener("dispose",V),X(I);let fe=I.textures,Ee=I.isWebGLCubeRenderTarget===!0,Se=fe.length>1;if(Se||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=M.version,r.memory.textures++),Ee){K.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps.length>0){K.__webglFramebuffer[te]=[];for(let ce=0;ce<M.mipmaps.length;ce++)K.__webglFramebuffer[te][ce]=i.createFramebuffer()}else K.__webglFramebuffer[te]=i.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)K.__webglFramebuffer[te]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Se)for(let te=0,ce=fe.length;te<ce;te++){let Ae=n.get(fe[te]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Re(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let te=0;te<fe.length;te++){let ce=fe[te];K.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[te]);let Ae=a.convert(ce.format,ce.colorSpace),F=a.convert(ce.type),he=N(ce.internalFormat,Ae,F,ce.normalized,ce.colorSpace,I.isXRRenderTarget===!0),se=z(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,he,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,K.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),St(i.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Te(K.__webglFramebuffer[te][ce],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce);else Te(K.__webglFramebuffer[te],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);D(M)?A(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let te=0,ce=fe.length;te<ce;te++){let Ae=fe[te],F=n.get(Ae),he=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,F.__webglTexture),St(he,Ae),Te(K.__webglFramebuffer,I,Ae,i.COLOR_ATTACHMENT0+te,he,0),D(Ae)&&A(he)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ye.__webglTexture),St(te,M),M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Te(K.__webglFramebuffer[ce],I,M,i.COLOR_ATTACHMENT0,te,ce);else Te(K.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,te,0);D(M)?A(te):M.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Bt(I)}function W(I){let M=I.textures;for(let K=0,ye=M.length;K<ye;K++){let fe=M[K];if(D(fe)&&fe.mipmapsAutoUpdate===!0){let Ee=k(I),Se=n.get(fe).__webglTexture;t.bindTexture(Ee,Se),A(Ee),t.unbindTexture()}}}let Ye=[];function gt(I){if(I.samples>0){if(Re(I)===!1){let M=I.textures,K=I.width,ye=I.height,fe=i.COLOR_BUFFER_BIT,Ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(I),te=M.length>1;if(te)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let F=n.get(M[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,ye,0,0,K,ye,fe,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ye.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let F=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function z(I){return Math.min(s.maxSamples,I.samples)}function Re(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Tt(I){let M=r.render.frame;f.get(I)!==M&&(f.set(I,M),I.update())}function We(I,M){let K=I.colorSpace,ye=I.format,fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Qs&&K!==_i&&(vt.getTransfer(K)===Pt?(ye!==Vn||fe!==Mn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",K)),M}function Je(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=pe,this.getTextureUnits=xe,this.setTextureUnits=Ge,this.setTexture2D=Ne,this.setTexture2DArray=ze,this.setTexture3D=nt,this.setTextureCube=we,this.rebindTextures=Nt,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Re,this.dispose=ie}function i0(i,e){function t(n,s=_i){let a,r=vt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Hr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===zr)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Al)return i.RGB;if(n===Vn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===va)return i.RED;if(n===Vr)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Wr)return i.RG_INTEGER;if(n===jr)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Sa||n===wa)if(r===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===qr||n===Yr||n===Kr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Xr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$r||n===Zr||n===Jr||n===Qr||n===eo||n===Ta||n===to)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===$r||n===Zr)return r===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Jr)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qr)return a.COMPRESSED_R11_EAC;if(n===eo)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return a.COMPRESSED_RG11_EAC;if(n===to)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ao||n===ro||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===no)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===xo||n===yo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===_o)return r===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===bo||n===Ea||n===Mo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===vo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ti({vertexShader:s0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends Zn{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,m=null,S=null,R=typeof XRWebGLBinding!="undefined",g=new ec,u={},v=t.getContextAttributes(),D=null,A=null,k=[],N=[],_=new lt,E=null,X=null,G=new pn;G.viewport=new Wt;let O=new pn;O.viewport=new Wt;let V=[G,O],$=new Dr,L=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Ne=k[de];return Ne===void 0&&(Ne=new ws,k[de]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(de){let Ne=k[de];return Ne===void 0&&(Ne=new ws,k[de]=Ne),Ne.getGripSpace()},this.getHand=function(de){let Ne=k[de];return Ne===void 0&&(Ne=new ws,k[de]=Ne),Ne.getHandSpace()};function le(de){let Ne=N.indexOf(de.inputSource);if(Ne===-1)return;let ze=k[Ne];ze!==void 0&&(ze.update(de.inputSource,de.frame,c||r),ze.dispatchEvent({type:de.type,data:de.inputSource}))}function ne(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",ge);for(let de=0;de<k.length;de++){let Ne=N[de];Ne!==null&&(N[de]=null,k[de].disconnect(Ne))}L=null,ie=null,g.reset();for(let de in u)delete u[de];if(e.setRenderTarget(D),m=null,d=null,p=null,s=null,A=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),X!==null){let de=X.camera;de.fov=X.fov,de.zoom=X.zoom,de.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){a=de,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",ge),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,nt=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=v.stencil?gi:fi,nt=v.stencil?Ki:zn);let st={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};p=this.getBinding(),d=p.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new vn(d.textureWidth,d.textureHeight,{format:Vn,type:Mn,depthTexture:new pi(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ze={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new vn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ge(de){for(let Ne=0;Ne<de.removed.length;Ne++){let ze=de.removed[Ne],nt=N.indexOf(ze);nt>=0&&(N[nt]=null,k[nt].disconnect(ze))}for(let Ne=0;Ne<de.added.length;Ne++){let ze=de.added[Ne],nt=N.indexOf(ze);if(nt===-1){for(let st=0;st<k.length;st++)if(st>=N.length){N.push(ze),nt=st;break}else if(N[st]===null){N[st]=ze,nt=st;break}if(nt===-1)break}let we=k[nt];we&&we.connect(ze)}}function ee(de,Ne){Ne===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Ne.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let Ne=de.near,ze=de.far;g.texture!==null&&(g.depthNear>0&&(Ne=g.depthNear),g.depthFar>0&&(ze=g.depthFar)),$.near=O.near=G.near=Ne,$.far=O.far=G.far=ze,(L!==$.near||ie!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),L=$.near,ie=$.far),$.layers.mask=de.layers.mask|6,G.layers.mask=$.layers.mask&-5,O.layers.mask=$.layers.mask&-3;let nt=de.parent,we=$.cameras;ee($,nt);for(let st=0;st<we.length;st++)ee(we[st],nt);$.projectionMatrix.copy(G.projectionMatrix),$.projectionMatrixInverse.copy(G.projectionMatrixInverse),X===null&&de.isPerspectiveCamera&&(X={camera:de,fov:de.fov,zoom:de.zoom}),pe(de,$,nt)};function pe(de,Ne,ze){ze===null?de.matrix.copy(Ne.matrixWorld):(de.matrix.copy(ze.matrixWorld),de.matrix.invert(),de.matrix.multiply(Ne.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Ne.projectionMatrix),de.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=bs*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(de){l=de,d!==null&&(d.fixedFoveation=de),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=de)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh($)},this.getCameraTexture=function(de){return u[de]};let xe=null;function Ge(de,Ne){if(f=Ne.getViewerPose(c||r),S=Ne,f!==null){let ze=f.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let nt=!1;ze.length!==$.cameras.length&&($.cameras.length=0,nt=!0);for(let tt=0;tt<ze.length;tt++){let St=ze[tt],wt=null;if(m!==null)wt=m.getViewport(St);else{let Rt=p.getViewSubImage(d,St);wt=Rt.viewport,tt===0&&(e.setRenderTargetTextures(A,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(A))}let dt=V[tt];dt===void 0&&(dt=new pn,dt.layers.enable(tt),dt.viewport=new Wt,V[tt]=dt),dt.matrix.fromArray(St.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(St.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(wt.x,wt.y,wt.width,wt.height),tt===0&&($.matrix.copy(dt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),nt===!0&&$.cameras.push(dt)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){p=n.getBinding();let tt=p.getDepthInformation(ze[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,s.renderState)}if(we&&we.includes("camera-access")&&R){e.state.unbindTexture(),p=n.getBinding();for(let tt=0;tt<ze.length;tt++){let St=ze[tt].camera;if(St){let wt=u[St];wt||(wt=new la,u[St]=wt);let dt=p.getCameraImage(St);wt.sourceTexture=dt}}}}for(let ze=0;ze<k.length;ze++){let nt=N[ze],we=k[ze];nt!==null&&we!==void 0&&we.update(nt,Ne,c||r)}xe&&xe(de,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),S=null}let it=new Jh;it.setAnimationLoop(Ge),this.setAnimationLoop=function(de){xe=de},this.dispose=function(){}}},r0=new Vt,lu=new ht;lu.set(-1,0,0,0,1,0,0,0,1);function o0(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Fl(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,v,D,A){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(g,u):u.isMeshLambertMaterial?(a(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(g,u),p(g,u)):u.isMeshPhongMaterial?(a(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(g,u),d(g,u),u.isMeshPhysicalMaterial&&m(g,u,A)):u.isMeshMatcapMaterial?(a(g,u),S(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),R(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,v,D):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===ln&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===ln&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=e.get(u),D=v.envMap,A=v.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(r0.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lu),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,v,D){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=D*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,v){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ln&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function S(g,u){u.matcap&&(g.matcap.value=u.matcap)}function R(g,u){let v=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l0(i,e,t,n){let s={},a={};function r(v,D){let A=D.program;n.uniformBlockBinding(v,A,s[v.id])}function o(v,D){let A=s[v.id];A===void 0&&(S(v),A=l(v),s[v.id]=A,v.addEventListener("dispose",g));let k=D.program;n.updateUBOMapping(v,k);let N=e.render.frame;a[v.id]!==N&&(c(v),a[v.id]=N)}function l(v){let D=i.createBuffer(),A=v.__size,k=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,A,k),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(v){let D=s[v.id],A=v.uniforms,k=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let N=0,_=A.length;N<_;N++){let E=A[N];if(Array.isArray(E))for(let X=0,G=E.length;X<G;X++)f(E[X],N,X,k);else f(E,N,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,D,A,k){if(d(v,D,A,k)===!0){let N=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let X=0;X<_.length;X++){let G=_[X],O=R(G,!0);p(G,v.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,v.__data)}}function p(v,D,A){typeof v=="number"||typeof v=="boolean"?D[A]=v:v.isMatrix3?(D[A]=v.elements[0],D[A+1]=v.elements[1],D[A+2]=v.elements[2],D[A+3]=0,D[A+4]=v.elements[3],D[A+5]=v.elements[4],D[A+6]=v.elements[5],D[A+7]=0,D[A+8]=v.elements[6],D[A+9]=v.elements[7],D[A+10]=v.elements[8],D[A+11]=0):ArrayBuffer.isView(v)?D.set(v.subarray(0,D.length-A),A):v.toArray(D,A)}function d(v,D,A,k){let N=v.value,_=D+"_"+A;if(Array.isArray(N)){k[_]===void 0&&(k[_]=[]);let E=k[_],X=!1;for(let G=0;G<N.length;G++)m(N[G],E,G)===!0&&(X=!0);return X}return m(N,k,_)}function m(v,D,A){if(D[A]===void 0)return typeof v=="number"||typeof v=="boolean"?D[A]=v:ArrayBuffer.isView(v)?D[A]=v.slice():D[A]=v.clone(),!0;{let k=D[A];if(typeof v=="number"||typeof v=="boolean"){if(k!==v)return D[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(k.equals(v)===!1)return k.copy(v),!0}}return!1}function S(v){let D=v.uniforms,A=0,k=16;for(let _=0,E=D.length;_<E;_++){let X=Array.isArray(D[_])?D[_]:[D[_]];for(let G=0,O=X.length;G<O;G++){let V=X[G],$=Array.isArray(V.value)?V.value:[V.value],L=Array.isArray(D[_])||Array.isArray(V.value),ie=A;for(let ne=0,ge=$.length;ne<ge;ne++){let ee=$[ne],pe=R(ee,L),xe=A%k,Ge=xe%pe.boundary,it=xe+Ge;A+=Ge,it!==0&&k-it<pe.storage&&(A+=k-it),ne===0&&(ie=A),A+=pe.storage}let le=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new le((A-ie)/Float32Array.BYTES_PER_ELEMENT),V.__offset=ie}}let N=A%k;return N>0&&(A+=k-N),v.__size=A,v.__cache={},this}function R(v,D){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),D===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(v){let D=v.target;D.removeEventListener("dispose",g),i.deleteBuffer(s[D.id]),delete s[D.id],delete a[D.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:u}}var c0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function h0(){return ii===null&&(ii=new As(c0,16,16,Ii,Gn),ii.name="DFG_LUT",ii.minFilter=yn,ii.magFilter=yn,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Eo=class{constructor(e={}){let{canvas:t=bh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Mn}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=r;let R=m,g=new Set([jr,Wr,Vr]),u=new Set([Mn,zn,Ns,Ki,Hr,Gr]),v=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},k=null,N=null,_=[],E=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,O=!1,V=null,$=null,L=null,ie=null;this._outputColorSpace=rn;let le=0,ne=0,ge=null,ee=-1,pe=null,xe=new Wt,Ge=new Wt,it=null,de=new et(0),Ne=0,ze=t.width,nt=t.height,we=1,st=null,Lt=null,tt=new Wt(0,0,ze,nt),St=new Wt(0,0,ze,nt),wt=!1,dt=new Ti,Rt=new yr,Ct=!1,qt=!1,Te=new Vt,Oe=new j,at=new Wt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function hn(){return ge===null?we:1}let W=n;function Ye(w,B){return t.getContext(w,B)}let gt,z,Re,Tt,We,Je,I,M,K,ye,fe,Ee,Se,te,ce,Ae,F,he,se,Me,ve,Ce,$e;try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",ke,!1),W===null){let B="webgl2";if(W=Ye(B,w),W===null)throw Ye(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(w){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),ct("WebGLRenderer: "+w.message),w}function je(){gt=new bm(W),gt.init(),ve=new i0(W,gt),z=new hm(W,gt,e,ve),Re=new t0(W,gt),z.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),$=W.createFramebuffer(),L=W.createFramebuffer(),ie=W.createFramebuffer(),Tt=new wm(W),We=new Hg,Je=new n0(W,gt,Re,We,z,ve,Tt),I=new vm(G),M=new Td(W),Ce=new lm(W,M),K=new Mm(W,M,Tt,Ce),ye=new Em(W,K,M,Ce,Tt),he=new Tm(W,z,Je),ce=new um(We),fe=new zg(G,I,gt,z,Ce,ce),Ee=new o0(G,We),Se=new Vg,te=new Kg(gt),F=new om(G,I,Re,ye,S,l),Ae=new e0(G,ye,z),$e=new l0(W,Tt,z,Re),se=new cm(W,gt,Tt),Me=new Sm(W,gt,Tt),Tt.programs=fe.programs,G.capabilities=z,G.extensions=gt,G.properties=We,G.renderLists=Se,G.shadowMap=Ae,G.state=Re,G.info=Tt}R!==Mn&&(X=new Rm(R,t.width,t.height,o,s,a));let be=new tc(G,W);this.xr=be,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w!==void 0&&(we=w,this.setSize(ze,nt,!1))},this.getSize=function(w){return w.set(ze,nt)},this.setSize=function(w,B,J=!0){if(be.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=w,nt=B,t.width=Math.floor(w*we),t.height=Math.floor(B*we),J===!0&&(t.style.width=w+"px",t.style.height=B+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(ze*we,nt*we).floor()},this.setDrawingBufferSize=function(w,B,J){ze=w,nt=B,we=J,t.width=Math.floor(w*J),t.height=Math.floor(B*J),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(R===Mn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(xe)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,B,J,Y){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,B,J,Y),Re.viewport(xe.copy(tt).multiplyScalar(hn()).round())},this.getScissor=function(w){return w.copy(St)},this.setScissor=function(w,B,J,Y){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,B,J,Y),Re.scissor(Ge.copy(St).multiplyScalar(hn()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(w){Re.setScissorTest(wt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){Lt=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let Y=0;if(w){let Z=!1;if(ge!==null){let Pe=ge.texture.format;Z=g.has(Pe)}if(Z){let Pe=ge.texture.type,Ve=u.has(Pe),Ie=F.getClearColor(),Ue=F.getClearAlpha(),Ke=Ie.r,Qe=Ie.g,pt=Ie.b;Ve?(v[0]=Ke,v[1]=Qe,v[2]=pt,v[3]=Ue,W.clearBufferuiv(W.COLOR,0,v)):(D[0]=Ke,D[1]=Qe,D[2]=pt,D[3]=Ue,W.clearBufferiv(W.COLOR,0,D))}else Y|=W.COLOR_BUFFER_BIT}B&&(Y|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),F.dispose(),Se.dispose(),te.dispose(),Je.dispose(),We.dispose(),I.dispose(),ye.dispose(),K.dispose(),Ce.dispose(),$e.dispose(),fe.dispose(),be.dispose(),be.removeEventListener("sessionstart",Zi),be.removeEventListener("sessionend",Ji),Sn.stop()};function Fe(w){w.preventDefault(),Il("WebGLRenderer: Context Lost."),O=!0}function ot(){Il("WebGLRenderer: Context Restored."),O=!1;let w=Tt.autoReset,B=Ae.enabled,J=Ae.autoUpdate,Y=Ae.needsUpdate,Z=Ae.type;je(),Tt.autoReset=w,Ae.enabled=B,Ae.autoUpdate=J,Ae.needsUpdate=Y,Ae.type=Z}function ke(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ft(w){let B=w.target;B.removeEventListener("dispose",ft),Ut(B)}function Ut(w){Cn(w),We.remove(w)}function Cn(w){let B=We.get(w).programs;B!==void 0&&(B.forEach(function(J){fe.releaseProgram(J)}),w.isShaderMaterial&&fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,J,Y,Z,Pe){B===null&&(B=Bt);let Ve=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ie=re(w,B,J,Y,Z);Re.setMaterial(Y,Ve);let Ue=J.index,Ke=1;if(Y.wireframe===!0){if(Ue=K.getWireframeAttribute(J),Ue===void 0)return;Ke=2}let Qe=J.drawRange,pt=J.attributes.position,qe=Qe.start*Ke,mt=(Qe.start+Qe.count)*Ke;Pe!==null&&(qe=Math.max(qe,Pe.start*Ke),mt=Math.min(mt,(Pe.start+Pe.count)*Ke)),Ue!==null?(qe=Math.max(qe,0),mt=Math.min(mt,Ue.count)):pt!=null&&(qe=Math.max(qe,0),mt=Math.min(mt,pt.count));let jt=mt-qe;if(jt<0||jt===1/0)return;Ce.setup(Z,Y,Ie,J,Ue);let At,Dt=se;if(Ue!==null&&(At=M.get(Ue),Dt=Me,Dt.setIndex(At)),Z.isMesh)Y.wireframe===!0?(Re.setLineWidth(Y.wireframeLinewidth*hn()),Dt.setMode(W.LINES)):Dt.setMode(W.TRIANGLES);else if(Z.isLine){let Jt=Y.linewidth;Jt===void 0&&(Jt=1),Re.setLineWidth(Jt*hn()),Z.isLineSegments?Dt.setMode(W.LINES):Z.isLineLoop?Dt.setMode(W.LINE_LOOP):Dt.setMode(W.LINE_STRIP)}else Z.isPoints?Dt.setMode(W.POINTS):Z.isSprite&&Dt.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,He=Z._multiDrawCounts,nn=Z._multiDrawCount,Et=Ue?M.get(Ue).bytesPerElement:1,ri=We.get(Y).currentProgram.getUniforms();for(let Qt=0;Qt<nn;Qt++)ri.setValue(W,"_gl_DrawID",Qt),Dt.render(Jt[Qt]/Et,He[Qt])}else if(Z.isInstancedMesh)Dt.renderInstances(qe,jt,Z.count);else if(J.isInstancedBufferGeometry){let Jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,He=Math.min(J.instanceCount,Jt);Dt.renderInstances(qe,jt,He)}else Dt.render(qe,jt)};function ai(w,B,J,Y){V!==null&&w.isNodeMaterial&&V.setObject(Y,w),Ct===!0&&ce.setState(w,J,!1),w.transparent===!0&&w.side===Xt&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,y(w,B,Y),w.side=Pi,w.needsUpdate=!0,y(w,B,Y),w.side=Xt):y(w,B,Y)}this.compile=function(w,B,J=null){J===null&&(J=w),V!==null&&V.renderStart(w,B,J),N=te.get(J),N.init(B),E.push(N),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),w!==J&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),N.setupLights(),V!==null&&V.updateLights(N.state.lightsArray),qt=this.localClippingEnabled,Ct=ce.init(this.clippingPlanes,qt),Ct===!0&&ce.setGlobalState(this.clippingPlanes,B),V!==null&&Ae.render(N.state.shadowsArray,J,B);let Y=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let Ve=0;Ve<Pe.length;Ve++){let Ie=Pe[Ve];ai(Ie,J,B,Z),Y.add(Ie)}else ai(Pe,J,B,Z),Y.add(Pe)}),N=E.pop(),V!==null&&V.renderEnd(),Y},this.compileAsync=function(w,B,J=null){let Y=this.compile(w,B,J);return new Promise(Z=>{function Pe(){if(Y.forEach(function(Ve){let Ue=We.get(Ve).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(Ve)}),Y.size===0){Z(w);return}setTimeout(Pe,10)}gt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Di=null;function jn(w){Di&&Di(w)}function Zi(){Sn.stop()}function Ji(){Sn.start()}let Sn=new Jh;Sn.setAnimationLoop(jn),typeof self!="undefined"&&Sn.setContext(self),this.setAnimationLoop=function(w){Di=w,be.setAnimationLoop(w),w===null?Sn.stop():Sn.start()},be.addEventListener("sessionstart",Zi),be.addEventListener("sessionend",Ji),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(w,B);let J=be.enabled===!0&&be.isPresenting===!0,Y=X!==null&&(ge===null||J)&&X.begin(G,ge);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(B),B=be.getCamera()),w.isScene===!0&&w.onBeforeRender(G,w,B,ge),N=te.get(w,E.length),N.init(B),N.state.textureUnits=Je.getTextureUnits(),E.push(N),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Rt.setFromArrayCamera(B):dt.setFromProjectionMatrix(Te,Ln,B.reversedDepth),qt=this.localClippingEnabled,Ct=ce.init(this.clippingPlanes,qt),k=Se.get(w,_.length),k.init(),_.push(k),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Ve=G.xr.getDepthSensingMesh();Ve!==null&&bn(Ve,B,-1/0,G.sortObjects)}bn(w,B,0,G.sortObjects),k.finish(),V!==null&&V.updateLights(N.state.lightsArray),G.sortObjects===!0&&k.sort(st,Lt),Nt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Nt&&F.addToRenderList(k,w),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&ce.beginShadows();let Z=N.state.shadowsArray;if(Ae.render(Z,w,B),Ct===!0&&ce.endShadows(),(Y&&X.hasRenderPass())===!1){let Ve=k.opaque,Ie=k.transmissive;if(N.setupLights(),B.isArrayCamera){let Ue=B.cameras;if(Ie.length>0)for(let Ke=0,Qe=Ue.length;Ke<Qe;Ke++){let pt=Ue[Ke];Ui(Ve,Ie,w,pt)}Nt&&F.render(w);for(let Ke=0,Qe=Ue.length;Ke<Qe;Ke++){let pt=Ue[Ke];Ni(k,w,pt,pt.viewport)}}else Ie.length>0&&Ui(Ve,Ie,w,B),Nt&&F.render(w),Ni(k,w,B)}ge!==null&&ne===0&&(Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge)),Y&&X.end(G),w.isScene===!0&&w.onAfterRender(G,w,B),Ce.resetDefaultState(),ee=-1,pe=null,E.pop(),E.length>0?(N=E[E.length-1],Je.setTextureUnits(N.state.textureUnits),Ct===!0&&ce.setGlobalState(G.clippingPlanes,N.state.camera)):N=null,_.pop(),_.length>0?k=_[_.length-1]:k=null,V!==null&&V.renderEnd()};function bn(w,B,J,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){let Ve=B.isArrayCamera?Rt:dt;if(!w.frustumCulled||w.intersectsFrustum(Ve)){Y&&at.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let Ie=ye.update(w),Ue=w.material;Ue.visible&&k.push(w,Ie,Ue,J,at.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ve=B.isArrayCamera?Rt:dt;if(!w.frustumCulled||w.intersectsFrustum(Ve)){let Ie=ye.update(w),Ue=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),at.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),at.copy(Ie.boundingSphere.center)),at.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Ue)){let Ke=Ie.groups;for(let Qe=0,pt=Ke.length;Qe<pt;Qe++){let qe=Ke[Qe],mt=Ue[qe.materialIndex];mt&&mt.visible&&k.push(w,Ie,mt,J,at.z,qe,B)}}else Ue.visible&&k.push(w,Ie,Ue,J,at.z,null,B)}}}let Pe=w.children;for(let Ve=0,Ie=Pe.length;Ve<Ie;Ve++)bn(Pe[Ve],B,J,Y)}function Ni(w,B,J,Y){let{opaque:Z,transmissive:Pe,transparent:Ve}=w;N.setupLightsView(J),Ct===!0&&ce.setGlobalState(G.clippingPlanes,J),Y&&Re.viewport(xe.copy(Y)),Z.length>0&&P(Z,B,J),Pe.length>0&&P(Pe,B,J),Ve.length>0&&P(Ve,B,J),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ui(w,B,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[Y.id]===void 0){let qe=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:qe?Gn:Mn,minFilter:mi,samples:Math.max(4,z.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Pe=N.state.transmissionRenderTarget[Y.id],Ve=Y.viewport||xe;Pe.setSize(Ve.z*G.transmissionResolutionScale,Ve.w*G.transmissionResolutionScale);let Ie=G.getRenderTarget(),Ue=G.getActiveCubeFace(),Ke=G.getActiveMipmapLevel();G.setRenderTarget(Pe),G.getClearColor(de),Ne=G.getClearAlpha(),Ne<1&&G.setClearColor(16777215,.5),G.clear(),Nt&&F.render(J);let Qe=G.toneMapping;G.toneMapping=ni;let pt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),N.setupLightsView(Y),Ct===!0&&ce.setGlobalState(G.clippingPlanes,Y),P(w,J,Y),Je.updateMultisampleRenderTarget(Pe),Je.updateRenderTargetMipmap(Pe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let mt=0,jt=B.length;mt<jt;mt++){let At=B[mt],{object:Dt,geometry:Jt,material:He,group:nn}=At;if(He.side===Xt&&Dt.layers.test(Y.layers)){let Et=He.side;He.side=ln,He.needsUpdate=!0,x(Dt,J,Y,Jt,He,nn),He.side=Et,He.needsUpdate=!0,qe=!0}}qe===!0&&(Je.updateMultisampleRenderTarget(Pe),Je.updateRenderTargetMipmap(Pe))}G.setRenderTarget(Ie,Ue,Ke),G.setClearColor(de,Ne),pt!==void 0&&(Y.viewport=pt),G.toneMapping=Qe}function P(w,B,J){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Pe=w.length;Z<Pe;Z++){let Ve=w[Z],{object:Ie,geometry:Ue,group:Ke}=Ve,Qe=Ve.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),Ie.layers.test(J.layers)&&x(Ie,B,J,Ue,Qe,Ke)}}function x(w,B,J,Y,Z,Pe){V!==null&&Z.isNodeMaterial&&V.setObject(w,Z),w.onBeforeRender(G,B,J,Y,Z,Pe),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(G,B,J,Y,w,Pe),Z.transparent===!0&&Z.side===Xt&&Z.forceSinglePass===!1?(Z.side=ln,Z.needsUpdate=!0,G.renderBufferDirect(J,B,Y,Z,w,Pe),Z.side=Pi,Z.needsUpdate=!0,G.renderBufferDirect(J,B,Y,Z,w,Pe),Z.side=Xt):G.renderBufferDirect(J,B,Y,Z,w,Pe),w.onAfterRender(G,B,J,Y,Z,Pe)}function C(w){let B=0;for(let J of w)J.texture!==null&&B++;return B}function y(w,B,J){B.isScene!==!0&&(B=Bt);let Y=We.get(w),Z=N.state.lights,Pe=N.state.shadowsArray,Ve=Z.state.version,Ie=fe.getParameters(w,Z.state,Pe,B,J,N.state.lightProbeGridArray),Ue=fe.getProgramCacheKey(Ie),Ke=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=I.get(w.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",ft),Ke=new Map,Y.programs=Ke,Y.programVariants=new Map);let pt=Ke.get(Ue);if(pt!==void 0){if(Y.currentProgram===pt&&Y.lightsStateVersion===Ve)return ae(w,Ie),pt}else Ie.uniforms=fe.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,J,Ie),w.onBeforeCompile(Ie,G),pt=fe.acquireProgram(Ie,Ue),Ke.set(Ue,pt),Y.uniforms=Ie.uniforms;let qe=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=ce.uniform),ae(w,Ie),Y.needsLights=De(w),Y.lightsStateVersion=Ve,Y.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.sunLights.value=Z.state.sun,qe.sunLightShadows.value=Z.state.sunShadow,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.sunShadowMatrix.value=Z.state.sunShadowMatrix,qe.sunShadowCascade.value=Z.state.sunShadowCascade,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=C(N.state.lightProbeGridArray),Y.currentProgram=pt,Y.uniformsList=null,pt}function ue(w,B,J,Y,Z){let Pe=We.get(w),Ve=Pe.currentProgram.id+","+Y+","+Z,Ie=Pe.programVariants.get(Ve);return Ie===void 0?(Ie=y(w,B,J),Pe.programVariants.set(Ve,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=Y,Pe.toneMapping=Z),Ie}function oe(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Os.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ae(w,B){let J=We.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function re(w,B,J,Y,Z){B.isScene!==!0&&(B=Bt),Je.resetTextureUnits();let Pe=B.fog,Ve=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Ie=ge===null?G.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:vt.workingColorSpace,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ke=I.get(Y.envMap||Ve,Ue),Qe=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qe=!!J.morphAttributes.position,mt=!!J.morphAttributes.normal,jt=!!J.morphAttributes.color,At=ni;Y.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(At=G.toneMapping);let Dt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Jt=Dt!==void 0?Dt.length:0,He=We.get(Y),nn=N.state.lights;if(Ct===!0&&(qt===!0||w!==pe)){let zt=w===pe&&Y.id===ee;ce.setState(Y,w,zt)}let Et=!1,ri=!1;Y.version===He.__version?He.needsLights&&He.lightsStateVersion!==nn.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Ke||Y.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ce.numPlanes||He.numIntersection!==ce.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==pt||He.morphTargets!==qe||He.morphNormals!==mt||He.morphColors!==jt||He.morphTargetsCount!==Jt||He.numLightProbeGrids!==C(N.state.lightProbeGridArray)?Et=!0:(He.outputColorSpace!==Ie||He.toneMapping!==At)&&(ri=!0):(Et=!0,He.__version=Y.version);let Qt=He.currentProgram;(Et===!0||ri===!0)&&(Qt=ri===!0?ue(Y,B,Z,Ie,At):y(Y,B,Z),V&&Y.isNodeMaterial&&V.onUpdateProgram(Y,Qt,He));let Fi=!1,Dn=!1,un=!1,bt=Qt.getUniforms(),Kt=He.uniforms;if(Re.useProgram(Qt.program)&&(Fi=!0,Dn=!0,un=!0),Y.id!==ee&&(ee=Y.id,Dn=!0),Fi||pe!==w){Re.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),bt.setValue(W,"projectionMatrix",w.projectionMatrix),bt.setValue(W,"viewMatrix",w.matrixWorldInverse);let xt=bt.map.cameraPosition;xt!==void 0&&xt.setValue(W,Oe.setFromMatrixPosition(w.matrixWorld)),z.logarithmicDepthBuffer&&bt.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&bt.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),pe!==w&&(pe=w,Dn=!0,un=!0)}if(He.needsLights&&(nn.state.sunShadowMap.length>0&&bt.setValue(W,"sunShadowMap",nn.state.sunShadowMap,Je),nn.state.directionalShadowMap.length>0&&bt.setValue(W,"directionalShadowMap",nn.state.directionalShadowMap,Je),nn.state.spotShadowMap.length>0&&bt.setValue(W,"spotShadowMap",nn.state.spotShadowMap,Je),nn.state.pointShadowMap.length>0&&bt.setValue(W,"pointShadowMap",nn.state.pointShadowMap,Je)),Z.isSkinnedMesh){bt.setOptional(W,Z,"bindMatrix"),bt.setOptional(W,Z,"bindMatrixInverse");let zt=Z.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),bt.setValue(W,"boneTexture",zt.boneTexture,Je))}Z.isBatchedMesh&&(bt.setOptional(W,Z,"batchingTexture"),bt.setValue(W,"batchingTexture",Z._matricesTexture,Je),bt.setOptional(W,Z,"batchingIdTexture"),bt.setValue(W,"batchingIdTexture",Z._indirectTexture,Je),bt.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&bt.setValue(W,"batchingColorTexture",Z._colorsTexture,Je));let kn=J.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&he.update(Z,J,Qt),(Dn||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,bt.setValue(W,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Kt.envMapIntensity.value=B.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=h0()),Dn){if(bt.setValue(W,"toneMappingExposure",G.toneMappingExposure),He.needsLights&&_e(Kt,un),Pe&&Y.fog===!0&&Ee.refreshFogUniforms(Kt,Pe),Ee.refreshMaterialUniforms(Kt,Y,we,nt,N.state.transmissionRenderTarget[w.id]),He.needsLights&&He.numLightProbeGrids>0){let zt=A,xt=0;for(let wn of N.state.lightProbeGridArray)wn.texture!==null&&(zt.textures[xt]=wn.texture,zt.min[xt]=wn.boundingBox.min,zt.max[xt]=wn.boundingBox.max,zt.resolution[xt]=wn.resolution,xt++);for(let wn in zt)zt[wn].length=xt;Kt.probesSH.value=zt.textures,Kt.probesMin.value=zt.min,Kt.probesMax.value=zt.max,Kt.probesResolution.value=zt.resolution}Os.upload(W,oe(He),Kt,Je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Os.upload(W,oe(He),Kt,Je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&bt.setValue(W,"center",Z.center),bt.setValue(W,"modelViewMatrix",Z.modelViewMatrix),bt.setValue(W,"normalMatrix",Z.normalMatrix),bt.setValue(W,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let zt=Y.uniformsGroups;for(let xt=0,wn=zt.length;xt<wn;xt++){let Qi=zt[xt];$e.update(Qi,Qt),$e.bind(Qi,Qt)}}return Qt}function _e(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function De(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(w,B,J){let Y=We.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),We.get(w.texture).__webglTexture=B,We.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let J=We.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){ge=w,le=B,ne=J;let Y=null,Z=!1,Pe=!1;if(w){let Ie=We.get(w);if(Ie.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(W.FRAMEBUFFER,Ie.__webglFramebuffer),xe.copy(w.viewport),Ge.copy(w.scissor),it=w.scissorTest,Re.viewport(xe),Re.scissor(Ge),Re.setScissorTest(it),ee=-1;return}else if(Ie.__webglFramebuffer===void 0)Je.setupRenderTarget(w);else if(Ie.__hasExternalTextures)Je.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(Ie.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Pe=!0);let Ke=We.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?Y=Ke[B][J]:Y=Ke[B],Z=!0):w.samples>0&&Je.useMultisampledRTT(w)===!1?Y=We.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[J]:Y=Ke,xe.copy(w.viewport),Ge.copy(w.scissor),it=w.scissorTest}else xe.copy(tt).multiplyScalar(we).floor(),Ge.copy(St).multiplyScalar(we).floor(),it=wt;if(J!==0&&(Y=$),Re.bindFramebuffer(W.FRAMEBUFFER,Y)&&Re.drawBuffers(w,Y),Re.viewport(xe),Re.scissor(Ge),Re.setScissorTest(it),Z){let Ie=We.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,J)}else if(Pe){let Ie=B;for(let Ue=0;Ue<w.textures.length;Ue++){let Ke=We.get(w.textures[Ue]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ue,Ke.__webglTexture,J,Ie)}}else if(w!==null&&J!==0){let Ie=We.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ie.__webglTexture,J)}ee=-1};function Ze(w){let B=We.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=z.textureFormatReadable(w.format),B.__typeReadable=z.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,J,Y,Z,Pe,Ve,Ie=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Re.bindFramebuffer(W.FRAMEBUFFER,Ue);try{let Ke=w.textures[Ie],Qe=Ke.format,pt=Ke.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ie);let qe=Ze(Ke);if(qe.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&J>=0&&J<=w.height-Z&&W.readPixels(B,J,Y,Z,ve.convert(Qe),ve.convert(pt),Pe)}finally{let Ke=ge!==null?We.get(ge).__webglFramebuffer:null;Re.bindFramebuffer(W.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,Y,Z,Pe,Ve,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(B>=0&&B<=w.width-Y&&J>=0&&J<=w.height-Z){Re.bindFramebuffer(W.FRAMEBUFFER,Ue);let Ke=w.textures[Ie],Qe=Ke.format,pt=Ke.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ie);let qe=Ze(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,mt),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(B,J,Y,Z,ve.convert(Qe),ve.convert(pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let jt=ge!==null?We.get(ge).__webglFramebuffer:null;Re.bindFramebuffer(W.FRAMEBUFFER,jt);let At=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Sh(W,At,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,mt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(mt),W.deleteSync(At),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(w.image.width*Y),Pe=Math.floor(w.image.height*Y),Ve=B!==null?B.x:0,Ie=B!==null?B.y:0;Je.setTexture2D(w,0),W.copyTexSubImage2D(W.TEXTURE_2D,J,0,0,Ve,Ie,Z,Pe),Re.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,Y=null,Z=0,Pe=0){let Ve,Ie,Ue,Ke,Qe,pt,qe,mt,jt,At=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(J!==null)Ve=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Ue=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,Qe=J.min.y,pt=J.isBox3?J.min.z:0;else{let bt=Math.pow(2,-Z);Ve=Math.floor(At.width*bt),Ie=Math.floor(At.height*bt),w.isDataArrayTexture?Ue=At.depth:w.isData3DTexture?Ue=Math.floor(At.depth*bt):Ue=1,Ke=0,Qe=0,pt=0}Y!==null?(qe=Y.x,mt=Y.y,jt=Y.z):(qe=0,mt=0,jt=0);let Dt=ve.convert(B.format),Jt=ve.convert(B.type),He;B.isData3DTexture?(Je.setTexture3D(B,0),He=W.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Je.setTexture2DArray(B,0),He=W.TEXTURE_2D_ARRAY):(Je.setTexture2D(B,0),He=W.TEXTURE_2D),Re.activeTexture(W.TEXTURE0),Re.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,B.flipY),Re.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Re.pixelStorei(W.UNPACK_ALIGNMENT,B.unpackAlignment);let nn=Re.getParameter(W.UNPACK_ROW_LENGTH),Et=Re.getParameter(W.UNPACK_IMAGE_HEIGHT),ri=Re.getParameter(W.UNPACK_SKIP_PIXELS),Qt=Re.getParameter(W.UNPACK_SKIP_ROWS),Fi=Re.getParameter(W.UNPACK_SKIP_IMAGES);Re.pixelStorei(W.UNPACK_ROW_LENGTH,At.width),Re.pixelStorei(W.UNPACK_IMAGE_HEIGHT,At.height),Re.pixelStorei(W.UNPACK_SKIP_PIXELS,Ke),Re.pixelStorei(W.UNPACK_SKIP_ROWS,Qe),Re.pixelStorei(W.UNPACK_SKIP_IMAGES,pt);let Dn=w.isDataArrayTexture||w.isData3DTexture,un=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let bt=We.get(w),Kt=We.get(B),kn=We.get(bt.__renderTarget),zt=We.get(Kt.__renderTarget);Re.bindFramebuffer(W.READ_FRAMEBUFFER,kn.__webglFramebuffer),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let xt=0;xt<Ue;xt++)Dn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(w).__webglTexture,Z,pt+xt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(B).__webglTexture,Pe,jt+xt)),W.blitFramebuffer(Ke,Qe,Ke+Ve,Qe+Ie,qe,mt,qe+Ve,mt+Ie,W.DEPTH_BUFFER_BIT,W.NEAREST);Re.bindFramebuffer(W.READ_FRAMEBUFFER,null),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||We.has(w)){let bt=We.get(w),Kt=We.get(B);Re.bindFramebuffer(W.READ_FRAMEBUFFER,L),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,ie);for(let kn=0;kn<Ue;kn++)Dn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,bt.__webglTexture,Z,pt+kn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bt.__webglTexture,Z),un?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.__webglTexture,Pe,jt+kn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Kt.__webglTexture,Pe),Z!==0?W.blitFramebuffer(Ke,Qe,Ke+Ve,Qe+Ie,qe,mt,qe+Ve,mt+Ie,W.COLOR_BUFFER_BIT,W.NEAREST):un?W.copyTexSubImage3D(He,Pe,qe,mt,jt+kn,Ke,Qe,Ve,Ie):W.copyTexSubImage2D(He,Pe,qe,mt,Ke,Qe,Ve,Ie);Re.bindFramebuffer(W.READ_FRAMEBUFFER,null),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else un?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(He,Pe,qe,mt,jt,Ve,Ie,Ue,Dt,Jt,At.data):B.isCompressedArrayTexture?W.compressedTexSubImage3D(He,Pe,qe,mt,jt,Ve,Ie,Ue,Dt,At.data):W.texSubImage3D(He,Pe,qe,mt,jt,Ve,Ie,Ue,Dt,Jt,At):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pe,qe,mt,Ve,Ie,Dt,Jt,At.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pe,qe,mt,At.width,At.height,Dt,At.data):W.texSubImage2D(W.TEXTURE_2D,Pe,qe,mt,Ve,Ie,Dt,Jt,At);Re.pixelStorei(W.UNPACK_ROW_LENGTH,nn),Re.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Et),Re.pixelStorei(W.UNPACK_SKIP_PIXELS,ri),Re.pixelStorei(W.UNPACK_SKIP_ROWS,Qt),Re.pixelStorei(W.UNPACK_SKIP_IMAGES,Fi),Pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&W.generateMipmap(He),Re.unbindTexture()},this.initRenderTarget=function(w){We.get(w).__webglFramebuffer===void 0&&Je.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Je.setTextureCube(w,0):w.isData3DTexture?Je.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Je.setTexture2DArray(w,0):Je.setTexture2D(w,0),Re.unbindTexture()},this.resetState=function(){le=0,ne=0,ge=null,Re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var hu={\u4E09\u8272\u7CF0\u5B50:{"zh-Hans":"\u4E09\u8272\u56E2\u5B50",en:"Tricolor Dango",ja:"\u4E09\u8272\u56E3\u5B50",ko:"\uC0BC\uC0C9 \uB2F9\uACE0",id:"Dango Tiga Warna"},\u91AC\u6CB9\u7CF0\u5B50:{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50",en:"Mitarashi Dango",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0",id:"Dango Mitarashi"},\u8349\u8393\u5927\u798F:{"zh-Hans":"\u8349\u8393\u5927\u798F",en:"Strawberry Daifuku",ja:"\u3044\u3061\u3054\u5927\u798F",ko:"\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Stroberi"},\u62B9\u8336:{"zh-Hans":"\u62B9\u8336",en:"Matcha",ja:"\u62B9\u8336",ko:"\uB9D0\uCC28",id:"Matcha"},"\u96A8\u4FBF\u505A\uFF01":{"zh-Hans":"\u968F\u4FBF\u505A\uFF01",en:"Surprise me!",ja:"\u304A\u307E\u304B\u305B\uFF01",ko:"\uC544\uBB34\uAC70\uB098!",id:"Terserah!"},\u5275\u4F5C\u548C\u83D3\u5B50:{"zh-Hans":"\u521B\u4F5C\u548C\u83D3\u5B50",en:"Original Creation",ja:"\u5275\u4F5C\u548C\u83D3\u5B50",ko:"\uCC3D\uC791 \uD654\uACFC\uC790",id:"Kreasi Wagashi"},\u795E\u79D8\u5927\u798F:{"zh-Hans":"\u795E\u79D8\u5927\u798F",en:"Mystery Daifuku",ja:"\u30CA\u30BE\u5927\u798F",ko:"\uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Misteri"},\u5C55\u793A\u6AC3\u52A0\u5927:{"zh-Hans":"\u5C55\u793A\u67DC\u52A0\u5927",en:"Bigger Display Case",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u62E1\u5F35",ko:"\uC9C4\uC5F4\uC7A5 \uD655\uC7A5",id:"Etalase Lebih Besar"},"\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C":{"zh-Hans":"\u5C55\u793A\u67DC\u4ECE 6 \u683C\u53D8 8 \u683C",en:"Display case goes from 6 to 8 slots",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C6\u67A0\u304B\u30898\u67A0\u306B",ko:"\uC9C4\uC5F4\uC7A5\uC774 6\uCE78\uC5D0\uC11C 8\uCE78\uC73C\uB85C",id:"Etalase dari 6 jadi 8 slot"},\u9577\u70AD\u706B:{"zh-Hans":"\u957F\u70AD\u706B",en:"Long Grill",ja:"\u9577\u3044\u70AD\u706B\u53F0",ko:"\uAE34 \uC22F\uBD88",id:"Panggangan Panjang"},"\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32":{"zh-Hans":"\u70AD\u706B\u53EF\u4EE5\u540C\u65F6\u70E4 3 \u4E32",en:"Grill 3 skewers at once",ja:"\u4E00\u5EA6\u306B3\u672C\u713C\u3051\u308B",ko:"\uD55C \uBC88\uC5D0 \uAF2C\uCE58 3\uAC1C \uAD7D\uAE30",id:"Bisa memanggang 3 tusuk sekaligus"},\u4FDD\u9BAE\u73BB\u7483\u6AC3:{"zh-Hans":"\u4FDD\u9C9C\u73BB\u7483\u67DC",en:"Fresh-Keeping Case",ja:"\u4FDD\u51B7\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9",ko:"\uC2E0\uC120 \uC9C4\uC5F4\uC7A5",id:"Etalase Penjaga Kesegaran"},"\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC":{"zh-Hans":"\u9EBB\u7CEC\u66F4\u665A\u53D8\u786C\u3001\u62B9\u8336\u66F4\u665A\u53D8\u51C9",en:"Mochi hardens later, matcha cools later",ja:"\u9905\u304C\u56FA\u304F\u306A\u308A\u306B\u304F\u304F\u3001\u62B9\u8336\u304C\u51B7\u3081\u306B\u304F\u3044",ko:"\uB5A1\uC774 \uB2A6\uAC8C \uAD73\uACE0 \uB9D0\uCC28\uAC00 \uB2A6\uAC8C \uC2DD\uC74C",id:"Mochi lebih lama mengeras, matcha lebih lama dingin"},\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577:{"zh-Hans":"\u4FDD\u9C9C\u65F6\u95F4\u518D\u52A0\u957F",en:"Stays fresh even longer",ja:"\u3055\u3089\u306B\u9577\u6301\u3061",ko:"\uC2E0\uC120\uD568\uC774 \uB354 \uC624\uB798 \uAC10",id:"Tetap segar lebih lama lagi"},\u7B49\u5019\u9577\u6905:{"zh-Hans":"\u7B49\u5019\u957F\u6905",en:"Waiting Bench",ja:"\u5F85\u5408\u30D9\u30F3\u30C1",ko:"\uB300\uAE30 \uBCA4\uCE58",id:"Bangku Tunggu"},"\u5BA2\u4EBA\u8010\u5FC3 +20%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +20%",en:"Customer patience +20%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +20%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +20%",id:"Kesabaran pelanggan +20%"},"\u5BA2\u4EBA\u8010\u5FC3 +40%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +40%",en:"Customer patience +40%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +40%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +40%",id:"Kesabaran pelanggan +40%"},\u624B\u5BEB\u62DB\u724C:{"zh-Hans":"\u624B\u5199\u62DB\u724C",en:"Handwritten Sign",ja:"\u624B\u66F8\u304D\u306E\u770B\u677F",ko:"\uC190\uAE00\uC528 \uAC04\uD310",id:"Papan Nama Tulisan Tangan"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +15%",en:"Wagashi sell for +15%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +15%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +15%",id:"Harga wagashi +15%"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +30%",en:"Wagashi sell for +30%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +30%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +30%",id:"Harga wagashi +30%"},\u62DB\u8CA1\u8C93:{"zh-Hans":"\u62DB\u8D22\u732B",en:"Lucky Cat",ja:"\u62DB\u304D\u732B",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54",id:"Kucing Keberuntungan"},"\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322":{"zh-Hans":"\u732B\u54AA\u6765\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8D22\u732B\u6253\u62DB\u547C\uFF0C\u8FD8\u4F1A\u7559\u4E0B\u9999\u6CB9\u94B1",en:"Visiting cats greet the lucky cat instead of stealing, and leave a coin",ja:"\u732B\u304C\u3064\u307E\u307F\u98DF\u3044\u305B\u305A\u62DB\u304D\u732B\u306B\u3042\u3044\u3055\u3064\u3057\u3066\u3001\u304A\u8CFD\u92AD\u3092\u7F6E\u3044\u3066\u3044\u304F",ko:"\uACE0\uC591\uC774\uAC00 \uD6D4\uCCD0 \uBA39\uC9C0 \uC54A\uACE0 \uB9C8\uB124\uD0A4\uB124\uCF54\uC5D0\uAC8C \uC778\uC0AC\uD558\uACE0 \uB3D9\uC804\uC744 \uB450\uACE0 \uAC10",id:"Kucing tidak mencuri, malah menyapa kucing keberuntungan dan meninggalkan koin"},\u5C0F\u6625:{"zh-Hans":"\u5C0F\u6625",en:"Koharu",ja:"\u5C0F\u6625",ko:"\uCF54\uD558\uB8E8",id:"Koharu"},\u770B\u5E97:{"zh-Hans":"\u770B\u5E97",en:"Shopkeeper",ja:"\u5E97\u756A",ko:"\uAC00\uAC8C \uB2F4\uB2F9",id:"Penjaga Toko"},"\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93":{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u4F1A\u8D76\u8D70\u5077\u5403\u7684\u732B",en:"Hands display-case wagashi to the customers who ordered them, and chases off cats",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3057\u3001\u3064\u307E\u307F\u98DF\u3044\u732B\u3082\u8FFD\u3044\u6255\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uACE0, \uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774\uB3C4 \uCAD3\uC544\uB0C4",id:"Memberikan wagashi di etalase ke pelanggan yang memesan, dan mengusir kucing"},\u624B\u8173\u66F4\u5FEB:{"zh-Hans":"\u624B\u811A\u66F4\u5FEB",en:"Works faster",ja:"\u3082\u3063\u3068\u7D20\u65E9\u304F",ko:"\uB354 \uBE68\uB77C\uC9D0",id:"Lebih cepat"},\u963F\u8AA0:{"zh-Hans":"\u963F\u8BDA",en:"Makoto",ja:"\u8AA0",ko:"\uB9C8\uCF54\uD1A0",id:"Makoto"},\u8077\u4EBA:{"zh-Hans":"\u804C\u4EBA",en:"Craftsman",ja:"\u8077\u4EBA",ko:"\uC7A5\uC778",id:"Pengrajin"},"\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B":{"zh-Hans":"\u5BA2\u4EBA\u70B9\u7684\u4E09\u8272\u56E2\u5B50\u3001\u9171\u6CB9\u56E2\u5B50\u3001\u8349\u8393\u5927\u798F\u67DC\u5B50\u91CC\u6CA1\u6709\u65F6\uFF0C\u5E2E\u5FD9\u505A\u4E00\u4E2A",en:"Makes a Tricolor Dango, Mitarashi Dango or Strawberry Daifuku when a customer orders one that is not in the case",ja:"\u6CE8\u6587\u3055\u308C\u305F\u4E09\u8272\u56E3\u5B50\u30FB\u307F\u305F\u3089\u3057\u56E3\u5B50\u30FB\u3044\u3061\u3054\u5927\u798F\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u306A\u3044\u3068\u304D\u3001\u4F5C\u3063\u3066\u304F\u308C\u308B",ko:"\uC8FC\uBB38\uD55C \uC0BC\uC0C9 \uB2F9\uACE0, \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0, \uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0\uAC00 \uC9C4\uC5F4\uC7A5\uC5D0 \uC5C6\uC73C\uBA74 \uD558\uB098 \uB9CC\uB4E4\uC5B4 \uC90C",id:"Membuat Dango Tiga Warna, Dango Mitarashi, atau Daifuku Stroberi yang dipesan tapi tidak ada di etalase"},\u505A\u5F97\u66F4\u5FEB:{"zh-Hans":"\u505A\u5F97\u66F4\u5FEB",en:"Makes them faster",ja:"\u3082\u3063\u3068\u65E9\u304F\u4F5C\u308B",ko:"\uB354 \uBE68\uB9AC \uB9CC\uB4E6",id:"Membuat lebih cepat"},"\u2190 \u56DE\u904A\u6232":{"zh-Hans":"\u2190 \u56DE\u6E38\u620F",en:"\u2190 Back to game",ja:"\u2190 \u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\u2190 \uAC8C\uC784\uC73C\uB85C",id:"\u2190 Kembali ke game"},"\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411":{"zh-Hans":"\u{1F4F1} \u8BF7\u628A\u624B\u673A\u8F6C\u6210\u6A2A\u5411",en:"\u{1F4F1} Please rotate your phone to landscape",ja:"\u{1F4F1} \u30B9\u30DE\u30DB\u3092\u6A2A\u5411\u304D\u306B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\u{1F4F1} \uD734\uB300\uD3F0\uC744 \uAC00\uB85C\uB85C \uB3CC\uB824 \uC8FC\uC138\uC694",id:"\u{1F4F1} Putar ponsel ke mode lanskap"},\u548C\u679C\u5B50\u5C4B:{"zh-Hans":"\u548C\u679C\u5B50\u5C4B",en:"Wagashi Shop",ja:"\u548C\u83D3\u5B50\u5C4B",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C",id:"Toko Wagashi"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B",en:"Kanpai! Izakaya",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C",id:"Kanpai! Izakaya"},\u7C89\u767D\u7389:{"zh-Hans":"\u7C89\u767D\u7389",en:"Pink Mochi",ja:"\u30D4\u30F3\u30AF\u767D\u7389",ko:"\uBD84\uD64D \uACBD\uB2E8",id:"Mochi Pink"},\u767D\u767D\u7389:{"zh-Hans":"\u767D\u767D\u7389",en:"White Mochi",ja:"\u767D\u3044\u767D\u7389",ko:"\uD770 \uACBD\uB2E8",id:"Mochi Putih"},\u7DA0\u767D\u7389:{"zh-Hans":"\u7EFF\u767D\u7389",en:"Green Mochi",ja:"\u7DD1\u306E\u767D\u7389",ko:"\uCD08\uB85D \uACBD\uB2E8",id:"Mochi Hijau"},\u7AF9\u7C64:{"zh-Hans":"\u7AF9\u7B7E",en:"Skewer",ja:"\u7AF9\u4E32",ko:"\uAF2C\uCE58",id:"Tusuk Sate"},\u9905\u76AE:{"zh-Hans":"\u997C\u76AE",en:"Mochi Wrap",ja:"\u9905\u306E\u76AE",ko:"\uB5A1\uD53C",id:"Kulit Mochi"},\u7D05\u8C46\u9921:{"zh-Hans":"\u7EA2\u8C46\u9985",en:"Red Bean",ja:"\u3042\u3093\u3053",ko:"\uD325\uC18C",id:"Pasta Kacang Merah"},\u8349\u8393:{"zh-Hans":"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054",ko:"\uB538\uAE30",id:"Stroberi"},\u62B9\u8336\u7C89:{"zh-Hans":"\u62B9\u8336\u7C89",en:"Matcha Powder",ja:"\u62B9\u8336\u7C89",ko:"\uB9D0\uCC28 \uAC00\uB8E8",id:"Bubuk Matcha"},\u71B1\u6C34:{"zh-Hans":"\u70ED\u6C34",en:"Hot Water",ja:"\u304A\u6E6F",ko:"\uB728\uAC70\uC6B4 \uBB3C",id:"Air Panas"},\u70AD\u706B:{"zh-Hans":"\u70AD\u706B",en:"Charcoal Grill",ja:"\u70AD\u706B",ko:"\uC22F\uBD88",id:"Panggangan"},\u4F5C\u696D\u677F:{"zh-Hans":"\u4F5C\u4E1A\u677F",en:"Work Board",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uD310",id:"Papan Kerja"},\u91AC\u6C41:{"zh-Hans":"\u9171\u6C41",en:"Sauce",ja:"\u305F\u308C",ko:"\uC18C\uC2A4",id:"Saus"},\u8336\u5E2D:{"zh-Hans":"\u8336\u5E2D",en:"Tea Mat",ja:"\u8336\u5E2D",ko:"\uB2E4\uC11D",id:"Tikar Teh"},\u4E1F\u6389:{"zh-Hans":"\u4E22\u6389",en:"Trash",ja:"\u6368\u3066\u308B",ko:"\uBC84\uB9AC\uAE30",id:"Buang"},\u505A\u6CD5:{"zh-Hans":"\u505A\u6CD5",en:"Recipes",ja:"\u4F5C\u308A\u65B9",ko:"\uB9CC\uB4DC\uB294 \uBC95",id:"Resep"},"<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"<b>\u4E09\u8272\u56E2\u5B50</b>\uFF1A\u70B9\u7AF9\u7B7E \u2192 \u4F9D\u5E8F\u70B9\u7C89\u30FB\u767D\u30FB\u7EFF \u2192 \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"<b>Tricolor Dango</b>: tap Skewer \u2192 Pink, White, Green in order \u2192 tap the Work Board",ja:"<b>\u4E09\u8272\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u30D4\u30F3\u30AF\u30FB\u767D\u30FB\u7DD1\u306E\u9806\u306B \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"<b>\uC0BC\uC0C9 \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uBD84\uD64D\xB7\uD770\xB7\uCD08\uB85D \uC21C\uC11C\uB85C \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD558\uBA74 \uC644\uC131",id:"<b>Dango Tiga Warna</b>: ketuk Tusuk Sate \u2192 Pink, Putih, Hijau berurutan \u2192 ketuk Papan Kerja"},"<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210":{"zh-Hans":"<b>\u9171\u6CB9\u56E2\u5B50</b>\uFF1A\u7AF9\u7B7E \u2192 \u767D\u767D\u767D \u2192 \u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC4\uFF08\u95EA\u5149\uFF09\u65F6\u70B9\u5B83\uFF0C\u6CBE\u9171\u5B8C\u6210",en:"<b>Mitarashi Dango</b>: Skewer \u2192 White \xD73 \u2192 tap the Work Board to put it on the grill \u2192 tap it when golden (sparkling) to dip in sauce",ja:"<b>\u307F\u305F\u3089\u3057\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u767D\xD73 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u70AD\u706B\u3078 \u2192 \u3053\u3093\u304C\u308A\uFF08\u30AD\u30E9\u30C3\uFF09\u3057\u305F\u3089\u30BF\u30C3\u30D7\u3001\u305F\u308C\u3092\u4ED8\u3051\u3066\u5B8C\u6210",ko:"<b>\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uD770\uC0C9 \xD73 \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC22F\uBD88\uC5D0 \uC62C\uB9AC\uAE30 \u2192 \uB178\uB987\uD574\uC9C0\uBA74(\uBC18\uC9DD) \uD0ED\uD574\uC11C \uC18C\uC2A4 \uBB3B\uD788\uAE30",id:"<b>Dango Mitarashi</b>: Tusuk Sate \u2192 Putih \xD73 \u2192 ketuk Papan Kerja untuk dipanggang \u2192 ketuk saat keemasan (berkilau) untuk dicelup saus"},"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86":{"zh-Hans":"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u70B9\u997C\u76AE \u2192 \u7EA2\u8C46\u9985 \u2192 \u8349\u8393 \u2192 \u8FDE\u70B9\u4F5C\u4E1A\u677F 3 \u4E0B\u5305\u8D77\u6765",en:"<b>Strawberry Daifuku</b>: Mochi Wrap \u2192 Red Bean Paste \u2192 Strawberry \u2192 tap the Work Board 3 times to wrap it",ja:"<b>\u3044\u3061\u3054\u5927\u798F</b>\uFF1A\u9905\u306E\u76AE \u2192 \u3042\u3093\u3053 \u2192 \u3044\u3061\u3054 \u2192 \u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\u3067\u5305\u3080",ko:"<b>\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0</b>: \uB5A1\uD53C \u2192 \uD325\uC18C \u2192 \uB538\uAE30 \u2192 \uC791\uC5C5\uD310\uC744 3\uBC88 \uD0ED\uD574\uC11C \uAC10\uC2F8\uAE30",id:"<b>Daifuku Stroberi</b>: Kulit Mochi \u2192 Pasta Kacang Merah \u2192 Stroberi \u2192 ketuk Papan Kerja 3 kali untuk membungkus"},"<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1":{"zh-Hans":"<b>\u62B9\u8336</b>\uFF1A\u70B9\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u70ED\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u6765\u56DE\u5237</b>\u5230\u8D77\u6CE1",en:"<b>Matcha</b>: tap the Tea Mat for a bowl \u2192 Matcha Powder \u2192 Hot Water \u2192 <b>swipe left and right</b> over the bowl until frothy",ja:"<b>\u62B9\u8336</b>\uFF1A\u8336\u5E2D\u306B\u8336\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u304A\u6E6F \u2192 \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092<b>\u5DE6\u53F3\u306B\u5F80\u5FA9</b>\u3057\u3066\u6CE1\u7ACB\u3066\u308B",ko:"<b>\uB9D0\uCC28</b>: \uB2E4\uC11D\uC744 \uD0ED\uD574 \uADF8\uB987 \uB193\uAE30 \u2192 \uB9D0\uCC28 \uAC00\uB8E8 \u2192 \uB728\uAC70\uC6B4 \uBB3C \u2192 \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 <b>\uC88C\uC6B0\uB85C \uC655\uBCF5</b>\uD574 \uAC70\uD488 \uB0B4\uAE30",id:"<b>Matcha</b>: ketuk Tikar Teh untuk mangkuk \u2192 Bubuk Matcha \u2192 Air Panas \u2192 <b>geser kiri-kanan</b> di atas mangkuk sampai berbusa"},"\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002":{"zh-Hans":"\u505A\u597D\u7684\u4F1A\u8FDB\u5C55\u793A\u67DC\uFF1B<b>\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u4F1A\u53D8\u786C\u3001\u62B9\u8336\u4F1A\u53D8\u51C9\uFF08\u53EA\u5356\u534A\u4EF7\uFF09\u3002",en:"Finished items go into the display case; <b>tap a wagashi in the case</b> to give it to the customer who ordered it. Left too long, mochi hardens and matcha cools (half price).",ja:"\u3067\u304D\u305F\u3082\u306E\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3078\u3002<b>\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u30BF\u30C3\u30D7</b>\u3059\u308B\u3068\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305B\u308B\u3002\u7F6E\u304D\u3059\u304E\u308B\u3068\u9905\u306F\u56FA\u304F\u3001\u62B9\u8336\u306F\u51B7\u3081\u308B\uFF08\u534A\u984D\uFF09\u3002",ko:"\uC644\uC131\uD488\uC740 \uC9C4\uC5F4\uC7A5\uC73C\uB85C \uAC11\uB2C8\uB2E4. <b>\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uD0ED</b>\uD558\uBA74 \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC804\uB2EC\uB3FC\uC694. \uB108\uBB34 \uC624\uB798 \uB450\uBA74 \uB5A1\uC740 \uAD73\uACE0 \uB9D0\uCC28\uB294 \uC2DD\uC5B4\uC694(\uBC18\uAC12).",id:"Yang sudah jadi masuk etalase; <b>ketuk wagashi di etalase</b> untuk memberikannya ke pemesan. Kalau terlalu lama, mochi mengeras dan matcha dingin (setengah harga)."},"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002":{"zh-Hans":"<b>\u81EA\u7531\u521B\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u4E1A\u677F\u4E0A\u53E0\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u7AF9\u7B7E\u60F3\u4E32\u591A\u957F\u5C31\u591A\u957F\uFF1B\u997C\u76AE\u5F00\u5934\u5305\u522B\u7684\u4E1C\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u521B\u4F5C\u54C1\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u5938\u5F20\u8D8A\u503C\u94B1\uFF09\uFF0C\u6CA1\u4EBA\u70B9\u5C31\u5F53\u62DB\u5F85\u9001\u7ED9\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8BA9\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002",en:'<b>Free creation</b>: stack any ingredient on the Work Board (the taller, the wobblier \u2014 too tall and it falls); skewers can be as long as you like; wrap anything in a Mochi Wrap for a Mystery Daifuku. Give creations to "Surprise me!" customers (the crazier, the pricier), or treat the customer who has waited longest so they wait a bit more.',ja:"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u3069\u3093\u306A\u98DF\u6750\u3082\u4F5C\u696D\u53F0\u306B\u7A4D\u3081\u308B\uFF08\u9AD8\u3044\u307B\u3069\u63FA\u308C\u3066\u3001\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u7AF9\u4E32\u306F\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B\u3002\u9905\u306E\u76AE\u3067\u4F55\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\u3002\u5275\u4F5C\u54C1\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u3078\uFF08\u6D3E\u624B\u306A\u307B\u3069\u9AD8\u3044\uFF09\u3002\u3044\u306A\u3051\u308C\u3070\u4E00\u756A\u5F85\u3063\u3066\u3044\u308B\u4EBA\u3078\u30B5\u30FC\u30D3\u30B9\u3059\u308B\u3068\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066\u304F\u308C\u308B\u3002",ko:'<b>\uC790\uC720 \uCC3D\uC791</b>: \uC5B4\uB5A4 \uC7AC\uB8CC\uB4E0 \uC791\uC5C5\uD310\uC5D0 \uC313\uC744 \uC218 \uC788\uC5B4\uC694(\uB192\uC744\uC218\uB85D \uD754\uB4E4\uB9AC\uACE0 \uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694). \uAF2C\uCE58\uB294 \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C, \uB5A1\uD53C\uB85C \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0. \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C(\uACFC\uD560\uC218\uB85D \uBE44\uC2F8\uC694), \uC5C6\uC73C\uBA74 \uAC00\uC7A5 \uC624\uB798 \uAE30\uB2E4\uB9B0 \uC190\uB2D8\uC5D0\uAC8C \uC11C\uBE44\uC2A4\uB85C \uC8FC\uBA74 \uC870\uAE08 \uB354 \uAE30\uB2E4\uB824 \uC918\uC694.',id:'<b>Kreasi bebas</b>: tumpuk bahan apa pun di Papan Kerja (makin tinggi makin goyang, terlalu tinggi bisa roboh); tusuk sate boleh sepanjang apa pun; bungkus apa saja dengan Kulit Mochi jadi Daifuku Misteri. Berikan kreasi ke pelanggan "Terserah!" (makin heboh makin mahal), atau jadikan bonus untuk pelanggan yang menunggu paling lama agar ia mau menunggu sedikit lagi.'},"\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01":{"zh-Hans":"\u5C0F\u5FC3\u5077\u5403\u7684\u732B\uFF0C\u770B\u5230\u5C31\u70B9\u7260\uFF01",en:"Watch out for the snack-stealing cat \u2014 tap it when you see it!",ja:"\u3064\u307E\u307F\u98DF\u3044\u732B\u306B\u6CE8\u610F\u3001\u898B\u3064\u3051\u305F\u3089\u30BF\u30C3\u30D7\uFF01",ko:"\uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774 \uC870\uC2EC, \uBCF4\uC774\uBA74 \uD0ED!",id:"Awas kucing pencuri camilan, ketuk kalau terlihat!"},\u77E5\u9053\u4E86:{"zh-Hans":"\u77E5\u9053\u4E86",en:"Got it",ja:"\u308F\u304B\u3063\u305F",ko:"\uC54C\uACA0\uC5B4\uC694",id:"Mengerti"},"\u7B2C {0} \u5929":{"zh-Hans":"\u7B2C {0} \u5929",en:"Day {0}",ja:"{0}\u65E5\u76EE",ko:"{0}\uC77C\uCC28",id:"Hari ke-{0}"},\u9322\u5305:{"zh-Hans":"\u94B1\u5305",en:"Wallet",ja:"\u8CA1\u5E03",ko:"\uC9C0\uAC11",id:"Dompet"},"\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002":{"zh-Hans":"\u5BA2\u4EBA\u5728\u5C55\u793A\u67DC\u540E\u9762\u70B9\u5355\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u4EB2\u624B\u505A\uFF1A\u4E32\u56E2\u5B50\u3001\u70E4\u9171\u6CB9\u56E2\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002",en:"Customers order behind the display case, and you make everything by hand at the counter: skewer dango, grill mitarashi, wrap daifuku, whisk matcha.",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5411\u3053\u3046\u3067\u6CE8\u6587\u3002\u3042\u306A\u305F\u306F\u4F5C\u696D\u53F0\u3067\u624B\u4F5C\u308A\uFF1A\u56E3\u5B50\u3092\u4E32\u306B\u523A\u3057\u3001\u307F\u305F\u3089\u3057\u3092\u713C\u304D\u3001\u5927\u798F\u3092\u5305\u307F\u3001\u62B9\u8336\u3092\u70B9\u3066\u308B\u3002",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0\uC11C \uC8FC\uBB38\uD558\uACE0, \uB2F9\uC2E0\uC740 \uC791\uC5C5\uB300\uC5D0\uC11C \uC9C1\uC811 \uB9CC\uB4E4\uC5B4\uC694: \uB2F9\uACE0 \uAF2C\uCE58, \uBBF8\uD0C0\uB77C\uC2DC \uAD7D\uAE30, \uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uAE30, \uB9D0\uCC28 \uC813\uAE30.",id:"Pelanggan memesan di balik etalase, dan kamu membuat semuanya dengan tangan: tusuk dango, panggang mitarashi, bungkus daifuku, kocok matcha."},"\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\u3002\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\uFF0C\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u5F53\u62DB\u5F85\u9001\u4EBA\uFF5E",en:'The Work Board is <b>free</b>: stack anything, skewer anything, wrap anything. Give your weird creations to "Surprise me!" customers, or hand them out as treats~',ja:"\u4F5C\u696D\u53F0\u306F<b>\u81EA\u7531</b>\uFF1A\u4F55\u3067\u3082\u7A4D\u3081\u308B\u3001\u4F55\u3067\u3082\u523A\u305B\u308B\u3001\u4F55\u3067\u3082\u5305\u3081\u308B\u3002\u3067\u304D\u305F\u5909\u306A\u3082\u306E\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u3059\u304B\u3001\u30B5\u30FC\u30D3\u30B9\u3067\u30D7\u30EC\u30BC\u30F3\u30C8\uFF5E",ko:'\uC791\uC5C5\uD310\uC740 <b>\uC790\uC720</b>\uC608\uC694: \uBB50\uB4E0 \uC313\uACE0, \uBB50\uB4E0 \uAFF0\uACE0, \uBB50\uB4E0 \uAC10\uC300 \uC218 \uC788\uC5B4\uC694. \uC774\uC0C1\uD55C \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAC70\uB098 \uC11C\uBE44\uC2A4\uB85C \uC8FC\uC138\uC694~',id:'Papan Kerja itu <b>bebas</b>: tumpuk apa saja, tusuk apa saja, bungkus apa saja. Kreasi anehmu bisa diberikan ke pelanggan "Terserah!" atau dijadikan bonus~'},\u958B\u5E97:{"zh-Hans":"\u5F00\u5E97",en:"Open shop",ja:"\u958B\u5E97",ko:"\uAC1C\uC810",id:"Buka toko"},\u5546\u5E97:{"zh-Hans":"\u5546\u5E97",en:"Shop",ja:"\u30B7\u30E7\u30C3\u30D7",ko:"\uC0C1\uC810",id:"Toko"},\u5347\u7D1A:{"zh-Hans":"\u5347\u7EA7",en:"Upgrades",ja:"\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9",ko:"\uC5C5\uADF8\uB808\uC774\uB4DC",id:"Peningkatan"},\u5E97\u54E1:{"zh-Hans":"\u5E97\u5458",en:"Staff",ja:"\u5E97\u54E1",ko:"\uC9C1\uC6D0",id:"Staf"},\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A:{"zh-Hans":"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7",en:"Already at max level",ja:"\u6700\u9AD8\u30EC\u30D9\u30EB\u3067\u3059",ko:"\uC774\uBBF8 \uCD5C\uACE0 \uB808\uBCA8",id:"Sudah level maksimum"},\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548:{"zh-Hans":"\u4E70\u4E86\u7684\u4E1C\u897F\u4E0B\u4E00\u6B21\u5F00\u5E97\u751F\u6548",en:"Purchases take effect the next time you open",ja:"\u8CFC\u5165\u3057\u305F\u3082\u306E\u306F\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4\uD55C \uAC83\uC740 \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Pembelian berlaku saat toko dibuka berikutnya"},\u95DC\u9589:{"zh-Hans":"\u5173\u95ED",en:"Close",ja:"\u9589\u3058\u308B",ko:"\uB2EB\uAE30",id:"Tutup"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u751F\u6548",en:"Bought! Takes effect next opening",ja:"\u8CFC\u5165\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Dibeli! Berlaku saat buka berikutnya"},"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED":{"zh-Hans":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u4F1A\u6765\u4E0A\u73ED",en:"Hired! They start next opening",ja:"\u96C7\u3063\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u51FA\u52E4",ko:"\uACE0\uC6A9 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uCD9C\uADFC",id:"Direkrut! Mulai kerja saat buka berikutnya"},"\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B":{"zh-Hans":"\u5C55\u793A\u67DC\u6EE1\u4E86\uFF01\u5148\u5356\u6389\u4E00\u4E9B",en:"The display case is full! Sell some first",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C\u3044\u3063\u3071\u3044\uFF01\u5148\u306B\u58F2\u308D\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC774 \uAF49 \uCC3C\uC5B4\uC694! \uBA3C\uC800 \uC880 \uD314\uC544\uC694",id:"Etalase penuh! Jual dulu sebagian"},"\u5B8C\u6210\uFF01{0}":{"zh-Hans":"\u5B8C\u6210\uFF01{0}",en:"Done! {0}",ja:"\u5B8C\u6210\uFF01{0}",ko:"\uC644\uC131! {0}",id:"Jadi! {0}"},"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09":{"zh-Hans":"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u70B9\u4F5C\u4E1A\u677F\uFF09",en:"Wrapping a daifuku \u2014 finish it first (tap the Work Board)",ja:"\u5927\u798F\u3092\u5305\u307F\u4E2D\u3001\u5148\u306B\u5305\u307F\u7D42\u3048\u3066\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uB294 \uC911, \uBA3C\uC800 \uB05D\uB0B4\uC694(\uC791\uC5C5\uD310 \uD0ED)",id:"Sedang membungkus daifuku, selesaikan dulu (ketuk Papan Kerja)"},"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB":{"zh-Hans":"\u5DF2\u7ECF\u6709\u7AF9\u7B7E\u4E86\uFF0C\u518D\u70B9\u767D\u7389\u3001\u7EA2\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB",en:"There is already a skewer \u2014 add mochi, red bean or strawberry",ja:"\u3082\u3046\u7AF9\u4E32\u304C\u3042\u308B\u3088\u3001\u767D\u7389\u30FB\u3042\u3093\u3053\u30FB\u3044\u3061\u3054\u3092\u523A\u305D\u3046",ko:"\uC774\uBBF8 \uAF2C\uCE58\uAC00 \uC788\uC5B4\uC694, \uACBD\uB2E8\xB7\uD325\xB7\uB538\uAE30\uB97C \uAFF0\uC5B4\uC694",id:"Sudah ada tusuk sate, tambahkan mochi, kacang merah, atau stroberi"},"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09":{"zh-Hans":"\u997C\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",en:"Mochi wrap won't go on a skewer (\xB4\u30FB\u03C9\u30FB`)",ja:"\u9905\u306E\u76AE\u306F\u4E32\u306B\u523A\u305B\u306A\u3044\u3088\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",ko:"\uB5A1\uD53C\uB294 \uAF2C\uCE58\uC5D0 \uC548 \uAFF0\uC838\uC694 (\xB4\u30FB\u03C9\u30FB`)",id:"Kulit mochi tidak bisa ditusuk (\xB4\u30FB\u03C9\u30FB`)"},"\u4E32\u597D\u9577\uFF01":{"zh-Hans":"\u4E32\u597D\u957F\uFF01",en:"So long!",ja:"\u9577\u3063\uFF01",ko:"\uC5C4\uCCAD \uAE38\uB2E4!",id:"Panjang banget!"},"\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09":{"zh-Hans":"\u8FD9\u4E32\u5DF2\u7ECF\u6BD4\u4F5C\u4E1A\u677F\u957F\u4E86\uFF08\u7B11\uFF09",en:"This skewer is longer than the board now (lol)",ja:"\u4F5C\u696D\u53F0\u3088\u308A\u9577\u304F\u306A\u3063\u305F\uFF08\u7B11\uFF09",ko:"\uC791\uC5C5\uD310\uBCF4\uB2E4 \uAE38\uC5B4\uC84C\uC5B4\uC694 (\u314B\u314B)",id:"Tusuknya sudah lebih panjang dari papan (wkwk)"},"\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427":{"zh-Hans":"\u2026\u53EF\u4EE5\u62FF\u53BB\u9493\u9C7C\u4E86\u5427",en:"\u2026you could go fishing with that",ja:"\u2026\u3082\u3046\u91E3\u308A\u306B\u4F7F\u3048\u308B\u3067\u3057\u3087",ko:"\u2026\uC774\uC81C \uB09A\uC2DC\uD574\uB3C4 \uB418\uACA0\uB294\uB370",id:"\u2026bisa dipakai mancing nih"},"\u758A\u597D\u9AD8\uFF01":{"zh-Hans":"\u53E0\u597D\u9AD8\uFF01",en:"So tall!",ja:"\u9AD8\u3063\uFF01",ko:"\uC5C4\uCCAD \uB192\uB2E4!",id:"Tinggi banget!"},"\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09":{"zh-Hans":"\u518D\u53E0\u4E0B\u53BB\u4F1A\u5012\u5594\u2026\uFF08\u8981\u8BD5\u8BD5\u770B\u5417\uFF09",en:"Any higher and it'll fall\u2026 (wanna try?)",ja:"\u3053\u308C\u4EE5\u4E0A\u7A4D\u3080\u3068\u5012\u308C\u308B\u3088\u2026\uFF08\u8A66\u3057\u3066\u307F\u308B\uFF1F\uFF09",ko:"\uB354 \uC313\uC73C\uBA74 \uBB34\uB108\uC9C8\uAC78\u2026(\uD574 \uBCFC\uB798?)",id:"Kalau ditambah bisa roboh\u2026 (mau coba?)"},"\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09":{"zh-Hans":"\u8F70\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",en:"CRASH \u2014 the tower fell (\xB4\uFF1B\u03C9\uFF1B`)",ja:"\u30AC\u30E9\u30AC\u30E9\u2014\u2014\u5854\u304C\u5012\u308C\u305F\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",ko:"\uC640\uB974\uB974 \u2014 \uD0D1\uC774 \uBB34\uB108\uC84C\uB2E4 (\xB4\uFF1B\u03C9\uFF1B`)",id:"BRUK \u2014 menaranya roboh (\xB4\uFF1B\u03C9\uFF1B`)"},\u54C8\u54C8\u54C8\u54C8\u54C8:{"zh-Hans":"\u54C8\u54C8\u54C8\u54C8\u54C8",en:"Hahahaha",ja:"\u3042\u306F\u306F\u306F\u306F\u306F",ko:"\u314B\u314B\u314B\u314B\u314B",id:"Wkwkwkwk"},"\u6211\u6709\u9304\u5230\uFF01":{"zh-Hans":"\u6211\u6709\u5F55\u5230\uFF01",en:"I got that on video!",ja:"\u64AE\u3063\u3061\u3083\u3063\u305F\uFF01",ko:"\uBC29\uAE08 \uCC0D\uC5C8\uC5B4!",id:"Aku rekam tadi!"},"\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u8001\u677F\u4F60\u8FD8\u597D\u5417\uFF08\u7B11\uFF09",en:"Boss, you okay? (lol)",ja:"\u5E97\u9577\u3001\u5927\u4E08\u592B\uFF1F\uFF08\u7B11\uFF09",ko:"\uC0AC\uC7A5\uB2D8 \uAD1C\uCC2E\uC544\uC694? (\u314B\u314B)",id:"Bos, kamu nggak apa-apa? (wkwk)"},"\u9019\u662F\u8868\u6F14\u55CE\uFF1F":{"zh-Hans":"\u8FD9\u662F\u8868\u6F14\u5417\uFF1F",en:"Is this a show?",ja:"\u3053\u308C\u3063\u3066\u30B7\u30E7\u30FC\uFF1F",ko:"\uC774\uAC70 \uACF5\uC5F0\uC774\uC5D0\uC694?",id:"Ini pertunjukan ya?"},"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F\u7A7A\u7684\uFF1A\u70B9\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u6765",en:"The Work Board is empty: tap any ingredient to put it on",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u3063\u307D\uFF1A\u597D\u304D\u306A\u98DF\u6750\u3092\u30BF\u30C3\u30D7\u3057\u3066\u8F09\u305B\u3088\u3046",ko:"\uC791\uC5C5\uD310\uC774 \uBE44\uC5C8\uC5B4\uC694: \uC544\uBB34 \uC7AC\uB8CC\uB098 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Papan Kerja kosong: ketuk bahan apa saja untuk menaruhnya"},\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F:{"zh-Hans":"\u7AF9\u7B7E\u4E0A\u8FD8\u6CA1\u6709\u4E1C\u897F",en:"Nothing on the skewer yet",ja:"\u7AF9\u4E32\u306B\u307E\u3060\u4F55\u3082\u306A\u3044",ko:"\uAF2C\uCE58\uC5D0 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC5B4\uC694",id:"Tusuk sate masih kosong"},"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u70AD\u706B\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The grill is full \u2014 take the ready ones off first",ja:"\u70AD\u706B\u304C\u3044\u3063\u3071\u3044\u3001\u713C\u3051\u305F\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uC22F\uBD88\uC774 \uAF49 \uCC3C\uC5B4\uC694, \uB2E4 \uAD6C\uC6B4 \uAC78 \uBA3C\uC800 \uAEBC\uB0B4\uC694",id:"Panggangan penuh, angkat yang sudah matang dulu"},"\u8D85\u9577\u4E32\uFF01":{"zh-Hans":"\u8D85\u957F\u4E32\uFF01",en:"Super-long skewer!",ja:"\u8D85\u30ED\u30F3\u30B0\u4E32\uFF01",ko:"\uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58!",id:"Tusuk super panjang!"},\u5275\u4F5C\u4E32:{"zh-Hans":"\u521B\u4F5C\u4E32",en:"Original Skewer",ja:"\u5275\u4F5C\u4E32",ko:"\uCC3D\uC791 \uAF2C\uCE58",id:"Tusuk Kreasi"},"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09":{"zh-Hans":"\u997C\u76AE\u4E0A\u653E\u70B9\u4E1C\u897F\u518D\u5305\uFF08\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09",en:"Put something on the wrap first (red bean \u2192 strawberry = Strawberry Daifuku)",ja:"\u76AE\u306B\u4F55\u304B\u8F09\u305B\u3066\u304B\u3089\u5305\u3082\u3046\uFF08\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\uFF09",ko:"\uB5A1\uD53C \uC704\uC5D0 \uBB54\uAC00 \uC62C\uB9AC\uACE0 \uAC10\uC2F8\uC694(\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0)",id:"Taruh sesuatu di kulit dulu (kacang merah \u2192 stroberi = Daifuku Stroberi)"},"{0} \u5C64\u9AD8\u5854\uFF01":{"zh-Hans":"{0} \u5C42\u9AD8\u5854\uFF01",en:"{0}-layer tower!",ja:"{0}\u6BB5\u30BF\u30EF\u30FC\uFF01",ko:"{0}\uCE35 \uD0D1!",id:"Menara {0} tingkat!"},"\u634F\uFF01":{"zh-Hans":"\u634F\uFF01",en:"Pinch!",ja:"\u3064\u307E\u3093\u3067\uFF01",ko:"\uAF2C\uC9D1\uACE0!",id:"Cubit!"},"\u5305\uFF01":{"zh-Hans":"\u5305\uFF01",en:"Wrap!",ja:"\u5305\u3093\u3067\uFF01",ko:"\uAC10\uC2F8\uACE0!",id:"Bungkus!"},"\u63C9\u5713\uFF01":{"zh-Hans":"\u63C9\u5706\uFF01",en:"Roll!",ja:"\u307E\u308B\u3081\u3066\uFF01",ko:"\uB3D9\uAE00\uAC8C!",id:"Bulatkan!"},"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":{"zh-Hans":"\u5DE8\u65E0\u9738\u795E\u79D8\u5927\u798F\uFF01",en:"Giant Mystery Daifuku!",ja:"\u5DE8\u5927\u30CA\u30BE\u5927\u798F\uFF01",ko:"\uCD08\uB300\uD615 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0!",id:"Daifuku Misteri Raksasa!"},"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":{"zh-Hans":"\u2026\u91CC\u9762\u4EC0\u4E48\u90FD\u6CA1\u6709",en:"\u2026there's nothing inside",ja:"\u2026\u4E2D\u306B\u4F55\u3082\u5165\u3063\u3066\u306A\u3044",ko:"\u2026\uC548\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uB124",id:"\u2026isinya kosong"},"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":{"zh-Hans":"\u54AC\u4E86\u4E09\u53E3\u8FD8\u6CA1\u54AC\u5230\u5E95\uFF01",en:"Three bites and I still haven't hit the bottom!",ja:"3\u53E3\u304B\u3058\u3063\u3066\u3082\u307E\u3060\u5E95\u306B\u5C4A\u304B\u306A\u3044\uFF01",ko:"\uC138 \uC785 \uBA39\uC5C8\uB294\uB370 \uC544\uC9C1 \uBC14\uB2E5\uC774 \uC548 \uBCF4\uC5EC!",id:"Sudah tiga gigitan belum sampai dasar!"},"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u53D1\uFF01",en:"One bite\u2026 strawberry explosion!",ja:"\u304B\u3058\u3063\u305F\u3089\u2026\u3044\u3061\u3054\u5927\u7206\u767A\uFF01",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 \uB538\uAE30 \uB300\uD3ED\uBC1C!",id:"Sekali gigit\u2026 ledakan stroberi!"},"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u5927\u798F\u91CC\u9762\u5305\u56E2\u5B50\uFF1F\uFF01\u5957\u5A03\u5417\uFF08\u7B11\uFF09",en:"Dango inside a daifuku?! Is this a nesting doll? (lol)",ja:"\u5927\u798F\u306E\u4E2D\u306B\u56E3\u5B50\uFF1F\uFF01\u30DE\u30C8\u30EA\u30E7\u30FC\u30B7\u30AB\uFF1F\uFF08\u7B11\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uC548\uC5D0 \uB2F9\uACE0?! \uB9C8\uD2B8\uB8CC\uC2DC\uCE74\uC57C? (\u314B\u314B)",id:"Dango di dalam daifuku?! Boneka matryoshka ya? (wkwk)"},"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u591A\u5230\u6EE1\u51FA\u6765\u4E86\uFF5E",en:"So much red bean it's spilling out~",ja:"\u3042\u3093\u3053\u304C\u3042\u3075\u308C\u305D\u3046\uFF5E",ko:"\uD325\uC774 \uB118\uCCD0\uD758\uB7EC~",id:"Kacang merahnya sampai tumpah~"},"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":{"zh-Hans":"\u54AC\u5F00\u8FD8\u6709\u4E00\u5C42\u76AE\u2026\u5343\u5C42\u5927\u798F\uFF1F",en:"Another wrap inside\u2026 a mille-feuille daifuku?",ja:"\u4E2D\u306B\u3082\u3046\u4E00\u679A\u76AE\u2026\u30DF\u30EB\u30D5\u30A3\u30FC\u30E6\u5927\u798F\uFF1F",ko:"\uC548\uC5D0 \uB610 \uB5A1\uD53C\uAC00\u2026 \uBC00\uD440\uC720 \uB2E4\uC774\uD6C4\uCFE0?",id:"Di dalamnya ada kulit lagi\u2026 daifuku mille-feuille?"},"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":{"zh-Hans":"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01",en:"Just strawberry? The refreshing kind!",ja:"\u3044\u3061\u3054\u3060\u3051\uFF1F\u3055\u3063\u3071\u308A\u6D3E\u3060\u306D\uFF01",ko:"\uB538\uAE30\uB9CC? \uC0C1\uD07C\uD30C\uAD6C\uB098!",id:"Cuma stroberi? Tipe segar!"},"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",en:"One bite\u2026 it's {0}! Didn't see that coming",ja:"\u304B\u3058\u3063\u305F\u3089\u2026{0}\uFF01\u610F\u5916\uFF5E",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 {0}! \uC758\uC678\uB124",id:"Sekali gigit\u2026 ternyata {0}! Tak terduga"},\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427:{"zh-Hans":"\u8FD9\u53EF\u4EE5\u5F53\u9493\u7AFF\u4E86\u5427",en:"You could use this as a fishing rod",ja:"\u3053\u308C\u91E3\u308A\u7AFF\u306B\u306A\u308B\u3067\u3057\u3087",ko:"\uC774\uAC70 \uB09A\uC2EF\uB300\uB85C \uC368\uB3C4 \uB418\uACA0\uB2E4",id:"Ini bisa jadi joran pancing"},"\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01":{"zh-Hans":"\u8FD9\u4E32\u6BD4\u6211\u7684\u624B\u8FD8\u957F\uFF01",en:"This skewer is longer than my arm!",ja:"\u3053\u306E\u4E32\u3001\u79C1\u306E\u8155\u3088\u308A\u9577\u3044\uFF01",ko:"\uC774 \uAF2C\uCE58 \uB0B4 \uD314\uBCF4\uB2E4 \uAE38\uC5B4!",id:"Tusuk ini lebih panjang dari lenganku!"},"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u597D\u957F\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u5417\uFF08\u7B11\uFF09",en:"Such a long skewer \u2014 can I finish it? (lol)",ja:"\u9577\u3044\u4E32\u3001\u98DF\u3079\u304D\u308C\u308B\u304B\u306A\uFF08\u7B11\uFF09",ko:"\uC5C4\uCCAD \uAE34 \uAF2C\uCE58, \uB2E4 \uBA39\uC744 \uC218 \uC788\uC744\uAE4C (\u314B\u314B)",id:"Panjang sekali, bisa habis nggak ya (wkwk)"},"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":{"zh-Hans":"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u9519\u8036",en:"A strawberry skewer?! Actually not bad",ja:"\u3044\u3061\u3054\u4E32\uFF1F\uFF01\u610F\u5916\u3068\u3044\u3044\u304B\u3082",ko:"\uB538\uAE30 \uAF2C\uCE58?! \uC758\uC678\uB85C \uAD1C\uCC2E\uC740\uB370",id:"Tusuk stroberi?! Lumayan juga"},"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u521B\u610F\uFF5E",en:"Red bean on a skewer? Creative~",ja:"\u3042\u3093\u3053\u3082\u523A\u305B\u308B\u306E\uFF1F\u72EC\u5275\u7684\uFF5E",ko:"\uD325\uB3C4 \uAFF8 \uC218 \uC788\uC5B4? \uCC3D\uC758\uC801\uC774\uB124~",id:"Kacang merah bisa ditusuk? Kreatif~"},"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":{"zh-Hans":"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01",en:"All one color! Jackpot!",ja:"\u5168\u90E8\u540C\u3058\u8272\uFF01\u3042\u304C\u308A\uFF01",ko:"\uC62C \uD55C \uC0C9\uAE54! \uB300\uBC15!",id:"Semua satu warna! Jackpot!"},"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":{"zh-Hans":"\u4E09\u8272\u56E2\u5B50\u2026\u5012\u8FC7\u6765\uFF1F",en:"Tricolor dango\u2026 upside down?",ja:"\u4E09\u8272\u56E3\u5B50\u2026\u9006\u3055\u307E\uFF1F",ko:"\uC0BC\uC0C9 \uB2F9\uACE0\u2026 \uAC70\uAFB8\uB85C?",id:"Dango tiga warna\u2026 terbalik?"},\u9019\u914D\u8272\u5F88\u6709\u500B\u6027:{"zh-Hans":"\u8FD9\u914D\u8272\u5F88\u6709\u4E2A\u6027",en:"What a bold color combo",ja:"\u500B\u6027\u7684\u306A\u914D\u8272\u3060\u306D",ko:"\uBC30\uC0C9\uC774 \uAC1C\uC131 \uC788\uB124",id:"Kombinasi warnanya unik"},\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594:{"zh-Hans":"\u8001\u677F\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594",en:"Boss is in a good mood today",ja:"\u5E97\u9577\u3001\u4ECA\u65E5\u306F\u3054\u6A5F\u5ACC\u3060\u306D",ko:"\uC0AC\uC7A5\uB2D8 \uC624\uB298 \uAE30\uBD84 \uC88B\uC73C\uC2DC\uB124",id:"Bos lagi senang hari ini ya"},"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":{"zh-Hans":"\u8FD9\u662F\u548C\u83D3\u5B50\u8FD8\u662F\u5EFA\u7B51\u7269\uFF1F",en:"Is this wagashi or architecture?",ja:"\u3053\u308C\u306F\u548C\u83D3\u5B50\uFF1F\u305D\u308C\u3068\u3082\u5EFA\u7BC9\uFF1F",ko:"\uC774\uAC74 \uD654\uACFC\uC790\uC57C, \uAC74\uCD95\uBB3C\uC774\uC57C?",id:"Ini wagashi atau bangunan?"},"\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09":{"zh-Hans":"\u8FD9\u8981\u4ECE\u54EA\u91CC\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09",en:"Where do I even start\u2026 (photo first)",ja:"\u3069\u3053\u304B\u3089\u98DF\u3079\u308C\u3070\u2026\uFF08\u307E\u305A\u5199\u771F\uFF09",ko:"\uC5B4\uB514\uBD80\uD130 \uBA39\uC5B4\uC57C \uD558\uC9C0\u2026(\uC0AC\uC9C4 \uBA3C\uC800)",id:"Mulai makan dari mana\u2026 (foto dulu)"},"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5":{"zh-Hans":"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u4F20\u9650\u52A8",en:"So tall! Posting this to my story",ja:"\u9AD8\u3044\uFF01\u30B9\u30C8\u30FC\u30EA\u30FC\u306B\u8F09\u305B\u3088\u3046",ko:"\uB192\uB2E4! \uC2A4\uD1A0\uB9AC\uC5D0 \uC62C\uB824\uC57C\uC9C0",id:"Tinggi! Mau aku unggah ke story"},"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":{"zh-Hans":"\u4E0A\u9762\u8FD8\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09",en:"There is even a flag on top (lol)",ja:"\u3066\u3063\u307A\u3093\u306B\u65D7\u307E\u3067\uFF08\u7B11\uFF09",ko:"\uC704\uC5D0 \uAE43\uBC1C\uAE4C\uC9C0 \uAF42\uD600 \uC788\uC5B4 (\u314B\u314B)",id:"Ada benderanya juga di atas (wkwk)"},"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":{"zh-Hans":"\u8349\u8393\u6D3E\u5BF9\uFF5E\uFF01",en:"Strawberry party~!",ja:"\u3044\u3061\u3054\u30D1\u30FC\u30C6\u30A3\u30FC\uFF5E\uFF01",ko:"\uB538\uAE30 \uD30C\uD2F0~!",id:"Pesta stroberi~!"},"\u5C31\u2026\u4E00\u9846{0}\uFF1F":{"zh-Hans":"\u5C31\u2026\u4E00\u9897{0}\uFF1F",en:"Just\u2026 one {0}?",ja:"\u2026{0}\u3072\u3068\u3064\u3060\u3051\uFF1F",ko:"\uADF8\uB0E5\u2026 {0} \uD558\uB098?",id:"Cuma\u2026 satu {0}?"},"\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027":{"zh-Hans":"\u770B\u8D77\u6765\u2026\u5F88\u6709\u4E2A\u6027",en:"It looks\u2026 very unique",ja:"\u898B\u305F\u76EE\u304C\u2026\u500B\u6027\u7684",ko:"\uBCF4\uAE30\uC5D0\u2026 \uAC1C\uC131 \uB118\uCE58\uB124",id:"Kelihatannya\u2026 unik sekali"},"\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86":{"zh-Hans":"\u8FD9\u662F\u827A\u672F\uFF0C\u6211\u6536\u4E0B\u4E86",en:"This is art. I'll take it",ja:"\u3053\u308C\u306F\u82B8\u8853\u3001\u3044\u305F\u3060\u304D\u307E\u3059",ko:"\uC774\uAC74 \uC608\uC220\uC774\uC57C, \uBC1B\uC744\uAC8C",id:"Ini seni, aku terima"},"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":{"zh-Hans":"\u6B38\uFF1F\u9001\u6211\u7684\u5417\uFF01",en:"Huh? For me?!",ja:"\u3048\uFF1F\u304F\u308C\u308B\u306E\uFF01",ko:"\uC5B4? \uB098 \uC8FC\uB294 \uAC70\uC57C!",id:"Eh? Buat aku?!"},"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA":{"zh-Hans":"\u60CA\u559C\uFF01\u5C31\u662F\u8FD9\u79CD\u611F\u89C9",en:"Surprise! That's exactly the vibe",ja:"\u30B5\u30D7\u30E9\u30A4\u30BA\uFF01\u3053\u3046\u3044\u3046\u306E\u3060\u3088",ko:"\uC11C\uD504\uB77C\uC774\uC988! \uBC14\uB85C \uC774 \uB290\uB08C",id:"Kejutan! Ini dia rasanya"},"\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u597D\uFF0C\u7B49\u5B83\u53D8\u91D1\u9EC4",en:"Not ready \u2014 wait until it turns golden",ja:"\u307E\u3060\u713C\u3051\u3066\u306A\u3044\u3001\u3053\u3093\u304C\u308A\u3059\u308B\u307E\u3067\u5F85\u3063\u3066",ko:"\uC544\uC9C1 \uB35C \uAD6C\uC6CC\uC84C\uC5B4\uC694, \uB178\uB987\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sampai keemasan"},"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86":{"zh-Hans":"\u8981\u5148\u4E32\u4E09\u9897\u767D\u56E2\u5B50\uFF0C\u518D\u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u6765",en:"Skewer three white mochi first, then tap the Work Board to put it here",ja:"\u767D\u3044\u56E3\u5B50\u30923\u3064\u4E32\u306B\u523A\u3057\u3066\u304B\u3089\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3053\u3053\u3078",ko:"\uD770 \uACBD\uB2E8 3\uAC1C\uB97C \uAFF0\uACE0 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Tusuk tiga mochi putih dulu, lalu ketuk Papan Kerja untuk menaruhnya"},"\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E4\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt, into the trash~",ja:"\u7126\u3052\u3061\u3083\u3063\u305F\u3001\u30DD\u30A4\uFF5E",ko:"\uD0D4\uB2E4, \uBC84\uB9AC\uC790~",id:"Gosong, buang~"},"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u70B9\u300C\u62B9\u8336\u7C89\u300D",en:'Tap "Matcha Powder"',ja:"\u300C\u62B9\u8336\u7C89\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uD0ED',id:'Ketuk "Bubuk Matcha"'},"\u9EDE\u300C\u71B1\u6C34\u300D":{"zh-Hans":"\u70B9\u300C\u70ED\u6C34\u300D",en:'Tap "Hot Water"',ja:"\u300C\u304A\u6E6F\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB728\uAC70\uC6B4 \uBB3C"\uC744 \uD0ED',id:'Ketuk "Air Panas"'},"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01":{"zh-Hans":"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF01",en:"Swipe left and right over the bowl!",ja:"\u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\uFF01",ko:"\uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C!",id:"Geser kiri-kanan di atas mangkuk!"},"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897":{"zh-Hans":"\u5148\u70B9\u300C\u8336\u5E2D\u300D\u653E\u7897",en:'Tap the "Tea Mat" for a bowl first',ja:"\u5148\u306B\u300C\u8336\u5E2D\u300D\u3067\u8336\u7897\u3092\u7F6E\u3053\u3046",ko:'\uBA3C\uC800 "\uB2E4\uC11D"\uC744 \uD0ED\uD574 \uADF8\uB987\uC744 \uB193\uC544\uC694',id:'Ketuk "Tikar Teh" dulu untuk mangkuk'},\u7C89\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7C89\u5DF2\u7ECF\u653E\u4E86",en:"Powder is already in",ja:"\u7C89\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uAC00\uB8E8\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Bubuknya sudah masuk"},"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D",en:'Add "Matcha Powder" first',ja:"\u5148\u306B\u300C\u62B9\u8336\u7C89\u300D\u3092\u5165\u308C\u3066",ko:'\uBA3C\uC800 "\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uB123\uC5B4\uC694',id:'Masukkan "Bubuk Matcha" dulu'},\u6C34\u5DF2\u7D93\u5012\u4E86:{"zh-Hans":"\u6C34\u5DF2\u7ECF\u5012\u4E86",en:"Water is already in",ja:"\u304A\u6E6F\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uBB3C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Airnya sudah dituang"},"\u8D77\u6CE1\u4E86\uFF01":{"zh-Hans":"\u8D77\u6CE1\u4E86\uFF01",en:"Frothy!",ja:"\u6CE1\u7ACB\u3063\u305F\uFF01",ko:"\uAC70\uD488 \uC644\uC131!",id:"Berbusa!"},\u9019\u683C\u662F\u7A7A\u7684:{"zh-Hans":"\u8FD9\u683C\u662F\u7A7A\u7684",en:"This slot is empty",ja:"\u3053\u306E\u67A0\u306F\u7A7A\u3063\u307D",ko:"\uC774 \uCE78\uC740 \uBE44\uC5B4 \uC788\uC5B4\uC694",id:"Slot ini kosong"},\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001:{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001",en:"No customer to give it to right now",ja:"\u4ECA\u306F\u6E21\u305B\u308B\u304A\u5BA2\u3055\u3093\u304C\u3044\u306A\u3044",ko:"\uC9C0\uAE08 \uC904 \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada pelanggan untuk diberi sekarang"},"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}":{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u70B9{0}",en:"Nobody ordered {0} right now",ja:"\u4ECA{0}\u3092\u983C\u3093\u3067\u3044\u308B\u304A\u5BA2\u3055\u3093\u306F\u3044\u306A\u3044",ko:"\uC9C0\uAE08 {0}\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada yang memesan {0} sekarang"},"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9":{"zh-Hans":"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u590D",en:"On the house! Patience restored",ja:"\u30B5\u30FC\u30D3\u30B9\uFF01\u6211\u6162\u304C\u56DE\u5FA9",ko:"\uC11C\uBE44\uC2A4! \uC778\uB0B4\uC2EC \uD68C\uBCF5",id:"Gratis! Kesabaran pulih"},"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u51C9\u4E86\uFF09+\xA5{0}",en:"(cold) +\xA5{0}",ja:"\uFF08\u51B7\u3081\u305F\uFF09+\xA5{0}",ko:"(\uC2DD\uC74C) +\xA5{0}",id:"(dingin) +\xA5{0}"},"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u53D8\u786C\uFF09+\xA5{0}",en:"(hardened) +\xA5{0}",ja:"\uFF08\u56FA\u304F\u306A\u3063\u305F\uFF09+\xA5{0}",ko:"(\uAD73\uC74C) +\xA5{0}",id:"(keras) +\xA5{0}"},"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01":{"zh-Hans":"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01",en:"Koharu: No snacking!",ja:"\u5C0F\u6625\uFF1A\u3064\u307E\u307F\u98DF\u3044\u30C0\u30E1\uFF01",ko:"\uCF54\uD558\uB8E8: \uD6D4\uCCD0 \uBA39\uC73C\uBA74 \uC548 \uB3FC!",id:"Koharu: Jangan mencuri!"},"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01":{"zh-Hans":"\u963F\u8BDA\uFF1A\u505A\u597D\u4E86\uFF01",en:"Makoto: Done!",ja:"\u8AA0\uFF1A\u3067\u304D\u305F\u3088\uFF01",ko:"\uB9C8\uCF54\uD1A0: \uB2E4 \uB410\uC5B4!",id:"Makoto: Sudah jadi!"},"\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01":{"zh-Hans":"\u6709\u53EA\u732B\u6E9C\u8FDB\u6765\u4E86\u2026\u5FEB\u70B9\u7260\uFF01",en:"A cat snuck in\u2026 tap it, quick!",ja:"\u732B\u304C\u5165\u3063\u3066\u304D\u305F\u2026\u65E9\u304F\u30BF\u30C3\u30D7\uFF01",ko:"\uACE0\uC591\uC774\uAC00 \uB4E4\uC5B4\uC654\uC5B4\u2026 \uBE68\uB9AC \uD0ED!",id:"Ada kucing masuk\u2026 cepat ketuk!"},"\u55B5\uFF5E":{"zh-Hans":"\u55B5\uFF5E",en:"Meow~",ja:"\u30CB\u30E3\uFF5E",ko:"\uC57C\uC639~",id:"Meong~"},"\u55B5\uFF01":{"zh-Hans":"\u55B5\uFF01",en:"Meow!",ja:"\u30CB\u30E3\u30C3\uFF01",ko:"\uC57C\uC639!",id:"Meong!"},"\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09":{"zh-Hans":"\u55B5\uFF5E\uFF08\u62DB\u8D22\u732B\u524D\u8F88\u597D\uFF09",en:"Meow~ (hello, Lucky Cat senpai)",ja:"\u30CB\u30E3\uFF5E\uFF08\u62DB\u304D\u732B\u5148\u8F29\u3053\u3093\u306B\u3061\u306F\uFF09",ko:"\uC57C\uC639~(\uB9C8\uB124\uD0A4\uB124\uCF54 \uC120\uBC30\uB2D8 \uC548\uB155\uD558\uC138\uC694)",id:"Meong~ (halo, senpai Kucing Keberuntungan)"},"\u9999\u6CB9\u9322 +\xA5{0}":{"zh-Hans":"\u9999\u6CB9\u94B1 +\xA5{0}",en:"Offering +\xA5{0}",ja:"\u304A\u8CFD\u92AD +\xA5{0}",ko:"\uC0C8\uC804 +\xA5{0}",id:"Koin persembahan +\xA5{0}"},"\u55B5\u266A":{"zh-Hans":"\u55B5\u266A",en:"Meow\u266A",ja:"\u30CB\u30E3\u266A",ko:"\uC57C\uC639\u266A",id:"Meong\u266A"},"\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09":{"zh-Hans":"\u88AB\u732B\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09",en:"The cat ate it (=\u2180\u03C9\u2180=)",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F\uFF08=\u2180\u03C9\u2180=\uFF09",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC5B4 \uBC84\uB838\uC5B4 (=\u2180\u03C9\u2180=)",id:"Dimakan kucing (=\u2180\u03C9\u2180=)"},"\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC":{"zh-Hans":"\u70E4\u597D\u7684\u9171\u6CB9\u56E2\u5B50\u70B9\u4E00\u4E0B\uFF0C\u4F1A\u81EA\u5DF1\u6CBE\u9171",en:"Tap a grilled mitarashi dango and it dips itself in sauce",ja:"\u713C\u3051\u305F\u307F\u305F\u3089\u3057\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u81EA\u52D5\u3067\u305F\u308C\u304C\u4ED8\u304F",ko:"\uB2E4 \uAD6C\uC6B4 \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uB97C \uD0ED\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC18C\uC2A4\uB97C \uBB3B\uD600\uC694",id:"Ketuk dango mitarashi yang matang, otomatis dicelup saus"},"\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E":{"zh-Hans":"\u597D\u4E0D\u5BB9\u6613\u53E0\u7684\u2026\u597D\u53EF\u60DC\uFF5E",en:"All that stacking\u2026 what a waste~",ja:"\u305B\u3063\u304B\u304F\u7A4D\u3093\u3060\u306E\u306B\u2026\u3082\u3063\u305F\u3044\u306A\u3044\uFF5E",ko:"\uD798\uB4E4\uAC8C \uC313\uC558\uB294\uB370\u2026 \uC544\uAE5D\uB2E4~",id:"Sudah susah payah ditumpuk\u2026 sayang sekali~"},\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F:{"zh-Hans":"\u6CA1\u6709\u8981\u4E22\u7684\u4E1C\u897F",en:"Nothing to throw away",ja:"\u6368\u3066\u308B\u3082\u306E\u304C\u306A\u3044",ko:"\uBC84\uB9B4 \uAC8C \uC5C6\uC5B4\uC694",id:"Tidak ada yang dibuang"},"\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70":{"zh-Hans":"\u{1F408} \u732B\u8981\u5077\u5403\u5C55\u793A\u67DC\uFF01\u70B9\u7260\u8D76\u8D70",en:"\u{1F408} The cat is going for the display case! Tap it to shoo it away",ja:"\u{1F408} \u732B\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3092\u72D9\u3063\u3066\u308B\uFF01\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u6255\u304A\u3046",ko:"\u{1F408} \uACE0\uC591\uC774\uAC00 \uC9C4\uC5F4\uC7A5\uC744 \uB178\uB824\uC694! \uD0ED\uD574\uC11C \uCAD3\uC544\uB0B4\uC694",id:"\u{1F408} Kucing mengincar etalase! Ketuk untuk mengusirnya"},"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1":{"zh-Hans":"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1",en:"\u{1F375} Swipe left and right over the bowl until it froths",ja:"\u{1F375} \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\u3001\u6CE1\u7ACB\u3064\u307E\u3067",ko:"\u{1F375} \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C, \uAC70\uD488\uC774 \uB0A0 \uB54C\uAE4C\uC9C0",id:"\u{1F375} Geser kiri-kanan di atas mangkuk sampai berbusa"},"\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09":{"zh-Hans":"\u{1F353} \u8FDE\u70B9\u4F5C\u4E1A\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u6765\uFF08{0}/3\uFF09",en:"\u{1F353} Keep tapping the Work Board to wrap the daifuku ({0}/3)",ja:"\u{1F353} \u4F5C\u696D\u53F0\u3092\u9023\u6253\u3057\u3066\u5927\u798F\u3092\u5305\u3082\u3046\uFF08{0}/3\uFF09",ko:"\u{1F353} \uC791\uC5C5\uD310\uC744 \uC5F0\uD0C0\uD574\uC11C \uB2E4\uC774\uD6C4\uCFE0\uB97C \uAC10\uC2F8\uC694({0}/3)",id:"\u{1F353} Ketuk Papan Kerja terus untuk membungkus daifuku ({0}/3)"},"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":{"zh-Hans":"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7EFF\u3001\u9171\u6CB9\u56E2\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u957F\u90FD\u53EF\u4EE5",en:"\u{1F361} Tricolor is Pink\u2192White\u2192Green, Mitarashi is White\xD73; skewer as long as you like",ja:"\u{1F361} \u4E09\u8272\u306F\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\u3001\u307F\u305F\u3089\u3057\u306F\u767D\u767D\u767D\u3002\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B",ko:"\u{1F361} \uC0BC\uC0C9\uC740 \uBD84\uD64D\u2192\uD770\u2192\uCD08\uB85D, \uBBF8\uD0C0\uB77C\uC2DC\uB294 \uD770\uD770\uD770; \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C",id:"\u{1F361} Tiga Warna: Pink\u2192Putih\u2192Hijau, Mitarashi: Putih\xD73; tusuk sepanjang apa pun"},"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32":{"zh-Hans":"\u{1F361} \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210\uFF0C\u6216\u7EE7\u7EED\u4E32\u6210\u8D85\u957F\u4E32",en:"\u{1F361} Tap the Work Board to finish, or keep going for a super-long skewer",ja:"\u{1F361} \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210\u3001\u7D9A\u3051\u3066\u8D85\u30ED\u30F3\u30B0\u4E32\u306B\u3057\u3066\u3082OK",ko:"\u{1F361} \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131\uD558\uAC70\uB098 \uACC4\uC18D \uAFF0\uC5B4 \uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58\uB85C",id:"\u{1F361} Ketuk Papan Kerja untuk selesai, atau lanjutkan jadi tusuk super panjang"},"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":{"zh-Hans":"\u{1F353} \u997C\u76AE\u2192\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u522B\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u70B9\u4F5C\u4E1A\u677F\u5305\uFF09",en:"\u{1F353} Wrap \u2192 Red Bean \u2192 Strawberry = Strawberry Daifuku; wrap anything else for a Mystery Daifuku (tap the Work Board to wrap)",ja:"\u{1F353} \u76AE\u2192\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\u3002\u307B\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5305\u3080\uFF09",ko:"\u{1F353} \uB5A1\uD53C\u2192\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0; \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0(\uC791\uC5C5\uD310 \uD0ED)",id:"\u{1F353} Kulit \u2192 Kacang Merah \u2192 Stroberi = Daifuku Stroberi; bungkus yang lain jadi Daifuku Misteri (ketuk Papan Kerja)"},"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"\u{1F5FC} \u60F3\u53E0\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"\u{1F5FC} Stack as high as you like (too high and it falls); tap the Work Board to finish",ja:"\u{1F5FC} \u3044\u304F\u3089\u3067\u3082\u7A4D\u3081\u308B\uFF08\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"\u{1F5FC} \uC6D0\uD558\uB294 \uB9CC\uD07C \uC313\uC544\uC694(\uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694); \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131",id:"\u{1F5FC} Tumpuk setinggi apa pun (terlalu tinggi bisa roboh); ketuk Papan Kerja untuk selesai"},"\u6C23\u8D70\u4E86\u2026":{"zh-Hans":"\u6C14\u8D70\u4E86\u2026",en:"Stormed off\u2026",ja:"\u6012\u3063\u3066\u5E30\u3063\u305F\u2026",ko:"\uD654\uB098\uC11C \uAC14\uC5B4\u2026",id:"Pergi dengan kesal\u2026"},"\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01":{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50\u70E4\u7126\u4E86\uFF01",en:"The mitarashi dango got burnt!",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50\u304C\u7126\u3052\u305F\uFF01",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uAC00 \uD0D4\uC5B4\uC694!",id:"Dango mitarashi gosong!"},\u6DBC\u6389\u4E86:{"zh-Hans":"\u51C9\u6389\u4E86",en:"Gone cold",ja:"\u51B7\u3081\u305F",ko:"\uC2DD\uC5C8\uC5B4\uC694",id:"Sudah dingin"},\u8B8A\u786C\u4E86:{"zh-Hans":"\u53D8\u786C\u4E86",en:"Hardened",ja:"\u56FA\u304F\u306A\u3063\u305F",ko:"\uAD73\uC5C8\uC5B4\uC694",id:"Mengeras"},"\u{1F3EE} \u6253\u70CA\u4E2D":{"zh-Hans":"\u{1F3EE} \u6253\u70CA\u4E2D",en:"\u{1F3EE} Closing",ja:"\u{1F3EE} \u9589\u5E97\u4E2D",ko:"\u{1F3EE} \uB9C8\uAC10 \uC911",id:"\u{1F3EE} Tutup"},"\u5012\u584C {0} \u6B21":{"zh-Hans":"\u5012\u584C {0} \u6B21",en:"{0} collapses",ja:"\u5012\u58CA {0} \u56DE",ko:"\uBD95\uAD34 {0}\uD68C",id:"Roboh {0} kali"},"\u8D95\u8D70\u8C93 {0} \u6B21":{"zh-Hans":"\u8D76\u8D70\u732B {0} \u6B21",en:"Shooed cats {0} times",ja:"\u732B\u3092\u8FFD\u3044\u6255\u3063\u305F {0} \u56DE",ko:"\uACE0\uC591\uC774 \uCAD3\uC544\uB0C4 {0}\uD68C",id:"Mengusir kucing {0} kali"},"\u88AB\u8C93\u5077\u5403 {0} \u500B":{"zh-Hans":"\u88AB\u732B\u5077\u5403 {0} \u4E2A",en:"{0} eaten by the cat",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F {0} \u500B",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC740 \uAC83 {0}\uAC1C",id:"{0} dimakan kucing"},"\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}":{"zh-Hans":"\u62DB\u8D22\u732B\u6536\u5230\u9999\u6CB9\u94B1 \xA5{0}",en:"Lucky-cat offerings \xA5{0}",ja:"\u62DB\u304D\u732B\u306E\u304A\u8CFD\u92AD \xA5{0}",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54 \uC0C8\uC804 \xA5{0}",id:"Koin kucing keberuntungan \xA5{0}"},\u6253\u70CA\u56C9:{"zh-Hans":"\u6253\u70CA\u5570",en:"Closing time",ja:"\u9589\u5E97\uFF5E",ko:"\uB9C8\uAC10~",id:"Tutup~"},"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>":{"zh-Hans":"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u94B1\u5305 <b>\xA5{1}</b>",en:"Today's income <b>\xA5{0}</b>\u3000Wallet <b>\xA5{1}</b>",ja:"\u4ECA\u65E5\u306E\u58F2\u4E0A <b>\xA5{0}</b>\u3000\u8CA1\u5E03 <b>\xA5{1}</b>",ko:"\uC624\uB298 \uC218\uC785 <b>\xA5{0}</b>\u3000\uC9C0\uAC11 <b>\xA5{1}</b>",id:"Pendapatan hari ini <b>\xA5{0}</b>\u3000Dompet <b>\xA5{1}</b>"},"\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D":{"zh-Hans":"\u5F00\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C14\u8D70 {1} \u4F4D",en:"{0} happy customers \xB7 {1} stormed off",ja:"\u6E80\u8DB3\u3057\u305F\u304A\u5BA2\u3055\u3093 {0} \u4EBA\u30FB\u6012\u3063\u3066\u5E30\u3063\u305F {1} \u4EBA",ko:"\uB9CC\uC871\uD55C \uC190\uB2D8 {0}\uBA85 \xB7 \uD654\uB098\uC11C \uAC04 \uC190\uB2D8 {1}\uBA85",id:"{0} pelanggan senang \xB7 {1} pergi kesal"},"\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64":{"zh-Hans":"\u521B\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u53E0\u4E86 {1} \u5C42",en:"{0} creations \xB7 tallest stack {1} layers",ja:"\u5275\u4F5C {0} \u500B\u30FB\u6700\u9AD8 {1} \u6BB5",ko:"\uCC3D\uC791 {0}\uAC1C \xB7 \uCD5C\uACE0 {1}\uCE35",id:"{0} kreasi \xB7 tumpukan tertinggi {1} tingkat"},\u958B\u4E0B\u4E00\u5929:{"zh-Hans":"\u5F00\u4E0B\u4E00\u5929",en:"Next day",ja:"\u6B21\u306E\u65E5\u3078",ko:"\uB2E4\uC74C \uB0A0",id:"Hari berikutnya"},\u66AB\u505C\u4E2D:{"zh-Hans":"\u6682\u505C\u4E2D",en:"Paused",ja:"\u4E00\u6642\u505C\u6B62\u4E2D",ko:"\uC77C\uC2DC\uC815\uC9C0",id:"Dijeda"},\u7E7C\u7E8C:{"zh-Hans":"\u7EE7\u7EED",en:"Resume",ja:"\u518D\u958B",ko:"\uACC4\uC18D",id:"Lanjut"},\u56DE\u904A\u6232:{"zh-Hans":"\u56DE\u6E38\u620F",en:"Back to game",ja:"\u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\uAC8C\uC784\uC73C\uB85C",id:"Kembali ke game"},"{0}\uFF08{1}\uFF09":{"zh-Hans":"{0}\uFF08{1}\uFF09",en:"{0} ({1})",ja:"{0}\uFF08{1}\uFF09",ko:"{0} ({1})",id:"{0} ({1})"},\u7E7C\u7E8C\u71DF\u696D:{"zh-Hans":"\u7EE7\u7EED\u8425\u4E1A",en:"Keep Open",ja:"\u55B6\u696D\u3092\u518D\u958B",ko:"\uC601\uC5C5 \uACC4\uC18D",id:"Lanjut Buka"},\u8A2D\u5B9A:{"zh-Hans":"\u8BBE\u7F6E",en:"Settings",ja:"\u8A2D\u5B9A",ko:"\uC124\uC815",id:"Pengaturan"},\u9280\u884C\u7A97\u53E3:{"zh-Hans":"\u94F6\u884C\u7A97\u53E3",en:"Bank Window",ja:"\u9280\u884C\u7A93\u53E3",ko:"\uC740\uD589 \uCC3D\uAD6C",id:"Loket Bank"},\u91CD\u65B0\u958B\u59CB:{"zh-Hans":"\u91CD\u65B0\u5F00\u59CB",en:"Restart",ja:"\u3084\u308A\u76F4\u3059",ko:"\uB2E4\uC2DC \uC2DC\uC791",id:"Mulai Ulang"},\u56DE\u5230\u4E3B\u9801:{"zh-Hans":"\u56DE\u5230\u4E3B\u9875",en:"Back to Home",ja:"\u30DB\u30FC\u30E0\u306B\u623B\u308B",ko:"\uD648\uC73C\uB85C",id:"Ke Beranda"},\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA:{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA",en:"Hands wagashi from the case to the customers who ordered them",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3059",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uC694",id:"Menyerahkan wagashi dari etalase ke pelanggan yang memesannya"},"\u548C \u83D3 \u5B50":{"zh-Hans":"\u548C \u83D3 \u5B50",en:"WAGASHI",ja:"\u548C \u83D3 \u5B50",ko:"\uD654 \uACFC \uC790",id:"WAGASHI"},\u7C89:{"zh-Hans":"\u7C89",en:"Pink",ja:"\u30D4\u30F3\u30AF",ko:"\uBD84\uD64D",id:"Merah muda"},\u767D:{"zh-Hans":"\u767D",en:"White",ja:"\u767D",ko:"\uD770\uC0C9",id:"Putih"},\u7DA0:{"zh-Hans":"\u7EFF",en:"Green",ja:"\u7DD1",ko:"\uCD08\uB85D",id:"Hijau"},\u767D\u7389:{"zh-Hans":"\u767D\u7389",en:"Mochi",ja:"\u767D\u7389",ko:"\uACBD\uB2E8",id:"Mochi"},"\u552E\u50F9 \xA5{0}":{"zh-Hans":"\u552E\u4EF7 \xA5{0}",en:"Price \xA5{0}",ja:"\u58F2\u5024 \xA5{0}",ko:"\uD310\uB9E4\uAC00 \xA5{0}",id:"Harga \xA5{0}"},\u4E3B\u5EDA\u623F:{"zh-Hans":"\u4E3B\u53A8\u623F",en:"Main Kitchen",ja:"\u30E1\u30A4\u30F3\u30AD\u30C3\u30C1\u30F3",ko:"\uBA54\uC778 \uC8FC\uBC29",id:"Dapur Utama"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u80FD\u505A":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u80FD\u505A",en:"Purchased! You can make it from the next opening",ja:"\u8CFC\u5165\u3057\u307E\u3057\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u4F5C\u308C\u307E\u3059",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uC601\uC5C5\uBD80\uD130 \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694",id:"Sudah dibeli! Bisa dibuat mulai buka toko berikutnya"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u6703\u591A\u4E00\u9593\u300C{0}\u300D":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u4F1A\u591A\u4E00\u95F4\u300C{0}\u300D",en:'Purchased! A new "{0}" opens next time',ja:"\u8CFC\u5165\u3057\u307E\u3057\u305F\uFF01\u6B21\u306E\u958B\u5E97\u3067\u300C{0}\u300D\u304C\u5897\u3048\u307E\u3059",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uC601\uC5C5\uBD80\uD130 \u300C{0}\u300D\uC774(\uAC00) \uC0DD\uACA8\uC694",id:'Sudah dibeli! "{0}" baru terbuka di buka toko berikutnya'},\u81F3\u5C11\u8981\u7559\u4E00\u9053\u83DC\u5728\u83DC\u55AE\u4E0A:{"zh-Hans":"\u81F3\u5C11\u8981\u7559\u4E00\u9053\u83DC\u5728\u83DC\u5355\u4E0A",en:"Keep at least one dish on the menu",ja:"\u30E1\u30CB\u30E5\u30FC\u306B\u6700\u4F4E1\u54C1\u306F\u6B8B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\uBA54\uB274\uC5D0 \uCD5C\uC18C \uD55C \uAC00\uC9C0\uB294 \uB0A8\uACA8 \uB450\uC138\uC694",id:"Sisakan minimal satu menu"},"\uFF08\u653E\u592A\u4E45\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u653E\u592A\u4E45\uFF09+\xA5{0}",en:"(Left too long) +\xA5{0}",ja:"\uFF08\u7F6E\u304D\u3059\u304E\uFF09+\xA5{0}",ko:"(\uB108\uBB34 \uC624\uB798 \uB460) +\xA5{0}",id:"(Terlalu lama) +\xA5{0}"},"\u2728 \u6975\u54C1 +\xA5{0}":{"zh-Hans":"\u2728 \u6781\u54C1 +\xA5{0}",en:"\u2728 Masterpiece +\xA5{0}",ja:"\u2728 \u6975\u4E0A +\xA5{0}",ko:"\u2728 \uADF9\uC0C1 +\xA5{0}",id:"\u2728 Sempurna +\xA5{0}"},"\u5148\u9EDE\u300C\u7AF9\u7C64\u300D\u653E\u5230\u4F5C\u696D\u677F\u4E0A":{"zh-Hans":"\u5148\u70B9\u300C\u7AF9\u7B7E\u300D\u653E\u5230\u4F5C\u4E1A\u677F\u4E0A",en:'First tap the "Skewer" to put it on the work board',ja:"\u307E\u305A\u300C\u7AF9\u4E32\u300D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u4F5C\u696D\u53F0\u306B\u7F6E\u3053\u3046",ko:"\uBA3C\uC800 \u300C\uAF2C\uCE58\u300D\uB97C \uB20C\uB7EC \uC791\uC5C5\uD310\uC5D0 \uC62C\uB824\uC694",id:'Ketuk "Tusuk Sate" dulu untuk menaruhnya di papan kerja'},"\u9019\u4E0D\u662F\u4E32\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86":{"zh-Hans":"\u8FD9\u4E0D\u662F\u4E32\uFF0C\u70B9\u300C\u4E22\u6389\u300D\u91CD\u6765",en:`That's not a skewer. Tap "Trash" and start over`,ja:"\u4E32\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u300C\u6368\u3066\u308B\u300D\u3067\u3084\u308A\u76F4\u305D\u3046",ko:"\uAF2C\uCE58\uAC00 \uC544\uB2C8\uC5D0\uC694. \u300C\uBC84\uB9AC\uAE30\u300D\uB97C \uB20C\uB7EC \uB2E4\uC2DC \uD574\uC694",id:'Ini bukan tusukan. Ketuk "Buang" lalu ulangi'},"\u9806\u5E8F\u4E0D\u5C0D\u56C9\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86\uFF08\u8981\u7167 \u7C89\u2192\u767D\u2192\u7DA0\uFF09":{"zh-Hans":"\u987A\u5E8F\u4E0D\u5BF9\u5570\uFF0C\u70B9\u300C\u4E22\u6389\u300D\u91CD\u6765\uFF08\u8981\u7167 \u7C89\u2192\u767D\u2192\u7EFF\uFF09",en:'Wrong order! Tap "Trash" and redo (Pink \u2192 White \u2192 Green)',ja:"\u9806\u756A\u304C\u9055\u3044\u307E\u3059\u3002\u300C\u6368\u3066\u308B\u300D\u3067\u3084\u308A\u76F4\u305D\u3046\uFF08\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\uFF09",ko:"\uC21C\uC11C\uAC00 \uB2EC\uB77C\uC694. \u300C\uBC84\uB9AC\uAE30\u300D\uB97C \uB204\uB974\uACE0 \uB2E4\uC2DC \uD574\uC694 (\uBD84\uD64D\u2192\uD770\uC0C9\u2192\uCD08\uB85D)",id:'Urutannya salah! Ketuk "Buang" lalu ulangi (Merah muda \u2192 Putih \u2192 Hijau)'},"\u4F9D\u5E8F\u9EDE\u300C\u7C89\u767D\u7389\u300D":{"zh-Hans":"\u4F9D\u5E8F\u70B9\u300C\u7C89\u767D\u7389\u300D",en:'Tap "Pink Mochi" first',ja:"\u307E\u305A\u300C\u30D4\u30F3\u30AF\u767D\u7389\u300D\u3092\u30BF\u30C3\u30D7",ko:"\uBA3C\uC800 \u300C\uBD84\uD64D \uACBD\uB2E8\u300D\uC744 \uB20C\uB7EC\uC694",id:'Ketuk "Mochi Pink" dulu'},"\u63A5\u8457\u9EDE\u300C\u767D\u767D\u7389\u300D":{"zh-Hans":"\u63A5\u7740\u70B9\u300C\u767D\u767D\u7389\u300D",en:'Next, tap "White Mochi"',ja:"\u6B21\u306B\u300C\u767D\u3044\u767D\u7389\u300D\u3092\u30BF\u30C3\u30D7",ko:"\uB2E4\uC74C\uC740 \u300C\uD770 \uACBD\uB2E8\u300D\uC744 \uB20C\uB7EC\uC694",id:'Lalu ketuk "Mochi Putih"'},"\u6700\u5F8C\u9EDE\u300C\u7DA0\u767D\u7389\u300D":{"zh-Hans":"\u6700\u540E\u70B9\u300C\u7EFF\u767D\u7389\u300D",en:'Finally, tap "Green Mochi"',ja:"\u6700\u5F8C\u306B\u300C\u7DD1\u306E\u767D\u7389\u300D\u3092\u30BF\u30C3\u30D7",ko:"\uB9C8\uC9C0\uB9C9\uC73C\uB85C \u300C\uCD08\uB85D \uACBD\uB2E8\u300D\uC744 \uB20C\uB7EC\uC694",id:'Terakhir ketuk "Mochi Hijau"'},"\u4E09\u9846\u90FD\u4E32\u597D\u4E86\uFF0C\u9EDE\u300C\u4F5C\u696D\u677F\u300D\u5B8C\u6210":{"zh-Hans":"\u4E09\u9897\u90FD\u4E32\u597D\u4E86\uFF0C\u70B9\u300C\u4F5C\u4E1A\u677F\u300D\u5B8C\u6210",en:'All three are skewered. Tap the "Work Board" to finish',ja:"3\u3064\u523A\u305B\u307E\u3057\u305F\u3002\u300C\u4F5C\u696D\u53F0\u300D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5B8C\u6210",ko:"\uC138 \uAC1C \uBAA8\uB450 \uAFF0\uC5C8\uC5B4\uC694. \u300C\uC791\uC5C5\uD310\u300D\uC744 \uB20C\uB7EC \uC644\uC131\uD574\uC694",id:'Ketiganya sudah ditusuk. Ketuk "Papan Kerja" untuk selesai'},"\u6B61\u8FCE\u4F86\u5230\u548C\u679C\u5B50\u5C4B\uFF01\u6211\u662F\u5C0F\u591C\uFF0C\u4F86\u6559\u4F60\u600E\u9EBC\u505A\u548C\u83D3\u5B50\uFF5E":{"zh-Hans":"\u6B22\u8FCE\u6765\u5230\u548C\u679C\u5B50\u5C4B\uFF01\u6211\u662F\u5C0F\u591C\uFF0C\u6765\u6559\u4F60\u600E\u4E48\u505A\u548C\u83D3\u5B50\uFF5E",en:"Welcome to the wagashi shop! I'm Sayo, and I'll show you how to make wagashi~",ja:"\u548C\u83D3\u5B50\u5C4B\u3078\u3088\u3046\u3053\u305D\uFF01\u79C1\u306F\u5C0F\u591C\u3001\u548C\u83D3\u5B50\u306E\u4F5C\u308A\u65B9\u3092\u6559\u3048\u308B\u306D\uFF5E",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C\uC5D0 \uC5B4\uC11C \uC640\uC694! \uC800\uB294 \uC0AC\uC694, \uD654\uACFC\uC790 \uB9CC\uB4DC\uB294 \uBC95\uC744 \uC54C\uB824 \uC904\uAC8C\uC694~",id:"Selamat datang di toko wagashi! Aku Sayo, aku akan mengajarimu membuat wagashi~"},"\u5BA2\u4EBA\u6703\u7AD9\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u3002\u982D\u4E0A\u7684\u6CE1\u6CE1\u662F\u4ED6\u60F3\u5403\u7684\u548C\u83D3\u5B50\uFF0C\u4E0B\u9762\u7684\u9577\u689D\u662F\u8010\u5FC3\uFF0C\u6B78\u96F6\u4ED6\u5C31\u6C23\u8D70\u56C9":{"zh-Hans":"\u5BA2\u4EBA\u4F1A\u7AD9\u5728\u5C55\u793A\u67DC\u540E\u9762\u3002\u5934\u4E0A\u7684\u6CE1\u6CE1\u662F\u4ED6\u60F3\u5403\u7684\u548C\u83D3\u5B50\uFF0C\u4E0B\u9762\u7684\u957F\u6761\u662F\u8010\u5FC3\uFF0C\u5F52\u96F6\u4ED6\u5C31\u6C14\u8D70\u5570",en:"Customers stand behind the case. The bubble shows the wagashi they want, and the bar below is their patience. When it runs out, they storm off!",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5F8C\u308D\u306B\u7ACB\u3061\u307E\u3059\u3002\u982D\u306E\u4E0A\u306E\u5439\u304D\u51FA\u3057\u304C\u98DF\u3079\u305F\u3044\u548C\u83D3\u5B50\u3001\u4E0B\u306E\u68D2\u306F\u6211\u6162\u30B2\u30FC\u30B8\u3002\u30BC\u30ED\u306B\u306A\u308B\u3068\u6012\u3063\u3066\u5E30\u3063\u3061\u3083\u3046\u3088",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0 \uC11C\uC694. \uBA38\uB9AC \uC704 \uB9D0\uD48D\uC120\uC740 \uBA39\uACE0 \uC2F6\uC740 \uD654\uACFC\uC790, \uC544\uB798 \uB9C9\uB300\uB294 \uC778\uB0B4\uC2EC\uC774\uC5D0\uC694. 0\uC774 \uB418\uBA74 \uD654\uAC00 \uB098\uC11C \uAC00 \uBC84\uB824\uC694",id:"Pelanggan berdiri di belakang etalase. Gelembung di atas kepala adalah wagashi yang diinginkan, dan batang di bawahnya adalah kesabaran. Kalau habis, mereka pergi marah-marah"},"\u505A\u597D\u7684\u548C\u83D3\u5B50\u6703\u9032\u5C55\u793A\u6AC3\u3002\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u7CF0\u5B50\uFF0C\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA":{"zh-Hans":"\u505A\u597D\u7684\u548C\u83D3\u5B50\u4F1A\u8FDB\u5C55\u793A\u67DC\u3002\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u56E2\u5B50\uFF0C\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA",en:"Finished wagashi go into the case. Tap the dango in the case to give it to the customer who ordered it",ja:"\u3067\u304D\u305F\u548C\u83D3\u5B50\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u5165\u308A\u307E\u3059\u3002\u30B1\u30FC\u30B9\u306E\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3001\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305D\u3046",ko:"\uC644\uC131\uB41C \uD654\uACFC\uC790\uB294 \uC9C4\uC5F4\uC7A5\uC5D0 \uB4E4\uC5B4\uAC00\uC694. \uC9C4\uC5F4\uC7A5\uC758 \uB2F9\uACE0\uB97C \uB20C\uB7EC \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uC694",id:"Wagashi yang selesai masuk ke etalase. Ketuk dango di etalase untuk memberikannya ke pelanggan yang memesan"},"\u8CFA\u5230\u9322\u4E86\uFF01\u4F5C\u696D\u677F\u5176\u5BE6\u662F\u81EA\u7531\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\uFF0C\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF5E":{"zh-Hans":"\u8D5A\u5230\u94B1\u4E86\uFF01\u4F5C\u4E1A\u677F\u5176\u5B9E\u662F\u81EA\u7531\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\uFF0C\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF5E",en:'You earned money! The work board is actually free-form: stack, skewer or wrap anything. Weird creations can go to customers who order "Surprise me!"~',ja:"\u304A\u91D1\u3092\u30B2\u30C3\u30C8\uFF01\u4F5C\u696D\u53F0\u306F\u5B9F\u306F\u81EA\u7531\u306A\u306E\u3002\u4F55\u3067\u3082\u91CD\u306D\u3066\u3001\u523A\u3057\u3066\u3001\u5305\u3081\u308B\u3088\u3002\u5909\u308F\u3063\u305F\u5275\u4F5C\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u305D\u3046\uFF5E",ko:"\uB3C8\uC744 \uBC8C\uC5C8\uC5B4\uC694! \uC791\uC5C5\uD310\uC740 \uC0AC\uC2E4 \uC790\uC720\uC608\uC694. \uBB50\uB4E0 \uC313\uACE0, \uAFF0\uACE0, \uC2F8 \uBCFC \uC218 \uC788\uC5B4\uC694. \uBCC4\uB09C \uC791\uD488\uC740 \u300C\uC544\uBB34\uAC70\uB098!\u300D\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC918\uC694~",id:'Dapat uang! Papan kerja sebenarnya bebas: apa pun bisa ditumpuk, ditusuk, atau dibungkus. Kreasi aneh bisa diberikan ke pelanggan yang memesan "Terserah!"~'},"\u300C\u5546\u5E97\u300D\u53EF\u4EE5\u8CB7\u5347\u7D1A\u3001\u5E97\u54E1\uFF0C\u9084\u80FD\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\u3002\u8CB7\u4E86\u65B0\u5546\u54C1\u6703\u591A\u4E00\u9593\u65B0\u5EDA\u623F\uFF0C\u7528\u5DE6\u908A\u7684\u6309\u9215\u5207\u63DB\uFF1B\u6BCF\u9053\u83DC\u4E5F\u80FD\u66AB\u6642\u4E0B\u67B6":{"zh-Hans":"\u300C\u5546\u5E97\u300D\u53EF\u4EE5\u4E70\u5347\u7EA7\u3001\u5E97\u5458\uFF0C\u8FD8\u80FD\u4E70\u65B0\u7684\u548C\u83D3\u5B50\u3002\u4E70\u4E86\u65B0\u5546\u54C1\u4F1A\u591A\u4E00\u95F4\u65B0\u53A8\u623F\uFF0C\u7528\u5DE6\u8FB9\u7684\u6309\u94AE\u5207\u6362\uFF1B\u6BCF\u9053\u83DC\u4E5F\u80FD\u6682\u65F6\u4E0B\u67B6",en:'In the "Shop" you can buy upgrades, staff and new wagashi. Each new product opens a new kitchen, switched with the buttons at the top left; you can also take any dish off the menu',ja:"\u300C\u30B7\u30E7\u30C3\u30D7\u300D\u3067\u306F\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3001\u5E97\u54E1\u3001\u65B0\u3057\u3044\u548C\u83D3\u5B50\u304C\u8CB7\u3048\u307E\u3059\u3002\u65B0\u5546\u54C1\u3092\u8CB7\u3046\u3068\u65B0\u3057\u3044\u30AD\u30C3\u30C1\u30F3\u304C\u5897\u3048\u3001\u5DE6\u4E0A\u306E\u30DC\u30BF\u30F3\u3067\u5207\u308A\u66FF\u3048\u307E\u3059\u3002\u3069\u306E\u54C1\u3082\u4E00\u6642\u7684\u306B\u8CA9\u58F2\u505C\u6B62\u306B\u3067\u304D\u307E\u3059",ko:"\u300C\uC0C1\uC810\u300D\uC5D0\uC11C \uC5C5\uADF8\uB808\uC774\uB4DC, \uC9C1\uC6D0, \uC0C8 \uD654\uACFC\uC790\uB97C \uC0B4 \uC218 \uC788\uC5B4\uC694. \uC0C8 \uC0C1\uD488\uC744 \uC0AC\uBA74 \uC0C8 \uC8FC\uBC29\uC774 \uC0DD\uAE30\uACE0 \uC67C\uCABD \uC704 \uBC84\uD2BC\uC73C\uB85C \uBC14\uAFD4\uC694. \uC5B4\uB5A4 \uBA54\uB274\uB4E0 \uC7A0\uC2DC \uB0B4\uB9B4 \uC218\uB3C4 \uC788\uC5B4\uC694",id:'Di "Toko" kamu bisa membeli peningkatan, staf, dan wagashi baru. Setiap produk baru membuka dapur baru, ganti dengan tombol di kiri atas; setiap menu juga bisa diturunkan sementara'},"\u6E96\u5099\u597D\u4E86\u55CE\uFF1F\u63A5\u4E0B\u4F86\u5C31\u662F\u771F\u6B63\u7684\u71DF\u696D\u56C9\uFF0C\u52A0\u6CB9\uFF01":{"zh-Hans":"\u51C6\u5907\u597D\u4E86\u5417\uFF1F\u63A5\u4E0B\u6765\u5C31\u662F\u771F\u6B63\u7684\u8425\u4E1A\u5570\uFF0C\u52A0\u6CB9\uFF01",en:"Ready? Real business starts now. Good luck!",ja:"\u6E96\u5099\u306F\u3044\u3044\uFF1F\u3053\u3053\u304B\u3089\u304C\u672C\u756A\u306E\u55B6\u696D\u3060\u3088\u3001\u304C\u3093\u3070\u3063\u3066\uFF01",ko:"\uC900\uBE44\uB410\uB098\uC694? \uC774\uC81C \uC9C4\uC9DC \uC601\uC5C5\uC774 \uC2DC\uC791\uB3FC\uC694. \uD798\uB0B4\uC694!",id:"Siap? Sekarang saatnya buka toko sungguhan. Semangat!"},\u958B\u59CB\u71DF\u696D:{"zh-Hans":"\u5F00\u59CB\u8425\u4E1A",en:"Start",ja:"\u55B6\u696D\u958B\u59CB",ko:"\uC601\uC5C5 \uC2DC\uC791",id:"Mulai"},\u4E0B\u4E00\u6B65:{"zh-Hans":"\u4E0B\u4E00\u6B65",en:"Next",ja:"\u6B21\u3078",ko:"\uB2E4\uC74C",id:"Berikutnya"},"\u65B0\u5EDA\u623F\u505A\u51FA {0} \u9053":{"zh-Hans":"\u65B0\u53A8\u623F\u505A\u51FA {0} \u9053",en:"{0} made in new kitchens",ja:"\u65B0\u30AD\u30C3\u30C1\u30F3\u3067 {0} \u54C1",ko:"\uC0C8 \uC8FC\uBC29\uC5D0\uC11C {0}\uAC1C \uC644\uC131",id:"{0} dibuat di dapur baru"},\u84B8\u7C60\u5EDA\u623F:{"zh-Hans":"\u84B8\u7B3C\u53A8\u623F",en:"Steamer Kitchen",ja:"\u84B8\u7C60\u30AD\u30C3\u30C1\u30F3",ko:"\uCC1C\uD1B5 \uC8FC\uBC29",id:"Dapur Kukusan"},\u84B8\u7C60:{"zh-Hans":"\u84B8\u7B3C",en:"Steamer",ja:"\u84B8\u7C60",ko:"\uCC1C\uD1B5",id:"Kukusan"},\u71D2\u70E4\u5EDA\u623F:{"zh-Hans":"\u70E7\u70E4\u53A8\u623F",en:"Griddle Kitchen",ja:"\u713C\u304D\u30AD\u30C3\u30C1\u30F3",ko:"\uAD7D\uAE30 \uC8FC\uBC29",id:"Dapur Panggang"},\u71D2\u70E4:{"zh-Hans":"\u70E7\u70E4",en:"Griddle",ja:"\u713C\u304D",ko:"\uAD7D\uAE30",id:"Panggang"},\u70E4\u7BB1\u5EDA\u623F:{"zh-Hans":"\u70E4\u7BB1\u53A8\u623F",en:"Oven Kitchen",ja:"\u30AA\u30FC\u30D6\u30F3\u30AD\u30C3\u30C1\u30F3",ko:"\uC624\uBE10 \uC8FC\uBC29",id:"Dapur Oven"},\u70E4\u7BB1:{"zh-Hans":"\u70E4\u7BB1",en:"Oven",ja:"\u30AA\u30FC\u30D6\u30F3",ko:"\uC624\uBE10",id:"Oven"},\u51B7\u83D3\u5EDA\u623F:{"zh-Hans":"\u51B7\u83D3\u53A8\u623F",en:"Chilled Kitchen",ja:"\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3",ko:"\uB0C9\uACFC \uC8FC\uBC29",id:"Dapur Dingin"},\u51B7\u83D3:{"zh-Hans":"\u51B7\u83D3",en:"Chilled",ja:"\u51B7\u83D3",ko:"\uB0C9\uACFC",id:"Dingin"},\u7CD6\u98F4\u5EDA\u623F:{"zh-Hans":"\u7CD6\u9974\u53A8\u623F",en:"Candy Kitchen",ja:"\u98F4\u30AD\u30C3\u30C1\u30F3",ko:"\uC0AC\uD0D5 \uC8FC\uBC29",id:"Dapur Permen"},\u7CD6\u98F4:{"zh-Hans":"\u7CD6\u9974",en:"Candy",ja:"\u98F4",ko:"\uC0AC\uD0D5",id:"Permen"},\u67CF\u9905:{"zh-Hans":"\u67CF\u997C",en:"Kashiwa Mochi",ja:"\u67CF\u9905",ko:"\uAC00\uC2DC\uC640\uBAA8\uCE58",id:"Kashiwa Mochi"},"\u7C73\u7C89\u7CF0\u5305\u7D05\u8C46\u3001\u6298\u8D77\u4F86\u3001\u5305\u4E0A\u67CF\u8449\uFF0C\u653E\u9032\u84B8\u7C60\u84B8\u5230\u525B\u597D\uFF08\u7AEF\u5348\u7684\u5473\u9053\uFF09":{"zh-Hans":"\u7C73\u7C89\u56E2\u5305\u7EA2\u8C46\u3001\u6298\u8D77\u6765\u3001\u5305\u4E0A\u67CF\u53F6\uFF0C\u653E\u8FDB\u84B8\u7B3C\u84B8\u5230\u521A\u597D\uFF08\u7AEF\u5348\u7684\u5473\u9053\uFF09",en:"Wrap red bean in rice dough, fold, wrap in an oak leaf and steam until just right (the taste of Children's Day)",ja:"\u7C73\u7C89\u306E\u751F\u5730\u3067\u3042\u3093\u3053\u3092\u5305\u307F\u3001\u6298\u3063\u3066\u67CF\u306E\u8449\u3067\u5DFB\u304D\u3001\u84B8\u7C60\u3067\u3061\u3087\u3046\u3069\u3088\u304F\u84B8\u3059\uFF08\u7AEF\u5348\u306E\u5473\uFF09",ko:"\uC300\uAC00\uB8E8 \uBC18\uC8FD\uC5D0 \uD325\uC18C\uB97C \uB123\uACE0 \uC811\uC5B4 \uB5A1\uAC08\uB098\uBB34 \uC78E\uC73C\uB85C \uC2FC \uB4A4 \uCC1C\uD1B5\uC5D0 \uC54C\uB9DE\uAC8C \uCA84\uC694 (\uB2E8\uC624\uC758 \uB9DB)",id:"Bungkus pasta kacang merah dengan adonan tepung beras, lipat, bungkus daun ek, lalu kukus sampai pas (rasa Hari Anak)"},\u84B8\u592A\u4E45\u8B8A\u786C\u4E86:{"zh-Hans":"\u84B8\u592A\u4E45\u53D8\u786C\u4E86",en:"Steamed too long and got hard",ja:"\u84B8\u3057\u3059\u304E\u3066\u56FA\u304F\u306A\u3063\u305F",ko:"\uB108\uBB34 \uC624\uB798 \uCA84\uC11C \uB531\uB531\uD574\uC84C\uC5B4\uC694",id:"Terlalu lama dikukus jadi keras"},\u9945\u982D:{"zh-Hans":"\u9992\u5934",en:"Manju",ja:"\u9945\u982D",ko:"\uB9CC\uC8FC",id:"Manju"},"\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D":{"zh-Hans":"\u6817\u5B50\u9992\u5934\uFF0F\u8336\u9992\u5934",en:"Chestnut Manju / Tea Manju",ja:"\u6817\u9945\u982D\uFF0F\u8336\u9945\u982D",ko:"\uBC24\uB9CC\uC8FC\uFF0F\uCC28\uB9CC\uC8FC",id:"Manju Kastanye / Manju Teh"},"\u63C9\u9EB5\u3001\u5305\u7D05\u8C46\uFF0C\u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF1B\u52A0\u6817\u5B50\u662F\u6817\u5B50\u9945\u982D\uFF0C\u63C9\u9EB5\u524D\u52A0\u62B9\u8336\u7C89\u662F\u8336\u9945\u982D":{"zh-Hans":"\u63C9\u9762\u3001\u5305\u7EA2\u8C46\uFF0C\u63A7\u5236\u84B8\u7B3C\u7684\u706B\u5019\uFF1B\u52A0\u6817\u5B50\u662F\u6817\u5B50\u9992\u5934\uFF0C\u63C9\u9762\u524D\u52A0\u62B9\u8336\u7C89\u662F\u8336\u9992\u5934",en:"Knead dough, wrap red bean and control the steamer heat; add a chestnut for chestnut manju, or add matcha before kneading for tea manju",ja:"\u751F\u5730\u3092\u3053\u306D\u3066\u3042\u3093\u3053\u3092\u5305\u307F\u3001\u84B8\u7C60\u306E\u706B\u52A0\u6E1B\u3092\u8ABF\u6574\u3002\u6817\u3092\u5165\u308C\u308B\u3068\u6817\u9945\u982D\u3001\u3053\u306D\u308B\u524D\u306B\u62B9\u8336\u3092\u6DF7\u305C\u308B\u3068\u8336\u9945\u982D",ko:"\uBC18\uC8FD\uC744 \uCE58\uB300 \uD325\uC18C\uB97C \uC2F8\uACE0 \uCC1C\uD1B5 \uBD88 \uC870\uC808\uC744 \uD574\uC694. \uBC24\uC744 \uB123\uC73C\uBA74 \uBC24\uB9CC\uC8FC, \uBC18\uC8FD \uC804\uC5D0 \uB9D0\uCC28 \uAC00\uB8E8\uB97C \uB123\uC73C\uBA74 \uCC28\uB9CC\uC8FC",id:"Uleni adonan, bungkus pasta kacang merah, atur api kukusan; tambah kastanye jadi manju kastanye, tambah matcha sebelum diuleni jadi manju teh"},\u8B8A\u4E7E\u4E86:{"zh-Hans":"\u53D8\u5E72\u4E86",en:"Dried out",ja:"\u4E7E\u71E5\u3057\u3066\u3057\u307E\u3063\u305F",ko:"\uB9D0\uB77C \uBC84\uB838\uC5B4\uC694",id:"Jadi kering"},\u6700\u4E2D:{"zh-Hans":"\u6700\u4E2D",en:"Monaka",ja:"\u6700\u4E2D",ko:"\uBAA8\uB098\uCE74",id:"Monaka"},"\u70E4\u51FA\u9165\u8106\u7684\u6700\u4E2D\u76AE\uFF0C\u586B\u4E0A\u7D05\u8C46\u9921\u593E\u8D77\u4F86":{"zh-Hans":"\u70E4\u51FA\u9165\u8106\u7684\u6700\u4E2D\u76AE\uFF0C\u586B\u4E0A\u7EA2\u8C46\u9985\u5939\u8D77\u6765",en:"Toast crisp monaka wafers, fill with red bean and sandwich them",ja:"\u30B5\u30AF\u30B5\u30AF\u306E\u6700\u4E2D\u306E\u76AE\u3092\u713C\u304D\u3001\u3042\u3093\u3053\u3092\u8A70\u3081\u3066\u631F\u3080",ko:"\uBC14\uC0AD\uD55C \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD7D\uACE0 \uD325\uC18C\uB97C \uCC44\uC6CC \uB07C\uC6CC\uC694",id:"Panggang kulit monaka yang renyah, isi pasta kacang merah, lalu tangkupkan"},\u76AE\u53D7\u6F6E\u4E86:{"zh-Hans":"\u76AE\u53D7\u6F6E\u4E86",en:"The wafer went soggy",ja:"\u76AE\u304C\u3057\u3051\u3063\u305F",ko:"\uAECD\uC9C8\uC774 \uB205\uB205\uD574\uC84C\uC5B4\uC694",id:"Kulitnya jadi lembap"},\u9285\u947C\u71D2:{"zh-Hans":"\u94DC\u9523\u70E7",en:"Dorayaki",ja:"\u3069\u3089\u713C\u304D",ko:"\uB3C4\uB77C\uC57C\uD0A4",id:"Dorayaki"},"\u9285\u677F\u4E0A\u70E4\u5169\u7247\u9B06\u9905\uFF0C\u5192\u6CE1\u6642\u7FFB\u9762\uFF0C\u593E\u4E0A\u7D05\u8C46\u9921":{"zh-Hans":"\u94DC\u677F\u4E0A\u70E4\u4E24\u7247\u677E\u997C\uFF0C\u5192\u6CE1\u65F6\u7FFB\u9762\uFF0C\u5939\u4E0A\u7EA2\u8C46\u9985",en:"Grill two pancakes on the griddle, flip when bubbles appear, and sandwich red bean between them",ja:"\u9244\u677F\u3067\u30D1\u30F3\u30B1\u30FC\u30AD\u30922\u679A\u713C\u304D\u3001\u6CE1\u304C\u51FA\u305F\u3089\u8FD4\u3057\u3066\u3001\u3042\u3093\u3053\u3092\u631F\u3080",ko:"\uCCA0\uD310\uC5D0 \uD32C\uCF00\uC774\uD06C \uB450 \uC7A5\uC744 \uAD7D\uACE0, \uAC70\uD488\uC774 \uB098\uBA74 \uB4A4\uC9D1\uC5B4 \uD325\uC18C\uB97C \uB07C\uC6CC\uC694",id:"Panggang dua pancake di plat, balik saat muncul gelembung, lalu apit dengan pasta kacang merah"},\u9BDB\u9B5A\u71D2:{"zh-Hans":"\u9CB7\u9C7C\u70E7",en:"Taiyaki",ja:"\u305F\u3044\u713C\u304D",ko:"\uBD95\uC5B4\uBE75",id:"Taiyaki"},"\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2":{"zh-Hans":"\u9CB7\u9C7C\u70E7\uFF0F\u4ECA\u5DDD\u70E7",en:"Taiyaki / Imagawayaki",ja:"\u305F\u3044\u713C\u304D\uFF0F\u4ECA\u5DDD\u713C",ko:"\uBD95\uC5B4\uBE75\uFF0F\uC774\uB9C8\uAC00\uC640\uC57C\uD0A4",id:"Taiyaki / Imagawayaki"},"\u9EB5\u7CCA\u3001\u7D05\u8C46\u9921\u3001\u9EB5\u7CCA\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\uFF1B\u7528\u5713\u6A21\u5C31\u662F\u4ECA\u5DDD\u71D2":{"zh-Hans":"\u9762\u7CCA\u3001\u7EA2\u8C46\u9985\u3001\u9762\u7CCA\uFF0C\u6293\u65F6\u673A\u7FFB\u9762\uFF1B\u7528\u5706\u6A21\u5C31\u662F\u4ECA\u5DDD\u70E7",en:"Batter, red bean, batter; flip at the right moment. Use the round mold for imagawayaki",ja:"\u751F\u5730\u3001\u3042\u3093\u3053\u3001\u751F\u5730\u306E\u9806\u306B\u5165\u308C\u3066\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u3088\u304F\u8FD4\u3059\u3002\u4E38\u3044\u578B\u306A\u3089\u4ECA\u5DDD\u713C",ko:"\uBC18\uC8FD, \uD325\uC18C, \uBC18\uC8FD \uC21C\uC11C\uB85C \uB123\uACE0 \uD0C0\uC774\uBC0D \uB9DE\uCDB0 \uB4A4\uC9D1\uC5B4\uC694. \uB465\uADFC \uD2C0\uC744 \uC4F0\uBA74 \uC774\uB9C8\uAC00\uC640\uC57C\uD0A4",id:"Adonan, pasta kacang merah, adonan; balik pada waktu yang tepat. Pakai cetakan bulat untuk imagawayaki"},\u76AE\u8B8A\u8EDF\u4E86:{"zh-Hans":"\u76AE\u53D8\u8F6F\u4E86",en:"The shell went soft",ja:"\u76AE\u304C\u67D4\u3089\u304B\u304F\u306A\u3063\u305F",ko:"\uAECD\uC9C8\uC774 \uB205\uB205\uD574\uC84C\uC5B4\uC694",id:"Kulitnya jadi lembek"},\u5361\u65AF\u7279\u62C9:{"zh-Hans":"\u5361\u65AF\u7279\u62C9",en:"Castella",ja:"\u30AB\u30B9\u30C6\u30E9",ko:"\uCE74\uC2A4\uD154\uB77C",id:"Castella"},"\u70E4\u7BB1\u63A7\u6EAB\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5\uFF0C\u518D\u7528\u5200\u5207\u6210\u6F02\u4EAE\u7684\u7B49\u5206":{"zh-Hans":"\u70E4\u7BB1\u63A7\u6E29\u70E4\u51FA\u84EC\u677E\u86CB\u7CD5\uFF0C\u518D\u7528\u5200\u5207\u6210\u6F02\u4EAE\u7684\u7B49\u5206",en:"Control the oven heat for a fluffy cake, then cut it into neat equal slices",ja:"\u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u3092\u4FDD\u3063\u3066\u3075\u308F\u3075\u308F\u306B\u713C\u304D\u3001\u30CA\u30A4\u30D5\u3067\u304D\u308C\u3044\u306B\u7B49\u5206\u3059\u308B",ko:"\uC624\uBE10 \uC628\uB3C4\uB97C \uC870\uC808\uD574 \uD3ED\uC2E0\uD558\uAC8C \uAD7D\uACE0, \uCE7C\uB85C \uACE0\uB974\uAC8C \uC798\uB77C\uC694",id:"Atur suhu oven untuk kue yang empuk, lalu potong rata dengan pisau"},\u786C\u5E03\u4E01:{"zh-Hans":"\u786C\u5E03\u4E01",en:"Hard Pudding",ja:"\u56FA\u3081\u30D7\u30EA\u30F3",ko:"\uB531\uB531 \uD478\uB529",id:"Puding Padat"},\u5FA9\u53E4\u786C\u5E03\u4E01:{"zh-Hans":"\u590D\u53E4\u786C\u5E03\u4E01",en:"Retro Hard Pudding",ja:"\u6614\u306A\u304C\u3089\u306E\u56FA\u3081\u30D7\u30EA\u30F3",ko:"\uBCF5\uACE0\uD48D \uB531\uB531 \uD478\uB529",id:"Puding Padat Retro"},"\u9694\u6C34\u63A7\u6EAB\u70E4\u5E03\u4E01\uFF0C\u6DCB\u4E0A\u7126\u7CD6\u7528\u5674\u69CD\u7099\u71D2":{"zh-Hans":"\u9694\u6C34\u63A7\u6E29\u70E4\u5E03\u4E01\uFF0C\u6DCB\u4E0A\u7126\u7CD6\u7528\u55B7\u67AA\u7099\u70E7",en:"Bake the pudding in a water bath at steady heat, pour caramel and torch it",ja:"\u6E6F\u305B\u3093\u3067\u6E29\u5EA6\u3092\u4FDD\u3063\u3066\u713C\u304D\u3001\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u3066\u30D0\u30FC\u30CA\u30FC\u3067\u7099\u308B",ko:"\uC911\uD0D5\uC73C\uB85C \uC628\uB3C4\uB97C \uB9DE\uCDB0 \uAD7D\uACE0, \uCE90\uB7EC\uBA5C\uC744 \uBD93\uACE0 \uD1A0\uCE58\uB85C \uADF8\uC744\uB824\uC694",id:"Panggang puding au bain-marie dengan suhu stabil, tuang karamel lalu bakar dengan torch"},\u7126\u7CD6\u5316\u6389\u4E86:{"zh-Hans":"\u7126\u7CD6\u5316\u6389\u4E86",en:"The caramel melted away",ja:"\u30AB\u30E9\u30E1\u30EB\u304C\u6EB6\u3051\u305F",ko:"\uCE90\uB7EC\uBA5C\uC774 \uB179\uC558\uC5B4\uC694",id:"Karamelnya meleleh"},\u6C34\u7F8A\u7FB9:{"zh-Hans":"\u6C34\u7F8A\u7FB9",en:"Mizu Yokan",ja:"\u6C34\u3088\u3046\u304B\u3093",ko:"\uBBF8\uC988\uC694\uCE78",id:"Mizu Yokan"},"\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9":{"zh-Hans":"\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9",en:"Mizu Yokan / Matcha Yokan",ja:"\u6C34\u3088\u3046\u304B\u3093\uFF0F\u62B9\u8336\u3088\u3046\u304B\u3093",ko:"\uBBF8\uC988\uC694\uCE78\uFF0F\uB9D0\uCC28 \uC694\uCE78",id:"Mizu Yokan / Yokan Matcha"},"\u5012\u9032\u6A21\u5177\u7B49\u5B83\u51DD\u56FA\uFF08\u5225\u592A\u65E9\u4E5F\u5225\u592A\u665A\uFF09\uFF0C\u518D\u7CBE\u6E96\u5207\u584A\uFF1B\u52A0\u62B9\u8336\u7C89\u662F\u62B9\u8336\u7F8A\u7FB9":{"zh-Hans":"\u5012\u8FDB\u6A21\u5177\u7B49\u5B83\u51DD\u56FA\uFF08\u522B\u592A\u65E9\u4E5F\u522B\u592A\u665A\uFF09\uFF0C\u518D\u7CBE\u51C6\u5207\u5757\uFF1B\u52A0\u62B9\u8336\u7C89\u662F\u62B9\u8336\u7F8A\u7FB9",en:"Pour into the mold and let it set (not too early, not too late), then cut precisely; add matcha for matcha yokan",ja:"\u578B\u306B\u6D41\u3057\u3066\u56FA\u307E\u308B\u306E\u3092\u5F85\u3061\uFF08\u65E9\u3059\u304E\u3066\u3082\u9045\u3059\u304E\u3066\u3082\u30C0\u30E1\uFF09\u3001\u6B63\u78BA\u306B\u5207\u308A\u5206\u3051\u308B\u3002\u62B9\u8336\u3092\u52A0\u3048\u308B\u3068\u62B9\u8336\u3088\u3046\u304B\u3093",ko:"\uD2C0\uC5D0 \uBD93\uACE0 \uAD73\uAE30\uB97C \uAE30\uB2E4\uB9B0 \uB4A4(\uB108\uBB34 \uBE60\uB974\uAC70\uB098 \uB2A6\uC73C\uBA74 \uC548 \uB3FC\uC694) \uC815\uD655\uD788 \uC798\uB77C\uC694. \uB9D0\uCC28 \uAC00\uB8E8\uB97C \uB123\uC73C\uBA74 \uB9D0\uCC28 \uC694\uCE78",id:"Tuang ke cetakan dan tunggu mengeras (jangan terlalu cepat atau lambat), lalu potong dengan tepat; tambah matcha untuk yokan matcha"},\u51FA\u6C34\u4E86:{"zh-Hans":"\u51FA\u6C34\u4E86",en:"It started weeping water",ja:"\u6C34\u304C\u51FA\u3066\u3057\u307E\u3063\u305F",ko:"\uBB3C\uC774 \uC0DD\uACBC\uC5B4\uC694",id:"Jadi berair"},\u8568\u9905:{"zh-Hans":"\u8568\u997C",en:"Warabimochi",ja:"\u308F\u3089\u3073\u9905",ko:"\uC640\uB77C\uBE44\uBAA8\uCE58",id:"Warabimochi"},"\u908A\u716E\u908A\u652A\u62CC\u9867\u706B\u5019\uFF0C\u5207\u584A\u5F8C\u6CBE\u6EFF\u9EC3\u8C46\u7C89":{"zh-Hans":"\u8FB9\u716E\u8FB9\u6405\u62CC\u987E\u706B\u5019\uFF0C\u5207\u5757\u540E\u6CBE\u6EE1\u9EC4\u8C46\u7C89",en:"Stir while cooking and watch the heat, cut it up, then coat in kinako",ja:"\u716E\u306A\u304C\u3089\u6DF7\u305C\u3066\u706B\u52A0\u6E1B\u3092\u898B\u3066\u3001\u5207\u3063\u305F\u3089\u304D\u306A\u7C89\u3092\u307E\u3076\u3059",ko:"\uB053\uC774\uBA74\uC11C \uC800\uC5B4 \uBD88\uC744 \uC870\uC808\uD558\uACE0, \uC790\uB978 \uB4A4 \uCF69\uAC00\uB8E8\uB97C \uBB3B\uD600\uC694",id:"Aduk sambil memasak dan jaga api, potong, lalu lumuri tepung kedelai"},\u9921\u871C:{"zh-Hans":"\u9985\u871C",en:"Anmitsu",ja:"\u3042\u3093\u307F\u3064",ko:"\uC548\uBBF8\uC4F0",id:"Anmitsu"},"\u9921\u871C\uFF0F\u871C\u8C46":{"zh-Hans":"\u9985\u871C\uFF0F\u871C\u8C46",en:"Anmitsu / Mamemitsu",ja:"\u3042\u3093\u307F\u3064\uFF0F\u8C46\u304B\u3093",ko:"\uC548\uBBF8\uC4F0\uFF0F\uBBF8\uC4F0\uB9C8\uBA54",id:"Anmitsu / Mamemitsu"},"\u73BB\u7483\u76C5\u88E1\u81EA\u7531\u64FA\u76E4\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF0C\u7A2E\u985E\u8D8A\u8C50\u5BCC\u8D8A\u9AD8\u5206":{"zh-Hans":"\u73BB\u7483\u76C5\u91CC\u81EA\u7531\u6446\u76D8\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7EA2\u8C46\u9985\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF0C\u79CD\u7C7B\u8D8A\u4E30\u5BCC\u8D8A\u9AD8\u5206",en:"Arrange freely in the glass bowl: agar, beans, fruit, red bean, ice cream and kuromitsu. The more variety, the higher the score",ja:"\u30AC\u30E9\u30B9\u306E\u5668\u306B\u81EA\u7531\u306B\u76DB\u308A\u3064\u3051\uFF1A\u5BD2\u5929\u3001\u8C46\u3001\u30D5\u30EB\u30FC\u30C4\u3001\u3042\u3093\u3053\u3001\u30A2\u30A4\u30B9\u3001\u9ED2\u871C\u3002\u7A2E\u985E\u304C\u591A\u3044\u307B\u3069\u9AD8\u5F97\u70B9",ko:"\uC720\uB9AC \uADF8\uB987\uC5D0 \uC790\uC720\uB86D\uAC8C \uB2F4\uC544\uC694: \uC6B0\uBB34, \uCF69, \uACFC\uC77C, \uD325\uC18C, \uC544\uC774\uC2A4\uD06C\uB9BC, \uD751\uB2F9 \uC2DC\uB7FD. \uC885\uB958\uAC00 \uB9CE\uC744\uC218\uB85D \uC810\uC218\uAC00 \uB192\uC544\uC694",id:"Tata bebas di mangkuk kaca: agar, kacang, buah, pasta kacang merah, es krim, dan sirup hitam. Makin beragam, makin tinggi nilainya"},\u51B0\u6DC7\u6DCB\u878D\u4E86:{"zh-Hans":"\u51B0\u6DC7\u6DCB\u878D\u4E86",en:"The ice cream melted",ja:"\u30A2\u30A4\u30B9\u304C\u6EB6\u3051\u305F",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC\uC774 \uB179\uC558\uC5B4\uC694",id:"Es krimnya meleleh"},\u51B0\u6DC7\u6DCB\u6700\u4E2D:{"zh-Hans":"\u51B0\u6DC7\u6DCB\u6700\u4E2D",en:"Ice Cream Monaka",ja:"\u30A2\u30A4\u30B9\u6700\u4E2D",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC \uBAA8\uB098\uCE74",id:"Monaka Es Krim"},"\u6700\u4E2D\u76AE\u593E\u51B0\u6DC7\u6DCB\uFF0C\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316":{"zh-Hans":"\u6700\u4E2D\u76AE\u5939\u51B0\u6DC7\u6DCB\uFF0C\u9A6C\u4E0A\u4EA4\u7ED9\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u4F1A\u878D\u5316",en:"Sandwich ice cream in a monaka wafer and serve right away or it will melt",ja:"\u6700\u4E2D\u306E\u76AE\u3067\u30A2\u30A4\u30B9\u3092\u631F\u307F\u3001\u3059\u3050\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3055\u306A\u3044\u3068\u6EB6\u3051\u3061\u3083\u3046",ko:"\uBAA8\uB098\uCE74 \uAECD\uC9C8\uC5D0 \uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uB07C\uC6CC \uBC14\uB85C \uC190\uB2D8\uC5D0\uAC8C \uC918\uC694. \uC548 \uADF8\uB7EC\uBA74 \uB179\uC544\uC694",id:"Apit es krim dengan kulit monaka dan segera sajikan, kalau tidak akan meleleh"},\u878D\u5316\u4E86:{"zh-Hans":"\u878D\u5316\u4E86",en:"Melted",ja:"\u6EB6\u3051\u305F",ko:"\uB179\uC558\uC5B4\uC694",id:"Meleleh"},\u7CD6\u8863\u6C34\u679C:{"zh-Hans":"\u7CD6\u8863\u6C34\u679C",en:"Candied Fruit",ja:"\u30D5\u30EB\u30FC\u30C4\u98F4",ko:"\uD0D5\uD6C4\uB8E8",id:"Buah Berlapis Gula"},"\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6":{"zh-Hans":"\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u82F9\u679C\u7CD6",en:"Chocolate Banana / Candy Apple",ja:"\u30C1\u30E7\u30B3\u30D0\u30CA\u30CA\uFF0F\u308A\u3093\u3054\u98F4",ko:"\uCD08\uCF54\uBC14\uB098\uB098\uFF0F\uC0AC\uACFC \uC0AC\uD0D5",id:"Pisang Cokelat / Apel Karamel"},"\u6C34\u679C\u4E32\u7AF9\u7C64\uFF0C\u88F9\u4E0A\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF0C\u653E\u4E0A\u51B7\u537B\u67B6\u5224\u65B7\u51DD\u56FA\u6642\u6A5F":{"zh-Hans":"\u6C34\u679C\u4E32\u7AF9\u7B7E\uFF0C\u88F9\u4E0A\u5DE7\u514B\u529B\u6216\u7CD6\u6D46\uFF0C\u653E\u4E0A\u51B7\u5374\u67B6\u5224\u65AD\u51DD\u56FA\u65F6\u673A",en:"Skewer fruit, coat in chocolate or syrup, then judge when it has set on the cooling rack",ja:"\u30D5\u30EB\u30FC\u30C4\u3092\u4E32\u306B\u523A\u3057\u3001\u30C1\u30E7\u30B3\u304B\u98F4\u3092\u304B\u3051\u3066\u3001\u51B7\u5374\u30E9\u30C3\u30AF\u3067\u56FA\u307E\u308B\u30BF\u30A4\u30DF\u30F3\u30B0\u3092\u898B\u6975\u3081\u308B",ko:"\uACFC\uC77C\uC744 \uAF2C\uCE58\uC5D0 \uAFF0\uC5B4 \uCD08\uCF5C\uB9BF\uC774\uB098 \uC2DC\uB7FD\uC744 \uC785\uD788\uACE0, \uC2DD\uD798\uB300\uC5D0\uC11C \uAD73\uB294 \uD0C0\uC774\uBC0D\uC744 \uBD10\uC694",id:"Tusuk buah, lapisi cokelat atau sirup, lalu tentukan saat mengeras di rak pendingin"},\u7CD6\u8863\u51FA\u6C57\u4E86:{"zh-Hans":"\u7CD6\u8863\u51FA\u6C57\u4E86",en:"The coating started sweating",ja:"\u98F4\u306B\u6C57\u3092\u304B\u3044\u305F",ko:"\uCF54\uD305\uC774 \uB540\uC744 \uD758\uB838\uC5B4\uC694",id:"Lapisannya berkeringat"},"\u2728 \u5B8C\u7F8E\uFF01":{"zh-Hans":"\u2728 \u5B8C\u7F8E\uFF01",en:"\u2728 Perfect!",ja:"\u2728 \u30D1\u30FC\u30D5\u30A7\u30AF\u30C8\uFF01",ko:"\u2728 \uC644\uBCBD!",id:"\u2728 Sempurna!"},"\u{1F44D} \u4E0D\u932F\uFF01":{"zh-Hans":"\u{1F44D} \u4E0D\u9519\uFF01",en:"\u{1F44D} Nice!",ja:"\u{1F44D} \u3044\u3044\u306D\uFF01",ko:"\u{1F44D} \uC88B\uC544\uC694!",id:"\u{1F44D} Bagus!"},"\u{1F605} \u6709\u9EDE\u5931\u6557\u2026":{"zh-Hans":"\u{1F605} \u6709\u70B9\u5931\u8D25\u2026",en:"\u{1F605} A bit off\u2026",ja:"\u{1F605} \u3061\u3087\u3063\u3068\u5931\u6557\u2026",ko:"\u{1F605} \uC870\uAE08 \uC2E4\uD328\u2026",id:"\u{1F605} Agak gagal\u2026"},"\u934B\u5E95\u90FD\u8981\u7126\u4E86\uFF01\u5FEB\u652A\u62CC":{"zh-Hans":"\u9505\u5E95\u90FD\u8981\u7126\u4E86\uFF01\u5FEB\u6405\u62CC",en:"The bottom's about to burn! Stir!",ja:"\u5E95\u304C\u7126\u3052\u305D\u3046\uFF01\u65E9\u304F\u6DF7\u305C\u3066",ko:"\uBC14\uB2E5\uC774 \uD0C0\uACA0\uC5B4\uC694! \uC5B4\uC11C \uC800\uC5B4\uC694",id:"Dasar panci hampir gosong! Cepat aduk"},"\u592A\u71D9\u4E86\uFF01\u5FEB\u653E\u958B":{"zh-Hans":"\u592A\u70EB\u4E86\uFF01\u5FEB\u653E\u5F00",en:"Too hot! Let go!",ja:"\u71B1\u3059\u304E\u308B\uFF01\u96E2\u3057\u3066",ko:"\uB108\uBB34 \uB728\uAC70\uC6CC\uC694! \uC5B4\uC11C \uB193\uC544\uC694",id:"Terlalu panas! Lepaskan"},"\u71D2\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E7\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt. Throw it away~",ja:"\u7126\u3052\u305F\u3001\u6368\u3066\u3088\u3046\uFF5E",ko:"\uD0D4\uC5B4\uC694. \uBC84\uB824\uC694~",id:"Gosong. Buang saja~"},"\u7FFB\u9762\uFF01":{"zh-Hans":"\u7FFB\u9762\uFF01",en:"Flip!",ja:"\u88CF\u8FD4\u3057\uFF01",ko:"\uB4A4\uC9D1\uC5B4\uC694!",id:"Balik!"},"\u9084\u6C92\u597D\uFF0C\u518D\u7B49\u4E00\u4E0B":{"zh-Hans":"\u8FD8\u6CA1\u597D\uFF0C\u518D\u7B49\u4E00\u4E0B",en:"Not ready yet, wait a bit",ja:"\u307E\u3060\u3060\u3088\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066",ko:"\uC544\uC9C1\uC774\uC5D0\uC694. \uC870\uAE08\uB9CC \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sebentar"},"\u76DB\u76E4\u4E0A\u5DF2\u7D93\u6709\u5225\u7684\u6771\u897F\u4E86\uFF0C\u5148\u8655\u7406\u5B83":{"zh-Hans":"\u76DB\u76D8\u4E0A\u5DF2\u7ECF\u6709\u522B\u7684\u4E1C\u897F\u4E86\uFF0C\u5148\u5904\u7406\u5B83",en:"There's already something on the plate. Deal with that first",ja:"\u304A\u76BF\u306B\u3082\u3046\u5225\u306E\u3082\u306E\u304C\u3042\u308A\u307E\u3059\u3002\u5148\u306B\u7247\u4ED8\u3051\u3088\u3046",ko:"\uC811\uC2DC\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC694. \uBA3C\uC800 \uCC98\uB9AC\uD574\uC694",id:"Sudah ada yang lain di piring. Urus itu dulu"},"\u597D\u4E86\uFF01":{"zh-Hans":"\u597D\u4E86\uFF01",en:"Done!",ja:"\u3067\u304D\u305F\uFF01",ko:"\uB2E4 \uB410\uC5B4\uC694!",id:"Selesai!"},"\u71D2\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u70E7\u7126\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"Burnt! Tap it to throw it away",ja:"\u7126\u3052\u305F\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uD0D4\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Gosong! Ketuk untuk membuangnya"},\u7C73\u7C89\u7CF0:{"zh-Hans":"\u7C73\u7C89\u56E2",en:"Rice Dough",ja:"\u7C73\u7C89\u306E\u751F\u5730",ko:"\uC300\uAC00\uB8E8 \uBC18\uC8FD",id:"Adonan Tepung Beras"},\u5C0F\u9EA5\u9EB5\u5718:{"zh-Hans":"\u5C0F\u9EA6\u9762\u56E2",en:"Wheat Dough",ja:"\u5C0F\u9EA6\u7C89\u306E\u751F\u5730",ko:"\uBC00\uAC00\uB8E8 \uBC18\uC8FD",id:"Adonan Terigu"},\u67CF\u8449:{"zh-Hans":"\u67CF\u53F6",en:"Oak Leaf",ja:"\u67CF\u306E\u8449",ko:"\uB5A1\uAC08\uB098\uBB34 \uC78E",id:"Daun Ek"},\u6817\u5B50:{"zh-Hans":"\u6817\u5B50",en:"Chestnut",ja:"\u6817",ko:"\uBC24",id:"Kastanye"},\u4F5C\u696D\u53F0:{"zh-Hans":"\u4F5C\u4E1A\u53F0",en:"Prep Table",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uB300",id:"Meja Kerja"},"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E1F\u6389":{"zh-Hans":"\u4F5C\u4E1A\u53F0\u4E0A\u5DF2\u7ECF\u6709\u4E1C\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E22\u6389",en:"The table already has something. Finish it or throw it away",ja:"\u4F5C\u696D\u53F0\u306B\u3082\u3046\u4F55\u304B\u3042\u308A\u307E\u3059\u3002\u5148\u306B\u4ED5\u4E0A\u3052\u308B\u304B\u6368\u3066\u3088\u3046",ko:"\uC791\uC5C5\uB300\uC5D0 \uC774\uBBF8 \uBB54\uAC00 \uC788\uC5B4\uC694. \uBA3C\uC800 \uB05D\uB0B4\uAC70\uB098 \uBC84\uB824\uC694",id:"Meja sudah terisi. Selesaikan atau buang dulu"},"\u62B9\u8336\u7C89\u8981\u5728\u63C9\u9EB5\u4E4B\u524D\uFF0C\u52A0\u9032\u5C0F\u9EA5\u9EB5\u5718":{"zh-Hans":"\u62B9\u8336\u7C89\u8981\u5728\u63C9\u9762\u4E4B\u524D\uFF0C\u52A0\u8FDB\u5C0F\u9EA6\u9762\u56E2",en:"Add the matcha powder to the wheat dough before kneading",ja:"\u62B9\u8336\u306F\u3053\u306D\u308B\u524D\u306B\u5C0F\u9EA6\u7C89\u306E\u751F\u5730\u3078\u5165\u308C\u3088\u3046",ko:"\uB9D0\uCC28 \uAC00\uB8E8\uB294 \uBC18\uC8FD\uC744 \uCE58\uB300\uAE30 \uC804\uC5D0 \uBC00\uAC00\uB8E8 \uBC18\uC8FD\uC5D0 \uB123\uC5B4\uC694",id:"Tambahkan bubuk matcha ke adonan terigu sebelum diuleni"},\u62B9\u8336\u7C89\u62CC\u9032\u9EB5\u5718:{"zh-Hans":"\u62B9\u8336\u7C89\u62CC\u8FDB\u9762\u56E2",en:"Matcha mixed into the dough",ja:"\u62B9\u8336\u3092\u751F\u5730\u306B\u6DF7\u305C\u305F",ko:"\uB9D0\uCC28 \uAC00\uB8E8\uB97C \uBC18\uC8FD\uC5D0 \uC11E\uC5C8\uC5B4\uC694",id:"Matcha dicampur ke adonan"},"\u9EB5\u5718\u5148\u63C9\u597D\uFF08\u9EDE\u4F5C\u696D\u53F0 3 \u4E0B\uFF09":{"zh-Hans":"\u9762\u56E2\u5148\u63C9\u597D\uFF08\u70B9\u4F5C\u4E1A\u53F0 3 \u4E0B\uFF09",en:"Knead the dough first (tap the prep table 3 times)",ja:"\u5148\u306B\u751F\u5730\u3092\u3053\u306D\u3088\u3046\uFF08\u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\uFF09",ko:"\uBA3C\uC800 \uBC18\uC8FD\uC744 \uCE58\uB300\uC694 (\uC791\uC5C5\uB300\uB97C 3\uBC88 \uB20C\uB7EC\uC694)",id:"Uleni adonan dulu (ketuk meja kerja 3 kali)"},\u7D05\u8C46\u9921\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7EA2\u8C46\u9985\u5DF2\u7ECF\u653E\u4E86",en:"Red bean is already in",ja:"\u3042\u3093\u3053\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uD325\uC18C\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Pasta kacang merah sudah dimasukkan"},\u5148\u653E\u7C73\u7C89\u7CF0\u6216\u5C0F\u9EA5\u9EB5\u5718:{"zh-Hans":"\u5148\u653E\u7C73\u7C89\u56E2\u6216\u5C0F\u9EA6\u9762\u56E2",en:"Start with rice dough or wheat dough",ja:"\u307E\u305A\u7C73\u7C89\u304B\u5C0F\u9EA6\u7C89\u306E\u751F\u5730\u3092\u7F6E\u3053\u3046",ko:"\uBA3C\uC800 \uC300\uAC00\uB8E8\uB098 \uBC00\uAC00\uB8E8 \uBC18\uC8FD\uC744 \uB193\uC544\uC694",id:"Mulai dengan adonan tepung beras atau terigu"},"\u6298\u8D77\u4F86\uFF01":{"zh-Hans":"\u6298\u8D77\u6765\uFF01",en:"Fold!",ja:"\u6298\u3063\u3066\uFF01",ko:"\uC811\uC5B4\uC694!",id:"Lipat!"},"\u63C9\uFF01":{"zh-Hans":"\u63C9\uFF01",en:"Knead!",ja:"\u3053\u306D\u308B\uFF01",ko:"\uCE58\uB300\uC694!",id:"Uleni!"},"\u518D\u63C9\uFF01":{"zh-Hans":"\u518D\u63C9\uFF01",en:"Knead more!",ja:"\u3082\u3063\u3068\u3053\u306D\u308B\uFF01",ko:"\uB354 \uCE58\uB300\uC694!",id:"Uleni lagi!"},"\u63C9\u597D\u4E86\uFF01":{"zh-Hans":"\u63C9\u597D\u4E86\uFF01",en:"Kneaded!",ja:"\u3053\u306D\u7D42\u308F\u308A\uFF01",ko:"\uB2E4 \uCE58\uB314\uC5B4\uC694!",id:"Selesai diuleni!"},\u5148\u653E\u7D05\u8C46\u9921:{"zh-Hans":"\u5148\u653E\u7EA2\u8C46\u9985",en:"Add red bean first",ja:"\u5148\u306B\u3042\u3093\u3053\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uD325\uC18C\uB97C \uB123\uC5B4\uC694",id:"Tambahkan pasta kacang merah dulu"},\u63A5\u8457\u9EDE\u67CF\u8449\u5305\u8D77\u4F86:{"zh-Hans":"\u63A5\u7740\u70B9\u67CF\u53F6\u5305\u8D77\u6765",en:"Next tap the oak leaf to wrap it",ja:"\u6B21\u306B\u67CF\u306E\u8449\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5305\u3082\u3046",ko:"\uB2E4\uC74C\uC740 \uB5A1\uAC08\uB098\uBB34 \uC78E\uC744 \uB20C\uB7EC \uC2F8\uC694",id:"Lalu ketuk daun ek untuk membungkus"},"\u9EB5\u5718\u63C9\u597D\u4E86\uFF0C\u653E\u7D05\u8C46\u9921\uFF08\u9084\u53EF\u4EE5\u52A0\u6817\u5B50\uFF09":{"zh-Hans":"\u9762\u56E2\u63C9\u597D\u4E86\uFF0C\u653E\u7EA2\u8C46\u9985\uFF08\u8FD8\u53EF\u4EE5\u52A0\u6817\u5B50\uFF09",en:"Dough is ready. Add red bean (and a chestnut if you like)",ja:"\u751F\u5730\u304C\u3067\u304D\u305F\u3088\u3001\u3042\u3093\u3053\u3092\u5165\u308C\u3088\u3046\uFF08\u6817\u3082\u5165\u308C\u3089\u308C\u308B\u3088\uFF09",ko:"\uBC18\uC8FD\uC774 \uB2E4 \uB410\uC5B4\uC694. \uD325\uC18C\uB97C \uB123\uC5B4\uC694 (\uBC24\uB3C4 \uB123\uC744 \uC218 \uC788\uC5B4\uC694)",id:"Adonan siap. Tambahkan pasta kacang merah (boleh tambah kastanye)"},\u5305\u4E0A\u67CF\u8449:{"zh-Hans":"\u5305\u4E0A\u67CF\u53F6",en:"Wrapped in oak leaf",ja:"\u67CF\u306E\u8449\u3067\u5305\u3093\u3060",ko:"\uB5A1\uAC08\uB098\uBB34 \uC78E\uC73C\uB85C \uC30C\uC5B4\uC694",id:"Dibungkus daun ek"},"\u5148\u653E\u7D05\u8C46\u9921\u3001\u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86":{"zh-Hans":"\u5148\u653E\u7EA2\u8C46\u9985\u3001\u70B9\u4F5C\u4E1A\u53F0\u6298\u8D77\u6765",en:"Add red bean, then tap the prep table to fold",ja:"\u3042\u3093\u3053\u3092\u5165\u308C\u3066\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6298\u308D\u3046",ko:"\uD325\uC18C\uB97C \uB123\uACE0 \uC791\uC5C5\uB300\uB97C \uB20C\uB7EC \uC811\uC5B4\uC694",id:"Tambah pasta kacang merah, lalu ketuk meja kerja untuk melipat"},\u67CF\u8449\u662F\u5305\u67CF\u9905\u7528\u7684:{"zh-Hans":"\u67CF\u53F6\u662F\u5305\u67CF\u997C\u7528\u7684",en:"The oak leaf is for kashiwa mochi",ja:"\u67CF\u306E\u8449\u306F\u67CF\u9905\u7528\u3067\u3059",ko:"\uB5A1\uAC08\uB098\uBB34 \uC78E\uC740 \uAC00\uC2DC\uC640\uBAA8\uCE58\uC6A9\uC774\uC5D0\uC694",id:"Daun ek untuk kashiwa mochi"},\u8336\u9945\u982D\u4E0D\u52A0\u6817\u5B50:{"zh-Hans":"\u8336\u9992\u5934\u4E0D\u52A0\u6817\u5B50",en:"Tea manju takes no chestnut",ja:"\u8336\u9945\u982D\u306B\u306F\u6817\u3092\u5165\u308C\u307E\u305B\u3093",ko:"\uCC28\uB9CC\uC8FC\uC5D0\uB294 \uBC24\uC744 \uB123\uC9C0 \uC54A\uC544\uC694",id:"Manju teh tidak pakai kastanye"},"\u5148\u628A\u9EB5\u5718\u63C9\u597D\u3001\u5305\u7D05\u8C46\u9921":{"zh-Hans":"\u5148\u628A\u9762\u56E2\u63C9\u597D\u3001\u5305\u7EA2\u8C46\u9985",en:"Knead the dough and wrap the red bean first",ja:"\u5148\u306B\u751F\u5730\u3092\u3053\u306D\u3066\u3042\u3093\u3053\u3092\u5305\u3082\u3046",ko:"\uBA3C\uC800 \uBC18\uC8FD\uC744 \uCE58\uB300\uACE0 \uD325\uC18C\uB97C \uC2F8\uC694",id:"Uleni adonan dan bungkus pasta kacang merah dulu"},\u84B8\u7C60\u6EFF\u4E86:{"zh-Hans":"\u84B8\u7B3C\u6EE1\u4E86",en:"The steamers are full",ja:"\u84B8\u7C60\u304C\u3044\u3063\u3071\u3044\u3067\u3059",ko:"\uCC1C\uD1B5\uC774 \uAC00\uB4DD \uCC3C\uC5B4\uC694",id:"Kukusan penuh"},"\u9084\u5728\u84B8\uFF0C\u7B49\u5B83\u8B8A\u5F97\u900F\u4EAE":{"zh-Hans":"\u8FD8\u5728\u84B8\uFF0C\u7B49\u5B83\u53D8\u5F97\u900F\u4EAE",en:"Still steaming. Wait until it turns translucent",ja:"\u307E\u3060\u84B8\u3057\u3066\u3044\u308B\u9014\u4E2D\u3001\u900F\u304D\u901A\u308B\u307E\u3067\u5F85\u3068\u3046",ko:"\uC544\uC9C1 \uCC0C\uB294 \uC911\uC774\uC5D0\uC694. \uD22C\uBA85\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Masih dikukus. Tunggu sampai tembus pandang"},"\u84B8\u904E\u982D\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u84B8\u8FC7\u5934\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"Over-steamed! Tap it to throw it away",ja:"\u84B8\u3057\u3059\u304E\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uB108\uBB34 \uCA98\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Terlalu lama! Ketuk untuk membuangnya"},"\u84B8\u597D\u4E86\uFF01":{"zh-Hans":"\u84B8\u597D\u4E86\uFF01",en:"Steamed!",ja:"\u84B8\u3057\u4E0A\u304C\u308A\uFF01",ko:"\uB2E4 \uCA98\uC5B4\uC694!",id:"Sudah matang!"},"\u{1F321}\uFE0F \u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF0C\u628A\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D":{"zh-Hans":"\u{1F321}\uFE0F \u63A7\u5236\u84B8\u7B3C\u7684\u706B\u5019\uFF0C\u628A\u6E29\u5EA6\u7EF4\u6301\u5728\u7EFF\u8272\u8303\u56F4",en:"\u{1F321}\uFE0F Control the steamer heat and keep the temperature in the green zone",ja:"\u{1F321}\uFE0F \u84B8\u7C60\u306E\u706B\u52A0\u6E1B\u3092\u8ABF\u6574\u3057\u3066\u3001\u6E29\u5EA6\u3092\u7DD1\u306E\u7BC4\u56F2\u306B\u4FDD\u3068\u3046",ko:"\u{1F321}\uFE0F \uCC1C\uD1B5 \uBD88\uC744 \uC870\uC808\uD574 \uC628\uB3C4\uB97C \uCD08\uB85D \uBC94\uC704\uB85C \uC720\uC9C0\uD574\uC694",id:"\u{1F321}\uFE0F Atur api kukusan dan jaga suhu di zona hijau"},\u8336\u9945\u982D:{"zh-Hans":"\u8336\u9992\u5934",en:"Tea Manju",ja:"\u8336\u9945\u982D",ko:"\uCC28\uB9CC\uC8FC",id:"Manju Teh"},\u6817\u5B50\u9945\u982D:{"zh-Hans":"\u6817\u5B50\u9992\u5934",en:"Chestnut Manju",ja:"\u6817\u9945\u982D",ko:"\uBC24\uB9CC\uC8FC",id:"Manju Kastanye"},\u5148\u628A\u6771\u897F\u6E96\u5099\u597D\u518D\u653E\u84B8\u7C60:{"zh-Hans":"\u5148\u628A\u4E1C\u897F\u51C6\u5907\u597D\u518D\u653E\u84B8\u7B3C",en:"Prepare it first, then put it in the steamer",ja:"\u5148\u306B\u6E96\u5099\u3057\u3066\u304B\u3089\u84B8\u7C60\u306B\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uC900\uBE44\uD55C \uB4A4 \uCC1C\uD1B5\uC5D0 \uB123\uC5B4\uC694",id:"Siapkan dulu, baru masukkan ke kukusan"},\u4E1F\u6389\u4E86:{"zh-Hans":"\u4E22\u6389\u4E86",en:"Thrown away",ja:"\u6368\u3066\u305F",ko:"\uBC84\uB838\uC5B4\uC694",id:"Dibuang"},\u9285\u947C\u71D2\u9EB5\u7CCA:{"zh-Hans":"\u94DC\u9523\u70E7\u9762\u7CCA",en:"Dorayaki Batter",ja:"\u3069\u3089\u713C\u304D\u306E\u751F\u5730",ko:"\uB3C4\uB77C\uC57C\uD0A4 \uBC18\uC8FD",id:"Adonan Dorayaki"},\u6700\u4E2D\u76AE:{"zh-Hans":"\u6700\u4E2D\u76AE",en:"Monaka Wafer",ja:"\u6700\u4E2D\u306E\u76AE",ko:"\uBAA8\uB098\uCE74 \uAECD\uC9C8",id:"Kulit Monaka"},\u9BDB\u9B5A\u71D2\u9EB5\u7CCA:{"zh-Hans":"\u9CB7\u9C7C\u70E7\u9762\u7CCA",en:"Taiyaki Batter",ja:"\u305F\u3044\u713C\u304D\u306E\u751F\u5730",ko:"\uBD95\uC5B4\uBE75 \uBC18\uC8FD",id:"Adonan Taiyaki"},\u9BDB\u9B5A\u71D2\u9921:{"zh-Hans":"\u9CB7\u9C7C\u70E7\u9985",en:"Taiyaki Filling",ja:"\u305F\u3044\u713C\u304D\u306E\u9921",ko:"\uBD95\uC5B4\uBE75 \uC18C",id:"Isian Taiyaki"},\u76DB\u76E4:{"zh-Hans":"\u76DB\u76D8",en:"Plate",ja:"\u76DB\u308A\u76BF",ko:"\uB2F4\uB294 \uC811\uC2DC",id:"Piring Saji"},\u9285\u677F:{"zh-Hans":"\u94DC\u677F",en:"Griddle",ja:"\u9285\u677F",ko:"\uAD6C\uB9AC \uCCA0\uD310",id:"Plat Tembaga"},\u70E4\u76AE\u53F0:{"zh-Hans":"\u70E4\u76AE\u53F0",en:"Wafer Toaster",ja:"\u76AE\u713C\u304D\u53F0",ko:"\uAECD\uC9C8 \uAD7D\uB294 \uB300",id:"Pemanggang Kulit"},\u9BDB\u9B5A\u6A21:{"zh-Hans":"\u9CB7\u9C7C\u6A21",en:"Fish Mold",ja:"\u305F\u3044\u713C\u304D\u578B",ko:"\uBD95\uC5B4\uBE75 \uD2C0",id:"Cetakan Ikan"},\u4ECA\u5DDD\u6A21:{"zh-Hans":"\u4ECA\u5DDD\u6A21",en:"Round Mold",ja:"\u4ECA\u5DDD\u578B",ko:"\uC774\uB9C8\uAC00\uC640 \uD2C0",id:"Cetakan Bulat"},"\u9285\u677F\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u94DC\u677F\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The griddle is full. Take off what's done first",ja:"\u9285\u677F\u304C\u3044\u3063\u3071\u3044\u3067\u3059\u3002\u713C\u3051\u305F\u3082\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uCCA0\uD310\uC774 \uAC00\uB4DD \uCC3C\uC5B4\uC694. \uB2E4 \uAD6C\uC6CC\uC9C4 \uAC83\uBD80\uD130 \uAEBC\uB0B4\uC694",id:"Plat penuh. Angkat yang sudah matang dulu"},"\u9084\u5728\u70E4\uFF0C\u770B\u5230\u5192\u6CE1\u5C31\u7FFB\u9762":{"zh-Hans":"\u8FD8\u5728\u70E4\uFF0C\u770B\u5230\u5192\u6CE1\u5C31\u7FFB\u9762",en:"Still cooking. Flip when you see bubbles",ja:"\u307E\u3060\u713C\u3044\u3066\u3044\u308B\u9014\u4E2D\u3001\u6CE1\u304C\u51FA\u305F\u3089\u8FD4\u305D\u3046",ko:"\uC544\uC9C1 \uAD7D\uB294 \uC911\uC774\uC5D0\uC694. \uAC70\uD488\uC774 \uBCF4\uC774\uBA74 \uB4A4\uC9D1\uC5B4\uC694",id:"Masih dipanggang. Balik saat terlihat gelembung"},"\u9B06\u9905\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u677E\u997C\u70E4\u7126\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"The pancake burnt! Tap it to throw it away",ja:"\u30D1\u30F3\u30B1\u30FC\u30AD\u304C\u7126\u3052\u305F\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uD32C\uCF00\uC774\uD06C\uAC00 \uD0D4\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Pancake gosong! Ketuk untuk membuangnya"},"\u70E4\u597D\u4E86\uFF01":{"zh-Hans":"\u70E4\u597D\u4E86\uFF01",en:"Ready!",ja:"\u713C\u3051\u305F\uFF01",ko:"\uB2E4 \uAD6C\uC6CC\uC84C\uC5B4\uC694!",id:"Matang!"},"\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u9B06\u9905\u5148\u653E\u4E00\u65C1":{"zh-Hans":"\u76DB\u76D8\u4E0A\u6709\u522B\u7684\u4E1C\u897F\uFF0C\u677E\u997C\u5148\u653E\u4E00\u65C1",en:"The plate has something else. Set the pancake aside",ja:"\u304A\u76BF\u306B\u5225\u306E\u3082\u306E\u304C\u3042\u308B\u306E\u3067\u3001\u30D1\u30F3\u30B1\u30FC\u30AD\u306F\u8107\u3078",ko:"\uC811\uC2DC\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC11C \uD32C\uCF00\uC774\uD06C\uB294 \uC606\uC5D0 \uB46C\uC694",id:"Piring terisi yang lain, pancake disisihkan dulu"},\u653E\u4E0A\u76DB\u76E4:{"zh-Hans":"\u653E\u4E0A\u76DB\u76D8",en:"Placed on the plate",ja:"\u304A\u76BF\u306B\u306E\u305B\u305F",ko:"\uC811\uC2DC\uC5D0 \uC62C\uB838\uC5B4\uC694",id:"Ditaruh di piring"},\u70E4\u76AE\u53F0\u6EFF\u4E86:{"zh-Hans":"\u70E4\u76AE\u53F0\u6EE1\u4E86",en:"The wafer toaster is full",ja:"\u76AE\u713C\u304D\u53F0\u304C\u3044\u3063\u3071\u3044\u3067\u3059",ko:"\uAECD\uC9C8 \uAD7D\uB294 \uB300\uAC00 \uAC00\uB4DD \uCC3C\uC5B4\uC694",id:"Pemanggang kulit penuh"},\u76AE\u9084\u6C92\u70E4\u8106:{"zh-Hans":"\u76AE\u8FD8\u6CA1\u70E4\u8106",en:"The wafer isn't crisp yet",ja:"\u76AE\u304C\u307E\u3060\u30B5\u30AF\u30B5\u30AF\u3058\u3083\u306A\u3044\u3088",ko:"\uAECD\uC9C8\uC774 \uC544\uC9C1 \uBC14\uC0AD\uD558\uC9C0 \uC54A\uC544\uC694",id:"Kulitnya belum renyah"},"\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u70E4\u7126\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"Burnt! Tap it to throw it away",ja:"\u7126\u3052\u305F\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uD0D4\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Gosong! Ketuk untuk membuangnya"},"\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u5148\u653E\u4E00\u65C1":{"zh-Hans":"\u76DB\u76D8\u4E0A\u6709\u522B\u7684\u4E1C\u897F\uFF0C\u5148\u653E\u4E00\u65C1",en:"The plate has something else. Set it aside",ja:"\u304A\u76BF\u306B\u5225\u306E\u3082\u306E\u304C\u3042\u308B\u306E\u3067\u3001\u8107\u3078\u7F6E\u3053\u3046",ko:"\uC811\uC2DC\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC11C \uC606\uC5D0 \uB46C\uC694",id:"Piring terisi yang lain, sisihkan dulu"},\u9921\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u9985\u5DF2\u7ECF\u653E\u4E86",en:"The filling is already in",ja:"\u9921\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uC18C\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Isian sudah dimasukkan"},\u5148\u70E4\u597D\u9B06\u9905\u6216\u6700\u4E2D\u76AE\u653E\u4E0A\u76DB\u76E4:{"zh-Hans":"\u5148\u70E4\u597D\u677E\u997C\u6216\u6700\u4E2D\u76AE\u653E\u4E0A\u76DB\u76D8",en:"Bake a pancake or wafer and put it on the plate first",ja:"\u5148\u306B\u30D1\u30F3\u30B1\u30FC\u30AD\u304B\u6700\u4E2D\u306E\u76AE\u3092\u713C\u3044\u3066\u304A\u76BF\u306B\u306E\u305B\u3088\u3046",ko:"\uBA3C\uC800 \uD32C\uCF00\uC774\uD06C\uB098 \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD6C\uC6CC \uC811\uC2DC\uC5D0 \uC62C\uB824\uC694",id:"Panggang pancake atau kulit monaka dan taruh di piring dulu"},\u586B\u4E0A\u7D05\u8C46\u9921:{"zh-Hans":"\u586B\u4E0A\u7EA2\u8C46\u9985",en:"Filled with red bean",ja:"\u3042\u3093\u3053\u3092\u8A70\u3081\u305F",ko:"\uD325\uC18C\uB97C \uCC44\uC6E0\uC5B4\uC694",id:"Diisi pasta kacang merah"},"\u76DB\u76E4\u662F\u7A7A\u7684\uFF1A\u5148\u70E4\u9B06\u9905\u6216\u6700\u4E2D\u76AE":{"zh-Hans":"\u76DB\u76D8\u662F\u7A7A\u7684\uFF1A\u5148\u70E4\u677E\u997C\u6216\u6700\u4E2D\u76AE",en:"The plate is empty. Bake a pancake or wafer first",ja:"\u304A\u76BF\u304C\u7A7A\u3067\u3059\u3002\u5148\u306B\u30D1\u30F3\u30B1\u30FC\u30AD\u304B\u6700\u4E2D\u306E\u76AE\u3092\u713C\u3053\u3046",ko:"\uC811\uC2DC\uAC00 \uBE44\uC5C8\uC5B4\uC694. \uBA3C\uC800 \uD32C\uCF00\uC774\uD06C\uB098 \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD6C\uC6CC\uC694",id:"Piring kosong. Panggang pancake atau kulit monaka dulu"},"\u9084\u6C92\u586B\u9921\uFF0C\u9EDE\u7D05\u8C46\u9921":{"zh-Hans":"\u8FD8\u6CA1\u586B\u9985\uFF0C\u70B9\u7EA2\u8C46\u9985",en:"No filling yet. Tap the red bean",ja:"\u307E\u3060\u9921\u304C\u5165\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u3042\u3093\u3053\u3092\u30BF\u30C3\u30D7",ko:"\uC544\uC9C1 \uC18C\uAC00 \uC5C6\uC5B4\uC694. \uD325\uC18C\uB97C \uB20C\uB7EC\uC694",id:"Belum ada isian. Ketuk pasta kacang merah"},"\u9285\u947C\u71D2\u8981\u5169\u7247\u9B06\u9905\uFF0C\u518D\u70E4\u4E00\u7247":{"zh-Hans":"\u94DC\u9523\u70E7\u8981\u4E24\u7247\u677E\u997C\uFF0C\u518D\u70E4\u4E00\u7247",en:"Dorayaki needs two pancakes. Bake one more",ja:"\u3069\u3089\u713C\u304D\u306B\u306F\u30D1\u30F3\u30B1\u30FC\u30AD\u304C2\u679A\u5FC5\u8981\u3067\u3059\u3002\u3082\u30461\u679A\u713C\u3053\u3046",ko:"\uB3C4\uB77C\uC57C\uD0A4\uB294 \uD32C\uCF00\uC774\uD06C\uAC00 \uB450 \uC7A5 \uD544\uC694\uD574\uC694. \uD55C \uC7A5 \uB354 \uAD6C\uC6CC\uC694",id:"Dorayaki butuh dua pancake. Panggang satu lagi"},"\u70E4\u6A21\u90FD\u6EFF\u4E86\uFF0C\u6216\u5148\u586B\u9921":{"zh-Hans":"\u70E4\u6A21\u90FD\u6EE1\u4E86\uFF0C\u6216\u5148\u586B\u9985",en:"The molds are full, or fill one first",ja:"\u578B\u304C\u3044\u3063\u3071\u3044\u3067\u3059\u3002\u5148\u306B\u9921\u3092\u5165\u308C\u3088\u3046",ko:"\uD2C0\uC774 \uAC00\uB4DD \uCC3C\uAC70\uB098 \uC18C\uB97C \uBA3C\uC800 \uB123\uC5B4\uC57C \uD574\uC694",id:"Cetakan penuh, atau isi dulu"},\u5148\u5728\u70E4\u6A21\u88E1\u5012\u4E00\u5C64\u9EB5\u7CCA:{"zh-Hans":"\u5148\u5728\u70E4\u6A21\u91CC\u5012\u4E00\u5C42\u9762\u7CCA",en:"Pour a layer of batter into a mold first",ja:"\u5148\u306B\u578B\u3078\u751F\u5730\u3092\u4E00\u5C64\u6D41\u305D\u3046",ko:"\uBA3C\uC800 \uD2C0\uC5D0 \uBC18\uC8FD\uC744 \uD55C \uACB9 \uBD80\uC5B4\uC694",id:"Tuang selapis adonan ke cetakan dulu"},"\u9084\u6C92\u70E4\u719F\uFF0C\u7B49\u7FFB\u9762\u7684\u6642\u6A5F":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u719F\uFF0C\u7B49\u7FFB\u9762\u7684\u65F6\u673A",en:"Not cooked yet. Wait for the flip timing",ja:"\u307E\u3060\u713C\u3051\u3066\u3044\u307E\u305B\u3093\u3002\u8FD4\u3059\u30BF\u30A4\u30DF\u30F3\u30B0\u3092\u5F85\u3068\u3046",ko:"\uC544\uC9C1 \uB35C \uC775\uC5C8\uC5B4\uC694. \uB4A4\uC9D1\uC744 \uD0C0\uC774\uBC0D\uC744 \uAE30\uB2E4\uB824\uC694",id:"Belum matang. Tunggu waktu membalik"},\u4ECA\u5DDD\u71D2:{"zh-Hans":"\u4ECA\u5DDD\u70E7",en:"Imagawayaki",ja:"\u4ECA\u5DDD\u713C",ko:"\uC774\uB9C8\uAC00\uC640\uC57C\uD0A4",id:"Imagawayaki"},"\u9078\u4E86\u4ECA\u5DDD\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA":{"zh-Hans":"\u9009\u4E86\u4ECA\u5DDD\u6A21\uFF0C\u63A5\u7740\u70B9\u9762\u7CCA",en:"Round mold selected. Now tap the batter",ja:"\u4ECA\u5DDD\u578B\u3092\u9078\u3073\u307E\u3057\u305F\u3002\u6B21\u306B\u751F\u5730\u3092\u30BF\u30C3\u30D7",ko:"\uC774\uB9C8\uAC00\uC640 \uD2C0\uC744 \uACE8\uB790\uC5B4\uC694. \uC774\uC5B4\uC11C \uBC18\uC8FD\uC744 \uB20C\uB7EC\uC694",id:"Cetakan bulat dipilih. Lanjut ketuk adonan"},"\u9078\u4E86\u9BDB\u9B5A\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA":{"zh-Hans":"\u9009\u4E86\u9CB7\u9C7C\u6A21\uFF0C\u63A5\u7740\u70B9\u9762\u7CCA",en:"Fish mold selected. Now tap the batter",ja:"\u305F\u3044\u713C\u304D\u578B\u3092\u9078\u3073\u307E\u3057\u305F\u3002\u6B21\u306B\u751F\u5730\u3092\u30BF\u30C3\u30D7",ko:"\uBD95\uC5B4\uBE75 \uD2C0\uC744 \uACE8\uB790\uC5B4\uC694. \uC774\uC5B4\uC11C \uBC18\uC8FD\uC744 \uB20C\uB7EC\uC694",id:"Cetakan ikan dipilih. Lanjut ketuk adonan"},\u5012\u6389\u4E86:{"zh-Hans":"\u5012\u6389\u4E86",en:"Tipped out",ja:"\u6368\u3066\u307E\u3057\u305F",ko:"\uC3DF\uC544 \uBC84\uB838\uC5B4\uC694",id:"Dibuang"},\u86CB\u7CD5\u9EB5\u7CCA:{"zh-Hans":"\u86CB\u7CD5\u9762\u7CCA",en:"Cake Batter",ja:"\u30AB\u30B9\u30C6\u30E9\u306E\u751F\u5730",ko:"\uCF00\uC774\uD06C \uBC18\uC8FD",id:"Adonan Kue"},\u5E03\u4E01\u6DB2:{"zh-Hans":"\u5E03\u4E01\u6DB2",en:"Pudding Mix",ja:"\u30D7\u30EA\u30F3\u6DB2",ko:"\uD478\uB529 \uC561",id:"Cairan Puding"},\u7126\u7CD6:{"zh-Hans":"\u7126\u7CD6",en:"Caramel",ja:"\u30AB\u30E9\u30E1\u30EB",ko:"\uCE90\uB7EC\uBA5C",id:"Karamel"},\u6AFB\u6843:{"zh-Hans":"\u6A31\u6843",en:"Cherry",ja:"\u3055\u304F\u3089\u3093\u307C",ko:"\uCCB4\uB9AC",id:"Ceri"},\u5200\u5B50:{"zh-Hans":"\u5200\u5B50",en:"Knife",ja:"\u30CA\u30A4\u30D5",ko:"\uCE7C",id:"Pisau"},\u5674\u69CD:{"zh-Hans":"\u55B7\u67AA",en:"Torch",ja:"\u30D0\u30FC\u30CA\u30FC",ko:"\uD1A0\uCE58",id:"Torch"},\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86:{"zh-Hans":"\u4F5C\u4E1A\u53F0\u4E0A\u5DF2\u7ECF\u6709\u4E1C\u897F\u4E86",en:"The table already has something",ja:"\u4F5C\u696D\u53F0\u306B\u3082\u3046\u4F55\u304B\u3042\u308A\u307E\u3059",ko:"\uC791\uC5C5\uB300\uC5D0 \uC774\uBBF8 \uBB54\uAC00 \uC788\uC5B4\uC694",id:"Meja sudah terisi"},\u5012\u9032\u6728\u6846:{"zh-Hans":"\u5012\u8FDB\u6728\u6846",en:"Poured into the wooden frame",ja:"\u6728\u67A0\u306B\u6D41\u3057\u305F",ko:"\uB098\uBB34\uD2C0\uC5D0 \uBD80\uC5C8\uC5B4\uC694",id:"Dituang ke bingkai kayu"},\u5012\u9032\u5E03\u4E01\u676F:{"zh-Hans":"\u5012\u8FDB\u5E03\u4E01\u676F",en:"Poured into the pudding cup",ja:"\u30D7\u30EA\u30F3\u30AB\u30C3\u30D7\u306B\u5165\u308C\u305F",ko:"\uD478\uB529 \uCEF5\uC5D0 \uBD80\uC5C8\uC5B4\uC694",id:"Dituang ke cangkir puding"},\u5148\u5012\u9EB5\u7CCA\u6216\u5E03\u4E01\u6DB2:{"zh-Hans":"\u5148\u5012\u9762\u7CCA\u6216\u5E03\u4E01\u6DB2",en:"Pour batter or pudding mix first",ja:"\u5148\u306B\u751F\u5730\u304B\u30D7\u30EA\u30F3\u6DB2\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uBC18\uC8FD\uC774\uB098 \uD478\uB529 \uC561\uC744 \uBD80\uC5B4\uC694",id:"Tuang adonan atau cairan puding dulu"},\u5DF2\u7D93\u70E4\u904E\u4E86:{"zh-Hans":"\u5DF2\u7ECF\u70E4\u8FC7\u4E86",en:"Already baked",ja:"\u3082\u3046\u713C\u304D\u307E\u3057\u305F",ko:"\uC774\uBBF8 \uAD6C\uC6E0\uC5B4\uC694",id:"Sudah dipanggang"},"\u{1F321}\uFE0F \u70E4\u7BB1\u63A7\u6EAB\uFF1A\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D\uFF0C\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5":{"zh-Hans":"\u{1F321}\uFE0F \u70E4\u7BB1\u63A7\u6E29\uFF1A\u7EF4\u6301\u5728\u7EFF\u8272\u8303\u56F4\uFF0C\u70E4\u51FA\u84EC\u677E\u86CB\u7CD5",en:"\u{1F321}\uFE0F Oven control: stay in the green zone for a fluffy cake",ja:"\u{1F321}\uFE0F \u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u7BA1\u7406\uFF1A\u7DD1\u306E\u7BC4\u56F2\u3092\u4FDD\u3063\u3066\u3075\u308F\u3075\u308F\u306B",ko:"\u{1F321}\uFE0F \uC624\uBE10 \uC628\uB3C4 \uC870\uC808: \uCD08\uB85D \uBC94\uC704\uB97C \uC720\uC9C0\uD574 \uD3ED\uC2E0\uD558\uAC8C \uAD6C\uC6CC\uC694",id:"\u{1F321}\uFE0F Kontrol oven: tetap di zona hijau agar kue empuk"},"\u{1F321}\uFE0F \u9694\u6C34\u52A0\u71B1\uFF1A\u6EAB\u5EA6\u8981\u7A69\uFF0C\u5E03\u4E01\u624D\u4E0D\u6703\u6709\u8702\u7AA9":{"zh-Hans":"\u{1F321}\uFE0F \u9694\u6C34\u52A0\u70ED\uFF1A\u6E29\u5EA6\u8981\u7A33\uFF0C\u5E03\u4E01\u624D\u4E0D\u4F1A\u6709\u8702\u7A9D",en:"\u{1F321}\uFE0F Water bath: keep the heat steady so the pudding has no bubbles",ja:"\u{1F321}\uFE0F \u6E6F\u305B\u3093\uFF1A\u6E29\u5EA6\u3092\u5B89\u5B9A\u3055\u305B\u3066\u3001\u30D7\u30EA\u30F3\u306B\u3059\u304C\u5165\u3089\u306A\u3044\u3088\u3046\u306B",ko:"\u{1F321}\uFE0F \uC911\uD0D5: \uC628\uB3C4\uB97C \uC548\uC815\uC801\uC73C\uB85C \uC720\uC9C0\uD574\uC57C \uD478\uB529\uC5D0 \uAD6C\uBA4D\uC774 \uC548 \uC0DD\uACA8\uC694",id:"\u{1F321}\uFE0F Au bain-marie: jaga suhu stabil agar puding tidak berongga"},"\u70E4\u597D\u4E86\uFF01\u63A5\u8457\u7528\u5200\u5B50\u5207":{"zh-Hans":"\u70E4\u597D\u4E86\uFF01\u63A5\u7740\u7528\u5200\u5B50\u5207",en:"Baked! Now cut it with the knife",ja:"\u713C\u3051\u305F\uFF01\u6B21\u306F\u30CA\u30A4\u30D5\u3067\u5207\u308D\u3046",ko:"\uB2E4 \uAD6C\uC6CC\uC84C\uC5B4\uC694! \uC774\uC5B4\uC11C \uCE7C\uB85C \uC798\uB77C\uC694",id:"Matang! Sekarang potong dengan pisau"},"\u70E4\u597D\u4E86\uFF01\u6DCB\u7126\u7CD6\u518D\u7099\u71D2":{"zh-Hans":"\u70E4\u597D\u4E86\uFF01\u6DCB\u7126\u7CD6\u518D\u7099\u70E7",en:"Baked! Pour caramel, then torch it",ja:"\u713C\u3051\u305F\uFF01\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u3066\u7099\u308D\u3046",ko:"\uB2E4 \uAD6C\uC6CC\uC84C\uC5B4\uC694! \uCE90\uB7EC\uBA5C\uC744 \uBD93\uACE0 \uADF8\uC744\uB824\uC694",id:"Matang! Tuang karamel lalu bakar"},"\u9084\u6C92\u70E4\uFF0C\u5148\u9032\u70E4\u7BB1":{"zh-Hans":"\u8FD8\u6CA1\u70E4\uFF0C\u5148\u8FDB\u70E4\u7BB1",en:"Not baked yet. Into the oven first",ja:"\u307E\u3060\u713C\u3044\u3066\u3044\u307E\u305B\u3093\u3002\u5148\u306B\u30AA\u30FC\u30D6\u30F3\u3078",ko:"\uC544\uC9C1 \uC548 \uAD6C\uC6E0\uC5B4\uC694. \uBA3C\uC800 \uC624\uBE10\uC5D0 \uB123\uC5B4\uC694",id:"Belum dipanggang. Masukkan ke oven dulu"},\u5200\u5B50\u662F\u5207\u5361\u65AF\u7279\u62C9\u7684:{"zh-Hans":"\u5200\u5B50\u662F\u5207\u5361\u65AF\u7279\u62C9\u7684",en:"The knife is for cutting castella",ja:"\u30CA\u30A4\u30D5\u306F\u30AB\u30B9\u30C6\u30E9\u3092\u5207\u308B\u7528\u3067\u3059",ko:"\uCE7C\uC740 \uCE74\uC2A4\uD154\uB77C\uB97C \uC790\uB97C \uB54C \uC368\uC694",id:"Pisau untuk memotong castella"},"\u{1F52A} \u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D\uFF08\u5207 3 \u5200\uFF0C\u5206\u6210 4 \u7247\uFF09":{"zh-Hans":"\u{1F52A} \u5200\u5B50\u626B\u5230\u7B49\u5206\u7EBF\u65F6\u6309\u300C\u5207\uFF01\u300D\uFF08\u5207 3 \u5200\uFF0C\u5206\u6210 4 \u7247\uFF09",en:'\u{1F52A} Press "Cut!" when the knife crosses a division line (3 cuts, 4 slices)',ja:"\u{1F52A} \u30CA\u30A4\u30D5\u304C\u7B49\u5206\u7DDA\u306B\u6765\u305F\u3089\u300C\u5207\u308B\uFF01\u300D\u3092\u62BC\u305D\u3046\uFF083\u56DE\u5207\u3063\u30664\u7B49\u5206\uFF09",ko:"\u{1F52A} \uCE7C\uC774 \uB4F1\uBD84\uC120\uC5D0 \uC624\uBA74 \u300C\uC790\uB974\uAE30!\u300D\uB97C \uB20C\uB7EC\uC694 (3\uBC88 \uC798\uB77C 4\uC870\uAC01)",id:'\u{1F52A} Tekan "Potong!" saat pisau melewati garis pembagi (3 potongan, 4 irisan)'},\u7126\u7CD6\u5DF2\u7D93\u6DCB\u4E86:{"zh-Hans":"\u7126\u7CD6\u5DF2\u7ECF\u6DCB\u4E86",en:"Caramel already poured",ja:"\u30AB\u30E9\u30E1\u30EB\u306F\u3082\u3046\u304B\u3051\u307E\u3057\u305F",ko:"\uCE90\uB7EC\uBA5C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Karamel sudah dituang"},\u5E03\u4E01\u5148\u70E4\u597D:{"zh-Hans":"\u5E03\u4E01\u5148\u70E4\u597D",en:"Bake the pudding first",ja:"\u5148\u306B\u30D7\u30EA\u30F3\u3092\u713C\u3053\u3046",ko:"\uBA3C\uC800 \uD478\uB529\uC744 \uAD6C\uC6CC\uC694",id:"Panggang puding dulu"},\u7126\u7CD6\u662F\u6DCB\u5E03\u4E01\u7528\u7684:{"zh-Hans":"\u7126\u7CD6\u662F\u6DCB\u5E03\u4E01\u7528\u7684",en:"Caramel is for the pudding",ja:"\u30AB\u30E9\u30E1\u30EB\u306F\u30D7\u30EA\u30F3\u7528\u3067\u3059",ko:"\uCE90\uB7EC\uBA5C\uC740 \uD478\uB529\uC5D0 \uBD80\uC5B4\uC694",id:"Karamel untuk puding"},\u6DCB\u4E0A\u7126\u7CD6:{"zh-Hans":"\u6DCB\u4E0A\u7126\u7CD6",en:"Caramel poured",ja:"\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u305F",ko:"\uCE90\uB7EC\uBA5C\uC744 \uBD80\uC5C8\uC5B4\uC694",id:"Karamel dituang"},\u6AFB\u6843\u653E\u4E86:{"zh-Hans":"\u6A31\u6843\u653E\u4E86",en:"Cherry added",ja:"\u3055\u304F\u3089\u3093\u307C\u3092\u306E\u305B\u305F",ko:"\uCCB4\uB9AC\uB97C \uC62C\uB838\uC5B4\uC694",id:"Ceri ditambahkan"},\u6AFB\u6843\u662F\u88DD\u98FE\u5E03\u4E01\u7528\u7684:{"zh-Hans":"\u6A31\u6843\u662F\u88C5\u9970\u5E03\u4E01\u7528\u7684",en:"The cherry is a pudding topping",ja:"\u3055\u304F\u3089\u3093\u307C\u306F\u30D7\u30EA\u30F3\u306E\u98FE\u308A\u7528\u3067\u3059",ko:"\uCCB4\uB9AC\uB294 \uD478\uB529 \uC7A5\uC2DD\uC6A9\uC774\uC5D0\uC694",id:"Ceri untuk hiasan puding"},\u5148\u6DCB\u7126\u7CD6:{"zh-Hans":"\u5148\u6DCB\u7126\u7CD6",en:"Pour caramel first",ja:"\u5148\u306B\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u3088\u3046",ko:"\uBA3C\uC800 \uCE90\uB7EC\uBA5C\uC744 \uBD80\uC5B4\uC694",id:"Tuang karamel dulu"},\u5674\u69CD\u662F\u7099\u71D2\u5E03\u4E01\u7126\u7CD6\u7528\u7684:{"zh-Hans":"\u55B7\u67AA\u662F\u7099\u70E7\u5E03\u4E01\u7126\u7CD6\u7528\u7684",en:"The torch is for browning the pudding caramel",ja:"\u30D0\u30FC\u30CA\u30FC\u306F\u30D7\u30EA\u30F3\u306E\u30AB\u30E9\u30E1\u30EB\u3092\u7099\u308B\u7528\u3067\u3059",ko:"\uD1A0\uCE58\uB294 \uD478\uB529 \uCE90\uB7EC\uBA5C\uC744 \uADF8\uC744\uB9B4 \uB54C \uC368\uC694",id:"Torch untuk membakar karamel puding"},"\u{1F525} \u6309\u4F4F\u5674\u69CD\u7099\u71D2\u7126\u7CD6\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u71D2\u904E\u982D\u6703\u82E6\uFF09":{"zh-Hans":"\u{1F525} \u6309\u4F4F\u55B7\u67AA\u7099\u70E7\u7126\u7CD6\uFF0C\u5728\u7EFF\u8272\u8303\u56F4\u653E\u5F00\uFF08\u70E7\u8FC7\u5934\u4F1A\u82E6\uFF09",en:"\u{1F525} Hold to torch the caramel and release in the green zone (burn it and it turns bitter)",ja:"\u{1F525} \u30D0\u30FC\u30CA\u30FC\u3092\u62BC\u3057\u7D9A\u3051\u3066\u30AB\u30E9\u30E1\u30EB\u3092\u7099\u308A\u3001\u7DD1\u306E\u7BC4\u56F2\u3067\u96E2\u305D\u3046\uFF08\u7126\u304C\u3059\u3068\u82E6\u304F\u306A\u308B\u3088\uFF09",ko:"\u{1F525} \uD1A0\uCE58\uB97C \uB204\uB974\uACE0 \uC788\uB2E4\uAC00 \uCD08\uB85D \uBC94\uC704\uC5D0\uC11C \uB193\uC544\uC694 (\uB108\uBB34 \uD0DC\uC6B0\uBA74 \uC368\uC694)",id:"\u{1F525} Tahan torch untuk membakar karamel dan lepas di zona hijau (terlalu gosong jadi pahit)"},"\u{1F525} \u6309\u4F4F\u7099\u71D2":{"zh-Hans":"\u{1F525} \u6309\u4F4F\u7099\u70E7",en:"\u{1F525} Hold to torch",ja:"\u{1F525} \u62BC\u3057\u3066\u7099\u308B",ko:"\u{1F525} \uB20C\uB7EC\uC11C \uADF8\uC744\uB9AC\uAE30",id:"\u{1F525} Tahan untuk membakar"},\u5BD2\u5929:{"zh-Hans":"\u5BD2\u5929",en:"Agar",ja:"\u5BD2\u5929",ko:"\uC6B0\uBB34",id:"Agar"},\u8568\u7C89:{"zh-Hans":"\u8568\u7C89",en:"Warabi Starch",ja:"\u308F\u3089\u3073\u7C89",ko:"\uACE0\uC0AC\uB9AC \uC804\uBD84",id:"Tepung Warabi"},\u9EC3\u8C46\u7C89:{"zh-Hans":"\u9EC4\u8C46\u7C89",en:"Kinako",ja:"\u304D\u306A\u7C89",ko:"\uCF69\uAC00\uB8E8",id:"Tepung Kedelai"},\u871C\u8C46:{"zh-Hans":"\u871C\u8C46",en:"Sweet Beans",ja:"\u871C\u8C46",ko:"\uBBF8\uC4F0\uB9C8\uBA54 \uCF69",id:"Kacang Manis"},\u6C34\u679C:{"zh-Hans":"\u6C34\u679C",en:"Fruit",ja:"\u30D5\u30EB\u30FC\u30C4",ko:"\uACFC\uC77C",id:"Buah"},\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u51B0\u6DC7\u6DCB",en:"Ice Cream",ja:"\u30A2\u30A4\u30B9",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC",id:"Es Krim"},\u9ED1\u871C:{"zh-Hans":"\u9ED1\u871C",en:"Kuromitsu",ja:"\u9ED2\u871C",ko:"\uD751\uB2F9 \uC2DC\uB7FD",id:"Sirup Hitam"},\u7F8A\u7FB9\u6A21:{"zh-Hans":"\u7F8A\u7FB9\u6A21",en:"Yokan Mold",ja:"\u3088\u3046\u304B\u3093\u578B",ko:"\uC694\uCE78 \uD2C0",id:"Cetakan Yokan"},\u8568\u9905\u934B:{"zh-Hans":"\u8568\u997C\u9505",en:"Warabi Pot",ja:"\u308F\u3089\u3073\u9905\u934B",ko:"\uC640\uB77C\uBE44\uBAA8\uCE58 \uB0C4\uBE44",id:"Panci Warabimochi"},\u73BB\u7483\u76C5:{"zh-Hans":"\u73BB\u7483\u76C5",en:"Glass Bowl",ja:"\u30AC\u30E9\u30B9\u306E\u5668",ko:"\uC720\uB9AC \uADF8\uB987",id:"Mangkuk Kaca"},\u5B8C\u6210:{"zh-Hans":"\u5B8C\u6210",en:"Finish",ja:"\u5B8C\u6210",ko:"\uC644\uC131",id:"Selesai"},\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u5BD2\u5929\u5DF2\u7ECF\u653E\u4E86",en:"The agar is already in",ja:"\u5BD2\u5929\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uC6B0\uBB34\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Agar sudah dimasukkan"},\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86\u6216\u4F5C\u696D\u53F0\u6709\u5225\u7684\u6771\u897F:{"zh-Hans":"\u5BD2\u5929\u5DF2\u7ECF\u653E\u4E86\u6216\u4F5C\u4E1A\u53F0\u6709\u522B\u7684\u4E1C\u897F",en:"The agar is already in, or the table has something else",ja:"\u5BD2\u5929\u306F\u5165\u308C\u6E08\u307F\u304B\u3001\u4F5C\u696D\u53F0\u306B\u5225\u306E\u3082\u306E\u304C\u3042\u308A\u307E\u3059",ko:"\uC6B0\uBB34\uB97C \uC774\uBBF8 \uB123\uC5C8\uAC70\uB098 \uC791\uC5C5\uB300\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC694",id:"Agar sudah ada atau meja terisi yang lain"},"\u62B9\u8336\u7F8A\u7FB9\uFF01":{"zh-Hans":"\u62B9\u8336\u7F8A\u7FB9\uFF01",en:"Matcha yokan!",ja:"\u62B9\u8336\u3088\u3046\u304B\u3093\uFF01",ko:"\uB9D0\uCC28 \uC694\uCE78!",id:"Yokan matcha!"},\u62B9\u8336\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u62B9\u8336\u51B0\u6DC7\u6DCB",en:"Matcha ice cream",ja:"\u62B9\u8336\u30A2\u30A4\u30B9",ko:"\uB9D0\uCC28 \uC544\uC774\uC2A4\uD06C\uB9BC",id:"Es krim matcha"},"\u62B9\u8336\u7C89\u53EF\u4EE5\u52A0\u9032\u6C34\u7F8A\u7FB9\uFF08\u5BD2\u5929\u4E4B\u5F8C\uFF09\u6216\u51B0\u6DC7\u6DCB\u6700\u4E2D":{"zh-Hans":"\u62B9\u8336\u7C89\u53EF\u4EE5\u52A0\u8FDB\u6C34\u7F8A\u7FB9\uFF08\u5BD2\u5929\u4E4B\u540E\uFF09\u6216\u51B0\u6DC7\u6DCB\u6700\u4E2D",en:"Matcha powder goes into mizu yokan (after the agar) or ice cream monaka",ja:"\u62B9\u8336\u306F\u6C34\u3088\u3046\u304B\u3093\uFF08\u5BD2\u5929\u306E\u3042\u3068\uFF09\u304B\u30A2\u30A4\u30B9\u6700\u4E2D\u306B\u5165\u308C\u3089\u308C\u307E\u3059",ko:"\uB9D0\uCC28 \uAC00\uB8E8\uB294 \uBBF8\uC988\uC694\uCE78(\uC6B0\uBB34 \uB2E4\uC74C)\uC774\uB098 \uC544\uC774\uC2A4\uD06C\uB9BC \uBAA8\uB098\uCE74\uC5D0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694",id:"Bubuk matcha bisa masuk ke mizu yokan (setelah agar) atau monaka es krim"},\u586B\u9921:{"zh-Hans":"\u586B\u9985",en:"Fill",ja:"\u9921\u3092\u8A70\u3081\u308B",ko:"\uC18C \uCC44\uC6B0\uAE30",id:"Isi"},"\u5148\u653E\u5BD2\u5929\uFF08\u6C34\u7F8A\u7FB9\uFF09\u3001\u958B\u73BB\u7483\u76C5\uFF08\u9921\u871C\uFF09\u6216\u6700\u4E2D\u76AE":{"zh-Hans":"\u5148\u653E\u5BD2\u5929\uFF08\u6C34\u7F8A\u7FB9\uFF09\u3001\u5F00\u73BB\u7483\u76C5\uFF08\u9985\u871C\uFF09\u6216\u6700\u4E2D\u76AE",en:"Start with agar (yokan), the glass bowl (anmitsu) or a monaka wafer",ja:"\u307E\u305A\u5BD2\u5929\uFF08\u6C34\u3088\u3046\u304B\u3093\uFF09\u3001\u30AC\u30E9\u30B9\u306E\u5668\uFF08\u3042\u3093\u307F\u3064\uFF09\u3001\u6700\u4E2D\u306E\u76AE\u306E\u3069\u308C\u304B\u3092",ko:"\uBA3C\uC800 \uC6B0\uBB34(\uC694\uCE78), \uC720\uB9AC \uADF8\uB987(\uC548\uBBF8\uC4F0), \uBAA8\uB098\uCE74 \uAECD\uC9C8 \uC911 \uD558\uB098\uB97C \uB193\uC544\uC694",id:"Mulai dengan agar (yokan), mangkuk kaca (anmitsu) atau kulit monaka"},\u5148\u653E\u5BD2\u5929\u548C\u7D05\u8C46\u9921:{"zh-Hans":"\u5148\u653E\u5BD2\u5929\u548C\u7EA2\u8C46\u9985",en:"Add agar and red bean first",ja:"\u5148\u306B\u5BD2\u5929\u3068\u3042\u3093\u3053\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uC6B0\uBB34\uC640 \uD325\uC18C\uB97C \uB123\uC5B4\uC694",id:"Tambahkan agar dan pasta kacang merah dulu"},\u7F8A\u7FB9\u6A21\u662F\u505A\u6C34\u7F8A\u7FB9\u7528\u7684:{"zh-Hans":"\u7F8A\u7FB9\u6A21\u662F\u505A\u6C34\u7F8A\u7FB9\u7528\u7684",en:"The yokan mold is for mizu yokan",ja:"\u3088\u3046\u304B\u3093\u578B\u306F\u6C34\u3088\u3046\u304B\u3093\u7528\u3067\u3059",ko:"\uC694\uCE78 \uD2C0\uC740 \uBBF8\uC988\uC694\uCE78\uC6A9\uC774\uC5D0\uC694",id:"Cetakan yokan untuk mizu yokan"},\u6A21\u5177\u88E1\u9084\u6709\u7F8A\u7FB9\u5728\u51DD\u56FA:{"zh-Hans":"\u6A21\u5177\u91CC\u8FD8\u6709\u7F8A\u7FB9\u5728\u51DD\u56FA",en:"A yokan is still setting in the mold",ja:"\u578B\u306E\u4E2D\u3067\u3088\u3046\u304B\u3093\u304C\u307E\u3060\u56FA\u307E\u3063\u3066\u3044\u307E\u3059",ko:"\uD2C0 \uC548\uC5D0\uC11C \uC694\uCE78\uC774 \uC544\uC9C1 \uAD73\uB294 \uC911\uC774\uC5D0\uC694",id:"Yokan masih mengeras di cetakan"},"\u9084\u6C92\u51DD\u56FA\uFF0C\u592A\u65E9\u53D6\u51FA\u6703\u6563\u6389":{"zh-Hans":"\u8FD8\u6CA1\u51DD\u56FA\uFF0C\u592A\u65E9\u53D6\u51FA\u4F1A\u6563\u6389",en:"Not set yet. Taking it out too early will make it fall apart",ja:"\u307E\u3060\u56FA\u307E\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u65E9\u304F\u51FA\u3059\u3068\u5D29\u308C\u307E\u3059",ko:"\uC544\uC9C1 \uC548 \uAD73\uC5C8\uC5B4\uC694. \uB108\uBB34 \uC77C\uCC0D \uAEBC\uB0B4\uBA74 \uBD80\uC11C\uC838\uC694",id:"Belum mengeras. Kalau diangkat terlalu cepat akan hancur"},"\u653E\u592A\u4E45\uFF0C\u7F8A\u7FB9\u8B8A\u5F97\u592A\u786C\u4E86":{"zh-Hans":"\u653E\u592A\u4E45\uFF0C\u7F8A\u7FB9\u53D8\u5F97\u592A\u786C\u4E86",en:"Left too long. The yokan got too hard",ja:"\u7F6E\u304D\u3059\u304E\u3066\u3001\u3088\u3046\u304B\u3093\u304C\u56FA\u304F\u306A\u308A\u3059\u304E\u305F",ko:"\uB108\uBB34 \uC624\uB798 \uB46C\uC11C \uC694\uCE78\uC774 \uB108\uBB34 \uB531\uB531\uD574\uC84C\uC5B4\uC694",id:"Terlalu lama, yokan jadi terlalu keras"},"\u51DD\u56FA\u4E86\uFF01":{"zh-Hans":"\u51DD\u56FA\u4E86\uFF01",en:"Set!",ja:"\u56FA\u307E\u3063\u305F\uFF01",ko:"\uAD73\uC5C8\uC5B4\uC694!",id:"Sudah mengeras!"},"\u{1F52A} \u5207\u6210 4 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D":{"zh-Hans":"\u{1F52A} \u5207\u6210 4 \u5757\uFF1A\u5200\u5B50\u626B\u5230\u7B49\u5206\u7EBF\u65F6\u6309\u300C\u5207\uFF01\u300D",en:'\u{1F52A} Cut into 4: press "Cut!" when the knife crosses a division line',ja:"\u{1F52A} 4\u3064\u306B\u5207\u308B\uFF1A\u30CA\u30A4\u30D5\u304C\u7B49\u5206\u7DDA\u306B\u6765\u305F\u3089\u300C\u5207\u308B\uFF01\u300D\u3092\u62BC\u305D\u3046",ko:"\u{1F52A} 4\uC870\uAC01\uC73C\uB85C \uC790\uB974\uAE30: \uCE7C\uC774 \uB4F1\uBD84\uC120\uC5D0 \uC624\uBA74 \u300C\uC790\uB974\uAE30!\u300D\uB97C \uB20C\uB7EC\uC694",id:'\u{1F52A} Potong jadi 4: tekan "Potong!" saat pisau melewati garis pembagi'},\u62B9\u8336\u7F8A\u7FB9:{"zh-Hans":"\u62B9\u8336\u7F8A\u7FB9",en:"Matcha Yokan",ja:"\u62B9\u8336\u3088\u3046\u304B\u3093",ko:"\uB9D0\uCC28 \uC694\uCE78",id:"Yokan Matcha"},\u653E\u9032\u934B\u88E1:{"zh-Hans":"\u653E\u8FDB\u9505\u91CC",en:"Put in the pot",ja:"\u934B\u306B\u5165\u308C\u305F",ko:"\uB0C4\uBE44\uC5D0 \uB123\uC5C8\uC5B4\uC694",id:"Dimasukkan ke panci"},\u5DF2\u7D93\u716E\u597D\u4E86:{"zh-Hans":"\u5DF2\u7ECF\u716E\u597D\u4E86",en:"Already cooked",ja:"\u3082\u3046\u716E\u3048\u307E\u3057\u305F",ko:"\uC774\uBBF8 \uB2E4 \uB053\uC600\uC5B4\uC694",id:"Sudah matang"},\u5148\u653E\u8568\u7C89:{"zh-Hans":"\u5148\u653E\u8568\u7C89",en:"Add the warabi starch first",ja:"\u5148\u306B\u308F\u3089\u3073\u7C89\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uACE0\uC0AC\uB9AC \uC804\uBD84\uC744 \uB123\uC5B4\uC694",id:"Masukkan tepung warabi dulu"},"\u{1F944} \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\uFF1A\u6309\u4F4F\uFF1D\u652A\u62CC\uFF08\u964D\u6EAB\uFF09\uFF0C\u653E\u958B\uFF1D\u5347\u6EAB\uFF0C\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D":{"zh-Hans":"\u{1F944} \u4E00\u8FB9\u716E\u4E00\u8FB9\u6405\u62CC\uFF1A\u6309\u4F4F\uFF1D\u6405\u62CC\uFF08\u964D\u6E29\uFF09\uFF0C\u653E\u5F00\uFF1D\u5347\u6E29\uFF0C\u7EF4\u6301\u5728\u7EFF\u8272\u8303\u56F4",en:"\u{1F944} Stir as it cooks: hold = stir (cools down), release = heats up. Stay in the green zone",ja:"\u{1F944} \u716E\u306A\u304C\u3089\u6DF7\u305C\u308B\uFF1A\u62BC\u3059\uFF1D\u6DF7\u305C\u308B\uFF08\u6E29\u5EA6\u304C\u4E0B\u304C\u308B\uFF09\u3001\u96E2\u3059\uFF1D\u6E29\u5EA6\u304C\u4E0A\u304C\u308B\u3002\u7DD1\u306E\u7BC4\u56F2\u3092\u4FDD\u3068\u3046",ko:"\u{1F944} \uB053\uC774\uBA74\uC11C \uC813\uAE30: \uB204\uB974\uBA74 \uC813\uAE30(\uC628\uB3C4 \uB0B4\uB824\uAC10), \uB193\uC73C\uBA74 \uC628\uB3C4 \uC62C\uB77C\uAC10. \uCD08\uB85D \uBC94\uC704\uB97C \uC720\uC9C0\uD574\uC694",id:"\u{1F944} Aduk sambil memasak: tahan = mengaduk (suhu turun), lepas = suhu naik. Tetap di zona hijau"},"\u{1F944} \u6309\u4F4F\u652A\u62CC":{"zh-Hans":"\u{1F944} \u6309\u4F4F\u6405\u62CC",en:"\u{1F944} Hold to stir",ja:"\u{1F944} \u62BC\u3057\u3066\u6DF7\u305C\u308B",ko:"\u{1F944} \uB20C\uB7EC\uC11C \uC813\uAE30",id:"\u{1F944} Tahan untuk mengaduk"},"\u716E\u597D\u4E86\uFF01\u9EDE\u5200\u5B50\u5207\u584A":{"zh-Hans":"\u716E\u597D\u4E86\uFF01\u70B9\u5200\u5B50\u5207\u5757",en:"Cooked! Tap the knife to cut it",ja:"\u716E\u3048\u305F\uFF01\u30CA\u30A4\u30D5\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5207\u308D\u3046",ko:"\uB2E4 \uB053\uC600\uC5B4\uC694! \uCE7C\uC744 \uB20C\uB7EC \uC798\uB77C\uC694",id:"Matang! Ketuk pisau untuk memotong"},\u5148\u716E\u597D\u8568\u9905:{"zh-Hans":"\u5148\u716E\u597D\u8568\u997C",en:"Cook the warabimochi first",ja:"\u5148\u306B\u308F\u3089\u3073\u9905\u3092\u716E\u3088\u3046",ko:"\uBA3C\uC800 \uC640\uB77C\uBE44\uBAA8\uCE58\uB97C \uB053\uC5EC\uC694",id:"Masak warabimochi dulu"},\u5200\u5B50\u662F\u5207\u8568\u9905\u7528\u7684:{"zh-Hans":"\u5200\u5B50\u662F\u5207\u8568\u997C\u7528\u7684",en:"The knife is for cutting warabimochi",ja:"\u30CA\u30A4\u30D5\u306F\u308F\u3089\u3073\u9905\u3092\u5207\u308B\u7528\u3067\u3059",ko:"\uCE7C\uC740 \uC640\uB77C\uBE44\uBAA8\uCE58\uB97C \uC790\uB97C \uB54C \uC368\uC694",id:"Pisau untuk memotong warabimochi"},"\u{1F52A} \u5207\u6210 3 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D":{"zh-Hans":"\u{1F52A} \u5207\u6210 3 \u5757\uFF1A\u5200\u5B50\u626B\u5230\u7B49\u5206\u7EBF\u65F6\u6309\u300C\u5207\uFF01\u300D",en:'\u{1F52A} Cut into 3: press "Cut!" when the knife crosses a division line',ja:"\u{1F52A} 3\u3064\u306B\u5207\u308B\uFF1A\u30CA\u30A4\u30D5\u304C\u7B49\u5206\u7DDA\u306B\u6765\u305F\u3089\u300C\u5207\u308B\uFF01\u300D\u3092\u62BC\u305D\u3046",ko:"\u{1F52A} 3\uC870\uAC01\uC73C\uB85C \uC790\uB974\uAE30: \uCE7C\uC774 \uB4F1\uBD84\uC120\uC5D0 \uC624\uBA74 \u300C\uC790\uB974\uAE30!\u300D\uB97C \uB20C\uB7EC\uC694",id:'\u{1F52A} Potong jadi 3: tekan "Potong!" saat pisau melewati garis pembagi'},\u63A5\u8457\u6CBE\u9EC3\u8C46\u7C89:{"zh-Hans":"\u63A5\u7740\u6CBE\u9EC4\u8C46\u7C89",en:"Next, coat in kinako",ja:"\u6B21\u306B\u304D\u306A\u7C89\u3092\u307E\u3076\u305D\u3046",ko:"\uC774\uC5B4\uC11C \uCF69\uAC00\uB8E8\uB97C \uBB3B\uD600\uC694",id:"Lalu lumuri tepung kedelai"},"\u5148\u716E\u597D\u3001\u5207\u584A":{"zh-Hans":"\u5148\u716E\u597D\u3001\u5207\u5757",en:"Cook and cut it first",ja:"\u5148\u306B\u716E\u3066\u5207\u308A\u5206\u3051\u3088\u3046",ko:"\uBA3C\uC800 \uB053\uC774\uACE0 \uC798\uB77C\uC694",id:"Masak dan potong dulu"},\u9EC3\u8C46\u7C89\u662F\u8568\u9905\u7528\u7684:{"zh-Hans":"\u9EC4\u8C46\u7C89\u662F\u8568\u997C\u7528\u7684",en:"Kinako is for warabimochi",ja:"\u304D\u306A\u7C89\u306F\u308F\u3089\u3073\u9905\u7528\u3067\u3059",ko:"\uCF69\uAC00\uB8E8\uB294 \uC640\uB77C\uBE44\uBAA8\uCE58\uC6A9\uC774\uC5D0\uC694",id:"Tepung kedelai untuk warabimochi"},"\u{1F963} \u9023\u9EDE\uFF01\u8B93\u6BCF\u4E00\u584A\u90FD\u6CBE\u6EFF\u9EC3\u8C46\u7C89":{"zh-Hans":"\u{1F963} \u8FDE\u70B9\uFF01\u8BA9\u6BCF\u4E00\u5757\u90FD\u6CBE\u6EE1\u9EC4\u8C46\u7C89",en:"\u{1F963} Tap fast! Coat every piece in kinako",ja:"\u{1F963} \u9023\u6253\uFF01\u5168\u90E8\u306E\u30D4\u30FC\u30B9\u306B\u304D\u306A\u7C89\u3092\u307E\u3076\u305D\u3046",ko:"\u{1F963} \uC5F0\uD0C0! \uBAA8\uB4E0 \uC870\uAC01\uC5D0 \uCF69\uAC00\uB8E8\uB97C \uBB3B\uD600\uC694",id:"\u{1F963} Ketuk cepat! Lumuri setiap potongan dengan tepung kedelai"},"\u73BB\u7483\u76C5\u6E96\u5099\u597D\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\u96A8\u4F60\u64FA":{"zh-Hans":"\u73BB\u7483\u76C5\u51C6\u5907\u597D\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u9985\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\u968F\u4F60\u6446",en:"The glass bowl is ready: arrange agar, beans, fruit, red bean, ice cream and kuromitsu as you like",ja:"\u30AC\u30E9\u30B9\u306E\u5668\u306E\u6E96\u5099OK\uFF1A\u5BD2\u5929\u3001\u8C46\u3001\u30D5\u30EB\u30FC\u30C4\u3001\u3042\u3093\u3053\u3001\u30A2\u30A4\u30B9\u3001\u9ED2\u871C\u3092\u597D\u304D\u306B\u76DB\u308D\u3046",ko:"\uC720\uB9AC \uADF8\uB987\uC774 \uC900\uBE44\uB410\uC5B4\uC694: \uC6B0\uBB34, \uCF69, \uACFC\uC77C, \uD325\uC18C, \uC544\uC774\uC2A4\uD06C\uB9BC, \uD751\uB2F9 \uC2DC\uB7FD\uC744 \uB9C8\uC74C\uB300\uB85C \uB2F4\uC544\uC694",id:"Mangkuk kaca siap: tata agar, kacang, buah, pasta kacang merah, es krim, dan sirup hitam sesukamu"},\u51B0\u6DC7\u6DCB\u653E\u4E86:{"zh-Hans":"\u51B0\u6DC7\u6DCB\u653E\u4E86",en:"Ice cream added",ja:"\u30A2\u30A4\u30B9\u3092\u306E\u305B\u305F",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uC62C\uB838\uC5B4\uC694",id:"Es krim ditambahkan"},\u593E\u4E0A\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u5939\u4E0A\u51B0\u6DC7\u6DCB",en:"Ice cream sandwiched in",ja:"\u30A2\u30A4\u30B9\u3092\u631F\u3093\u3060",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uB07C\uC6E0\uC5B4\uC694",id:"Es krim diapit"},\u8349\u8393\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u8349\u8393\u51B0\u6DC7\u6DCB",en:"Strawberry ice cream",ja:"\u3044\u3061\u3054\u30A2\u30A4\u30B9",ko:"\uB538\uAE30 \uC544\uC774\uC2A4\uD06C\uB9BC",id:"Es krim stroberi"},"\u5148\u9EDE\u300C\u73BB\u7483\u76C5\u300D\u958B\u59CB\u64FA\u9921\u871C":{"zh-Hans":"\u5148\u70B9\u300C\u73BB\u7483\u76C5\u300D\u5F00\u59CB\u6446\u9985\u871C",en:'Tap the "Glass Bowl" first to start an anmitsu',ja:"\u5148\u306B\u300C\u30AC\u30E9\u30B9\u306E\u5668\u300D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3042\u3093\u307F\u3064\u3092\u59CB\u3081\u3088\u3046",ko:"\uBA3C\uC800 \u300C\uC720\uB9AC \uADF8\uB987\u300D\uC744 \uB20C\uB7EC \uC548\uBBF8\uC4F0\uB97C \uC2DC\uC791\uD574\uC694",id:'Ketuk "Mangkuk Kaca" dulu untuk memulai anmitsu'},\u9019\u500B\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u8FD9\u4E2A\u5DF2\u7ECF\u653E\u4E86",en:"That's already in",ja:"\u3053\u308C\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uC774\uAC74 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Itu sudah dimasukkan"},\u5148\u593E\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u5148\u5939\u51B0\u6DC7\u6DCB",en:"Add the ice cream first",ja:"\u5148\u306B\u30A2\u30A4\u30B9\u3092\u631F\u3082\u3046",ko:"\uBA3C\uC800 \uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uB07C\uC6CC\uC694",id:"Apit es krim dulu"},\u4F5C\u696D\u53F0\u662F\u7A7A\u7684\u6216\u9084\u6C92\u505A\u5B8C:{"zh-Hans":"\u4F5C\u4E1A\u53F0\u662F\u7A7A\u7684\u6216\u8FD8\u6CA1\u505A\u5B8C",en:"The table is empty or not finished yet",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u304B\u3001\u307E\u3060\u4ED5\u4E0A\u304C\u3063\u3066\u3044\u307E\u305B\u3093",ko:"\uC791\uC5C5\uB300\uAC00 \uBE44\uC5C8\uAC70\uB098 \uC544\uC9C1 \uB35C \uB410\uC5B4\uC694",id:"Meja kosong atau belum selesai"},"\u81F3\u5C11\u8981\u6709\u5BD2\u5929\u3001\u871C\u8C46\uFF0C\u518D\u52A0\u4E00\u7A2E\u5225\u7684":{"zh-Hans":"\u81F3\u5C11\u8981\u6709\u5BD2\u5929\u3001\u871C\u8C46\uFF0C\u518D\u52A0\u4E00\u79CD\u522B\u7684",en:"You need at least agar and sweet beans, plus one more thing",ja:"\u5BD2\u5929\u3068\u871C\u8C46\u306B\u3001\u3082\u30461\u7A2E\u985E\u4EE5\u4E0A\u5FC5\u8981\u3067\u3059",ko:"\uC6B0\uBB34\uC640 \uBBF8\uC4F0\uB9C8\uBA54 \uCF69, \uADF8\uB9AC\uACE0 \uD55C \uAC00\uC9C0 \uB354 \uD544\uC694\uD574\uC694",id:"Minimal harus ada agar dan kacang manis, ditambah satu lagi"},\u9999\u8549:{"zh-Hans":"\u9999\u8549",en:"Banana",ja:"\u30D0\u30CA\u30CA",ko:"\uBC14\uB098\uB098",id:"Pisang"},\u860B\u679C:{"zh-Hans":"\u82F9\u679C",en:"Apple",ja:"\u308A\u3093\u3054",ko:"\uC0AC\uACFC",id:"Apel"},\u5DE7\u514B\u529B:{"zh-Hans":"\u5DE7\u514B\u529B",en:"Chocolate",ja:"\u30C1\u30E7\u30B3\u30EC\u30FC\u30C8",ko:"\uCD08\uCF5C\uB9BF",id:"Cokelat"},\u7CD6\u6F3F:{"zh-Hans":"\u7CD6\u6D46",en:"Syrup",ja:"\u98F4\u30B7\u30ED\u30C3\u30D7",ko:"\uC2DC\uB7FD",id:"Sirup"},\u5F69\u7CD6:{"zh-Hans":"\u5F69\u7CD6",en:"Sprinkles",ja:"\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC",ko:"\uC0C9\uC0C9 \uC124\uD0D5",id:"Taburan Gula"},\u51B7\u537B\u67B6:{"zh-Hans":"\u51B7\u5374\u67B6",en:"Cooling Rack",ja:"\u51B7\u5374\u30E9\u30C3\u30AF",ko:"\uC2DD\uD798\uB300",id:"Rak Pendingin"},\u6C34\u679C\u5DF2\u7D93\u4E32\u597D\u4E86:{"zh-Hans":"\u6C34\u679C\u5DF2\u7ECF\u4E32\u597D\u4E86",en:"The fruit is already skewered",ja:"\u30D5\u30EB\u30FC\u30C4\u306F\u3082\u3046\u523A\u3057\u307E\u3057\u305F",ko:"\uACFC\uC77C\uC740 \uC774\uBBF8 \uAFF0\uC5C8\uC5B4\uC694",id:"Buah sudah ditusuk"},\u5148\u62FF\u7AF9\u7C64:{"zh-Hans":"\u5148\u62FF\u7AF9\u7B7E",en:"Grab a skewer first",ja:"\u5148\u306B\u7AF9\u4E32\u3092\u53D6\u308D\u3046",ko:"\uBA3C\uC800 \uAF2C\uCE58\uB97C \uC9D1\uC5B4\uC694",id:"Ambil tusuk dulu"},\u5DF2\u7D93\u88F9\u597D\u4E86:{"zh-Hans":"\u5DF2\u7ECF\u88F9\u597D\u4E86",en:"Already coated",ja:"\u3082\u3046\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u6E08\u307F\u3067\u3059",ko:"\uC774\uBBF8 \uC785\uD614\uC5B4\uC694",id:"Sudah dilapisi"},\u5148\u628A\u6C34\u679C\u4E32\u5230\u7AF9\u7C64\u4E0A:{"zh-Hans":"\u5148\u628A\u6C34\u679C\u4E32\u5230\u7AF9\u7B7E\u4E0A",en:"Skewer the fruit first",ja:"\u5148\u306B\u30D5\u30EB\u30FC\u30C4\u3092\u4E32\u306B\u523A\u305D\u3046",ko:"\uBA3C\uC800 \uACFC\uC77C\uC744 \uAF2C\uCE58\uC5D0 \uAFF0\uC5B4\uC694",id:"Tusuk buahnya dulu"},"\u{1F36B} \u6309\u4F4F\u628A\u6C34\u679C\u6D78\u9032\u53BB\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u592A\u539A\u6703\u57AE\uFF09":{"zh-Hans":"\u{1F36B} \u6309\u4F4F\u628A\u6C34\u679C\u6D78\u8FDB\u53BB\uFF0C\u5728\u7EFF\u8272\u8303\u56F4\u653E\u5F00\uFF08\u592A\u539A\u4F1A\u57AE\uFF09",en:"\u{1F36B} Hold to dip the fruit and release in the green zone (too thick and it collapses)",ja:"\u{1F36B} \u62BC\u3057\u7D9A\u3051\u3066\u30D5\u30EB\u30FC\u30C4\u3092\u6D78\u3057\u3001\u7DD1\u306E\u7BC4\u56F2\u3067\u96E2\u305D\u3046\uFF08\u539A\u3059\u304E\u308B\u3068\u5D29\u308C\u308B\u3088\uFF09",ko:"\u{1F36B} \uB20C\uB7EC\uC11C \uACFC\uC77C\uC744 \uB2F4\uAC14\uB2E4\uAC00 \uCD08\uB85D \uBC94\uC704\uC5D0\uC11C \uB193\uC544\uC694 (\uB108\uBB34 \uB450\uAEBC\uC6B0\uBA74 \uBB34\uB108\uC838\uC694)",id:"\u{1F36B} Tahan untuk mencelup buah dan lepas di zona hijau (terlalu tebal akan ambruk)"},"\u2B07\uFE0F \u6309\u4F4F\u6D78\u5165":{"zh-Hans":"\u2B07\uFE0F \u6309\u4F4F\u6D78\u5165",en:"\u2B07\uFE0F Hold to dip",ja:"\u2B07\uFE0F \u62BC\u3057\u3066\u6D78\u3059",ko:"\u2B07\uFE0F \uB20C\uB7EC\uC11C \uB2F4\uADF8\uAE30",id:"\u2B07\uFE0F Tahan untuk mencelup"},\u88F9\u597D\u5DE7\u514B\u529B:{"zh-Hans":"\u88F9\u597D\u5DE7\u514B\u529B",en:"Chocolate coated",ja:"\u30C1\u30E7\u30B3\u3092\u304B\u3051\u305F",ko:"\uCD08\uCF5C\uB9BF\uC744 \uC785\uD614\uC5B4\uC694",id:"Dilapisi cokelat"},\u88F9\u597D\u7CD6\u8863:{"zh-Hans":"\u88F9\u597D\u7CD6\u8863",en:"Candy coated",ja:"\u98F4\u3092\u304B\u3051\u305F",ko:"\uC2DC\uB7FD\uC744 \uC785\uD614\uC5B4\uC694",id:"Dilapisi gula"},\u5F69\u7CD6\u6492\u904E\u4E86:{"zh-Hans":"\u5F69\u7CD6\u6492\u8FC7\u4E86",en:"Sprinkles already added",ja:"\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\u306F\u3082\u3046\u304B\u3051\u307E\u3057\u305F",ko:"\uC0C9\uC0C9 \uC124\uD0D5\uC740 \uC774\uBBF8 \uBFCC\uB838\uC5B4\uC694",id:"Taburan sudah ditambahkan"},\u5148\u88F9\u7CD6:{"zh-Hans":"\u5148\u88F9\u7CD6",en:"Coat it first",ja:"\u5148\u306B\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u3057\u3088\u3046",ko:"\uBA3C\uC800 \uCF54\uD305\uD574\uC694",id:"Lapisi dulu"},\u6492\u4E0A\u5F69\u7CD6:{"zh-Hans":"\u6492\u4E0A\u5F69\u7CD6",en:"Sprinkled",ja:"\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\u3092\u304B\u3051\u305F",ko:"\uC0C9\uC0C9 \uC124\uD0D5\uC744 \uBFCC\uB838\uC5B4\uC694",id:"Ditaburi gula warna"},\u5148\u88F9\u7CD6\u518D\u653E\u51B7\u537B\u67B6:{"zh-Hans":"\u5148\u88F9\u7CD6\u518D\u653E\u51B7\u5374\u67B6",en:"Coat it first, then put it on the rack",ja:"\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u3057\u3066\u304B\u3089\u51B7\u5374\u30E9\u30C3\u30AF\u3078",ko:"\uCF54\uD305\uD55C \uB4A4 \uC2DD\uD798\uB300\uC5D0 \uC62C\uB824\uC694",id:"Lapisi dulu, lalu taruh di rak"},"\u51B7\u537B\u67B6\uFF1A\u628A\u88F9\u597D\u7CD6\u7684\u6C34\u679C\u653E\u4E0A\u4F86":{"zh-Hans":"\u51B7\u5374\u67B6\uFF1A\u628A\u88F9\u597D\u7CD6\u7684\u6C34\u679C\u653E\u4E0A\u6765",en:"Cooling rack: place coated fruit here",ja:"\u51B7\u5374\u30E9\u30C3\u30AF\uFF1A\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u3057\u305F\u30D5\u30EB\u30FC\u30C4\u3092\u306E\u305B\u3088\u3046",ko:"\uC2DD\uD798\uB300: \uCF54\uD305\uD55C \uACFC\uC77C\uC744 \uC62C\uB824\uC694",id:"Rak pendingin: taruh buah yang sudah dilapisi di sini"},\u51B7\u537B\u67B6\u6EFF\u4E86:{"zh-Hans":"\u51B7\u5374\u67B6\u6EE1\u4E86",en:"The rack is full",ja:"\u51B7\u5374\u30E9\u30C3\u30AF\u304C\u3044\u3063\u3071\u3044\u3067\u3059",ko:"\uC2DD\uD798\uB300\uAC00 \uAC00\uB4DD \uCC3C\uC5B4\uC694",id:"Rak penuh"},"\u7CD6\u8863\u9084\u9ECF\u624B\uFF0C\u518D\u653E\u4E00\u4E0B":{"zh-Hans":"\u7CD6\u8863\u8FD8\u9ECF\u624B\uFF0C\u518D\u653E\u4E00\u4E0B",en:"The coating is still sticky. Give it a bit longer",ja:"\u307E\u3060\u3079\u305F\u3079\u305F\u3057\u3066\u3044\u307E\u3059\u3002\u3082\u3046\u5C11\u3057\u7F6E\u3053\u3046",ko:"\uC544\uC9C1 \uB048\uC801\uD574\uC694. \uC870\uAE08 \uB354 \uB46C\uC694",id:"Lapisan masih lengket, tunggu sebentar lagi"},\u860B\u679C\u7CD6:{"zh-Hans":"\u82F9\u679C\u7CD6",en:"Candy Apple",ja:"\u308A\u3093\u3054\u98F4",ko:"\uC0AC\uACFC \uC0AC\uD0D5",id:"Apel Karamel"},\u5DE7\u514B\u529B\u860B\u679C:{"zh-Hans":"\u5DE7\u514B\u529B\u82F9\u679C",en:"Chocolate Apple",ja:"\u30C1\u30E7\u30B3\u308A\u3093\u3054",ko:"\uCD08\uCF54 \uC0AC\uACFC",id:"Apel Cokelat"},\u5DE7\u514B\u529B\u9999\u8549:{"zh-Hans":"\u5DE7\u514B\u529B\u9999\u8549",en:"Chocolate Banana",ja:"\u30C1\u30E7\u30B3\u30D0\u30CA\u30CA",ko:"\uCD08\uCF54\uBC14\uB098\uB098",id:"Pisang Cokelat"},\u7CD6\u8863\u9999\u8549:{"zh-Hans":"\u7CD6\u8863\u9999\u8549",en:"Candied Banana",ja:"\u98F4\u304C\u3051\u30D0\u30CA\u30CA",ko:"\uC0AC\uD0D5 \uBC14\uB098\uB098",id:"Pisang Karamel"},\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52D5\u4F5C:{"zh-Hans":"\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52A8\u4F5C",en:"Finish what you're doing first",ja:"\u4ECA\u306E\u64CD\u4F5C\u3092\u5148\u306B\u7D42\u308F\u3089\u305B\u3088\u3046",ko:"\uD558\uB358 \uB3D9\uC791\uC744 \uBA3C\uC800 \uB05D\uB0B4\uC694",id:"Selesaikan dulu yang sedang dikerjakan"},"\u{1F343} \u7C73\u7C89\u7CF0\u2192\u7D05\u8C46\u9921\u2192\u4F5C\u696D\u53F0\u6298\u2192\u67CF\u8449\u2192\u84B8\u7C60\uFF08\u84B8\u5230\u900F\u4EAE\u6642\u9EDE\u5B83\uFF09":{"zh-Hans":"\u{1F343} \u7C73\u7C89\u56E2\u2192\u7EA2\u8C46\u9985\u2192\u4F5C\u4E1A\u53F0\u6298\u2192\u67CF\u53F6\u2192\u84B8\u7B3C\uFF08\u84B8\u5230\u900F\u4EAE\u65F6\u70B9\u5B83\uFF09",en:"\u{1F343} Rice dough \u2192 red bean \u2192 fold on table \u2192 oak leaf \u2192 steamer (tap when translucent)",ja:"\u{1F343} \u7C73\u7C89\u306E\u751F\u5730\u2192\u3042\u3093\u3053\u2192\u4F5C\u696D\u53F0\u3067\u6298\u308B\u2192\u67CF\u306E\u8449\u2192\u84B8\u7C60\uFF08\u900F\u304D\u901A\u3063\u305F\u3089\u30BF\u30C3\u30D7\uFF09",ko:"\u{1F343} \uC300\uAC00\uB8E8 \uBC18\uC8FD\u2192\uD325\uC18C\u2192\uC791\uC5C5\uB300\uC5D0\uC11C \uC811\uAE30\u2192\uB5A1\uAC08\uB098\uBB34 \uC78E\u2192\uCC1C\uD1B5 (\uD22C\uBA85\uD574\uC9C0\uBA74 \uB204\uB974\uAE30)",id:"\u{1F343} Adonan tepung beras \u2192 pasta kacang merah \u2192 lipat di meja \u2192 daun ek \u2192 kukusan (ketuk saat tembus pandang)"},"\u{1F330} \u9EB5\u5718\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u4F5C\u696D\u53F0\u63C9 3 \u4E0B\u2192\u7D05\u8C46\u9921\u2192\uFF08\u6817\u5B50\uFF09\u2192\u84B8\u7C60\u63A7\u6EAB":{"zh-Hans":"\u{1F330} \u9762\u56E2\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u4F5C\u4E1A\u53F0\u63C9 3 \u4E0B\u2192\u7EA2\u8C46\u9985\u2192\uFF08\u6817\u5B50\uFF09\u2192\u84B8\u7B3C\u63A7\u6E29",en:"\u{1F330} Dough \u2192 (matcha) \u2192 knead 3 times \u2192 red bean \u2192 (chestnut) \u2192 steamer heat control",ja:"\u{1F330} \u751F\u5730\u2192\uFF08\u62B9\u8336\uFF09\u2192\u4F5C\u696D\u53F0\u30673\u56DE\u3053\u306D\u308B\u2192\u3042\u3093\u3053\u2192\uFF08\u6817\uFF09\u2192\u84B8\u7C60\u306E\u6E29\u5EA6\u7BA1\u7406",ko:"\u{1F330} \uBC18\uC8FD\u2192(\uB9D0\uCC28 \uAC00\uB8E8)\u2192\uC791\uC5C5\uB300\uC5D0\uC11C 3\uBC88 \uCE58\uB300\uAE30\u2192\uD325\uC18C\u2192(\uBC24)\u2192\uCC1C\uD1B5 \uC628\uB3C4 \uC870\uC808",id:"\u{1F330} Adonan \u2192 (matcha) \u2192 uleni 3 kali \u2192 pasta kacang merah \u2192 (kastanye) \u2192 kontrol suhu kukusan"},"\u{1F9C8} \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 4 \u7247":{"zh-Hans":"\u{1F9C8} \u70E4\u7BB1\u63A7\u6E29 \u2192 \u5200\u5B50\u5207 4 \u7247",en:"\u{1F9C8} Oven control \u2192 knife cuts 4 slices",ja:"\u{1F9C8} \u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u7BA1\u7406 \u2192 \u30CA\u30A4\u30D5\u30674\u7B49\u5206",ko:"\u{1F9C8} \uC624\uBE10 \uC628\uB3C4 \uC870\uC808 \u2192 \uCE7C\uB85C 4\uC870\uAC01",id:"\u{1F9C8} Kontrol oven \u2192 pisau potong 4 irisan"},"\u{1F36E} \u70E4\u7BB1 \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2":{"zh-Hans":"\u{1F36E} \u70E4\u7BB1 \u2192 \u7126\u7CD6 \u2192\uFF08\u6A31\u6843\uFF09\u2192 \u55B7\u67AA\u7099\u70E7",en:"\u{1F36E} Oven \u2192 caramel \u2192 (cherry) \u2192 torch",ja:"\u{1F36E} \u30AA\u30FC\u30D6\u30F3 \u2192 \u30AB\u30E9\u30E1\u30EB \u2192\uFF08\u3055\u304F\u3089\u3093\u307C\uFF09\u2192 \u30D0\u30FC\u30CA\u30FC\u3067\u7099\u308B",ko:"\u{1F36E} \uC624\uBE10 \u2192 \uCE90\uB7EC\uBA5C \u2192 (\uCCB4\uB9AC) \u2192 \uD1A0\uCE58\uB85C \uADF8\uC744\uB9AC\uAE30",id:"\u{1F36E} Oven \u2192 karamel \u2192 (ceri) \u2192 bakar dengan torch"},"\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u7D05\u8C46\u9921\u2192\u7F8A\u7FB9\u6A21\uFF0C\u7B49\u51DD\u56FA\u518D\u53D6\u51FA\u5207\u584A":{"zh-Hans":"\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u7EA2\u8C46\u9985\u2192\u7F8A\u7FB9\u6A21\uFF0C\u7B49\u51DD\u56FA\u518D\u53D6\u51FA\u5207\u5757",en:"\u{1F7EB} Agar \u2192 (matcha) \u2192 red bean \u2192 yokan mold, take out when set and cut",ja:"\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\uFF09\u2192\u3042\u3093\u3053\u2192\u3088\u3046\u304B\u3093\u578B\u3001\u56FA\u307E\u3063\u305F\u3089\u51FA\u3057\u3066\u5207\u308B",ko:"\u{1F7EB} \uC6B0\uBB34\u2192(\uB9D0\uCC28 \uAC00\uB8E8)\u2192\uD325\uC18C\u2192\uC694\uCE78 \uD2C0, \uAD73\uC73C\uBA74 \uAEBC\uB0B4 \uC790\uB974\uAE30",id:"\u{1F7EB} Agar \u2192 (matcha) \u2192 pasta kacang merah \u2192 cetakan yokan, angkat saat mengeras lalu potong"},"\u{1FAE7} \u8568\u9905\u934B\u652A\u62CC \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9EC3\u8C46\u7C89":{"zh-Hans":"\u{1FAE7} \u8568\u997C\u9505\u6405\u62CC \u2192 \u5200\u5B50\u5207 3 \u5757 \u2192 \u9EC4\u8C46\u7C89",en:"\u{1FAE7} Stir in the warabi pot \u2192 knife cuts 3 pieces \u2192 kinako",ja:"\u{1FAE7} \u308F\u3089\u3073\u9905\u934B\u3067\u6DF7\u305C\u308B \u2192 \u30CA\u30A4\u30D5\u30673\u3064\u306B\u5207\u308B \u2192 \u304D\u306A\u7C89",ko:"\u{1FAE7} \uC640\uB77C\uBE44\uBAA8\uCE58 \uB0C4\uBE44\uB85C \uC813\uAE30 \u2192 \uCE7C\uB85C 3\uC870\uAC01 \u2192 \uCF69\uAC00\uB8E8",id:"\u{1FAE7} Aduk di panci warabi \u2192 pisau potong 3 \u2192 tepung kedelai"},"\u{1F368} \u73BB\u7483\u76C5\u81EA\u7531\u64FA\uFF1A\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206\uFF0C\u9EDE\u73BB\u7483\u76C5\u5B8C\u6210":{"zh-Hans":"\u{1F368} \u73BB\u7483\u76C5\u81EA\u7531\u6446\uFF1A\u79CD\u7C7B\u8D8A\u591A\u8D8A\u9AD8\u5206\uFF0C\u70B9\u73BB\u7483\u76C5\u5B8C\u6210",en:"\u{1F368} Arrange freely in the glass bowl: more variety, higher score. Tap the bowl to finish",ja:"\u{1F368} \u30AC\u30E9\u30B9\u306E\u5668\u306B\u81EA\u7531\u306B\u76DB\u308B\uFF1A\u7A2E\u985E\u304C\u591A\u3044\u307B\u3069\u9AD8\u5F97\u70B9\u3001\u5668\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5B8C\u6210",ko:"\u{1F368} \uC720\uB9AC \uADF8\uB987\uC5D0 \uC790\uC720\uB86D\uAC8C \uB2F4\uAE30: \uC885\uB958\uAC00 \uB9CE\uC744\uC218\uB85D \uACE0\uB4DD\uC810, \uADF8\uB987\uC744 \uB20C\uB7EC \uC644\uC131",id:"\u{1F368} Tata bebas di mangkuk kaca: makin beragam makin tinggi nilainya. Ketuk mangkuk untuk selesai"},"\u{1F366} \u6700\u4E2D\u76AE\u2192\u51B0\u6DC7\u6DCB\u2192\uFF08\u9921\uFF09\u2192\u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF0C\u8D95\u5FEB\u4EA4\u7D66\u5BA2\u4EBA":{"zh-Hans":"\u{1F366} \u6700\u4E2D\u76AE\u2192\u51B0\u6DC7\u6DCB\u2192\uFF08\u9985\uFF09\u2192\u70B9\u300C\u5B8C\u6210\u300D\u76D8\uFF0C\u8D76\u5FEB\u4EA4\u7ED9\u5BA2\u4EBA",en:'\u{1F366} Monaka wafer \u2192 ice cream \u2192 (red bean) \u2192 tap the "Finish" plate, then serve quickly',ja:"\u{1F366} \u6700\u4E2D\u306E\u76AE\u2192\u30A2\u30A4\u30B9\u2192\uFF08\u3042\u3093\u3053\uFF09\u2192\u300C\u5B8C\u6210\u300D\u306E\u76BF\u3092\u30BF\u30C3\u30D7\u3001\u6025\u3044\u3067\u304A\u5BA2\u3055\u3093\u3078",ko:"\u{1F366} \uBAA8\uB098\uCE74 \uAECD\uC9C8\u2192\uC544\uC774\uC2A4\uD06C\uB9BC\u2192(\uD325\uC18C)\u2192\u300C\uC644\uC131\u300D \uC811\uC2DC\uB97C \uB204\uB974\uACE0 \uC11C\uB458\uB7EC \uC190\uB2D8\uC5D0\uAC8C",id:'\u{1F366} Kulit monaka \u2192 es krim \u2192 (pasta kacang merah) \u2192 ketuk piring "Selesai", segera sajikan'},"\u{1F34C} \u7AF9\u7C64\u2192\u9999\u8549\u6216\u860B\u679C\u2192\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\u2192\uFF08\u5F69\u7CD6\uFF09\u2192\u51B7\u537B\u67B6":{"zh-Hans":"\u{1F34C} \u7AF9\u7B7E\u2192\u9999\u8549\u6216\u82F9\u679C\u2192\u5DE7\u514B\u529B\u6216\u7CD6\u6D46\u2192\uFF08\u5F69\u7CD6\uFF09\u2192\u51B7\u5374\u67B6",en:"\u{1F34C} Skewer \u2192 banana or apple \u2192 chocolate or syrup \u2192 (sprinkles) \u2192 cooling rack",ja:"\u{1F34C} \u7AF9\u4E32\u2192\u30D0\u30CA\u30CA\u304B\u308A\u3093\u3054\u2192\u30C1\u30E7\u30B3\u304B\u98F4\u2192\uFF08\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\uFF09\u2192\u51B7\u5374\u30E9\u30C3\u30AF",ko:"\u{1F34C} \uAF2C\uCE58\u2192\uBC14\uB098\uB098\uB098 \uC0AC\uACFC\u2192\uCD08\uCF5C\uB9BF\uC774\uB098 \uC2DC\uB7FD\u2192(\uC0C9\uC0C9 \uC124\uD0D5)\u2192\uC2DD\uD798\uB300",id:"\u{1F34C} Tusuk \u2192 pisang atau apel \u2192 cokelat atau sirup \u2192 (taburan gula) \u2192 rak pendingin"},\u4E0A\u67B6\u4E2D:{"zh-Hans":"\u4E0A\u67B6\u4E2D",en:"On the menu",ja:"\u8CA9\u58F2\u4E2D",ko:"\uD310\uB9E4 \uC911",id:"Di menu"},"\u4E0B\u67B6\u4E2D\uFF0C\u5BA2\u4EBA\u4E0D\u6703\u9EDE":{"zh-Hans":"\u4E0B\u67B6\u4E2D\uFF0C\u5BA2\u4EBA\u4E0D\u4F1A\u70B9",en:"Off the menu, customers won't order it",ja:"\u8CA9\u58F2\u505C\u6B62\u4E2D\u3001\u304A\u5BA2\u3055\u3093\u306F\u6CE8\u6587\u3057\u307E\u305B\u3093",ko:"\uB0B4\uB824\uB454 \uC0C1\uD0DC, \uC190\uB2D8\uC774 \uC8FC\uBB38\uD558\uC9C0 \uC54A\uC544\uC694",id:"Diturunkan, pelanggan tidak akan memesan"},"\u505C\uFF01":{"zh-Hans":"\u505C\uFF01",en:"Stop!",ja:"\u30B9\u30C8\u30C3\u30D7\uFF01",ko:"\uBA48\uCDB0!",id:"Berhenti!"},"\u5207\uFF01":{"zh-Hans":"\u5207\uFF01",en:"Cut!",ja:"\u5207\u308B\uFF01",ko:"\uC790\uB974\uAE30!",id:"Potong!"},"\u5546\u5E97\u53EF\u4EE5\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\uFF0C\u6BCF\u7A2E\u65B0\u5546\u54C1\u90FD\u6703\u591A\u51FA\u4E00\u9593\u65B0\u5EDA\u623F\uFF08\u5DE6\u908A\u6309\u9215\u5207\u63DB\uFF09\uFF0C\u4E5F\u80FD\u81EA\u5DF1\u6C7A\u5B9A\u4E0A\u67B6\u6216\u4E0B\u67B6\uFF5E":{"zh-Hans":"\u5546\u5E97\u53EF\u4EE5\u4E70\u65B0\u7684\u548C\u83D3\u5B50\uFF0C\u6BCF\u79CD\u65B0\u5546\u54C1\u90FD\u4F1A\u591A\u51FA\u4E00\u95F4\u65B0\u53A8\u623F\uFF08\u5DE6\u8FB9\u6309\u94AE\u5207\u6362\uFF09\uFF0C\u4E5F\u80FD\u81EA\u5DF1\u51B3\u5B9A\u4E0A\u67B6\u6216\u4E0B\u67B6\uFF5E",en:"You can buy new wagashi in the shop. Each new product opens a new kitchen (switch with the buttons at the top left), and you can put dishes on or take them off the menu~",ja:"\u30B7\u30E7\u30C3\u30D7\u3067\u65B0\u3057\u3044\u548C\u83D3\u5B50\u304C\u8CB7\u3048\u307E\u3059\u3002\u65B0\u5546\u54C1\u3054\u3068\u306B\u65B0\u3057\u3044\u30AD\u30C3\u30C1\u30F3\u304C\u5897\u3048\uFF08\u5DE6\u4E0A\u306E\u30DC\u30BF\u30F3\u3067\u5207\u308A\u66FF\u3048\uFF09\u3001\u8CA9\u58F2\u306E\u958B\u59CB\u30FB\u505C\u6B62\u3082\u81EA\u7531\u3067\u3059\uFF5E",ko:"\uC0C1\uC810\uC5D0\uC11C \uC0C8 \uD654\uACFC\uC790\uB97C \uC0B4 \uC218 \uC788\uC5B4\uC694. \uC0C8 \uC0C1\uD488\uB9C8\uB2E4 \uC0C8 \uC8FC\uBC29\uC774 \uC0DD\uAE30\uACE0(\uC67C\uCABD \uC704 \uBC84\uD2BC\uC73C\uB85C \uC804\uD658) \uBA54\uB274\uC5D0 \uC62C\uB9AC\uAC70\uB098 \uB0B4\uB9AC\uB294 \uAC83\uB3C4 \uC790\uC720\uC608\uC694~",id:"Kamu bisa membeli wagashi baru di toko. Setiap produk baru membuka dapur baru (ganti lewat tombol kiri atas), dan menu bisa dinaikkan atau diturunkan sesukamu~"},\u5C0F\u591C:{"zh-Hans":"\u5C0F\u591C",en:"Sayo",ja:"\u5C0F\u591C",ko:"\uC0AC\uC694",id:"Sayo"},\u65B0\u624B\u6559\u5B78:{"zh-Hans":"\u65B0\u624B\u6559\u5B66",en:"Tutorial",ja:"\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB",ko:"\uD29C\uD1A0\uB9AC\uC5BC",id:"Tutorial"},\u66AB\u6642\u4E0B\u67B6:{"zh-Hans":"\u6682\u65F6\u4E0B\u67B6",en:"Take off menu",ja:"\u8CA9\u58F2\u505C\u6B62",ko:"\uC7A0\uC2DC \uB0B4\uB9AC\uAE30",id:"Turunkan"},\u83DC\u55AE:{"zh-Hans":"\u83DC\u5355",en:"Menu",ja:"\u30E1\u30CB\u30E5\u30FC",ko:"\uBA54\uB274",id:"Menu"},\u8DF3\u904E\u6559\u5B78:{"zh-Hans":"\u8DF3\u8FC7\u6559\u5B66",en:"Skip tutorial",ja:"\u30B9\u30AD\u30C3\u30D7",ko:"\uD29C\uD1A0\uB9AC\uC5BC \uAC74\uB108\uB6F0\uAE30",id:"Lewati tutorial"},"\u9023\u9EDE\uFF01":{"zh-Hans":"\u8FDE\u70B9\uFF01",en:"Tap fast!",ja:"\u9023\u6253\uFF01",ko:"\uC5F0\uD0C0!",id:"Ketuk cepat!"},\u91CD\u65B0\u4E0A\u67B6:{"zh-Hans":"\u91CD\u65B0\u4E0A\u67B6",en:"Put back on menu",ja:"\u8CA9\u58F2\u518D\u958B",ko:"\uB2E4\uC2DC \uC62C\uB9AC\uAE30",id:"Naikkan lagi"},"\u{1F525} \u6309\u4F4F\u52A0\u71B1":{"zh-Hans":"\u{1F525} \u6309\u4F4F\u52A0\u70ED",en:"\u{1F525} Hold to heat",ja:"\u{1F525} \u62BC\u3057\u3066\u52A0\u71B1",ko:"\u{1F525} \uB20C\uB7EC\uC11C \uAC00\uC5F4",id:"\u{1F525} Tahan untuk memanaskan"},"<b>\u67CF\u9905</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u7C73\u7C89\u7CF0 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86 \u2192 \u67CF\u8449\u5305\u8D77\u4F86 \u2192 \u653E\u9032\u84B8\u7C60\uFF0C\u84B8\u5230\u4EAE\u5149\u6642\u9EDE\u5B83\uFF08\u84B8\u592A\u4E45\u6703\u8B8A\u7CCA\uFF09":{"zh-Hans":"<b>\u67CF\u997C</b>\uFF08\u84B8\u7B3C\u53A8\u623F\uFF09\uFF1A\u7C73\u7C89\u56E2 \u2192 \u7EA2\u8C46\u9985 \u2192 \u70B9\u4F5C\u4E1A\u53F0\u6298\u8D77\u6765 \u2192 \u67CF\u53F6\u5305\u8D77\u6765 \u2192 \u653E\u8FDB\u84B8\u7B3C\uFF0C\u84B8\u5230\u4EAE\u5149\u65F6\u70B9\u5B83\uFF08\u84B8\u592A\u4E45\u4F1A\u53D8\u7CCA\uFF09",en:"<b>Kashiwa Mochi</b> (Steamer Kitchen): rice dough \u2192 red bean \u2192 tap the prep table to fold \u2192 wrap in oak leaf \u2192 put in the steamer and tap it when it turns glossy (too long and it turns mushy)",ja:"<b>\u67CF\u9905</b>\uFF08\u84B8\u7C60\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u7C73\u7C89\u306E\u751F\u5730 \u2192 \u3042\u3093\u3053 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6298\u308B \u2192 \u67CF\u306E\u8449\u3067\u5305\u3080 \u2192 \u84B8\u7C60\u3078\u3002\u3064\u3084\u304C\u51FA\u305F\u3089\u30BF\u30C3\u30D7\uFF08\u84B8\u3057\u3059\u304E\u308B\u3068\u3079\u3061\u3083\u3063\u3068\u306A\u308B\u3088\uFF09",ko:"<b>\uAC00\uC2DC\uC640\uBAA8\uCE58</b>(\uCC1C\uD1B5 \uC8FC\uBC29): \uC300\uAC00\uB8E8 \uBC18\uC8FD \u2192 \uD325\uC18C \u2192 \uC791\uC5C5\uB300\uB97C \uB20C\uB7EC \uC811\uAE30 \u2192 \uB5A1\uAC08\uB098\uBB34 \uC78E\uC73C\uB85C \uC2F8\uAE30 \u2192 \uCC1C\uD1B5\uC5D0 \uB123\uACE0 \uC724\uAE30\uAC00 \uB098\uBA74 \uB204\uB974\uAE30 (\uB108\uBB34 \uC624\uB798 \uCC0C\uBA74 \uD750\uBB3C\uD574\uC838\uC694)",id:"<b>Kashiwa Mochi</b> (Dapur Kukusan): adonan tepung beras \u2192 pasta kacang merah \u2192 ketuk meja untuk melipat \u2192 bungkus daun ek \u2192 masukkan ke kukusan, ketuk saat mengilap (terlalu lama jadi lembek)"},"<b>\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u5C0F\u9EA5\u9EB5\u5718\uFF08\u60F3\u505A\u8336\u9945\u982D\u5C31\u5148\u52A0\u62B9\u8336\u7C89\uFF09\u2192 \u4F5C\u696D\u53F0\u63C9 3 \u4E0B \u2192 \u7D05\u8C46\u9921 \u2192\uFF08\u6817\u5B50\uFF09\u2192 \u84B8\u7C60\uFF1A\u6309\u4F4F\u52A0\u71B1\uFF0C\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u5E36":{"zh-Hans":"<b>\u6817\u5B50\u9992\u5934\uFF0F\u8336\u9992\u5934</b>\uFF08\u84B8\u7B3C\u53A8\u623F\uFF09\uFF1A\u5C0F\u9EA6\u9762\u56E2\uFF08\u60F3\u505A\u8336\u9992\u5934\u5C31\u5148\u52A0\u62B9\u8336\u7C89\uFF09\u2192 \u4F5C\u4E1A\u53F0\u63C9 3 \u4E0B \u2192 \u7EA2\u8C46\u9985 \u2192\uFF08\u6817\u5B50\uFF09\u2192 \u84B8\u7B3C\uFF1A\u6309\u4F4F\u52A0\u70ED\uFF0C\u6E29\u5EA6\u7EF4\u6301\u5728\u7EFF\u5E26",en:"<b>Chestnut Manju / Tea Manju</b> (Steamer Kitchen): wheat dough (add matcha first for tea manju) \u2192 knead 3 times on the prep table \u2192 red bean \u2192 (chestnut) \u2192 steamer: hold to heat and keep the temperature in the green band",ja:"<b>\u6817\u9945\u982D\uFF0F\u8336\u9945\u982D</b>\uFF08\u84B8\u7C60\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u5C0F\u9EA6\u7C89\u306E\u751F\u5730\uFF08\u8336\u9945\u982D\u306F\u5148\u306B\u62B9\u8336\u3092\u5165\u308C\u308B\uFF09\u2192 \u4F5C\u696D\u53F0\u30673\u56DE\u3053\u306D\u308B \u2192 \u3042\u3093\u3053 \u2192\uFF08\u6817\uFF09\u2192 \u84B8\u7C60\uFF1A\u62BC\u3057\u3066\u52A0\u71B1\u3057\u3001\u6E29\u5EA6\u3092\u7DD1\u306E\u5E2F\u306B\u4FDD\u3064",ko:"<b>\uBC24\uB9CC\uC8FC\uFF0F\uCC28\uB9CC\uC8FC</b>(\uCC1C\uD1B5 \uC8FC\uBC29): \uBC00\uAC00\uB8E8 \uBC18\uC8FD(\uCC28\uB9CC\uC8FC\uB294 \uBA3C\uC800 \uB9D0\uCC28 \uAC00\uB8E8 \uCD94\uAC00) \u2192 \uC791\uC5C5\uB300\uC5D0\uC11C 3\uBC88 \uCE58\uB300\uAE30 \u2192 \uD325\uC18C \u2192 (\uBC24) \u2192 \uCC1C\uD1B5: \uB20C\uB7EC\uC11C \uAC00\uC5F4\uD558\uBA70 \uC628\uB3C4\uB97C \uCD08\uB85D \uB760\uC5D0 \uC720\uC9C0",id:"<b>Manju Kastanye / Manju Teh</b> (Dapur Kukusan): adonan terigu (untuk manju teh tambah matcha dulu) \u2192 uleni 3 kali di meja \u2192 pasta kacang merah \u2192 (kastanye) \u2192 kukusan: tahan untuk memanaskan dan jaga suhu di pita hijau"},"<b>\u6700\u4E2D</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE\u653E\u70E4\u76AE\u53F0\uFF0C\u70E4\u5230\u9165\u8106\u6642\u9EDE\u5B83 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u76DB\u76E4\u5B8C\u6210":{"zh-Hans":"<b>\u6700\u4E2D</b>\uFF08\u70E7\u70E4\u53A8\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE\u653E\u70E4\u76AE\u53F0\uFF0C\u70E4\u5230\u9165\u8106\u65F6\u70B9\u5B83 \u2192 \u7EA2\u8C46\u9985 \u2192 \u70B9\u76DB\u76D8\u5B8C\u6210",en:"<b>Monaka</b> (Griddle Kitchen): put a wafer on the toaster and tap it when crisp \u2192 red bean \u2192 tap the plate to finish",ja:"<b>\u6700\u4E2D</b>\uFF08\u713C\u304D\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u6700\u4E2D\u306E\u76AE\u3092\u76AE\u713C\u304D\u53F0\u306B\u7F6E\u304D\u3001\u30B5\u30AF\u30B5\u30AF\u306B\u306A\u3063\u305F\u3089\u30BF\u30C3\u30D7 \u2192 \u3042\u3093\u3053 \u2192 \u76BF\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5B8C\u6210",ko:"<b>\uBAA8\uB098\uCE74</b>(\uAD7D\uAE30 \uC8FC\uBC29): \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD7D\uB294 \uB300\uC5D0 \uB193\uACE0 \uBC14\uC0AD\uD574\uC9C0\uBA74 \uB204\uB974\uAE30 \u2192 \uD325\uC18C \u2192 \uC811\uC2DC\uB97C \uB20C\uB7EC \uC644\uC131",id:"<b>Monaka</b> (Dapur Panggang): taruh kulit monaka di pemanggang, ketuk saat renyah \u2192 pasta kacang merah \u2192 ketuk piring untuk selesai"},"<b>\u9285\u947C\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u9EB5\u7CCA\u5012\u9285\u677F\uFF0C\u5192\u6CE1\u6642\u9EDE\u4E00\u4E0B\u7FFB\u9762\uFF0C\u70E4\u597D\u518D\u9EDE\u62FF\u8D77\uFF1B\u505A\u5169\u7247 \u2192 \u7D05\u8C46\u9921 \u2192 \u76DB\u76E4":{"zh-Hans":"<b>\u94DC\u9523\u70E7</b>\uFF08\u70E7\u70E4\u53A8\u623F\uFF09\uFF1A\u9762\u7CCA\u5012\u94DC\u677F\uFF0C\u5192\u6CE1\u65F6\u70B9\u4E00\u4E0B\u7FFB\u9762\uFF0C\u70E4\u597D\u518D\u70B9\u62FF\u8D77\uFF1B\u505A\u4E24\u7247 \u2192 \u7EA2\u8C46\u9985 \u2192 \u76DB\u76D8",en:"<b>Dorayaki</b> (Griddle Kitchen): pour batter on the griddle, tap once to flip when bubbles appear, tap again when done; make two \u2192 red bean \u2192 plate",ja:"<b>\u3069\u3089\u713C\u304D</b>\uFF08\u713C\u304D\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u751F\u5730\u3092\u9285\u677F\u306B\u6D41\u3057\u3001\u6CE1\u304C\u51FA\u305F\u30891\u56DE\u30BF\u30C3\u30D7\u3057\u3066\u8FD4\u3057\u3001\u713C\u3051\u305F\u3089\u3082\u3046\u4E00\u5EA6\u30BF\u30C3\u30D7\u30022\u679A\u4F5C\u308B \u2192 \u3042\u3093\u3053 \u2192 \u76BF",ko:"<b>\uB3C4\uB77C\uC57C\uD0A4</b>(\uAD7D\uAE30 \uC8FC\uBC29): \uBC18\uC8FD\uC744 \uCCA0\uD310\uC5D0 \uBD93\uACE0 \uAC70\uD488\uC774 \uB098\uBA74 \uD55C \uBC88 \uB20C\uB7EC \uB4A4\uC9D1\uACE0, \uB2E4 \uAD6C\uC6CC\uC9C0\uBA74 \uB2E4\uC2DC \uB20C\uB7EC \uAEBC\uB0B4\uC694. \uB450 \uC7A5 \uB9CC\uB4E4\uAE30 \u2192 \uD325\uC18C \u2192 \uC811\uC2DC",id:"<b>Dorayaki</b> (Dapur Panggang): tuang adonan ke plat, ketuk sekali untuk membalik saat ada gelembung, ketuk lagi saat matang; buat dua \u2192 pasta kacang merah \u2192 piring"},"<b>\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u5148\u9EDE\u70E4\u6A21\u9078\u5F62\u72C0 \u2192 \u9EB5\u7CCA \u2192 \u9921 \u2192 \u9EB5\u7CCA\u84CB\u4E0A\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\u3001\u70E4\u597D\u518D\u9EDE\u5B83":{"zh-Hans":"<b>\u9CB7\u9C7C\u70E7\uFF0F\u4ECA\u5DDD\u70E7</b>\uFF08\u70E7\u70E4\u53A8\u623F\uFF09\uFF1A\u5148\u70B9\u70E4\u6A21\u9009\u5F62\u72B6 \u2192 \u9762\u7CCA \u2192 \u9985 \u2192 \u9762\u7CCA\u76D6\u4E0A\uFF0C\u6293\u65F6\u673A\u7FFB\u9762\u3001\u70E4\u597D\u518D\u70B9\u5B83",en:"<b>Taiyaki / Imagawayaki</b> (Griddle Kitchen): tap a mold to choose the shape \u2192 batter \u2192 filling \u2192 batter to close; flip at the right moment and tap it when done",ja:"<b>\u305F\u3044\u713C\u304D\uFF0F\u4ECA\u5DDD\u713C</b>\uFF08\u713C\u304D\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u578B\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5F62\u3092\u9078\u3076 \u2192 \u751F\u5730 \u2192 \u9921 \u2192 \u751F\u5730\u3067\u3075\u305F\u3092\u3059\u308B\u3002\u30BF\u30A4\u30DF\u30F3\u30B0\u3088\u304F\u8FD4\u3057\u3001\u713C\u3051\u305F\u3089\u30BF\u30C3\u30D7",ko:"<b>\uBD95\uC5B4\uBE75\uFF0F\uC774\uB9C8\uAC00\uC640\uC57C\uD0A4</b>(\uAD7D\uAE30 \uC8FC\uBC29): \uD2C0\uC744 \uB20C\uB7EC \uBAA8\uC591 \uACE0\uB974\uAE30 \u2192 \uBC18\uC8FD \u2192 \uC18C \u2192 \uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30. \uD0C0\uC774\uBC0D \uB9DE\uCDB0 \uB4A4\uC9D1\uACE0 \uB2E4 \uAD6C\uC6CC\uC9C0\uBA74 \uB204\uB974\uAE30",id:"<b>Taiyaki / Imagawayaki</b> (Dapur Panggang): ketuk cetakan untuk memilih bentuk \u2192 adonan \u2192 isian \u2192 tutup dengan adonan; balik di waktu yang tepat dan ketuk saat matang"},"<b>\u5361\u65AF\u7279\u62C9</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u86CB\u7CD5\u9EB5\u7CCA \u2192 \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 3 \u5200\uFF0C\u8D8A\u5E73\u5747\u8D8A\u9AD8\u5206":{"zh-Hans":"<b>\u5361\u65AF\u7279\u62C9</b>\uFF08\u70E4\u7BB1\u53A8\u623F\uFF09\uFF1A\u86CB\u7CD5\u9762\u7CCA \u2192 \u70E4\u7BB1\u63A7\u6E29 \u2192 \u5200\u5B50\u5207 3 \u5200\uFF0C\u8D8A\u5E73\u5747\u8D8A\u9AD8\u5206",en:"<b>Castella</b> (Oven Kitchen): cake batter \u2192 oven heat control \u2192 knife cuts 3 times; the more even, the higher the score",ja:"<b>\u30AB\u30B9\u30C6\u30E9</b>\uFF08\u30AA\u30FC\u30D6\u30F3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u30AB\u30B9\u30C6\u30E9\u306E\u751F\u5730 \u2192 \u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u7BA1\u7406 \u2192 \u30CA\u30A4\u30D5\u30673\u56DE\u5207\u308B\u3002\u5747\u7B49\u306A\u307B\u3069\u9AD8\u5F97\u70B9",ko:"<b>\uCE74\uC2A4\uD154\uB77C</b>(\uC624\uBE10 \uC8FC\uBC29): \uCF00\uC774\uD06C \uBC18\uC8FD \u2192 \uC624\uBE10 \uC628\uB3C4 \uC870\uC808 \u2192 \uCE7C\uB85C 3\uBC88 \uC790\uB974\uAE30. \uACE0\uB97C\uC218\uB85D \uC810\uC218\uAC00 \uB192\uC544\uC694",id:"<b>Castella</b> (Dapur Oven): adonan kue \u2192 kontrol suhu oven \u2192 potong 3 kali dengan pisau; makin rata makin tinggi nilainya"},"<b>\u5FA9\u53E4\u786C\u5E03\u4E01</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u5E03\u4E01\u6DB2 \u2192 \u70E4\u7BB1\u9694\u6C34\u63A7\u6EAB \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2\uFF0C\u5728\u7DA0\u5340\u653E\u958B":{"zh-Hans":"<b>\u590D\u53E4\u786C\u5E03\u4E01</b>\uFF08\u70E4\u7BB1\u53A8\u623F\uFF09\uFF1A\u5E03\u4E01\u6DB2 \u2192 \u70E4\u7BB1\u9694\u6C34\u63A7\u6E29 \u2192 \u7126\u7CD6 \u2192\uFF08\u6A31\u6843\uFF09\u2192 \u55B7\u67AA\u7099\u70E7\uFF0C\u5728\u7EFF\u533A\u653E\u5F00",en:"<b>Retro Hard Pudding</b> (Oven Kitchen): pudding mix \u2192 oven water-bath heat control \u2192 caramel \u2192 (cherry) \u2192 torch; release in the green zone",ja:"<b>\u6614\u306A\u304C\u3089\u306E\u56FA\u3081\u30D7\u30EA\u30F3</b>\uFF08\u30AA\u30FC\u30D6\u30F3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u30D7\u30EA\u30F3\u6DB2 \u2192 \u30AA\u30FC\u30D6\u30F3\u306E\u6E6F\u305B\u3093\u6E29\u5EA6\u7BA1\u7406 \u2192 \u30AB\u30E9\u30E1\u30EB \u2192\uFF08\u3055\u304F\u3089\u3093\u307C\uFF09\u2192 \u30D0\u30FC\u30CA\u30FC\u3067\u7099\u308B\u3002\u7DD1\u306E\u7BC4\u56F2\u3067\u96E2\u3059",ko:"<b>\uBCF5\uACE0\uD48D \uB531\uB531 \uD478\uB529</b>(\uC624\uBE10 \uC8FC\uBC29): \uD478\uB529 \uC561 \u2192 \uC624\uBE10 \uC911\uD0D5 \uC628\uB3C4 \uC870\uC808 \u2192 \uCE90\uB7EC\uBA5C \u2192 (\uCCB4\uB9AC) \u2192 \uD1A0\uCE58\uB85C \uADF8\uC744\uB9AC\uAE30. \uCD08\uB85D \uBC94\uC704\uC5D0\uC11C \uB193\uAE30",id:"<b>Puding Padat Retro</b> (Dapur Oven): cairan puding \u2192 kontrol suhu au bain-marie \u2192 karamel \u2192 (ceri) \u2192 bakar dengan torch; lepas di zona hijau"},"<b>\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192 \u7D05\u8C46\u9921 \u2192 \u5012\u9032\u7F8A\u7FB9\u6A21\uFF0C\u51DD\u56FA\u525B\u597D\u6642\u53D6\u51FA\uFF0C\u518D\u5207\u6210 4 \u584A":{"zh-Hans":"<b>\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192 \u7EA2\u8C46\u9985 \u2192 \u5012\u8FDB\u7F8A\u7FB9\u6A21\uFF0C\u51DD\u56FA\u521A\u597D\u65F6\u53D6\u51FA\uFF0C\u518D\u5207\u6210 4 \u5757",en:"<b>Mizu Yokan / Matcha Yokan</b> (Chilled Kitchen): agar \u2192 (matcha) \u2192 red bean \u2192 pour into the yokan mold, take it out when it has just set, then cut into 4",ja:"<b>\u6C34\u3088\u3046\u304B\u3093\uFF0F\u62B9\u8336\u3088\u3046\u304B\u3093</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\uFF09\u2192 \u3042\u3093\u3053 \u2192 \u3088\u3046\u304B\u3093\u578B\u306B\u6D41\u3057\u3001\u3061\u3087\u3046\u3069\u56FA\u307E\u3063\u305F\u3089\u53D6\u308A\u51FA\u3057\u30664\u3064\u306B\u5207\u308B",ko:"<b>\uBBF8\uC988\uC694\uCE78\uFF0F\uB9D0\uCC28 \uC694\uCE78</b>(\uB0C9\uACFC \uC8FC\uBC29): \uC6B0\uBB34 \u2192 (\uB9D0\uCC28 \uAC00\uB8E8) \u2192 \uD325\uC18C \u2192 \uC694\uCE78 \uD2C0\uC5D0 \uBD93\uACE0 \uC54C\uB9DE\uAC8C \uAD73\uC73C\uBA74 \uAEBC\uB0B4 4\uC870\uAC01\uC73C\uB85C \uC790\uB974\uAE30",id:"<b>Mizu Yokan / Yokan Matcha</b> (Dapur Dingin): agar \u2192 (matcha) \u2192 pasta kacang merah \u2192 tuang ke cetakan yokan, angkat saat baru mengeras, lalu potong jadi 4"},"<b>\u8568\u9905</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u8568\u7C89\u9032\u934B \u2192 \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\u9867\u706B\u5019 \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9023\u9EDE\u9EC3\u8C46\u7C89":{"zh-Hans":"<b>\u8568\u997C</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u8568\u7C89\u8FDB\u9505 \u2192 \u4E00\u8FB9\u716E\u4E00\u8FB9\u6405\u62CC\u987E\u706B\u5019 \u2192 \u5200\u5B50\u5207 3 \u5757 \u2192 \u8FDE\u70B9\u9EC4\u8C46\u7C89",en:"<b>Warabimochi</b> (Chilled Kitchen): starch into the pot \u2192 stir while cooking and watch the heat \u2192 knife cuts 3 pieces \u2192 tap kinako rapidly",ja:"<b>\u308F\u3089\u3073\u9905</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u308F\u3089\u3073\u7C89\u3092\u934B\u3078 \u2192 \u716E\u306A\u304C\u3089\u6DF7\u305C\u3066\u706B\u52A0\u6E1B\u3092\u898B\u308B \u2192 \u30CA\u30A4\u30D5\u30673\u3064\u306B\u5207\u308B \u2192 \u304D\u306A\u7C89\u3092\u9023\u6253",ko:"<b>\uC640\uB77C\uBE44\uBAA8\uCE58</b>(\uB0C9\uACFC \uC8FC\uBC29): \uC804\uBD84\uC744 \uB0C4\uBE44\uC5D0 \u2192 \uB053\uC774\uBA74\uC11C \uC800\uC73C\uBA70 \uBD88 \uC870\uC808 \u2192 \uCE7C\uB85C 3\uC870\uAC01 \u2192 \uCF69\uAC00\uB8E8 \uC5F0\uD0C0",id:"<b>Warabimochi</b> (Dapur Dingin): tepung ke panci \u2192 aduk sambil memasak dan jaga api \u2192 pisau potong 3 \u2192 ketuk cepat tepung kedelai"},"<b>\u9921\u871C\uFF0F\u871C\u8C46</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u9EDE\u73BB\u7483\u76C5\uFF0C\u518D\u81EA\u7531\u64FA\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF1B\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206":{"zh-Hans":"<b>\u9985\u871C\uFF0F\u871C\u8C46</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u70B9\u73BB\u7483\u76C5\uFF0C\u518D\u81EA\u7531\u6446\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7EA2\u8C46\u9985\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF1B\u79CD\u7C7B\u8D8A\u591A\u8D8A\u9AD8\u5206",en:"<b>Anmitsu / Mamemitsu</b> (Chilled Kitchen): tap the glass bowl, then arrange agar, sweet beans, fruit, red bean, ice cream and kuromitsu freely; more variety scores higher",ja:"<b>\u3042\u3093\u307F\u3064\uFF0F\u8C46\u304B\u3093</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u30AC\u30E9\u30B9\u306E\u5668\u3092\u30BF\u30C3\u30D7\u3057\u3001\u5BD2\u5929\u3001\u871C\u8C46\u3001\u30D5\u30EB\u30FC\u30C4\u3001\u3042\u3093\u3053\u3001\u30A2\u30A4\u30B9\u3001\u9ED2\u871C\u3092\u81EA\u7531\u306B\u76DB\u308B\u3002\u7A2E\u985E\u304C\u591A\u3044\u307B\u3069\u9AD8\u5F97\u70B9",ko:"<b>\uC548\uBBF8\uC4F0\uFF0F\uBBF8\uC4F0\uB9C8\uBA54</b>(\uB0C9\uACFC \uC8FC\uBC29): \uC720\uB9AC \uADF8\uB987\uC744 \uB204\uB978 \uB4A4 \uC6B0\uBB34, \uBBF8\uC4F0\uB9C8\uBA54 \uCF69, \uACFC\uC77C, \uD325\uC18C, \uC544\uC774\uC2A4\uD06C\uB9BC, \uD751\uB2F9 \uC2DC\uB7FD\uC744 \uC790\uC720\uB86D\uAC8C \uB2F4\uAE30. \uC885\uB958\uAC00 \uB9CE\uC744\uC218\uB85D \uACE0\uB4DD\uC810",id:"<b>Anmitsu / Mamemitsu</b> (Dapur Dingin): ketuk mangkuk kaca, lalu tata agar, kacang manis, buah, pasta kacang merah, es krim, dan sirup hitam sesukamu; makin beragam makin tinggi"},"<b>\u51B0\u6DC7\u6DCB\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE \u2192 \u51B0\u6DC7\u6DCB\uFF08\u62B9\u8336\u7C89\uFF1D\u62B9\u8336\u53E3\u5473\u3001\u6C34\u679C\uFF1D\u8349\u8393\u53E3\u5473\uFF09\u2192\uFF08\u7D05\u8C46\u9921\uFF09\u2192 \u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF1B\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316":{"zh-Hans":"<b>\u51B0\u6DC7\u6DCB\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE \u2192 \u51B0\u6DC7\u6DCB\uFF08\u62B9\u8336\u7C89\uFF1D\u62B9\u8336\u53E3\u5473\u3001\u6C34\u679C\uFF1D\u8349\u8393\u53E3\u5473\uFF09\u2192\uFF08\u7EA2\u8C46\u9985\uFF09\u2192 \u70B9\u300C\u5B8C\u6210\u300D\u76D8\uFF1B\u9A6C\u4E0A\u4EA4\u7ED9\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u4F1A\u878D\u5316",en:'<b>Ice Cream Monaka</b> (Chilled Kitchen): monaka wafer \u2192 ice cream (matcha = matcha flavor, fruit = strawberry flavor) \u2192 (red bean) \u2192 tap the "Finish" plate; serve right away or it melts',ja:"<b>\u30A2\u30A4\u30B9\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u6700\u4E2D\u306E\u76AE \u2192 \u30A2\u30A4\u30B9\uFF08\u62B9\u8336\uFF1D\u62B9\u8336\u5473\u3001\u30D5\u30EB\u30FC\u30C4\uFF1D\u3044\u3061\u3054\u5473\uFF09\u2192\uFF08\u3042\u3093\u3053\uFF09\u2192\u300C\u5B8C\u6210\u300D\u306E\u76BF\u3092\u30BF\u30C3\u30D7\u3002\u3059\u3050\u6E21\u3055\u306A\u3044\u3068\u6EB6\u3051\u307E\u3059",ko:"<b>\uC544\uC774\uC2A4\uD06C\uB9BC \uBAA8\uB098\uCE74</b>(\uB0C9\uACFC \uC8FC\uBC29): \uBAA8\uB098\uCE74 \uAECD\uC9C8 \u2192 \uC544\uC774\uC2A4\uD06C\uB9BC(\uB9D0\uCC28 \uAC00\uB8E8=\uB9D0\uCC28 \uB9DB, \uACFC\uC77C=\uB538\uAE30 \uB9DB) \u2192 (\uD325\uC18C) \u2192 \u300C\uC644\uC131\u300D \uC811\uC2DC \uB204\uB974\uAE30. \uBC14\uB85C \uC8FC\uC9C0 \uC54A\uC73C\uBA74 \uB179\uC544\uC694",id:'<b>Monaka Es Krim</b> (Dapur Dingin): kulit monaka \u2192 es krim (matcha = rasa matcha, buah = rasa stroberi) \u2192 (pasta kacang merah) \u2192 ketuk piring "Selesai"; segera sajikan atau akan meleleh'},"<b>\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6</b>\uFF08\u7CD6\u98F4\u5EDA\u623F\uFF09\uFF1A\u7AF9\u7C64 \u2192 \u9999\u8549\u6216\u860B\u679C \u2192 \u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF08\u6309\u4F4F\u6D78\u5165\uFF09\u2192\uFF08\u5F69\u7CD6\uFF09\u2192 \u653E\u51B7\u537B\u67B6\uFF0C\u4E0D\u9ECF\u624B\u6642\u9EDE\u5B83":{"zh-Hans":"<b>\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u82F9\u679C\u7CD6</b>\uFF08\u7CD6\u9974\u53A8\u623F\uFF09\uFF1A\u7AF9\u7B7E \u2192 \u9999\u8549\u6216\u82F9\u679C \u2192 \u5DE7\u514B\u529B\u6216\u7CD6\u6D46\uFF08\u6309\u4F4F\u6D78\u5165\uFF09\u2192\uFF08\u5F69\u7CD6\uFF09\u2192 \u653E\u51B7\u5374\u67B6\uFF0C\u4E0D\u9ECF\u624B\u65F6\u70B9\u5B83",en:"<b>Chocolate Banana / Candy Apple</b> (Candy Kitchen): skewer \u2192 banana or apple \u2192 chocolate or syrup (hold to dip) \u2192 (sprinkles) \u2192 cooling rack; tap it when it's no longer sticky",ja:"<b>\u30C1\u30E7\u30B3\u30D0\u30CA\u30CA\uFF0F\u308A\u3093\u3054\u98F4</b>\uFF08\u98F4\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u7AF9\u4E32 \u2192 \u30D0\u30CA\u30CA\u304B\u308A\u3093\u3054 \u2192 \u30C1\u30E7\u30B3\u304B\u98F4\uFF08\u62BC\u3057\u3066\u6D78\u3059\uFF09\u2192\uFF08\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\uFF09\u2192 \u51B7\u5374\u30E9\u30C3\u30AF\u3002\u3079\u305F\u3064\u304B\u306A\u304F\u306A\u3063\u305F\u3089\u30BF\u30C3\u30D7",ko:"<b>\uCD08\uCF54\uBC14\uB098\uB098\uFF0F\uC0AC\uACFC \uC0AC\uD0D5</b>(\uC0AC\uD0D5 \uC8FC\uBC29): \uAF2C\uCE58 \u2192 \uBC14\uB098\uB098\uB098 \uC0AC\uACFC \u2192 \uCD08\uCF5C\uB9BF\uC774\uB098 \uC2DC\uB7FD(\uB20C\uB7EC\uC11C \uB2F4\uADF8\uAE30) \u2192 (\uC0C9\uC0C9 \uC124\uD0D5) \u2192 \uC2DD\uD798\uB300. \uB048\uC801\uC784\uC774 \uC5C6\uC5B4\uC9C0\uBA74 \uB204\uB974\uAE30",id:"<b>Pisang Cokelat / Apel Karamel</b> (Dapur Permen): tusuk \u2192 pisang atau apel \u2192 cokelat atau sirup (tahan untuk mencelup) \u2192 (taburan gula) \u2192 rak pendingin; ketuk saat tidak lengket lagi"}};var Pa=[{id:"steam",e:"\u{1F9FA}",n:"\u84B8\u7C60\u5EDA\u623F",s:"\u84B8\u7C60"},{id:"yaki",e:"\u{1F525}",n:"\u71D2\u70E4\u5EDA\u623F",s:"\u71D2\u70E4"},{id:"oven",e:"\u{1F382}",n:"\u70E4\u7BB1\u5EDA\u623F",s:"\u70E4\u7BB1"},{id:"cold",e:"\u{1F9CA}",n:"\u51B7\u83D3\u5EDA\u623F",s:"\u51B7\u83D3"},{id:"candy",e:"\u{1F36C}",n:"\u7CD6\u98F4\u5EDA\u623F",s:"\u7CD6\u98F4"}],Wn=[{k:"kashiwa",e:"\u{1F343}",n:"\u67CF\u9905",kit:"steam",price:2200,sell:210,shelf:75,sc:1.1,d:"\u7C73\u7C89\u7CF0\u5305\u7D05\u8C46\u3001\u6298\u8D77\u4F86\u3001\u5305\u4E0A\u67CF\u8449\uFF0C\u653E\u9032\u84B8\u7C60\u84B8\u5230\u525B\u597D\uFF08\u7AEF\u5348\u7684\u5473\u9053\uFF09",stale:"\u84B8\u592A\u4E45\u8B8A\u786C\u4E86"},{k:"kurimanju",e:"\u{1F330}",n:"\u9945\u982D",full:"\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D",kit:"steam",price:3e3,sell:260,shelf:80,sc:1.15,d:"\u63C9\u9EB5\u3001\u5305\u7D05\u8C46\uFF0C\u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF1B\u52A0\u6817\u5B50\u662F\u6817\u5B50\u9945\u982D\uFF0C\u63C9\u9EB5\u524D\u52A0\u62B9\u8336\u7C89\u662F\u8336\u9945\u982D",stale:"\u8B8A\u4E7E\u4E86"},{k:"monaka",e:"\u{1F960}",n:"\u6700\u4E2D",kit:"yaki",price:2800,sell:240,shelf:90,sc:1.1,d:"\u70E4\u51FA\u9165\u8106\u7684\u6700\u4E2D\u76AE\uFF0C\u586B\u4E0A\u7D05\u8C46\u9921\u593E\u8D77\u4F86",stale:"\u76AE\u53D7\u6F6E\u4E86"},{k:"dorayaki",e:"\u{1F95E}",n:"\u9285\u947C\u71D2",kit:"yaki",price:2600,sell:230,shelf:80,sc:1.1,d:"\u9285\u677F\u4E0A\u70E4\u5169\u7247\u9B06\u9905\uFF0C\u5192\u6CE1\u6642\u7FFB\u9762\uFF0C\u593E\u4E0A\u7D05\u8C46\u9921",stale:"\u8B8A\u4E7E\u4E86"},{k:"taiyaki",e:"\u{1F41F}",n:"\u9BDB\u9B5A\u71D2",full:"\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2",kit:"yaki",price:2400,sell:200,shelf:70,sc:1.15,d:"\u9EB5\u7CCA\u3001\u7D05\u8C46\u9921\u3001\u9EB5\u7CCA\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\uFF1B\u7528\u5713\u6A21\u5C31\u662F\u4ECA\u5DDD\u71D2",stale:"\u76AE\u8B8A\u8EDF\u4E86"},{k:"castella",e:"\u{1F9C8}",n:"\u5361\u65AF\u7279\u62C9",kit:"oven",price:4800,sell:360,shelf:110,sc:.8,d:"\u70E4\u7BB1\u63A7\u6EAB\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5\uFF0C\u518D\u7528\u5200\u5207\u6210\u6F02\u4EAE\u7684\u7B49\u5206",stale:"\u8B8A\u4E7E\u4E86"},{k:"pudding",e:"\u{1F36E}",n:"\u786C\u5E03\u4E01",full:"\u5FA9\u53E4\u786C\u5E03\u4E01",kit:"oven",price:5e3,sell:420,shelf:100,sc:1.1,d:"\u9694\u6C34\u63A7\u6EAB\u70E4\u5E03\u4E01\uFF0C\u6DCB\u4E0A\u7126\u7CD6\u7528\u5674\u69CD\u7099\u71D2",stale:"\u7126\u7CD6\u5316\u6389\u4E86"},{k:"yokan",e:"\u{1F7EB}",n:"\u6C34\u7F8A\u7FB9",full:"\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9",kit:"cold",price:3200,sell:280,shelf:90,sc:.85,d:"\u5012\u9032\u6A21\u5177\u7B49\u5B83\u51DD\u56FA\uFF08\u5225\u592A\u65E9\u4E5F\u5225\u592A\u665A\uFF09\uFF0C\u518D\u7CBE\u6E96\u5207\u584A\uFF1B\u52A0\u62B9\u8336\u7C89\u662F\u62B9\u8336\u7F8A\u7FB9",stale:"\u51FA\u6C34\u4E86"},{k:"warabi",e:"\u{1FAE7}",n:"\u8568\u9905",kit:"cold",price:3500,sell:300,shelf:70,sc:1.05,d:"\u908A\u716E\u908A\u652A\u62CC\u9867\u706B\u5019\uFF0C\u5207\u584A\u5F8C\u6CBE\u6EFF\u9EC3\u8C46\u7C89",stale:"\u8B8A\u786C\u4E86"},{k:"anmitsu",e:"\u{1F368}",n:"\u9921\u871C",full:"\u9921\u871C\uFF0F\u871C\u8C46",kit:"cold",price:4200,sell:380,shelf:80,sc:1,d:"\u73BB\u7483\u76C5\u88E1\u81EA\u7531\u64FA\u76E4\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF0C\u7A2E\u985E\u8D8A\u8C50\u5BCC\u8D8A\u9AD8\u5206",stale:"\u51B0\u6DC7\u6DCB\u878D\u4E86"},{k:"icemonaka",e:"\u{1F366}",n:"\u51B0\u6DC7\u6DCB\u6700\u4E2D",kit:"cold",price:4500,sell:340,shelf:14,sc:1.1,d:"\u6700\u4E2D\u76AE\u593E\u51B0\u6DC7\u6DCB\uFF0C\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316",stale:"\u878D\u5316\u4E86"},{k:"chocobanana",e:"\u{1F34C}",n:"\u7CD6\u8863\u6C34\u679C",full:"\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6",kit:"candy",price:3800,sell:320,shelf:90,sc:.8,d:"\u6C34\u679C\u4E32\u7AF9\u7C64\uFF0C\u88F9\u4E0A\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF0C\u653E\u4E0A\u51B7\u537B\u67B6\u5224\u65B7\u51DD\u56FA\u6642\u6A5F",stale:"\u7CD6\u8863\u51FA\u6C57\u4E86"}],Li=Object.fromEntries(Wn.map(i=>[i.k,i]));function u0(i,e,t){let n=document.createElement(i);return n.className=e,t.appendChild(n),n}function d0(i,e,t,n,s,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}var zs=(i,e,t)=>Math.max(e,Math.min(t,i)),f0=new et(16050116),p0=new et(2759186);function uu(i){let{scene:e,BY:t,L:n,toast:s,floatText:a,tween:r,pop:o,flyTo:l,shake:c,toon:f,ol:p,mesh:d,canvasTex:m,bowl:S,root:R,olMat:g}=i,u=j,v=.98,D=2.35,A={},k=[],N=[],_="main",E=null,X=0,G=(P,x)=>f(P,x),O=(P,x,C,y,ue)=>{let oe=p(d(new Yt(P,18,12),G(x)),1.07);return oe.scale.set(C||1,y||1,ue||1),oe},V=(P,x,C,y,ue)=>p(d(new It(P,x,C,ue||22),G(y)),1.06),$=(P,x,C,y)=>p(d(new an(P,x,C),G(y)),1.04),L=(P,x,C,y)=>(P.position.set(x||0,C||0,y||0),P);function ie(P){return P.traverse(x=>{x.isMesh&&x.material&&x.material!==g&&x.material.color&&(x.material=x.material.clone(),x.userData.c0=x.material.color.clone())}),P}function le(P,x){P.traverse(C=>{let y=C.userData.c0;if(!y)return;let ue=C.material.color;ue.copy(y),x<1?ue.lerp(f0,(1-x)*.7):x>1&&ue.lerp(p0,Math.min(1,x-1)*.85)})}let ne=(P,x,C,y,ue,oe,ae)=>{let re=O(x,C,1,ae||1,1);return L(re,y,ue,oe),P.add(re),re};function ge(P,x){x=x||{};let C=new kt,y=(oe,ae,re,_e)=>(L(oe,ae,re,_e),C.add(oe),oe),ue=(oe,ae)=>{let re=new kt;re.add(O(.3,15123852,1.12,.5,.82));for(let _e=0;_e<5;_e++){let De=_e/5*6.28;re.add(L(O(.034,15981736,1,.5,1),Math.cos(De)*.1,.14,Math.sin(De)*.08))}return re.position.y=oe,re.rotation.z=ae||0,C.add(re),re};switch(P){case"kashiwa":{y(O(.34,5212730,1.35,.1,.92),0,.04,0).rotation.y=.15,y(O(.27,x.pink?16173524:16643818,1,.62,.8),0,.17,0);let oe=y(O(.31,6265414,1.3,.11,.55),0,.31,.1);oe.rotation.x=-.35;break}case"kurimanju":{y(V(.3,.3,.05,15254666),0,.03,0);let oe=p(d(new Yt(.3,24,14,0,Math.PI*2,0,Math.PI/2),G(x.v==="tea"?9675610:11892282,{side:Xt})),1.06);if(oe.scale.y=.85,y(oe,0,.05,0),x.v==="tea")y(O(.06,6257208,1,.5,1),0,.3,0);else{y(O(.1,14460994,1,.8,1),0,.29,0);for(let ae=0;ae<3;ae++)y(O(.02,16111482),(ae-1)*.05,.37,.03)}break}case"monaka":ue(.07),y(V(.27,.27,.1,5908002),0,.17,0),ue(.3,.1);break;case"icemonaka":{ue(.07);let oe=x.v==="matcha"?11130250:x.v==="berry"?16165309:16773324;y(O(.2,oe),-.03,.27,0),x.two&&y(O(.17,x.v2||16773324),.12,.38,.02),ue(.34,.35).position.x=.18;break}case"dorayaki":y(O(.3,12614198,1,.42,1),0,.09),y(V(.27,.27,.1,5908002),0,.22),y(O(.3,13206847,1,.42,1),0,.34),y(O(.08,14459738,1,.3,1),0,.46);break;case"taiyaki":{if(x.v==="imagawa"){y(V(.3,.3,.16,14195260),0,.1),y(V(.2,.2,.03,15118938),0,.2);for(let ae=0;ae<6;ae++){let re=$(.28,.01,.015,12089896);re.position.set(0,.22,0),re.rotation.y=ae/6*3.14,C.add(re)}break}y(O(.28,14195003,1.4,.75,.4),0,.17);let oe=y(p(d(new Wi(.15,.26,3),G(14195003)),1.06),.47,.17,0);oe.rotation.z=-Math.PI/2,oe.scale.set(1,1,.35),y(O(.034,2759186),-.3,.26,.12);for(let ae=0;ae<3;ae++)y($(.015,.22,.08,12089896),-.05+ae*.13,.16,.1);break}case"castella":{let oe=x.w||[.25,.25,.25,.25],ae=.92,re=-ae/2;oe.forEach((_e,De)=>{let Ze=Math.max(.02,ae*_e-.03),w=new kt;w.add(L($(Ze,.03,.36,12159562),0,.02)),w.add(L($(Ze,.17,.36,15911778),0,.12)),w.add(L($(Ze,.03,.36,11038510),0,.22)),w.position.set(re+ae*_e/2,0,De%2?.02:-.02),w.rotation.z=(De-(oe.length-1)/2)*.05,C.add(w),re+=ae*_e});break}case"pudding":{y(V(.38,.38,.03,16644851),0,.02),y(V(.26,.2,.28,15912814),0,.17),y(O(.27,8206868,1,.22,1),0,.32);for(let oe=0;oe<4;oe++){let ae=oe*1.6+.4;y(O(.045,8206868,1,2.2,1),Math.cos(ae)*.25,.26,Math.sin(ae)*.25)}x.torch&&y(O(.2,3807240,1,.12,1),0,.36),x.cherry&&y(O(.07,14164778),0,.42);break}case"yokan":{y($(.95,.03,.46,2038296),0,.015);let oe=x.w||[.25,.25,.25,.25],ae=.86,re=-ae/2,_e=x.v==="matcha"?7311162:5909028;oe.forEach(De=>{let Ze=Math.max(.02,ae*De-.03),w=y($(Ze,.14,.34,_e),re+ae*De/2,.1);y($(Ze*.9,.012,.3,x.v==="matcha"?9680214:9062970),re+ae*De/2,.172),re+=ae*De});break}case"warabi":{y($(.82,.03,.44,2038296),0,.015);let oe=zs(x.coat==null?1:x.coat,0,1),ae=new et(15327171).lerp(new et(13739355),.25+oe*.75);for(let re=0;re<3;re++){let _e=y($(.2,.15,.2,ae.getHex()),-.24+re*.24,.1,re%2?.04:-.03);_e.rotation.y=re*.3}for(let re=0;re<6;re++)y(O(.02,13739355,1,.4,1),(re-2.5)*.12,.04,re%2?.15:-.15);break}case"anmitsu":{let oe=[];for(let De=0;De<=10;De++){let Ze=De/10*Math.PI/2;oe.push(new lt(Math.sin(Ze)*.38+.02,-Math.cos(Ze)*.3))}let ae=new Ot(new Ei(oe,28),f(14676469,{side:Xt,transparent:!0,opacity:.5}));ae.position.y=.34,ae.castShadow=!0,C.add(ae),y(V(.13,.15,.05,14676469),0,.03);let re=x.parts||["agar","beans","fruit","an","ice","syrup"],_e=De=>re.indexOf(De)>=0;if(_e("agar"))for(let De=0;De<4;De++)y($(.1,.1,.1,14543312),Math.cos(De*1.6)*.17,.22+De%2*.03,Math.sin(De*1.6)*.17).rotation.y=De;if(_e("beans"))for(let De=0;De<7;De++)y(O(.04,9058874),Math.cos(De*.9+1)*.22,.17,Math.sin(De*.9+1)*.22);_e("an")&&y(O(.1,5908002,1,.8,1),-.2,.34,.05),_e("fruit")&&(y(O(.07,16751162),.2,.33,.1),y(O(.06,16740250),.1,.35,-.18),y(O(.055,10475610),.22,.3,-.12)),_e("ice")&&y(O(.14,16773848),0,.4,0),_e("syrup")&&y(O(.3,3809296,1,.1,1),0,.36),(_e("ice")||_e("an"))&&y(O(.05,14164778),.02,.56,.02);break}case"chocobanana":{let oe=x.fruit==="apple",ae=x.coat==="syrup"?14164778:4860442;if(y(V(.2,.22,.04,15983560),0,.02),y(V(.015,.015,.8,15257498,6),0,.42),oe)y(O(.2,ae,1,.95,1),0,.58),y(O(.04,16777215,1,1.4,1),-.08,.66,.14);else{y(O(.12,15913802,1,2.2,1),0,.52);let re=y(O(.135,ae,1,2.3,1),0,.52);re.scale.y=x.coatQ===0?1.4:2.3;for(let _e=0;_e<3;_e++)y(O(.03,ae,1,1.8,1),(_e-1)*.07,.3,.07)}if(x.sprinkle)for(let re=0;re<8;re++){let _e=$(.03,.012,.012,[16740250,16773226,8377599,16777215][re%4]);L(_e,Math.cos(re*2.1)*.12,.45+re%4*.09,.12),_e.rotation.z=re,C.add(_e)}break}}return C}let ee=(P,x,C,y)=>{let ue=S(x,y||.33);L(ue,0,.24),P.add(ue),C!=null&&P.add(L(O(.25,C,1,.45,1),0,.2))},pe=(P,x,C)=>{P.add(L(V(.2,.2,.44,x),0,.22)),C&&P.add(L(V(.21,.21,.07,C),0,.47))},xe=P=>{let x=d(new an(1.5,.1,.95),f(15783848));P.add(L(p(x,1.02),0,.05))},Ge=P=>P.add(L(p(d(new It(.3,.25,.5,16,1,!0),f(9075306,{side:Xt})),1.05),0,.25)),it=P=>{P.add(L(V(.5,.5,.2,7303023,26),0,.1)),P.add(L(V(.5,.5,.26,14268536,26),0,.33)),P.add(L(V(.2,.5,.18,13147226,26),.78,.09)).rotation.z=0},de=P=>{P.add(L($(1.3,.9,.7,4867394),0,.45)),P.add(L($(.9,.5,.04,2762276),0,.5,.36)),P.add(L($(.88,.48,.02,16751178),0,.5,.375));for(let x=0;x<3;x++)P.add(L(V(.05,.05,.06,14205066,10),-.45+x*.45,.82,.37)).rotation.x=Math.PI/2},Ne=P=>{P.add(L(V(.34,.34,.07,3814706,24),0,.035)),P.add(L(V(.24,.24,.02,5196101,24),0,.075))},ze=(P,x)=>{P.add(L($(.86,.14,.52,3814706),0,.07)),P.add(L(x?V(.2,.2,.02,1841174):O(.3,1841174,1.2,.08,.55),0,.15))},nt=P=>{P.add(L($(.9,.12,.62,4867394),0,.06)),P.add(L($(.7,.02,.44,16742970),0,.13))},we=P=>{P.add(L($(.9,.04,.5,15783848),0,.02));let x=L($(.5,.03,.09,13620956),.05,.1,0);x.rotation.y=.3,P.add(x),P.add(L($(.18,.04,.07,5978658),-.28,.1,.05))},st=(P,x,C)=>{P.add(L(V(.3,.26,.3,x),0,.15)),C!=null&&P.add(L(V(.26,.26,.02,C),0,.3))},Lt=P=>{P.add(L($(1.5,.05,.5,8015662),0,.2));for(let x of[-.65,.65])P.add(L($(.05,.2,.4,5978658),x,.1))},tt=P=>{let x=[];for(let y=0;y<=10;y++){let ue=y/10*Math.PI/2;x.push(new lt(Math.sin(ue)*.36+.02,-Math.cos(ue)*.28))}let C=new Ot(new Ei(x,24),f(14676469,{side:Xt,transparent:!0,opacity:.55}));C.position.y=.3,P.add(C)},St=P=>{P.add(L(V(.07,.07,.4,13214543,10),0,.2)),P.add(L(V(.1,.07,.1,3814706,10),0,.45))},wt=P=>{P.add(L($(.9,.12,.55,13620956),0,.06))},dt=P=>{for(let x=0;x<4;x++)P.add(L(O(.22,15123852,1.1,.25,.8),0,.08+x*.07))},Rt=(P,x,C)=>{P.add(L(p(d(new It(.34,.28,.2,8),f(13214823)),1.05),0,.1));for(let y=0;y<(C||5);y++)P.add(L(O(.11,x),Math.cos(y*1.3)*.14*(y?1:0),.28,Math.sin(y*1.3)*.12*(y?1:0)))};function Ct(P){let x=new kt;return x.visible=!1,e.add(x),A[P]={g:x,pick:[],S:{},tr:null,tg:null,trayPos:new u(0,t+.1,D),cooks:[]},A[P]}function qt(P,x,C,y,ue){let oe=m(256,64,(re,_e,De)=>{re.fillStyle="#fff8ea",d0(re,4,4,_e-8,De-8,18),re.fill(),re.lineWidth=5,re.strokeStyle="#3a2416",re.stroke(),re.fillStyle="#3a2416";let Ze=n(P);re.font="bold "+Math.min(44,Math.floor(44*(_e-30)/Math.max(1,(re.font='bold 44px "Noto Sans TC",sans-serif',re.measureText(Ze).width))))+'px "Noto Sans TC",sans-serif',re.textAlign="center",re.textBaseline="middle",re.fillText(Ze,_e/2,De/2+2)}),ae=new Ot(new on(y,y/4),new _n({map:oe,transparent:!0}));return ue?(ae.rotation.x=-.35,ae.position.set(x,t+.62,C)):(ae.rotation.x=-1.05,ae.position.set(x,t+.14,C)),ae.raycast=()=>{},ae}function Te(P,x,C,y,ue,oe,ae){let re=A[P],_e=new kt;if(_e.position.set(C,t,y),ue(_e),re.g.add(_e),_e.userData.act="k:"+P+"."+x,_e.userData.i=ae,re.pick.push(_e),oe){let De=qt(oe,C,y>1.5?y+.62:y-.47,y>1.5?.86:.74,y<=1.5);re.g.add(De),_e.userData.lbl=De}return _e.userData.base=_e.position.clone(),re.S[x+(ae==null?"":ae)]=_e,_e}let Oe=(P,x,C)=>{let y=A[P]&&A[P].S[x+(C==null?"":C)];return y?y.position.clone():null};function at(P){let x=A[P];return x.tg||(x.tg=new kt,x.tg.position.copy(x.trayPos),x.g.add(x.tg)),x.tg}function Bt(P,x,C){let y=at(P),ue=y.children.length,oe=p(d(new Yt(C||.13,16,12),G(x)),1.08);return oe.position.set((ue%3-1)*.24,.12+(ue/3|0)*.2,0),oe.scale.y=.85,y.add(oe),o(oe),oe}function Nt(P){let x=A[P].tg;x&&x.children.slice().forEach(C=>x.remove(C)),A[P].tr=null}let hn=()=>({dish:null,parts:[],stage:0,n:0}),W=P=>A[P].tr||(A[P].tr=hn()),Ye=(P,x)=>{P&&c(P),s(x)},gt=u0("div","wg-game",R);gt.style.display="none";let z=P=>{gt.innerHTML=P,gt.style.display="flex"},Re=()=>{gt.style.display="none",gt.innerHTML="",E=null},Tt=P=>P===2?"\u2728 \u5B8C\u7F8E\uFF01":P===1?"\u{1F44D} \u4E0D\u932F\uFF01":"\u{1F605} \u6709\u9EDE\u5931\u6557\u2026";function We(P){E={type:"gauge",o:P,v:0,dir:1,hold:!1,mode:P.mode||"pingpong",speed:P.speed||.9,zone:P.zone};let x=P.zone;z(`<div class="gt">${n(P.title)}</div><div class="gbar"><i class="gz" style="left:${x[0]*100}%;width:${(x[1]-x[0])*100}%"></i><i class="gm"></i></div><button class="gbtn" data-g="btn">${n(P.btn||"\u505C\uFF01")}</button>`)}function Je(){let P=E,x=P.zone,C=(x[0]+x[1])/2,y=(x[1]-x[0])/2,ue=Math.abs(P.v-C),oe=P.v>.995&&P.mode!=="pingpong"?0:P.v>=x[0]&&P.v<=x[1]?ue<=y*.5?2:1:0,ae=P.o.onDone;Re(),a(Tt(oe),ye(),oe?"ok":"bad"),ae(oe)}function I(P){E={type:"heat",o:P,t:P.t0==null?.25:P.t0,p:0,out:0,tot:0,hold:!1,warn:0};let x=P.band;z(`<div class="gt">${n(P.title)}</div><div class="gbar"><i class="gz" style="left:${x[0]*100}%;width:${(x[1]-x[0])*100}%"></i><i class="gm"></i></div><div class="gbar gprog"><i class="gp"></i></div><button class="gbtn hold" data-g="hold">${n(P.btn||"\u{1F525} \u6309\u4F4F\u52A0\u71B1")}</button>`)}function M(P){E={type:"cut",o:P,v:0,dir:1,cuts:[]};let x="";for(let C=1;C<P.n;C++)x+=`<i class="gtick" style="left:${C/P.n*100}%"></i>`;z(`<div class="gt">${n(P.title)}</div><div class="gbar gcut">${x}<i class="gm blade"></i></div><button class="gbtn" data-g="btn">${n("\u5207\uFF01")}</button>`)}function K(P){E={type:"rush",o:P,n:0,t:0},z(`<div class="gt">${n(P.title)}</div><div class="gbar gprog"><i class="gp"></i></div><button class="gbtn" data-g="btn">${n(P.btn||"\u9023\u9EDE\uFF01")}</button>`)}function ye(){return new u(0,3.3,2)}function fe(P){let x=E;if(!x)return;let C=gt.querySelector(".gm");if(x.type==="gauge")x.mode==="pingpong"?(x.v+=x.dir*x.speed*P,x.v>=1&&(x.v=1,x.dir=-1),x.v<=0&&(x.v=0,x.dir=1)):(x.mode==="fill"||x.hold)&&(x.v+=x.speed*P),C&&(C.style.left=zs(x.v,0,1)*100+"%"),x.mode!=="pingpong"&&x.v>=1&&(x.v=1,Je());else if(x.type==="heat"){let y=x.o,ue=(y.invert?-1:1)*(x.hold?y.rise||.5:-(y.fall||.26));x.t=zs(x.t+ue*P,0,1);let oe=y.band,ae=x.t>=oe[0]&&x.t<=oe[1];x.tot+=P,ae?x.p+=P/y.need:(x.out+=P,x.p=Math.max(0,x.p-P/y.need*.25)),x.t>.97&&(x.p=Math.max(0,x.p-P/y.need*.6),x.warn-=P,x.warn<=0&&(s(y.invert?"\u934B\u5E95\u90FD\u8981\u7126\u4E86\uFF01\u5FEB\u652A\u62CC":"\u592A\u71D9\u4E86\uFF01\u5FEB\u653E\u958B"),x.warn=1.6)),C&&(C.style.left=x.t*100+"%");let re=gt.querySelector(".gp");if(re&&(re.style.width=zs(x.p,0,1)*100+"%"),x.p>=1){let _e=x.out/Math.max(.1,x.tot),De=_e<.2?2:_e<.5?1:0,Ze=y.onDone;Re(),a(Tt(De),ye(),De?"ok":"bad"),Ze(De)}}else if(x.type==="cut")x.v+=x.dir*.75*P,x.v>=1&&(x.v=1,x.dir=-1),x.v<=0&&(x.v=0,x.dir=1),C&&(C.style.left=x.v*100+"%");else if(x.type==="rush"){x.t+=P;let y=gt.querySelector(".gp");if(y&&(y.style.width=zs(x.n/x.o.need,0,1)*100+"%"),x.n>=x.o.need||x.t>=x.o.secs){let ue=zs(x.n/x.o.need,0,1),oe=ue>=1?x.t<x.o.secs*.65?2:1:ue>=.6?1:0,ae=x.o.onDone;Re(),a(Tt(oe),ye(),oe?"ok":"bad"),ae(oe,ue)}}}gt.addEventListener("pointerdown",P=>{let x=P.target.closest("[data-g]");if(!x||!E)return;P.stopPropagation();let C=E;if(x.dataset.g==="hold"){C.hold=!0,x.classList.add("on");try{x.setPointerCapture(P.pointerId)}catch{}return}if(C.type==="gauge"&&C.mode==="hold"){C.hold=!0,x.classList.add("on");try{x.setPointerCapture(P.pointerId)}catch{}return}if(C.type==="gauge")return Je();if(C.type==="rush"){C.n++;return}if(C.type==="cut"){C.cuts.push(C.v);let y=gt.querySelector(".gcut"),ue=document.createElement("i");if(ue.className="gtick done",ue.style.left=C.v*100+"%",y.appendChild(ue),C.cuts.length>=C.o.n-1){let oe=C.cuts.slice().sort((B,J)=>B-J),ae=[0].concat(oe,[1]),re=[],_e=C.o.n,De=0;for(let B=1;B<ae.length;B++)re.push(ae[B]-ae[B-1]);oe.forEach((B,J)=>{De+=Math.abs(B-(J+1)/_e)}),De/=oe.length;let Ze=De<.045?2:De<.1?1:0,w=C.o.onDone;Re(),a(Tt(Ze),ye(),Ze?"ok":"bad"),w(Ze,re)}}});let Ee=()=>{let P=E;!P||!P.hold||(P.hold=!1,gt.querySelectorAll(".on").forEach(x=>x.classList.remove("on")),P.type==="gauge"&&P.mode==="hold"&&Je())};gt.addEventListener("pointerup",Ee),gt.addEventListener("pointercancel",Ee);function Se(P,x,C,y,ue,oe,ae){let re={kit:P,o:x,t:0,cfg:y,done:ue,flipped:!1,flag:0,burnt:!1,key:oe,i:ae};return x.userData.act="k:"+P+".cook",x.userData.ck=re,ie(x),x.position.copy(C),A[P].g.add(x),A[P].pick.push(x),k.push(re),o(x),le(x,0),re}function te(P){let x=A[P.kit],C=k.indexOf(P);C>=0&&k.splice(C,1);let y=x.pick.indexOf(P.o);y>=0&&x.pick.splice(y,1)}function ce(P){let x=P.cfg,C=P.t;if(P.burnt){P.mold&&(P.mold.stage=0,P.mold.cook=!1),te(P),l(P.o,A[P.kit].S.trash?A[P.kit].S.trash.position.clone().add(new u(0,.6,0)):P.o.position,.35,()=>P.o.parent&&P.o.parent.remove(P.o)),s(x.burnMsg||"\u71D2\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(x.flip&&!P.flipped&&C>=x.flip[0]&&C<x.ready[0]){P.flipped=!0,r(.3,ue=>{P.o.rotation.x=ue*Math.PI}),a("\u7FFB\u9762\uFF01",P.o.position.clone().add(new u(0,.6,0)),"ok");return}if(C<x.ready[0])return c(P.o),s(x.rawMsg||"\u9084\u6C92\u597D\uFF0C\u518D\u7B49\u4E00\u4E0B");if(x.guard&&!x.guard())return c(P.o),s("\u76DB\u76E4\u4E0A\u5DF2\u7D93\u6709\u5225\u7684\u6771\u897F\u4E86\uFF0C\u5148\u8655\u7406\u5B83");let y=x.perfect?C>=x.perfect[0]&&C<=x.perfect[1]?2:1:C>=x.ready[0]+(x.ready[1]-x.ready[0])*.1&&C<=x.ready[0]+(x.ready[1]-x.ready[0])*.65?2:1;x.flip&&!P.flipped&&(y=Math.max(0,y-1)),te(P),P.o.rotation.x=0,P.done(P,y)}function Ae(P){k.slice().forEach(x=>{x.t+=P;let C=x.cfg,y=x.t;if(x.burnt)return;let ue=C.ready[0],oe=C.ready[1];le(x.o,C.noTint?1:y<ue?y/ue:y<=oe?1:1+Math.min(1,(y-oe)/3)),C.flip&&!x.flipped&&y>=C.flip[0]&&x.flag<1&&(x.flag=1,a("\u7FFB\u9762\uFF01",x.o.position.clone().add(new u(0,.7,0)),"ok")),y>=ue&&x.flag<2&&(x.flag=2,a(C.readyMsg||"\u597D\u4E86\uFF01",x.o.position.clone().add(new u(0,.7,0)),"ok")),x.flag>=2&&x.o.scale.setScalar(1+Math.sin(y*6)*.025),y>oe&&oe<900&&(x.burnt=!0,le(x.o,2),x.o.scale.setScalar(1),s(C.burnMsg||"\u71D2\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389"))})}function F(P,x,C,y){let ue=C.q==null?1:C.q;C.q=ue,x.userData={},A[y].g.add(x);let oe=Li[P].sc||1;C.sc=oe;let ae=new u;x.getWorldPosition(ae),i.toCase(x,P,C)||N.push({o:x,kind:P,extra:C,kit:y}),he(P)}function he(){i.G.kmade=(i.G.kmade||0)+1}function se(P){if(!N.length||(X-=P,X>0))return;X=1.2;let x=N[0];i.freeCase()<0||(N.shift(),i.toCase(x.o,x.kind,x.extra))}let Me=(...P)=>Math.max(0,Math.min(2,Math.round(P.reduce((x,C)=>x+C,0)/P.length))),ve=P=>A[P].trayPos.clone();function Ce(){let P=Ct("steam"),x="steam";P.trayPos=new u(-2.3,t+.1,D);let C=[-3.8,-2.85,-1.9,-.95,0,.95];Te(x,"rice",C[0],v,y=>ee(y,14273461,16512748),"\u7C73\u7C89\u7CF0"),Te(x,"flour",C[1],v,y=>ee(y,14273461,15785136),"\u5C0F\u9EA5\u9EB5\u5718"),Te(x,"anko",C[2],v,y=>ee(y,3090986,5908002),"\u7D05\u8C46\u9921"),Te(x,"leaf",C[3],v,y=>{for(let ue=0;ue<4;ue++){let oe=O(.3,5212730,1.3,.1,.8);L(oe,0,.06+ue*.05),oe.rotation.y=ue*.5,y.add(oe)}},"\u67CF\u8449"),Te(x,"chestnut",C[4],v,y=>Rt(y,14460994),"\u6817\u5B50"),Te(x,"teapow",C[5],v,y=>pe(y,4025146,13149007),"\u62B9\u8336\u7C89"),Te(x,"prep",-2.3,D,xe,"\u4F5C\u696D\u53F0");for(let y=0;y<2;y++)Te(x,"steamer",.9+y*1.7,D,it,y?"":"\u84B8\u7C60",y);Te(x,"trash",3.9,D,Ge,"\u4E1F\u6389")}function $e(P,x){let C="steam",y=W(C),ue=oe=>y.parts.indexOf(oe)>=0;switch(P){case"rice":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E1F\u6389");y.dish="kashiwa",y.parts=["rice"],Bt(C,16512748);break;case"flour":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E1F\u6389");y.dish="kurimanju",y.parts=["flour"],Bt(C,15785136);break;case"teapow":if(y.dish!=="kurimanju"||y.n>0||y.tea)return Ye(x,"\u62B9\u8336\u7C89\u8981\u5728\u63C9\u9EB5\u4E4B\u524D\uFF0C\u52A0\u9032\u5C0F\u9EA5\u9EB5\u5718");y.tea=!0,at(C).children.forEach(oe=>oe.material.color.set(9675610)),a("\u62B9\u8336\u7C89\u62CC\u9032\u9EB5\u5718",je(C),"ok");break;case"anko":if(y.dish==="kashiwa"&&y.parts.length===1)y.parts.push("anko"),Bt(C,5908002,.1);else if(y.dish==="kurimanju"&&y.n>=3&&!ue("anko"))y.parts.push("anko"),Bt(C,5908002,.1);else return Ye(x,y.dish==="kurimanju"?"\u9EB5\u5718\u5148\u63C9\u597D\uFF08\u9EDE\u4F5C\u696D\u53F0 3 \u4E0B\uFF09":y.dish?"\u7D05\u8C46\u9921\u5DF2\u7D93\u653E\u4E86":"\u5148\u653E\u7C73\u7C89\u7CF0\u6216\u5C0F\u9EA5\u9EB5\u5718");break;case"prep":if(y.dish==="kashiwa"&&y.parts.length===2&&y.stage===0)y.stage=1,a("\u6298\u8D77\u4F86\uFF01",je(C),"ok"),o(at(C));else if(y.dish==="kurimanju"&&y.parts.length&&y.n<3)y.n++,a(["\u63C9\uFF01","\u518D\u63C9\uFF01","\u63C9\u597D\u4E86\uFF01"][y.n-1],je(C),"ok"),o(at(C));else return s(y.dish==="kashiwa"?y.parts.length<2?"\u5148\u653E\u7D05\u8C46\u9921":y.stage?"\u63A5\u8457\u9EDE\u67CF\u8449\u5305\u8D77\u4F86":"":y.dish==="kurimanju"?"\u9EB5\u5718\u63C9\u597D\u4E86\uFF0C\u653E\u7D05\u8C46\u9921\uFF08\u9084\u53EF\u4EE5\u52A0\u6817\u5B50\uFF09":"\u5148\u653E\u7C73\u7C89\u7CF0\u6216\u5C0F\u9EA5\u9EB5\u5718");break;case"leaf":if(y.dish==="kashiwa"&&y.stage===1)y.stage=2,Bt(C,5212730,.16),a("\u5305\u4E0A\u67CF\u8449",je(C),"ok");else return Ye(x,y.dish==="kashiwa"?"\u5148\u653E\u7D05\u8C46\u9921\u3001\u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86":"\u67CF\u8449\u662F\u5305\u67CF\u9905\u7528\u7684");break;case"chestnut":if(y.dish==="kurimanju"&&ue("anko")&&!y.tea&&!ue("chestnut"))y.parts.push("chestnut"),Bt(C,14460994,.08);else return Ye(x,y.tea?"\u8336\u9945\u982D\u4E0D\u52A0\u6817\u5B50":"\u5148\u628A\u9EB5\u5718\u63C9\u597D\u3001\u5305\u7D05\u8C46\u9921");break;case"steamer":{if(y.dish==="kashiwa"&&y.stage===2){let oe=[0,1].find(re=>!k.some(_e=>_e.key==="steamer"&&_e.i===re));if(oe==null)return Ye(x,"\u84B8\u7C60\u6EFF\u4E86");Nt(C);let ae=ge("kashiwa");ae.scale.setScalar(.9),Se(C,ae,Oe(C,"steamer",oe).add(new u(0,.52,0)),{ready:[6,13],rawMsg:"\u9084\u5728\u84B8\uFF0C\u7B49\u5B83\u8B8A\u5F97\u900F\u4EAE",burnMsg:"\u84B8\u904E\u982D\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u84B8\u597D\u4E86\uFF01",noTint:!0},(re,_e)=>{F("kashiwa",re.o,{q:_e},C)},"steamer",oe)}else if(y.dish==="kurimanju"&&ue("anko")){let oe=y.tea?"tea":ue("chestnut")?"chestnut":"plain";Nt(C),I({title:"\u{1F321}\uFE0F \u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF0C\u628A\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D",band:[.4,.62],need:6,rise:.5,fall:.25,onDone:ae=>{let re=ge("kurimanju",{v:oe==="tea"?"tea":"c"});re.position.copy(ve(C)),F("kurimanju",re,{q:ae,title:oe==="tea"?"\u8336\u9945\u982D":oe==="chestnut"?"\u6817\u5B50\u9945\u982D":"\u9945\u982D"},C)}})}else return Ye(x,"\u5148\u628A\u6771\u897F\u6E96\u5099\u597D\u518D\u653E\u84B8\u7C60");break}case"trash":return be(C,x)}}let je=P=>A[P].trayPos.clone().add(new u(0,.6,0));function be(P,x){let C=A[P].tr;if(!C||!C.dish)return s("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");Nt(P),s("\u4E1F\u6389\u4E86")}function Fe(){let P=Ct("yaki"),x="yaki";P.trayPos=new u(.7,t+.1,v),Te(x,"batter",-4.25,v,C=>ee(C,9067066,14131290),"\u9285\u947C\u71D2\u9EB5\u7CCA"),Te(x,"anko",-3.3,v,C=>ee(C,3090986,5908002),"\u7D05\u8C46\u9921"),Te(x,"shell",-2.35,v,dt,"\u6700\u4E2D\u76AE"),Te(x,"tbatter",-1.4,v,C=>ee(C,9067066,15251560),"\u9BDB\u9B5A\u71D2\u9EB5\u7CCA"),Te(x,"tanko",-.45,v,C=>ee(C,3090986,8010282),"\u9BDB\u9B5A\u71D2\u9921"),Te(x,"plate",.7,v,C=>{C.add(L(V(.5,.5,.04,16644851,28),0,.02))},"\u76DB\u76E4");for(let C=0;C<3;C++)Te(x,"pan",-3.9+C*.85,D,Ne,C?"":"\u9285\u677F",C);for(let C=0;C<2;C++)Te(x,"toaster",-1.05+C*1,D,nt,C?"":"\u70E4\u76AE\u53F0",C);Te(x,"fmold",1.25,D,C=>ze(C,!1),"\u9BDB\u9B5A\u6A21",0),Te(x,"fmold",2.15,D,C=>ze(C,!1),"",1),Te(x,"rmold",3.05,D,C=>ze(C,!0),"\u4ECA\u5DDD\u6A21",0),Te(x,"trash",3.98,D,Ge,"\u4E1F\u6389"),P.molds=[{key:"fmold",i:0,stage:0,v:"fish"},{key:"fmold",i:1,stage:0,v:"fish"},{key:"rmold",i:0,stage:0,v:"imagawa"}],P.pl={kind:null,q:[],anko:!1},P.sel=null}let ot=()=>Oe("yaki","plate").add(new u(0,.45,0));function ke(){let P=A.yaki,x=at("yaki");x.position.copy(Oe("yaki","plate")).add(new u(0,.05,0)),x.children.slice().forEach(y=>x.remove(y));let C=P.pl.q.length;for(let y=0;y<C;y++){let ue=P.pl.kind==="monaka"?O(.26,15123852,1.1,.35,.8):O(.28,13206847,1,.4,1);L(ue,0,.1+y*.15+(P.pl.anko&&y?.06:0),0),x.add(ue)}if(P.pl.anko){let y=O(.22,5908002,1,.3,1);L(y,0,.17+(C>1?0:.12),0),x.add(y)}}function ft(P,x){let C="yaki",y=A[C],ue=y.pl,oe=x&&x.userData.i;switch(P){case"batter":{let ae=[0,1,2].find(De=>!k.some(Ze=>Ze.key==="pan"&&Ze.i===De));if(ae==null)return Ye(x,"\u9285\u677F\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");let re=new kt,_e=O(.3,12614198,1,.3,1);re.add(_e),re.scale.setScalar(.95),Se(C,re,Oe(C,"pan",ae).add(new u(0,.12,0)),{guard:()=>!ue.kind||ue.kind==="dorayaki"&&ue.q.length<2,ready:[6.5,10.5],flip:[3,5.5],rawMsg:"\u9084\u5728\u70E4\uFF0C\u770B\u5230\u5192\u6CE1\u5C31\u7FFB\u9762",burnMsg:"\u9B06\u9905\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u70E4\u597D\u4E86\uFF01"},(De,Ze)=>{if(De.o.parent.remove(De.o),ue.kind&&ue.kind!=="dorayaki"){s("\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u9B06\u9905\u5148\u653E\u4E00\u65C1");return}ue.kind="dorayaki",ue.q.push(Ze),ke(),a("\u653E\u4E0A\u76DB\u76E4",ot(),"ok")},"pan",ae);break}case"shell":{let ae=[0,1].find(_e=>!k.some(De=>De.key==="toaster"&&De.i===_e));if(ae==null)return Ye(x,"\u70E4\u76AE\u53F0\u6EFF\u4E86");let re=new kt;re.add(L(O(.26,15123852,1.1,.35,.8),0,.08)),re.add(L(O(.26,15123852,1.1,.35,.8),0,.2)),Se(C,re,Oe(C,"toaster",ae).add(new u(0,.2,0)),{guard:()=>!ue.kind,ready:[3,7.5],rawMsg:"\u76AE\u9084\u6C92\u70E4\u8106",burnMsg:"\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u70E4\u597D\u4E86\uFF01"},(_e,De)=>{if(_e.o.parent.remove(_e.o),ue.kind&&ue.kind!=="monaka"){s("\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u5148\u653E\u4E00\u65C1");return}ue.kind="monaka",ue.q=[De],ke(),a("\u653E\u4E0A\u76DB\u76E4",ot(),"ok")},"toaster",ae);break}case"anko":{if(!ue.kind||ue.anko)return Ye(x,ue.anko?"\u9921\u5DF2\u7D93\u653E\u4E86":"\u5148\u70E4\u597D\u9B06\u9905\u6216\u6700\u4E2D\u76AE\u653E\u4E0A\u76DB\u76E4");ue.anko=!0,ke(),a("\u586B\u4E0A\u7D05\u8C46\u9921",ot(),"ok");break}case"plate":{if(!ue.kind)return s("\u76DB\u76E4\u662F\u7A7A\u7684\uFF1A\u5148\u70E4\u9B06\u9905\u6216\u6700\u4E2D\u76AE");if(!ue.anko)return Ye(x,"\u9084\u6C92\u586B\u9921\uFF0C\u9EDE\u7D05\u8C46\u9921");if(ue.kind==="dorayaki"&&ue.q.length<2)return Ye(x,"\u9285\u947C\u71D2\u8981\u5169\u7247\u9B06\u9905\uFF0C\u518D\u70E4\u4E00\u7247");let ae=ue.kind,re=Me(...ue.q);ue.kind=null,ue.q=[],ue.anko=!1;let _e=at(C);_e.children.slice().forEach(Ze=>_e.remove(Ze));let De=ge(ae);De.position.copy(Oe(C,"plate")).add(new u(0,.05,0)),F(ae,De,{q:re},C);break}case"tbatter":case"tanko":{let ae=P==="tbatter"?[0,2]:[1],re=y.molds.filter(Ze=>ae.indexOf(Ze.stage)>=0);if(!re.length)return Ye(x,P==="tbatter"?"\u70E4\u6A21\u90FD\u6EFF\u4E86\uFF0C\u6216\u5148\u586B\u9921":"\u5148\u5728\u70E4\u6A21\u88E1\u5012\u4E00\u5C64\u9EB5\u7CCA");let _e=y.sel&&re.indexOf(y.sel)>=0?y.sel:null;_e||(_e=P==="tbatter"&&re.find(Ze=>Ze.stage===2)||re[0]),_e.stage++,_e.blob&&_e.blob.parent&&_e.blob.parent.remove(_e.blob);let De=Oe(C,_e.key,_e.i);if(_e.stage===1||_e.stage===2){let Ze=_e.v==="imagawa"?O(.2,_e.stage===1?15251560:8010282,1,.2,1):O(.26,_e.stage===1?15251560:8010282,1.2,.2,.5);L(Ze,De.x,De.y+.17,De.z),y.g.add(Ze),_e.blob=Ze,o(Ze)}else{let Ze=ge("taiyaki",{v:_e.v});Ze.scale.setScalar(.8),_e.cook=!0,y.sel=null,Se(C,Ze,De.clone().add(new u(0,.2,0)),{ready:[8.5,13.5],flip:[4.5,7.5],rawMsg:"\u9084\u6C92\u70E4\u719F\uFF0C\u7B49\u7FFB\u9762\u7684\u6642\u6A5F",burnMsg:"\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u70E4\u597D\u4E86\uFF01"},(w,B)=>{_e.stage=0,_e.cook=!1,F("taiyaki",w.o,{q:B,title:_e.v==="imagawa"?"\u4ECA\u5DDD\u71D2":"\u9BDB\u9B5A\u71D2",v:_e.v},C)},_e.key,_e.i),k[k.length-1].mold=_e}break}case"fmold":case"rmold":{let ae=y.molds.find(re=>re.key===P&&re.i===(oe||0));ae&&!ae.cook&&(y.sel=ae,s(ae.v==="imagawa"?"\u9078\u4E86\u4ECA\u5DDD\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA":"\u9078\u4E86\u9BDB\u9B5A\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA"));break}case"trash":{if(ue.kind)return ue.kind=null,ue.q=[],ue.anko=!1,at(C).children.slice().forEach(re=>at(C).remove(re)),s("\u4E1F\u6389\u4E86");let ae=y.molds.find(re=>re.stage>0&&!re.cook);if(ae)return ae.stage=0,ae.blob&&ae.blob.parent&&ae.blob.parent.remove(ae.blob),s("\u5012\u6389\u4E86");s("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break}}}function Ut(){let P=Ct("oven"),x="oven";P.trayPos=new u(-1.2,t+.1,D),Te(x,"egg",-3.6,v,C=>ee(C,14273461,16178298),"\u86CB\u7CD5\u9EB5\u7CCA"),Te(x,"pmix",-2.45,v,C=>ee(C,14273461,16245664),"\u5E03\u4E01\u6DB2"),Te(x,"caramel",-1.3,v,C=>st(C,4209206,9062932),"\u7126\u7CD6"),Te(x,"cherry",-.15,v,C=>Rt(C,14164778,4),"\u6AFB\u6843"),Te(x,"oven",1.9,v,de,"\u70E4\u7BB1"),Te(x,"prep",-1.2,D,xe,"\u4F5C\u696D\u53F0"),Te(x,"knife",.7,D,we,"\u5200\u5B50"),Te(x,"torch",2.1,D,St,"\u5674\u69CD"),Te(x,"trash",3.6,D,Ge,"\u4E1F\u6389")}function Cn(P,x){let C="oven",y=W(C);switch(P){case"egg":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");y.dish="castella",y.parts=["egg"],at(C).add(L($(.9,.16,.5,16178298),0,.08)),o(at(C)),a("\u5012\u9032\u6728\u6846",je(C),"ok");break;case"pmix":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");y.dish="pudding",y.parts=["mix"],at(C).add(L(V(.26,.2,.28,16245664),0,.14)),o(at(C)),a("\u5012\u9032\u5E03\u4E01\u676F",je(C),"ok");break;case"oven":{if(!y.dish)return Ye(x,"\u5148\u5012\u9EB5\u7CCA\u6216\u5E03\u4E01\u6DB2");if(y.stage>0)return Ye(x,"\u5DF2\u7D93\u70E4\u904E\u4E86");let ue=y.dish==="castella";I({title:ue?"\u{1F321}\uFE0F \u70E4\u7BB1\u63A7\u6EAB\uFF1A\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D\uFF0C\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5":"\u{1F321}\uFE0F \u9694\u6C34\u52A0\u71B1\uFF1A\u6EAB\u5EA6\u8981\u7A69\uFF0C\u5E03\u4E01\u624D\u4E0D\u6703\u6709\u8702\u7AA9",band:ue?[.5,.7]:[.32,.5],need:ue?7:6,rise:.45,fall:.22,onDone:oe=>{y.stage=1,y.q1=oe,at(C).children.forEach(ae=>ae.material&&ae.material.color&&ae.material.color.lerp(new et(ue?14262842:15912814),.5)),a(ue?"\u70E4\u597D\u4E86\uFF01\u63A5\u8457\u7528\u5200\u5B50\u5207":"\u70E4\u597D\u4E86\uFF01\u6DCB\u7126\u7CD6\u518D\u7099\u71D2",je(C),"ok")}});break}case"knife":if(y.dish!=="castella"||y.stage!==1)return Ye(x,y.dish==="castella"?"\u9084\u6C92\u70E4\uFF0C\u5148\u9032\u70E4\u7BB1":"\u5200\u5B50\u662F\u5207\u5361\u65AF\u7279\u62C9\u7684");M({title:"\u{1F52A} \u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D\uFF08\u5207 3 \u5200\uFF0C\u5206\u6210 4 \u7247\uFF09",n:4,onDone:(ue,oe)=>{let ae=Me(y.q1,ue);Nt(C);let re=ge("castella",{w:oe});re.position.copy(ve(C)),F("castella",re,{q:ae},C)}});break;case"caramel":if(y.dish!=="pudding"||y.stage!==1||y.car)return Ye(x,y.car?"\u7126\u7CD6\u5DF2\u7D93\u6DCB\u4E86":y.dish==="pudding"?"\u5E03\u4E01\u5148\u70E4\u597D":"\u7126\u7CD6\u662F\u6DCB\u5E03\u4E01\u7528\u7684");y.car=!0,at(C).add(L(O(.27,8206868,1,.22,1),0,.3)),o(at(C)),a("\u6DCB\u4E0A\u7126\u7CD6",je(C),"ok");break;case"cherry":if(y.dish!=="pudding"||y.stage!==1||y.cherry)return Ye(x,y.cherry?"\u6AFB\u6843\u653E\u4E86":"\u6AFB\u6843\u662F\u88DD\u98FE\u5E03\u4E01\u7528\u7684");y.cherry=!0,at(C).add(L(O(.07,14164778),0,.42)),a("\u{1F352}",je(C),"ok");break;case"torch":if(y.dish!=="pudding"||!y.car)return Ye(x,y.dish==="pudding"?"\u5148\u6DCB\u7126\u7CD6":"\u5674\u69CD\u662F\u7099\u71D2\u5E03\u4E01\u7126\u7CD6\u7528\u7684");We({title:"\u{1F525} \u6309\u4F4F\u5674\u69CD\u7099\u71D2\u7126\u7CD6\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u71D2\u904E\u982D\u6703\u82E6\uFF09",mode:"hold",zone:[.55,.82],speed:.4,btn:"\u{1F525} \u6309\u4F4F\u7099\u71D2",onDone:ue=>{let oe=Me(y.q1,ue,ue),ae=y.cherry;Nt(C);let re=ge("pudding",{torch:!0,cherry:ae});re.position.copy(ve(C)),F("pudding",re,{q:oe},C)}});break;case"trash":return be(C,x)}}function ai(){let P=Ct("cold"),x="cold";P.trayPos=new u(-2.7,t+.1,D);let C=[-4.4,-3.52,-2.64,-1.76,-.88,0,.88,1.76,2.64,3.52];Te(x,"agar",C[0],v,y=>Rt(y,14543312,5),"\u5BD2\u5929"),Te(x,"an",C[1],v,y=>ee(y,3090986,5908002),"\u7D05\u8C46\u9921"),Te(x,"matcha",C[2],v,y=>pe(y,4025146,13149007),"\u62B9\u8336\u7C89"),Te(x,"warabip",C[3],v,y=>ee(y,14273461,15327171),"\u8568\u7C89"),Te(x,"kinako",C[4],v,y=>ee(y,14273461,13739355),"\u9EC3\u8C46\u7C89"),Te(x,"beans",C[5],v,y=>ee(y,14273461,9058874),"\u871C\u8C46"),Te(x,"fruit",C[6],v,y=>Rt(y,16751162,5),"\u6C34\u679C"),Te(x,"ice",C[7],v,y=>{y.add(L(V(.3,.26,.3,13625070),0,.15)),y.add(L(O(.24,16773848,1,.6,1),0,.33))},"\u51B0\u6DC7\u6DCB"),Te(x,"syrup",C[8],v,y=>st(y,4209206,3809296),"\u9ED1\u871C"),Te(x,"shells",C[9],v,dt,"\u6700\u4E2D\u76AE"),Te(x,"mould",-3.9,D,wt,"\u7F8A\u7FB9\u6A21"),Te(x,"prep",-2.7,D,xe,"\u4F5C\u696D\u53F0"),Te(x,"pot",-1.3,D,y=>st(y,4209206,15327171),"\u8568\u9905\u934B"),Te(x,"glass",0,D,tt,"\u73BB\u7483\u76C5"),Te(x,"knife",1.3,D,we,"\u5200\u5B50"),Te(x,"plate",2.6,D,y=>y.add(L(V(.45,.45,.04,16644851,28),0,.02)),"\u5B8C\u6210"),Te(x,"trash",3.9,D,Ge,"\u4E1F\u6389")}function Di(P,x){let C="cold",y=W(C),ue=ae=>y.parts.indexOf(ae)>=0,oe=(ae,re,_e)=>{y.parts.push(ae),Bt(C,re,_e)};switch(P){case"agar":if(y.dish==="anmitsu"){if(ue("agar"))return Ye(x,"\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86");y.parts.push("agar"),at(C).add(L($(.12,.12,.12,14543312),.1*y.parts.length-.3,.12)),o(at(C));break}if(!y.dish){y.dish="yokan",y.parts=["agar"],Bt(C,14543312);break}return Ye(x,"\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86\u6216\u4F5C\u696D\u53F0\u6709\u5225\u7684\u6771\u897F");case"matcha":if(y.dish==="yokan"&&y.parts.length===1&&!y.tea){y.tea=!0,at(C).children.forEach(ae=>ae.material.color.set(9416278)),a("\u62B9\u8336\u7F8A\u7FB9\uFF01",je(C),"ok");break}if(y.dish==="icemonaka"){y.flavor="matcha",a("\u62B9\u8336\u51B0\u6DC7\u6DCB",je(C),"ok");break}return Ye(x,"\u62B9\u8336\u7C89\u53EF\u4EE5\u52A0\u9032\u6C34\u7F8A\u7FB9\uFF08\u5BD2\u5929\u4E4B\u5F8C\uFF09\u6216\u51B0\u6DC7\u6DCB\u6700\u4E2D");case"an":if(y.dish==="yokan"&&y.parts.length===1){oe("an",5908002,.1);break}if(y.dish==="anmitsu"){if(ue("an"))return Ye(x,"\u9921\u5DF2\u7D93\u653E\u4E86");y.parts.push("an"),at(C).add(L(O(.1,5908002,1,.8,1),.1,.2)),o(at(C));break}if(y.dish==="icemonaka"){if(ue("an"))return Ye(x,"\u9921\u5DF2\u7D93\u653E\u4E86");y.parts.push("an"),a("\u586B\u9921",je(C),"ok");break}return Ye(x,"\u5148\u653E\u5BD2\u5929\uFF08\u6C34\u7F8A\u7FB9\uFF09\u3001\u958B\u73BB\u7483\u76C5\uFF08\u9921\u871C\uFF09\u6216\u6700\u4E2D\u76AE");case"mould":if(y.dish!=="yokan"||y.parts.length<2||y.stage)return Ye(x,y.dish==="yokan"?"\u5148\u653E\u5BD2\u5929\u548C\u7D05\u8C46\u9921":"\u7F8A\u7FB9\u6A21\u662F\u505A\u6C34\u7F8A\u7FB9\u7528\u7684");if(k.some(ae=>ae.key==="mould"))return Ye(x,"\u6A21\u5177\u88E1\u9084\u6709\u7F8A\u7FB9\u5728\u51DD\u56FA");{let ae=y.tea?"matcha":"plain";Nt(C);let re=ge("yokan",{v:ae==="matcha"?"matcha":"p",w:[1]});re.scale.setScalar(.9),Se(C,re,Oe(C,"mould").add(new u(0,.12,0)),{ready:[7,12],perfect:[8,10],rawMsg:"\u9084\u6C92\u51DD\u56FA\uFF0C\u592A\u65E9\u53D6\u51FA\u6703\u6563\u6389",burnMsg:"\u653E\u592A\u4E45\uFF0C\u7F8A\u7FB9\u8B8A\u5F97\u592A\u786C\u4E86",readyMsg:"\u51DD\u56FA\u4E86\uFF01",noTint:!0},(_e,De)=>{_e.o.parent.remove(_e.o),M({title:"\u{1F52A} \u5207\u6210 4 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D",n:4,onDone:(Ze,w)=>{let B=ge("yokan",{v:ae==="matcha"?"matcha":"p",w});B.position.copy(ve(C)),F("yokan",B,{q:Me(De,Ze),title:ae==="matcha"?"\u62B9\u8336\u7F8A\u7FB9":"\u6C34\u7F8A\u7FB9"},C)}})},"mould",0)}break;case"warabip":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");y.dish="warabi",y.parts=["warabip"],Bt(C,15327171,.15),a("\u653E\u9032\u934B\u88E1",je(C),"ok");break;case"pot":if(y.dish!=="warabi"||y.stage)return Ye(x,y.dish==="warabi"?"\u5DF2\u7D93\u716E\u597D\u4E86":"\u5148\u653E\u8568\u7C89");I({title:"\u{1F944} \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\uFF1A\u6309\u4F4F\uFF1D\u652A\u62CC\uFF08\u964D\u6EAB\uFF09\uFF0C\u653E\u958B\uFF1D\u5347\u6EAB\uFF0C\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D",band:[.4,.62],need:6,invert:!0,rise:.5,fall:.3,t0:.5,btn:"\u{1F944} \u6309\u4F4F\u652A\u62CC",onDone:ae=>{y.stage=1,y.q1=ae,a("\u716E\u597D\u4E86\uFF01\u9EDE\u5200\u5B50\u5207\u584A",je(C),"ok")}});break;case"knife":if(y.dish!=="warabi"||y.stage!==1)return Ye(x,y.dish==="warabi"?"\u5148\u716E\u597D\u8568\u9905":"\u5200\u5B50\u662F\u5207\u8568\u9905\u7528\u7684");M({title:"\u{1F52A} \u5207\u6210 3 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D",n:3,onDone:ae=>{y.stage=2,y.q2=ae,a("\u63A5\u8457\u6CBE\u9EC3\u8C46\u7C89",je(C),"ok")}});break;case"kinako":if(y.dish!=="warabi"||y.stage!==2)return Ye(x,y.dish==="warabi"?"\u5148\u716E\u597D\u3001\u5207\u584A":"\u9EC3\u8C46\u7C89\u662F\u8568\u9905\u7528\u7684");K({title:"\u{1F963} \u9023\u9EDE\uFF01\u8B93\u6BCF\u4E00\u584A\u90FD\u6CBE\u6EFF\u9EC3\u8C46\u7C89",need:12,secs:4,onDone:(ae,re)=>{let _e=Me(y.q1,y.q2,ae,ae);Nt(C);let De=ge("warabi",{coat:re});De.position.copy(ve(C)),F("warabi",De,{q:_e},C)}});break;case"glass":if(!y.dish){y.dish="anmitsu",y.parts=[],a("\u73BB\u7483\u76C5\u6E96\u5099\u597D\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\u96A8\u4F60\u64FA",je(C),"ok");break}return y.dish==="anmitsu"?jn(x):Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");case"beans":case"fruit":case"ice":case"syrup":if(y.dish!=="anmitsu"){if(y.dish==="icemonaka"&&P==="ice"){if(ue("ice"))return Ye(x,"\u51B0\u6DC7\u6DCB\u653E\u4E86");y.parts.push("ice"),a("\u593E\u4E0A\u51B0\u6DC7\u6DCB",je(C),"ok");break}if(y.dish==="icemonaka"&&P==="fruit"){y.flavor="berry",a("\u8349\u8393\u51B0\u6DC7\u6DCB",je(C),"ok");break}return Ye(x,"\u5148\u9EDE\u300C\u73BB\u7483\u76C5\u300D\u958B\u59CB\u64FA\u9921\u871C")}if(ue(P))return Ye(x,"\u9019\u500B\u5DF2\u7D93\u653E\u4E86");y.parts.push(P);{let ae={beans:9058874,fruit:16751162,ice:16773848,syrup:3809296}[P],re=at(C),_e=re.children.length,De=O(P==="ice"?.14:.09,ae,1,P==="syrup"?.15:1,1);L(De,(_e%4-1.5)*.14,.2+(_e/4|0)*.14,.04),re.add(De),o(De)}break;case"shells":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");y.dish="icemonaka",y.parts=["shell"],at(C).add(L(O(.26,15123852,1.1,.35,.8),0,.08)),o(at(C)),a("\u6700\u4E2D\u76AE",je(C),"ok");break;case"plate":if(y.dish==="icemonaka"){if(!ue("ice"))return Ye(x,"\u5148\u593E\u51B0\u6DC7\u6DCB");let ae=y.flavor||"vanilla";Nt(C);let re=ge("icemonaka",{v:ae});re.position.copy(Oe(C,"plate")).add(new u(0,.05,0)),F("icemonaka",re,{q:ue("an")?2:1,title:"\u51B0\u6DC7\u6DCB\u6700\u4E2D"},C);return}return y.dish==="anmitsu"?jn(x):Ye(x,"\u4F5C\u696D\u53F0\u662F\u7A7A\u7684\u6216\u9084\u6C92\u505A\u5B8C");case"trash":return be(C,x)}}function jn(P){let x="cold",C=W(x),y=C.parts.slice(),ue=De=>y.indexOf(De)>=0;if(!ue("agar")||!ue("beans")||y.length<3)return Ye(P,"\u81F3\u5C11\u8981\u6709\u5BD2\u5929\u3001\u871C\u8C46\uFF0C\u518D\u52A0\u4E00\u7A2E\u5225\u7684");let oe=ue("an")&&ue("fruit"),ae=y.length,re=ae>=6?2:ae>=4?1:0;Nt(x);let _e=ge("anmitsu",{parts:y});_e.position.copy(Oe(x,"glass")).add(new u(0,.05,0)),F("anmitsu",_e,{q:re,title:oe?"\u9921\u871C":"\u871C\u8C46",n:ae},x)}function Zi(){let P=Ct("candy"),x="candy";P.trayPos=new u(-1,t+.1,D),Te(x,"stick",-3.7,v,C=>{for(let y=0;y<6;y++)C.add(L(V(.012,.012,.5,15257498,5),(y-2.5)*.06,.25));C.add(L(new Ot(new It(.3,.3,.5,8),new _n({visible:!1})),0,.25))},"\u7AF9\u7C64"),Te(x,"banana",-2.6,v,C=>{for(let y=0;y<3;y++)C.add(L(O(.1,15913802,1,2.2,1),(y-1)*.14,.2+y%2*.04)).rotation.z=(y-1)*.5},"\u9999\u8549"),Te(x,"apple",-1.5,v,C=>Rt(C,14164778,4),"\u860B\u679C"),Te(x,"choco",-.4,v,C=>st(C,4209206,4860442),"\u5DE7\u514B\u529B"),Te(x,"syrup",.7,v,C=>st(C,4209206,14164778),"\u7CD6\u6F3F"),Te(x,"sprinkle",1.8,v,C=>ee(C,14273461,16740250,.3),"\u5F69\u7CD6"),Te(x,"prep",-1,D,xe,"\u4F5C\u696D\u53F0"),Te(x,"rackbase",2.3,D,Lt,"\u51B7\u537B\u67B6"),Te(x,"trash",4,D,Ge,"\u4E1F\u6389")}let Ji=[-.5,0,.5];function Sn(P,x){let C="candy",y=W(C),ue=oe=>y.parts.indexOf(oe)>=0;switch(P){case"stick":if(y.dish)return Ye(x,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");y.dish="candy",y.parts=["stick"],at(C).add(L(V(.015,.015,.8,15257498,6),0,.4)),o(at(C));break;case"banana":case"apple":if(y.dish!=="candy"||y.fruit)return Ye(x,y.fruit?"\u6C34\u679C\u5DF2\u7D93\u4E32\u597D\u4E86":"\u5148\u62FF\u7AF9\u7C64");y.fruit=P,y.parts.push(P);{let oe=P==="apple"?O(.2,14164778,1,.95,1):O(.12,15913802,1,2.2,1);L(oe,0,P==="apple"?.55:.52),at(C).add(oe),o(oe),y.fm=oe}break;case"choco":case"syrup":if(y.dish!=="candy"||!y.fruit||y.coat)return Ye(x,y.coat?"\u5DF2\u7D93\u88F9\u597D\u4E86":"\u5148\u628A\u6C34\u679C\u4E32\u5230\u7AF9\u7C64\u4E0A");We({title:"\u{1F36B} \u6309\u4F4F\u628A\u6C34\u679C\u6D78\u9032\u53BB\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u592A\u539A\u6703\u57AE\uFF09",mode:"hold",zone:[.5,.8],speed:.45,btn:"\u2B07\uFE0F \u6309\u4F4F\u6D78\u5165",onDone:oe=>{y.coat=P,y.cq=oe,y.parts.push(P),y.fm&&y.fm.material.color.set(P==="choco"?4860442:14164778),a(P==="choco"?"\u88F9\u597D\u5DE7\u514B\u529B":"\u88F9\u597D\u7CD6\u8863",je(C),"ok")}});break;case"sprinkle":if(y.dish!=="candy"||!y.coat||y.sp)return Ye(x,y.sp?"\u5F69\u7CD6\u6492\u904E\u4E86":"\u5148\u88F9\u7CD6");y.sp=!0,a("\u6492\u4E0A\u5F69\u7CD6",je(C),"ok");break;case"rackbase":{if(!y.dish||!y.coat)return Ye(x,y.dish?"\u5148\u88F9\u7CD6\u518D\u653E\u51B7\u537B\u67B6":"\u51B7\u537B\u67B6\uFF1A\u628A\u88F9\u597D\u7CD6\u7684\u6C34\u679C\u653E\u4E0A\u4F86");let oe=[0,1,2].find(B=>!k.some(J=>J.key==="rack"&&J.i===B));if(oe==null)return Ye(x,"\u51B7\u537B\u67B6\u6EFF\u4E86");let ae=y.fruit==="apple"?"apple":"banana",re=y.coat==="syrup"?"syrup":"choco",_e=y.sp,De=y.cq;Nt(C);let Ze=ge("chocobanana",{fruit:ae,coat:re,sprinkle:_e,coatQ:De});Ze.scale.setScalar(.55);let w=Oe(C,"rackbase").add(new u(Ji[oe]*1.2,.27,0));Se(C,Ze,w,{ready:[5,9999],perfect:[5,10],rawMsg:"\u7CD6\u8863\u9084\u9ECF\u624B\uFF0C\u518D\u653E\u4E00\u4E0B",readyMsg:"\u51DD\u56FA\u4E86\uFF01",noTint:!0},(B,J)=>{B.o.scale.setScalar(1);let Y=ae==="apple"?re==="syrup"?"\u860B\u679C\u7CD6":"\u5DE7\u514B\u529B\u860B\u679C":re==="choco"?"\u5DE7\u514B\u529B\u9999\u8549":"\u7CD6\u8863\u9999\u8549";F("chocobanana",B.o,{q:Me(J,De===0?0:De,J),title:Y},C)},"rack",oe);break}case"trash":return be(C,x)}}let bn={steam:Ce,yaki:Fe,oven:Ut,cold:ai,candy:Zi},Ni={steam:$e,yaki:ft,oven:Cn,cold:Di,candy:Sn};return{mk:ge,products:Wn,cur:()=>_,busy:()=>!!E,init(P){Pa.forEach(x=>{Wn.some(C=>C.kit===x.id&&P[C.k])&&bn[x.id]()})},kits:()=>Pa.filter(P=>A[P.id]),set(P){if(E)return s("\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52D5\u4F5C"),!1;if(P!=="main"&&!A[P])return!1;_=P;for(let x in A)A[x].g.visible=x===P;return i.mainVis(P==="main"),!0},pickObjs(){return _==="main"?[]:A[_].pick.slice()},tap(P,x){let C=P.match(/^([a-z]+)\.(.+)$/);if(!C)return;let y=C[1],ue=C[2];if(y===_){if(E)return s("\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52D5\u4F5C");if(ue==="cook"){let oe=x;for(;oe&&!oe.userData.ck;)oe=oe.parent;return oe&&ce(oe.userData.ck)}{let oe=x&&x.userData.i,ae=k.find(re=>re.kit===y&&re.key===ue&&(re.i==null?oe==null:re.i===oe));if(ae)return ce(ae)}Ni[y](ue,x)}},step(P){fe(P),Ae(P),se(P)},shelf:P=>Li[P]?Li[P].shelf:0,stale:P=>Li[P]?Li[P].stale:"",pos(P,x,C){return Oe(P,x,C)},hint(){if(E||_==="main"||!A[_])return null;let P=A[_].tr;return!P||!P.dish?null:{kashiwa:["\u{1F343} \u7C73\u7C89\u7CF0\u2192\u7D05\u8C46\u9921\u2192\u4F5C\u696D\u53F0\u6298\u2192\u67CF\u8449\u2192\u84B8\u7C60\uFF08\u84B8\u5230\u900F\u4EAE\u6642\u9EDE\u5B83\uFF09"],kurimanju:["\u{1F330} \u9EB5\u5718\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u4F5C\u696D\u53F0\u63C9 3 \u4E0B\u2192\u7D05\u8C46\u9921\u2192\uFF08\u6817\u5B50\uFF09\u2192\u84B8\u7C60\u63A7\u6EAB"],castella:["\u{1F9C8} \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 4 \u7247"],pudding:["\u{1F36E} \u70E4\u7BB1 \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2"],yokan:["\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u7D05\u8C46\u9921\u2192\u7F8A\u7FB9\u6A21\uFF0C\u7B49\u51DD\u56FA\u518D\u53D6\u51FA\u5207\u584A"],warabi:["\u{1FAE7} \u8568\u9905\u934B\u652A\u62CC \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9EC3\u8C46\u7C89"],anmitsu:["\u{1F368} \u73BB\u7483\u76C5\u81EA\u7531\u64FA\uFF1A\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206\uFF0C\u9EDE\u73BB\u7483\u76C5\u5B8C\u6210"],icemonaka:["\u{1F366} \u6700\u4E2D\u76AE\u2192\u51B0\u6DC7\u6DCB\u2192\uFF08\u9921\uFF09\u2192\u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF0C\u8D95\u5FEB\u4EA4\u7D66\u5BA2\u4EBA"],candy:["\u{1F34C} \u7AF9\u7C64\u2192\u9999\u8549\u6216\u860B\u679C\u2192\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\u2192\uFF08\u5F69\u7CD6\uFF09\u2192\u51B7\u537B\u67B6"]}[P.dish]||null},bookHTML(P,x){let C={kashiwa:"<b>\u67CF\u9905</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u7C73\u7C89\u7CF0 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86 \u2192 \u67CF\u8449\u5305\u8D77\u4F86 \u2192 \u653E\u9032\u84B8\u7C60\uFF0C\u84B8\u5230\u4EAE\u5149\u6642\u9EDE\u5B83\uFF08\u84B8\u592A\u4E45\u6703\u8B8A\u7CCA\uFF09",kurimanju:"<b>\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u5C0F\u9EA5\u9EB5\u5718\uFF08\u60F3\u505A\u8336\u9945\u982D\u5C31\u5148\u52A0\u62B9\u8336\u7C89\uFF09\u2192 \u4F5C\u696D\u53F0\u63C9 3 \u4E0B \u2192 \u7D05\u8C46\u9921 \u2192\uFF08\u6817\u5B50\uFF09\u2192 \u84B8\u7C60\uFF1A\u6309\u4F4F\u52A0\u71B1\uFF0C\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u5E36",monaka:"<b>\u6700\u4E2D</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE\u653E\u70E4\u76AE\u53F0\uFF0C\u70E4\u5230\u9165\u8106\u6642\u9EDE\u5B83 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u76DB\u76E4\u5B8C\u6210",dorayaki:"<b>\u9285\u947C\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u9EB5\u7CCA\u5012\u9285\u677F\uFF0C\u5192\u6CE1\u6642\u9EDE\u4E00\u4E0B\u7FFB\u9762\uFF0C\u70E4\u597D\u518D\u9EDE\u62FF\u8D77\uFF1B\u505A\u5169\u7247 \u2192 \u7D05\u8C46\u9921 \u2192 \u76DB\u76E4",taiyaki:"<b>\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u5148\u9EDE\u70E4\u6A21\u9078\u5F62\u72C0 \u2192 \u9EB5\u7CCA \u2192 \u9921 \u2192 \u9EB5\u7CCA\u84CB\u4E0A\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\u3001\u70E4\u597D\u518D\u9EDE\u5B83",castella:"<b>\u5361\u65AF\u7279\u62C9</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u86CB\u7CD5\u9EB5\u7CCA \u2192 \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 3 \u5200\uFF0C\u8D8A\u5E73\u5747\u8D8A\u9AD8\u5206",pudding:"<b>\u5FA9\u53E4\u786C\u5E03\u4E01</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u5E03\u4E01\u6DB2 \u2192 \u70E4\u7BB1\u9694\u6C34\u63A7\u6EAB \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2\uFF0C\u5728\u7DA0\u5340\u653E\u958B",yokan:"<b>\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192 \u7D05\u8C46\u9921 \u2192 \u5012\u9032\u7F8A\u7FB9\u6A21\uFF0C\u51DD\u56FA\u525B\u597D\u6642\u53D6\u51FA\uFF0C\u518D\u5207\u6210 4 \u584A",warabi:"<b>\u8568\u9905</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u8568\u7C89\u9032\u934B \u2192 \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\u9867\u706B\u5019 \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9023\u9EDE\u9EC3\u8C46\u7C89",anmitsu:"<b>\u9921\u871C\uFF0F\u871C\u8C46</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u9EDE\u73BB\u7483\u76C5\uFF0C\u518D\u81EA\u7531\u64FA\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF1B\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206",icemonaka:"<b>\u51B0\u6DC7\u6DCB\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE \u2192 \u51B0\u6DC7\u6DCB\uFF08\u62B9\u8336\u7C89\uFF1D\u62B9\u8336\u53E3\u5473\u3001\u6C34\u679C\uFF1D\u8349\u8393\u53E3\u5473\uFF09\u2192\uFF08\u7D05\u8C46\u9921\uFF09\u2192 \u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF1B\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316",chocobanana:"<b>\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6</b>\uFF08\u7CD6\u98F4\u5EDA\u623F\uFF09\uFF1A\u7AF9\u7C64 \u2192 \u9999\u8549\u6216\u860B\u679C \u2192 \u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF08\u6309\u4F4F\u6D78\u5165\uFF09\u2192\uFF08\u5F69\u7CD6\uFF09\u2192 \u653E\u51B7\u537B\u67B6\uFF0C\u4E0D\u9ECF\u624B\u6642\u9EDE\u5B83"};return Wn.filter(y=>P[y.k]).map(y=>x(C[y.k])).join("")},dbg:{K:A,cooks:k,pending:N,getBusy:()=>E,ui:{startGauge:We,startHeat:I,startCut:M,startRush:K}}}}var nc=["zh-Hant","zh-Hans","en","ja","ko","id"],Da="zh-Hant";function du(i){if(i&&nc.indexOf(i)>=0)return i;try{let t=localStorage.getItem("izakaya-lang");if(t&&nc.indexOf(t)>=0)return t}catch{}let e=(navigator.language||"").toLowerCase();return/^zh-(tw|hk|mo|hant)/.test(e)?"zh-Hant":e.startsWith("zh")?"zh-Hans":e.startsWith("ja")?"ja":e.startsWith("ko")?"ko":e.startsWith("id")||e.startsWith("ms")?"id":e.startsWith("en")?"en":"zh-Hant"}function Xe(i,...e){let t=i;if(Da!=="zh-Hant"){let n=hu[i];n&&n[Da]&&(t=n[Da])}return e.length?t.replace(/\{(\d)\}/g,(n,s)=>e[s]):t}var ic={sanshoku:120,mitarashi:140,daifuku:220,matcha:180},Hs={sanshoku:"\u4E09\u8272\u7CF0\u5B50",mitarashi:"\u91AC\u6CB9\u7CF0\u5B50",daifuku:"\u8349\u8393\u5927\u798F",matcha:"\u62B9\u8336",omakase:"\u96A8\u4FBF\u505A\uFF01",sozo:"\u5275\u4F5C\u548C\u83D3\u5B50",nazo:"\u795E\u79D8\u5927\u798F"};Wn.forEach(i=>{ic[i.k]=i.sell,Hs[i.k]=i.n});var Co=["sanshoku","mitarashi","daifuku","matcha"],Ia=150,fu="izakaya-wagashi3d-v1";function m0(){let i=null;try{i=JSON.parse(localStorage.getItem(fu))}catch{}return i=i&&typeof i=="object"?i:{},i.v=1,i.day=Math.max(1,i.day|0),i.wallet=Math.max(0,+i.wallet||0),i.up=Object.assign({case:0,grill:0,fresh:0,seat:0,sign:0,maneki:0},i.up||{}),i.own=i.own&&typeof i.own=="object"?i.own:{},i.off=i.off&&typeof i.off=="object"?i.off:{},i.tut=i.tut|0,i.mrf=i.mrf|0,i.staff=Object.assign({girl:0,boy:0},i.staff||{}),i.best=Object.assign({tower:0,money:0},i.best||{}),i.tot=Object.assign({served:0,made:0,falls:0},i.tot||{}),i}var sc=[{k:"case",e:"\u{1F5C4}\uFE0F",n:"\u5C55\u793A\u6AC3\u52A0\u5927",d:["\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C"],p:[2500]},{k:"grill",e:"\u{1F525}",n:"\u9577\u70AD\u706B",d:["\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32"],p:[1800]},{k:"fresh",e:"\u2744\uFE0F",n:"\u4FDD\u9BAE\u73BB\u7483\u6AC3",d:["\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC","\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577"],p:[1500,4e3]},{k:"seat",e:"\u{1FA91}",n:"\u7B49\u5019\u9577\u6905",d:["\u5BA2\u4EBA\u8010\u5FC3 +20%","\u5BA2\u4EBA\u8010\u5FC3 +40%"],p:[1200,3500]},{k:"sign",e:"\u{1F3EE}",n:"\u624B\u5BEB\u62DB\u724C",d:["\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%","\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%"],p:[3e3,7e3]}],ko=[{k:"girl",img:"staff-girl-2",n:"\u5C0F\u6625",role:"\u770B\u5E97",d:["\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA","\u624B\u8173\u66F4\u5FEB"],p:[3e3,6e3]},{k:"boy",img:"staff-boy-2",n:"\u963F\u8AA0",role:"\u8077\u4EBA",d:["\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B","\u505A\u5F97\u66F4\u5FEB"],p:[5e3,9e3]}],g0=3810326,La={pink:16165309,white:16512748,green:10471290};function _0(i,e){e=e||{},Da=du(e.lang),document.documentElement.lang=Da;{let h=document.querySelector(".cback");h&&(h.textContent=Xe("\u2190 \u56DE\u904A\u6232"));let b=document.getElementById("rot");b&&(b.textContent=Xe("\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411")),document.title=Xe("\u548C\u679C\u5B50\u5C4B")+"\uFF5C"+Xe("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B")}let t=e.root||document.body;{let h=document.querySelector(".cback");h&&(h.style.display="none")}let n=e.chars||{},s=Object.keys(n).filter(h=>n[h].ok&&n[h].walk),a=e.test?y0(7):Math.random,r=m0(),o=()=>{try{localStorage.setItem(fu,JSON.stringify(r))}catch{}},l=r.up,c={host(){try{return e.ingame&&parent!==window&&parent.wgWallet?parent.wgWallet:null}catch{return null}},get(){let h=this.host();return h?h.get():r.wallet},add(h){let b=this.host();b?b.add(h):(r.wallet=Math.max(0,r.wallet+h),o())}},f=[1,80/55,110/55][l.fresh],p=l.case?8:6,d=48*[1,1.2,1.4][l.seat],m=[55,80,110][l.fresh],S=[28,42,60][l.fresh],R=[1,1.15,1.3][l.sign],g=l.grill?3:2,u=new Eo({canvas:i,antialias:!0});u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.outputColorSpace=rn,u.shadowMap.enabled=!0,u.shadowMap.type=Ur;let v=new Ts;v.background=new et(15983560);let D=new pn(32,2,.1,60),A=(()=>{let h=new Uint8Array([90,170,255]),b=new As(h,3,1,va);return b.needsUpdate=!0,b.minFilter=b.magFilter=Zt,b})(),k=(h,b)=>new Ai(Object.assign({color:h,gradientMap:A},b||{})),N=new _n({color:g0,side:ln});function _(h,b){let T=new Ot(h.geometry,N);return T.scale.setScalar(b||1.07),T.raycast=()=>{},h.add(T),h}function E(h,b,T){let U=new Ot(h,b);return T!==!1&&(U.castShadow=!0,U.receiveShadow=!0),U}function X(h,b,T){let U=document.createElement("canvas");U.width=h,U.height=b,T(U.getContext("2d"),h,b);let q=new ra(U);return q.colorSpace=rn,q.anisotropy=4,q}let G=(h,b,T)=>X(512,128,(U,q,Q)=>{U.fillStyle=h,U.fillRect(0,0,q,Q);for(let H=0;H<(T||40);H++){U.strokeStyle=b,U.globalAlpha=.15+Math.random()*.25,U.lineWidth=1+Math.random()*3,U.beginPath();let me=Math.random()*Q;U.moveTo(0,me);for(let Le=0;Le<=8;Le++)U.lineTo(Le*q/8,me+Math.sin(Le+H)*4);U.stroke()}U.globalAlpha=1}),O=new Cs(16774112,10122328,1.25);v.add(O);let V=new ks(16771012,1.6);V.position.set(-4,9,6),V.castShadow=!0,V.shadow.mapSize.set(1024,1024),Object.assign(V.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:1,far:25}),V.shadow.bias=-.0015,v.add(V);let $=E(new on(30,12),new ji({map:G("#b98a5e","#6b4429",70)}));$.rotation.x=-Math.PI/2,$.position.set(0,0,-1),v.add($);let L=X(1024,512,(h,b,T)=>{h.fillStyle="#efe2c8",h.fillRect(0,0,b,T),h.fillStyle="#fbf4e6";for(let U=0;U<8;U++)for(let q=0;q<4;q++)h.fillRect(U*b/8+6,q*T/4+6,b/8-12,T/4-12);h.fillStyle="#7a4f2e",h.fillRect(0,T-70,b,70),h.fillRect(0,0,b,16)}),ie=E(new on(16,6),new ji({map:L}),!1);ie.position.set(0,3,-2.8),v.add(ie);let le=X(512,256,(h,b,T)=>{h.fillStyle="#3f4f86",h.fillRect(0,0,b,T),h.fillStyle="#2f3c6b";for(let U=1;U<4;U++)h.fillRect(U*b/4-3,40,6,T);h.fillStyle="#fff6e6",h.font='bold 96px "Hiragino Mincho ProN","Noto Serif TC",serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u548C \u83D3 \u5B50",b/2,T/2+6),h.beginPath(),h.arc(b/2,34,18,0,7),h.fill()}),ne=E(new on(3.6,.95),new ji({map:le,side:Xt}),!1);ne.position.set(0,3.42,-2.7),v.add(ne);let ge=E(new It(.05,.05,4,8),k(5978658));ge.rotation.z=Math.PI/2,ge.position.set(0,3.93,-2.68),v.add(ge);function ee(h){let b=new kt,T=_(E(new Yt(.36,20,14),k(15223356,{emissive:8002058,emissiveIntensity:.6})),1.05);T.scale.y=1.25,b.add(T);let U=E(new It(.2,.2,.08,14),k(2758672));U.position.y=.46,b.add(U);let q=U.clone();return q.position.y=-.46,b.add(q),b.position.set(h,3.4,-2.4),v.add(b),b}let pe=[ee(-4.9),ee(4.9)],xe=E(new an(3,.12,.5),k(8015662));xe.position.set(-4.6,2.5,-2.55),v.add(xe);for(let h=0;h<3;h++){let b=_(E(new It(.18,.22,.42,16),k([6258511,13216110,9062970][h])),1.06);b.position.set(-5.4+h*.6,2.77,-2.5),v.add(b)}let Ge=[-2.6,0,2.6],it=new kt;v.add(it);let de=E(new an(8.6,1,1.2),new Ai({map:G("#9b6a42","#5a3820"),gradientMap:A}));de.position.set(0,.5,-.45),it.add(de);let Ne=E(new an(8.4,.06,1.05),k(16248801));Ne.position.set(0,1.03,-.45),it.add(Ne);let ze=new Ot(new an(8.4,.75,1.05),new ha({color:13625842,transparent:!0,opacity:.1,shininess:120,depthWrite:!1}));ze.position.set(0,1.43,-.45),ze.raycast=()=>{},it.add(ze);let we=(p===8?[-3.6,-2.57,-1.54,-.51,.51,1.54,2.57,3.6]:[-3.45,-2.1,-.75,.75,2.1,3.45]).map((h,b)=>{let T=_(E(new It(p===8?.38:.42,p===8?.34:.38,.05,24),k(16644851)),1.04);return T.position.set(h,1.09,-.35),T.userData.act="case",T.userData.i=b,it.add(T),{plate:T,item:null}}),st=E(new an(10.2,.3,3.1),new Ai({map:G("#d9b07c","#9a6a3e",50),gradientMap:A}));st.position.set(0,.85,2.1),v.add(st);let Lt=1,tt=[];function St(h,b,T){return h.userData.act=b,Object.assign(h.userData,T||{}),tt.push(h),h}we.forEach(h=>tt.push(h.plate));let wt=[];function dt(h,b,T,U,q){let Q=X(256,64,(me,Le,ut)=>{me.fillStyle="#fff8ea",x0(me,4,4,Le-8,ut-8,18),me.fill(),me.lineWidth=5,me.strokeStyle="#3a2416",me.stroke(),me.fillStyle="#3a2416",me.font='bold 44px "Noto Sans TC",sans-serif',me.textAlign="center",me.textBaseline="middle";let Ht=Xe(h);me.font="bold "+Math.min(44,Math.floor(44*(Le-30)/Math.max(1,me.measureText(Ht).width)))+'px "Noto Sans TC",sans-serif',me.fillText(Ht,Le/2,ut/2+2)}),H=new Ot(new on(U||.8,(U||.8)/4),new _n({map:Q,transparent:!0}));return q?(H.rotation.x=-.35,H.position.set(b,Lt+.2,T),H.material.depthTest=!1,H.renderOrder=5):(wt.push(H),H.rotation.x=-1.05,H.position.set(b,Lt+.14,T)),H.raycast=()=>{},v.add(H),H}let Rt=1.32,Ct=2.64;function qt(h,b){let T=[];for(let q=0;q<=10;q++){let Q=q/10*Math.PI/2;T.push(new lt(Math.sin(Q)*(b||.34)+.02,-Math.cos(Q)*(b||.34)*.7))}let U=E(new Ei(T,28),k(h,{side:Xt}));return _(U,1.05)}function Te(h,b,T,U,q){let Q=new kt;return Q.position.set(b,Lt,T),U(Q),v.add(Q),St(Q,h),q&&(Q.userData.lbl=T>1.5?dt(q,b,T+.56,.86):dt(q,b,T+.42,.66,!0)),Q.userData.base=Q.position.clone(),Q}let Oe={};Oe.skewer=Te("skewer",-4.35,Rt,h=>{let b=_(E(new It(.2,.17,.4,16),k(7311194)),1.06);b.position.y=.2,h.add(b);for(let T=0;T<6;T++){let U=E(new It(.012,.012,.3,5),k(15257498));U.position.set((T%3-1)*.06,.4,(T/3|0)*.06-.03),U.rotation.z=(T-2.5)*.06,h.add(U)}},"\u7AF9\u7C64");for(let[h,b,T]of[["pink",-3.62,"\u7C89"],["white",-2.92,"\u767D"],["green",-2.22,"\u7DA0"]])Oe[h]=Te("dough",b,Rt,U=>{let q=qt(14273461,.33);q.position.y=.24,U.add(q);for(let Q=0;Q<5;Q++){let H=_(E(new Yt(.11,16,12),k(La[h])),1.08),me=Q*1.3;H.position.set(Math.cos(me)*.14*(Q?1:0),.2+(Q?0:.06),Math.sin(me)*.12*(Q?1:0)),H.scale.y=.85,U.add(H)}},T+"\u767D\u7389"),Oe[h].userData.c=h;Oe.skin=Te("skin",.3,Rt,h=>{for(let b=0;b<4;b++){let T=_(E(new It(.3,.3,.035,26),k(16645110)),1.05);T.position.y=.03+b*.045,T.rotation.y=b,h.add(T)}},"\u9905\u76AE"),Oe.anko=Te("anko",1.08,Rt,h=>{let b=qt(3090986,.32);b.position.y=.23,h.add(b);let T=E(new Yt(.27,20,12,0,Math.PI*2,0,Math.PI/2),k(5908002));T.scale.y=.4,T.position.y=.2,h.add(T)},"\u7D05\u8C46\u9921"),Oe.berry=Te("berry",1.86,Rt,h=>{let b=_(E(new It(.34,.28,.2,8),k(13214823)),1.05);b.position.y=.1,h.add(b);for(let T=0;T<5;T++){let U=at();U.position.set(Math.cos(T*1.3)*.15*(T?1:0),.28,Math.sin(T*1.3)*.12*(T?1:0)),U.rotation.z=(T-2)*.4,h.add(U)}},"\u8349\u8393"),Oe.tin=Te("tin",3.05,Rt,h=>{let b=_(E(new It(.2,.2,.44,18),k(4025146)),1.06);b.position.y=.22,h.add(b);let T=E(new It(.21,.21,.07,18),k(13149007));T.position.y=.47,h.add(T)},"\u62B9\u8336\u7C89"),Oe.kettle=Te("kettle",3.85,Rt,h=>{let b=_(E(new Yt(.3,20,14),k(4209206)),1.05);b.scale.y=.8,b.position.y=.26,h.add(b);let T=E(new It(.035,.06,.32,8),k(4209206));T.position.set(.32,.36,0),T.rotation.z=-.9,h.add(T);let U=E(new ca(.18,.025,6,16,Math.PI),k(9071162));U.position.y=.5,h.add(U)},"\u71B1\u6C34"),Oe.grill=Te("grill",-3.25,Ct,h=>{let b=_(E(new an(1.55,.32,.7),k(4867394)),1.03);b.position.y=.16,h.add(b);let T=E(new an(1.35,.04,.5),k(16742970,{emissive:16730640,emissiveIntensity:.9}),!1);T.position.y=.31,h.add(T),h.userData.coal=T;for(let U=0;U<7;U++){let q=E(new It(.012,.012,.62,4),k(2762278),!1);q.rotation.x=Math.PI/2,q.position.set(-.6+U*.2,.36,0),h.add(q)}},"\u70AD\u706B"),Oe.board=Te("board",-.95,Ct,h=>{let b=E(new an(1.9,.1,.95),new Ai({map:G("#f0d7a8","#c39b62",30),gradientMap:A}));b.position.y=.05,h.add(b),_(b,1.02)},"\u4F5C\u696D\u677F"),Oe.sauce=Te("sauce",.75,Ct,h=>{let b=qt(7027234,.3);b.position.y=.21,h.add(b);let T=E(new Vi(.28,24),k(12088366));T.rotation.x=-Math.PI/2,T.position.y=.17,h.add(T)},"\u91AC\u6C41"),Oe.tea=Te("tea",2.2,Ct,h=>{let b=E(new It(.55,.55,.02,30),k(9058874));b.position.y=.01,h.add(b)},"\u8336\u5E2D"),Oe.trash=Te("trash",3.5,Ct,h=>{let b=_(E(new It(.3,.25,.5,16,1,!0),k(9075306,{side:Xt})),1.05);b.position.y=.25,h.add(b)},"\u4E1F\u6389");function at(){let h=new kt,b=_(E(new Yt(.1,14,10),k(14823997)),1.08);b.scale.set(1,1.25,1),h.add(b);let T=b.geometry,U=T.attributes.position;for(let Q=0;Q<U.count;Q++){let H=U.getY(Q);H<0&&(U.setX(Q,U.getX(Q)*(1+H*4)),U.setZ(Q,U.getZ(Q)*(1+H*4)))}U.needsUpdate=!0,T.computeVertexNormals();let q=E(new Wi(.09,.06,6),k(5216828));return q.position.y=.13,q.rotation.x=Math.PI,h.add(q),h}function Bt(h){let b=_(E(new Yt(.15,20,14),k(La[h])),1.07);return b.scale.set(1,.92,1),b}function Nt(h){let b=new kt,T=E(new It(.018,.018,1.25,6),k(15257498));return T.rotation.z=Math.PI/2,T.position.x=.1,b.add(T),b.userData.balls=[],(h||[]).forEach((U,q)=>hn(b,U,q)),b}function hn(h,b,T){let U=Bt(b);return U.position.set(-.32+T*.3,0,0),h.add(U),h.userData.balls.push(U),We(U),U}function W(){let h=new kt,b=_(E(new Yt(.33,28,18),k(16644852)),1.05);b.scale.set(1,.72,1),b.position.y=.2,h.add(b);let T=at();T.position.set(.02,.43,.02),T.scale.setScalar(1.15),h.add(T);for(let U=0;U<9;U++){let q=E(new Yt(.018,5,4),k(16777215),!1),Q=U*.7;q.position.set(Math.cos(Q)*.22,.34+U%3*.02,Math.sin(Q)*.2),h.add(q)}return h}function Ye(){let h=new kt,b=qt(3099194,.36);b.position.y=.26,h.add(b);let T=E(new It(.15,.16,.06,18),k(3099194));T.position.y=.03,h.add(T);let U=E(new Vi(.33,28),k(10189392));U.rotation.x=-Math.PI/2,U.position.y=.2,U.visible=!1,h.add(U),h.userData.surf=U;let q=new kt;h.add(q),h.userData.foam=q;for(let Q=0;Q<26;Q++){let H=E(new Yt(.03+Q%3*.008,6,5),k(14281384),!1),me=Q*2.4,Le=Math.sqrt(Q/26)*.28;H.position.set(Math.cos(me)*Le,.21,Math.sin(me)*Le),H.scale.y=.5,H.visible=!1,q.add(H)}return h}function gt(){let h=new kt,b=_(E(new It(.045,.05,.45,10),k(14205066)),1.08);b.position.y=.42,h.add(b);let T=E(new It(.13,.05,.22,14,1,!0),k(15654064,{side:Xt}));return T.position.y=.1,h.add(T),h}let z={t:0,money:0,served:0,angry:0,over:!1,paused:!1,started:!1,board:null,grill:g===3?[null,null,null]:[null,null],tea:null,cust:[null,null,null],nextCust:2,combo:0,maxTower:0,falls:0,made:0,treats:0,kmade:0};window.__wg3=z,z._resize=()=>Io(),z._lblMinY=()=>Math.min(...wt.map(h=>new Bn().setFromObject(h).min.y)),z._lblN=()=>wt.length,z._sv=r,z._nslots=()=>we.length,z._end=()=>{z.t=Ia,z.cust.forEach(h=>{h&&(h.st="done")})},z._case=()=>we.filter(h=>h.item).map(h=>h.item.kind),z._clearCase=()=>we.forEach(h=>{h.item&&(v.remove(h.item.o),h.item=null)});let Re=[];function Tt(h,b,T){Re.push({t:0,dur:h,fn:b,done:T})}function We(h){let b=h.scale.clone();Tt(.22,T=>{let U=1+Math.sin(T*Math.PI)*.35;h.scale.set(b.x*U,b.y*(2-U)*1,b.z*U)},()=>h.scale.copy(b))}function Je(h,b,T,U,q){let Q=h.position.clone(),H=q==null?.8:q;Tt(T||.35,me=>{h.position.lerpVectors(Q,b,me),h.position.y+=Math.sin(me*Math.PI)*H},U)}function I(h){let b=h.position.clone();Tt(.3,T=>{h.position.x=b.x+Math.sin(T*30)*.06*(1-T)},()=>h.position.copy(b))}let M=cn("div","wg-hud",t);M.innerHTML='<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';let K=cn("div","wg-bubs",t),ye=cn("div","wg-fx",t),fe=cn("div","wg-hint",t),Ee=cn("div","wg-toast",t),Se=cn("div","wg-book",t);Se.style.display="none";let te=(h,...b)=>"<p>"+Xe(h,...b)+"</p>";Se.innerHTML=`<div class="card"><h3>\u{1F4D6} ${Xe("\u505A\u6CD5")}</h3>
    ${te("<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210")}
    ${te("<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210")}
    ${te("<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86")}
    ${te("<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1")}
    ${te("\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002")}
    ${te("<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002")}
    <div id="wgBookNew"></div>
    <button data-x="book">${Xe("\u77E5\u9053\u4E86")}</button></div>`;let ce=cn("div","wg-end",t);ce.style.display="none";let Ae=cn("div","wg-end",t);function F(){return`<div class="card"><h2>\u{1F361} ${Xe("\u548C\u679C\u5B50\u5C4B")}\u3000<small>${Xe("\u7B2C {0} \u5929",r.day)}</small></h2>
      ${te("\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002")}
      ${te("\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E")}
      ${te("\u5546\u5E97\u53EF\u4EE5\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\uFF0C\u6BCF\u7A2E\u65B0\u5546\u54C1\u90FD\u6703\u591A\u51FA\u4E00\u9593\u65B0\u5EDA\u623F\uFF08\u5DE6\u908A\u6309\u9215\u5207\u63DB\uFF09\uFF0C\u4E5F\u80FD\u81EA\u5DF1\u6C7A\u5B9A\u4E0A\u67B6\u6216\u4E0B\u67B6\uFF5E")}
      <button data-x="go">${Xe("\u958B\u5E97")}</button> <button data-x="shop" class="sub">\u{1F3EA} ${Xe("\u5546\u5E97")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Xe("\u505A\u6CD5")}</button> <button data-x="tut" class="sub">\u{1F393} ${Xe("\u65B0\u624B\u6559\u5B78")}</button> <a class="sub" href="../../index.html">${Xe("\u56DE\u904A\u6232")}</a></div>`}Ae.innerHTML=F();let he=cn("div","wg-end",t);he.style.display="none",he.style.zIndex=7,he.innerHTML=`<div class="card"><h2>\u23F8 ${Xe("\u66AB\u505C\u4E2D")}</h2><button data-x="resume">${Xe("\u7E7C\u7E8C")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Xe("\u505A\u6CD5")}</button> <a class="sub" href="../../index.html">${Xe("\u56DE\u904A\u6232")}</a></div>`;let se=cn("div","wg-end",t);se.style.display="none";let Me="menu",ve=!1;function Ce(){return Co.concat(Wn.map(h=>h.k)).map(h=>{let b=Li[h],T=!b,U=T||r.own[h],q=!!r.off[h],Q=b?Pa.find(Ht=>Ht.id===b.kit):null,H=Xe("\u552E\u50F9 \xA5{0}",ic[h]),me=T?Xe("\u4E3B\u5EDA\u623F")+"\u30FB"+H:Q.e+" "+Xe(Q.n)+"\u30FB"+H+"<br>"+Xe(b.d),Le=U?q?`<span class="offt">${Xe("\u4E0B\u67B6\u4E2D\uFF0C\u5BA2\u4EBA\u4E0D\u6703\u9EDE")}</span>`:`<span class="ont">${Xe("\u4E0A\u67B6\u4E2D")}</span>`:"",ut=U?`<button data-x="offt" data-k="${h}" class="${q?"":"sub"}">${Xe(q?"\u91CD\u65B0\u4E0A\u67B6":"\u66AB\u6642\u4E0B\u67B6")}</button>`:`<button data-x="buyp" data-k="${h}" ${c.get()<b.price?"disabled":""}>\xA5${b.price.toLocaleString()}</button>`;return`<div class="row"><div class="ic">${Ut[h]?`<img src="${Ut[h]}" alt="">`:"\u{1F361}"}</div><div class="tx"><b>${Xe(T?Hs[h]:b.full||b.n)}</b> ${Le}<br><small>${me}</small></div>${ut}</div>`}).join("")}function $e(){let h;return Me==="menu"?h=Ce():h=(Me==="up"?sc.map(T=>({k:T.k,e:T.e,n:Xe(T.n),d:T.d,p:T.p,lv:l[T.k],t:"up"})):ko.map(T=>({k:T.k,img:T.img,n:Xe("{0}\uFF08{1}\uFF09",Xe(T.n),Xe(T.role)),d:T.d,p:T.p,lv:r.staff[T.k],t:"st"}))).map(T=>{let U=T.lv>=T.p.length,q=U?0:T.p[T.lv];return`<div class="row"><div class="ic">${T.img?`<img src="../../img/${T.img}.webp" alt="">`:T.e}</div>
          <div class="tx"><b>${T.n}</b> <span class="lv">${"\u25CF".repeat(T.lv)}${"\u25CB".repeat(T.p.length-T.lv)}</span><br><small>${U?Xe("\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A"):(T.t==="st"&&T.lv?"\u2B06\uFE0F ":"")+Xe(T.d[T.lv])}</small></div>
          ${U?'<span class="max">MAX</span>':`<button data-x="buy" data-t="${T.t}" data-k="${T.k}" ${c.get()<q?"disabled":""}>\xA5${q.toLocaleString()}</button>`}</div>`}).join(""),`<div class="card shop"><h3>\u{1F3EA} ${Xe("\u5546\u5E97")} <span class="wal">\u{1F4B0} \xA5${c.get().toLocaleString()}</span></h3>
      <div class="tabs"><button data-x="stab" data-t="menu" class="${Me==="menu"?"on":""}">\u{1F361} ${Xe("\u83DC\u55AE")}</button><button data-x="stab" data-t="up" class="${Me==="up"?"on":""}">\u2B06\uFE0F ${Xe("\u5347\u7D1A")}</button><button data-x="stab" data-t="st" class="${Me==="st"?"on":""}">\u{1F64B} ${Xe("\u5E97\u54E1")}</button></div>
      <div class="list">${h}</div>
      <p class="note">${Xe("\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548")}</p><button data-x="shopx">${Xe("\u95DC\u9589")}</button></div>`}function je(){let h=se.querySelector(".card"),b=h?h.scrollTop:0;se.innerHTML=$e(),se.style.display="flex";let T=se.querySelector(".card");T&&b&&(T.scrollTop=b)}let be=cn("div","wg-ctl",t);be.innerHTML='<button data-x="book">\u{1F4D6}</button><button data-x="pause">\u23F8</button>',t.addEventListener("click",h=>{let b=h.target.closest("[data-x]");if(!b)return;let T=b.dataset.x;if(T==="go"&&(Ae.style.display="none",z.started=!0,!r.tut&&(!e.test||e.tutauto)&&rc(!1)),T==="tut"&&(Ae.style.display="none",z.started=!0,rc(!0)),T==="tutnext"&&cc(),T==="tutskip"&&hc(!0),T==="kit"){if(!z.started||z.paused||z.over||z.tut)return;xt.set(b.dataset.k)&&Qi()}if(T==="buyp"){let U=b.dataset.k,q=Li[U];if(!q||r.own[U]||c.get()<q.price)return;let Q=Wn.some(H=>H.kit===q.kit&&r.own[H.k]);c.add(-q.price),r.own[U]=1,o(),ve=!0,je(),Fe(Q?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u80FD\u505A":"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u6703\u591A\u4E00\u9593\u300C{0}\u300D",Xe(Pa.find(H=>H.id===q.kit).n))}if(T==="offt"){let U=b.dataset.k;if(r.off[U])delete r.off[U];else{if(!Co.concat(Wn.filter(Q=>r.own[Q.k]).map(Q=>Q.k)).filter(Q=>Q!==U&&!r.off[Q]).length)return Fe("\u81F3\u5C11\u8981\u7559\u4E00\u9053\u83DC\u5728\u83DC\u55AE\u4E0A");r.off[U]=1}o(),ve=!0,je()}if(T==="book2"&&(Se.style.display="flex"),T==="book"){let U=Se.style.display==="none";Se.style.display=U?"flex":"none",z.paused=U?z.started:he.style.display!=="none"}if(T==="pause"){if(!z.started||z.over||z.tut)return;z.paused=!0,he.style.display="flex"}if(T==="resume"&&(z.paused=!1,he.style.display="none"),T==="again"&&location.reload(),T==="shop"&&je(),T==="stab"&&(Me=b.dataset.t,je()),T==="buy"){let U=b.dataset.t==="up",q=b.dataset.k,Q=(U?sc:ko).find(me=>me.k===q),H=U?l[q]:r.staff[q];if(!Q||H>=Q.p.length||c.get()<Q.p[H])return;c.add(-Q.p[H]),U?l[q]=H+1:r.staff[q]=H+1,o(),ve=!0,je(),Fe(U?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED")}if(T==="shopx"){if(se.style.display="none",ve&&!z.started){location.reload();return}z.over&&(ce.innerHTML=mc())}});function Fe(h,...b){Ee.textContent=Xe(h,...b),Ee.classList.remove("on"),Ee.offsetWidth,Ee.classList.add("on")}let ot=new j;function ke(h){ot.copy(h).project(D);let b=i.getBoundingClientRect();return[(ot.x+1)/2*b.width,(1-ot.y)/2*b.height]}function ft(h,b,T,...U){let[q,Q]=ke(b),H=cn("div","ft "+(T||""),ye);H.textContent=Xe(h,...U),H.style.left=q+"px",H.style.top=Q+"px",setTimeout(()=>H.remove(),1100)}let Ut={};function Cn(){let h=new vn(128,128),b=new Ts;b.add(new Cs(16777215,10122328,1.6));let T=new ks(16777215,1.2);T.position.set(-2,4,3),b.add(T);let U=new pn(30,1,.1,20),q={sanshoku:()=>{let Le=Nt(["pink","white","green"]);return Le.rotation.z=.5,Le},mitarashi:()=>{let Le=Nt(["white","white","white"]);return Ve(Le,1,!0),Le.rotation.z=.5,Le},daifuku:()=>W(),matcha:()=>{let Le=Ye();return Ue(Le,3,1),Le}};Wn.forEach(Le=>{q[Le.k]=()=>xt.mk(Le.k,Le.k==="chocobanana"?{fruit:"banana",coat:"choco",sprinkle:!0}:{v:Le.k==="kurimanju"?"c":void 0})});let Q=new Uint8Array(16384*4);for(let Le in q){let ut=q[Le]();b.add(ut);let Ht=new Bn().setFromObject(ut),Mt=Ht.getCenter(new j),Xn=Ht.getSize(new j).length();U.position.set(Mt.x,Mt.y+Xn*.9,Mt.z+Xn*1.5),U.lookAt(Mt),u.setRenderTarget(h),u.setClearColor(0,0),u.clear(),u.render(b,U),u.setRenderTarget(null),u.readRenderTargetPixels(h,0,0,128,128,Q);let qn=document.createElement("canvas");qn.width=qn.height=128;let Oi=qn.getContext("2d"),Ws=Oi.createImageData(128,128);for(let xi=0;xi<128;xi++)Ws.data.set(Q.subarray((127-xi)*512,(128-xi)*512),xi*512);Oi.putImageData(Ws,0,0),Ut[Le]=qn.toDataURL(),b.remove(ut)}h.dispose(),u.setClearColor(15983560,1);let H=document.createElement("canvas");H.width=H.height=128;let me=H.getContext("2d");me.lineWidth=6,me.strokeStyle="#3a2416",[["#9fc77a",64,100,34],["#fbf6ec",64,70,28],["#f6a9bd",64,44,22]].forEach(([Le,ut,Ht,Mt])=>{me.beginPath(),me.ellipse(ut,Ht,Mt,Mt*.8,0,0,7),me.fillStyle=Le,me.fill(),me.stroke()}),me.font="bold 56px sans-serif",me.textAlign="center",me.textBaseline="middle",me.lineWidth=8,me.strokeText("?",100,34),me.fillStyle="#ffd54a",me.fillText("?",100,34),Ut.omakase=H.toDataURL()}let ai={},Di=new da;function jn(h){return ai[h]||(ai[h]=Di.load(h),ai[h].colorSpace=rn),ai[h]}s.forEach(h=>["ok","walk","happy","worry","angry"].forEach(b=>n[h][b]&&jn(n[h][b])));function Zi(){let h=Co.filter(U=>!r.off[U]),b=Wn.filter(U=>r.own[U.k]&&!r.off[U.k]).map(U=>U.k),T=h.slice(0,Math.max(1,Math.min(h.length,2+Math.floor(z.t/25)))).concat(b);return T.length?T:["sanshoku"]}function Ji(){let h=[0,1,2].filter(Mt=>!z.cust[Mt]);if(!h.length||!s.length)return;let b=z.cust.filter(Boolean).map(Mt=>Mt.name),T=s.filter(Mt=>b.indexOf(Mt)<0),U=T[Math.floor(a()*T.length)],q=h[Math.floor(a()*h.length)],Q=a()<.35?2:1,H=[],me=Zi();for(let Mt=0;Mt<Q;Mt++)H.push(z.t>10&&a()<.2?"omakase":me[Math.floor(a()*me.length)]);let Le=new Ot(new on(2.24,2.8),new _n({map:jn(n[U].walk),transparent:!0,alphaTest:.4}));Le.position.set(-7,1.4,-1.65),Le.rotation.x=-.12,v.add(Le);let ut=cn("div","bub",K),Ht={name:U,i:q,m:Le,b:ut,want:H,got:[],pat:d,st:"walk",face:"walk",anim:0};z.cust[q]=Ht,Sn(Ht)}function Sn(h){let b=h.b.querySelector(".pat i"),T=b?b.style.width:"100%",U=b?b.style.background:"";h.b.innerHTML=`<div class="ord"><div class="row">${h.want.map((q,Q)=>`<span class="${h.got[Q]?"done":""}"><img src="${Ut[q]}" alt="${Xe(Hs[q])}"><em>${Xe(Hs[q])}</em></span>`).join("")}</div><div class="pat"><i style="width:${T};background:${U}"></i></div></div>`}function bn(h,b){h.face===b||!n[h.name][b]||(h.face=b,h.m.material.map=jn(n[h.name][b]),h.m.material.needsUpdate=!0)}function Ni(h,b){h.st="leave",bn(h,b?"happy":"angry"),h.b.classList.add("bye"),setTimeout(()=>{bn(h,"walk"),h.m.scale.x=1},900),setTimeout(()=>{v.remove(h.m),h.b.remove(),h.sy&&h.sy.remove(),z.cust[h.i]===h&&(z.cust[h.i]=null)},2600)}let Ui=()=>Oe.board.position.clone().add(new j(0,.11,0)),P=h=>Oe.grill.position.clone().add(new j(g===3?-.5+h*.5:-.38+h*.76,.48,0)),x={pink:.27,white:.27,green:.27,anko:.3,berry:.3,skin:.05,skewer:.55},C={pink:"\u7C89\u767D\u7389",white:"\u767D\u767D\u7389",green:"\u7DA0\u767D\u7389",anko:"\u7D05\u8C46\u9921",berry:"\u8349\u8393",skin:"\u9905\u76AE",skewer:"\u7AF9\u7C64"};function y(h){if(La[h])return Bt(h);if(h==="anko"){let b=_(E(new Yt(.19,18,12),k(5908002)),1.06);return b.scale.y=.82,b}if(h==="berry"){let b=at();return b.scale.setScalar(1.3),b}if(h==="skin")return _(E(new It(.42,.42,.04,30),k(16645110)),1.04);if(h==="skewer"){let b=new kt,T=E(new It(.016,.016,.62,6),k(15257498));T.position.y=.2,b.add(T);let U=new Ot(new on(.22,.14),new _n({color:16777215,side:Xt}));U.position.set(.12,.44,0),b.add(U);let q=new Ot(new Vi(.035,16),new _n({color:14169146,side:Xt}));return q.position.set(.12,.44,.002),b.add(q),b}}function ue(){return we.findIndex(h=>!h.item)}function oe(h,b,T){let U=ue();if(U<0)return Fe("\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B"),!1;let q=we[U];q.item=Object.assign({o:h,kind:b,age:0,stale:!1},T||{}),v.attach(h);let Q=q.plate.getWorldPosition(new j).add(new j(0,b==="matcha"?.03:.12,0)),H=T&&T.sc?T.sc:T&&T.h?Math.max(.55,Math.min(1.18,1.25/T.h)):1.18,me=h.scale.x;return Je(h,Q,.45,()=>{We(h)},1.1),Tt(.45,Le=>h.scale.setScalar(me+(H-me)*Le)),ft("\u5B8C\u6210\uFF01{0}",Q.clone().add(new j(0,.6,0)),"ok",T&&T.title?Xe(...[].concat(T.title)):Xe(Hs[b])),!0}function ae(h){let b=new kt;b.position.copy(Ui()),v.add(b);let T={mode:h,o:b,parts:[],h:0,wrap:0};if(h==="skewer"){let U=Nt([]);U.position.y=.15,b.add(U),T.d=U,T.stick=U.children[0]}return z.board=T,T}function re(h,b){let T=z.board;if(T||(T=ae(h==="skewer"?"skewer":"tower")),T.wrap)return Ze(b,"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09");if(T.mode==="skewer"){if(h==="skewer")return Ze(b,"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB");if(h==="skin")return Ze(b,"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09");let Le=T.parts.length;T.parts.push(h);let ut=y(h);h==="berry"&&(ut.rotation.z=Math.PI/2,ut.scale.setScalar(1.15)),h==="anko"&&ut.scale.set(.8,.75,.8),ut.position.set(-.32+Le*.3,0,0),T.d.add(ut),T.d.userData.balls.push(ut),We(ut);let Ht=Math.max(1.25,Le*.3+.75);T.stick.scale.y=Ht/1.25,T.stick.position.x=-.47+Ht/2,T.d.position.x=-Math.max(0,Le-2)*.15,T.d.userData.balls.forEach((Mt,Xn)=>{Mt.position.y=-Math.pow(Math.max(0,Xn-4),2)*.006*Math.max(0,Le-4)/3}),Le+1===6&&_e("\u4E32\u597D\u9577\uFF01"),Le+1===10&&Fe("\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09"),Le+1===15&&Fe("\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427");return}let U=y(h),q=x[h],Q=new kt;Q.position.y=T.h+(h==="skewer"?0:q/2),Q.add(U),T.o.add(Q),Q.userData.k=h,T.parts.push(h),T.h+=q,Q.position.y+=.7;let H=Q.position.y-.7;Tt(.18,Le=>{Q.position.y=H+.7*(1-Le)*(1-Le)},()=>{Q.position.y=H,We(Q)}),z.maxTower=Math.max(z.maxTower,T.parts.length);let me=T.parts.length;if(me===6&&_e("\u758A\u597D\u9AD8\uFF01"),me>=9&&a()<(me-8)*.14){setTimeout(De,220);return}me===8&&Fe("\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09")}function _e(h){ft(h,Ui().add(new j(0,1.1+(z.board?z.board.h:0)*.6,0)))}function De(){let h=z.board;if(!h)return;z.board=null,z.falls++,Fe("\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09"),h.o.children.slice().forEach((T,U)=>{v.attach(T);let q=T.position.clone(),Q=new j(q.x+(a()-.5)*3.2,Lt+.12,q.z+.2+a()*.9),H=T.rotation.z,me=(a()-.5)*6;Tt(.55+U*.03,Le=>{T.position.lerpVectors(q,Q,Le),T.position.y=q.y+(Q.y-q.y)*Le*Le+Math.sin(Le*Math.PI)*.4,T.rotation.z=H+me*Le},()=>Tt(.8,Le=>T.scale.setScalar(1-Le),()=>v.remove(T)))}),v.remove(h.o),z.cust.forEach(T=>{T&&T.st==="wait"&&(bn(T,"happy"),T.laugh=1.4)});let b=z.cust.find(T=>T&&T.st==="wait");b&&Pe(b,Y(["\u54C8\u54C8\u54C8\u54C8\u54C8","\u6211\u6709\u9304\u5230\uFF01","\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09","\u9019\u662F\u8868\u6F14\u55CE\uFF1F"]))}function Ze(h,b,...T){I(h),Fe(b,...T)}function w(){let h=z.board;if(!h)return Ze(Oe.board,"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86");if(h.mode==="skewer"){if(!h.parts.length)return Ze(Oe.board,"\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F");let b=h.parts.join();if(b==="pink,white,green"){z.board=null,oe(h.o,"sanshoku");return}if(b==="white,white,white"){let T=z.grill.findIndex(q=>!q);if(T<0)return Ze(Oe.grill,"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");z.board=null;let U=h.d;v.attach(U),v.remove(h.o),Je(U,P(T),.4,null,.6),z.grill[T]={o:U,t:0,burnt:!1};return}z.board=null,z.made++,oe(h.o,"sozo",{parts:h.parts.slice(),mode:"skewer",h:.5,title:h.parts.length>=6?"\u8D85\u9577\u4E32\uFF01":"\u5275\u4F5C\u4E32"});return}if(h.parts[0]==="skin"&&h.parts.length>1&&h.parts.indexOf("skewer")<0)return B(h);if(h.parts[0]==="skin"&&h.parts.length===1)return Ze(Oe.board,"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09");z.board=null,z.made++,oe(h.o,"sozo",{parts:h.parts.slice(),mode:"tower",h:h.h,title:h.parts.length>=6?["{0} \u5C64\u9AD8\u5854\uFF01",h.parts.length]:"\u5275\u4F5C\u548C\u83D3\u5B50"})}function B(h){h.wrap++;let b=h.wrap/3,T=h.parts.slice(1),U=Math.max(.3,h.h-.05),q=.3+Math.min(.25,T.length*.03);if(h.wrapM||(h.wrapM=_(E(new Yt(1,28,18,0,Math.PI*2,Math.PI/2,Math.PI/2),k(16644852,{side:Xt})),1.04),h.o.add(h.wrapM)),h.wrapM.geometry.dispose(),h.wrapM.geometry=new Yt(1,28,18,0,Math.PI*2,Math.PI/2-b*Math.PI/2*.98,Math.PI/2+b*Math.PI/2*.98),h.wrapM.children[0].geometry=h.wrapM.geometry,h.wrapM.scale.set(q+.05,U/2+.05,q+.05),h.wrapM.position.y=U/2,We(h.o),ft(["\u634F\uFF01","\u5305\uFF01","\u63C9\u5713\uFF01"][h.wrap-1],Ui().add(new j(0,.6+U,0))),h.wrap<3)return;z.board=null;let Q=h.o.position.clone();if(v.remove(h.o),T.join()==="anko,berry"){let me=W();me.position.copy(Q),v.add(me),We(me),setTimeout(()=>oe(me,"daifuku"),300);return}z.made++;let H=J(T.length);H.position.copy(Q),v.add(H),We(H),setTimeout(()=>oe(H,"nazo",{parts:T,h:.35+T.length*.08,title:T.length>=5?"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":"\u795E\u79D8\u5927\u798F"}),300)}function J(h){let b=new kt,T=1+Math.min(.9,h*.09),U=_(E(new Yt(.33,28,18),k(16644852)),1.05);U.scale.set(T,.72*T,T),U.position.y=.2*T,b.add(U);let q=X(64,64,H=>{H.fillStyle="#e46b8a",H.font="bold 52px sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText("?",32,36)}),Q=new Ot(new on(.26,.26),new _n({map:q,transparent:!0}));return Q.position.set(0,.2*T+.12,.33*T+.01),Q.raycast=()=>{},b.add(Q),b}let Y=h=>h[Math.floor(a()*h.length)];function Z(h,b){let T=h.parts||[],U=T.length,q=Q=>T.filter(H=>H===Q).length;return h.kind==="nazo"?U?U>=5?"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":q("berry")>=2?"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":T.some(Q=>La[Q])?"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":q("anko")>=2?"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":q("skin")>=1?"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":T.join()==="berry"?"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":["\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",Xe(C[T[0]])]:"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":h.mode==="skewer"?U>=10?Y(["\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427","\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01"]):U>=6?"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":q("berry")===U?"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":q("anko")?"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":new Set(T).size===1&&U>=3?"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":T.join()==="green,white,pink"?"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":Y(["\u9019\u914D\u8272\u5F88\u6709\u500B\u6027","\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594"]):U>=10?"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":U>=6?Y(["\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09","\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5"]):T[U-1]==="skewer"?"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":q("berry")>=3?"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":U===1?["\u5C31\u2026\u4E00\u9846{0}\uFF1F",Xe(C[T[0]])]:Y(["\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027","\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86",b?"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA"])}function Pe(h,b){h.sy||(h.sy=cn("div","say",K)),h.sy.textContent=Xe(...[].concat(b)),h.sy.classList.remove("on"),h.sy.offsetWidth,h.sy.classList.add("on"),clearTimeout(h.syT),h.syT=setTimeout(()=>h.sy&&h.sy.classList.remove("on"),2800)}function Ve(h,b,T){h.userData.balls.forEach(U=>{let q=new et(La.white).lerp(new et(14721104),Math.min(1,b)).lerp(new et(2759186),Math.max(0,b-1.4));T&&q.set(12614190),U.material=U.material.clone(),U.material.color.copy(q),T&&(U.material.emissive=new et(3807744),U.material.emissiveIntensity=.3)})}function Ie(h){let b=z.grill.findIndex(q=>q&&At(q.o,h));if(b<0&&(b=z.grill.findIndex(q=>q&&q.t>=4&&!q.burnt)),b<0){z.grill.some(Boolean)?Fe("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"):Ze(Oe.grill,"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86");return}let T=z.grill[b];if(T.burnt){z.grill[b]=null,Je(T.o,Oe.trash.position.clone().add(new j(0,.6,0)),.4,()=>v.remove(T.o)),Fe("\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(T.t<4){Fe("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"),I(T.o);return}z.grill[b]=null;let U=T.o;Je(U,Oe.sauce.position.clone().add(new j(0,.35,0)),.3,()=>{Ve(U,1,!0),We(U);let q=()=>{oe(U,"mitarashi")||setTimeout(q,1500)};setTimeout(q,250)},.5)}function Ue(h,b,T){let U=h.userData.surf;U.visible=b>=1,U.material=U.material.clone(),U.material.color.set(b===1?8037194:b>=2?new et(6261299).lerp(new et(12179322),T||0):10189392),U.position.y=b===1?.09:.2,U.scale.setScalar(b===1?.74:1),h.userData.foam.children.forEach((q,Q)=>q.visible=b>=2&&Q<(T||0)*26)}function Ke(h){let b=z.tea;if(h==="tea"){if(!b){let T=Ye();T.position.copy(Oe.tea.position),T.position.y+=.02,v.add(T),We(T),z.tea={o:T,stage:0,foam:0};return}return b.stage<2?Fe(b.stage===0?"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":"\u9EDE\u300C\u71B1\u6C34\u300D"):b.foam<1?Fe("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01"):void 0}if(h==="tin"){if(!b)return Ze(Oe.tin,"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(b.stage>0)return Ze(Oe.tin,"\u7C89\u5DF2\u7D93\u653E\u4E86");b.stage=1,Ue(b.o,1),We(b.o);return}if(h==="kettle"){if(!b||b.stage<1)return Ze(Oe.kettle,b?"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(b.stage>1)return Ze(Oe.kettle,"\u6C34\u5DF2\u7D93\u5012\u4E86");b.stage=2,Ue(b.o,2,0),We(b.o),Fe("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01");return}}let Qe=null,pt=null,qe=0,mt=0;function jt(h){let b=z.tea;if(!b||b.stage<2||b.foam>=1)return;Qe||(Qe=gt(),v.add(Qe)),Qe.visible=!0;let T=i.getBoundingClientRect(),U=pt==null?0:(h-pt)/T.width;pt=h;let q=Math.sign(U);if(Math.abs(U)>.002&&(mt+=Math.abs(U),q&&q!==qe&&(mt>.02&&(b.foam=Math.min(1,b.foam+.09),Ue(b.o,2,b.foam)),qe=q,mt=0)),Qe.position.copy(b.o.position).add(new j(Math.sin(performance.now()/60)*.12*(mt>0?1:.3),.18,0)),b.foam>=1){Qe.visible=!1,ft("\u8D77\u6CE1\u4E86\uFF01",b.o.position.clone().add(new j(0,.8,0)),"ok");let Q=b.o;b.done=!0;let H=()=>{oe(Q,"matcha")?z.tea&&z.tea.o===Q&&(z.tea=null):setTimeout(H,1500)};setTimeout(H,350)}}function At(h,b){for(;b;){if(b===h)return!0;b=b.parent}return!1}function Dt(h){return Jt(h,!1)}function Jt(h,b){let T=we[h];if(!T.item)return b?!1:Ze(T.plate,"\u9019\u683C\u662F\u7A7A\u7684");let U=T.item,q=U.kind,Q=q==="sozo"||q==="nazo";if(b&&Q)return!1;let H=null,me=-1;z.cust.forEach(Mt=>{if(!Mt||Mt.st!=="wait")return;let Xn=Mt.want.findIndex((qn,Oi)=>(qn===q||Q&&qn==="omakase")&&!Mt.got[Oi]);Xn>=0&&(!H||Mt.pat<H.pat)&&(H=Mt,me=Xn)});let Le=!1;if(!H&&Q&&(z.cust.forEach(Mt=>{Mt&&Mt.st==="wait"&&(!H||Mt.pat<H.pat)&&(H=Mt)}),Le=!!H),!H)return b?!1:Q?Ze(U.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001"):Ze(U.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}",Xe(Hs[q]));T.item=null,Je(U.o,H.m.position.clone().add(new j(0,-.1,.4)),.4,()=>v.remove(U.o),.9);let ut=H.m.position.clone().add(new j(0,.6,.6));if(Le)return H.pat=Math.min(d,H.pat+16),z.treats++,bn(H,"happy"),H.laugh=1.6,Pe(H,Z(U,!0)),ft("\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9",ut,"ok"),!0;H.got[me]=1;let Ht;if(Q){let Mt=(U.parts||[]).length;Ht=Math.min(700,90+Mt*35+(Mt>=6?120:0))*R,Pe(H,Z(U)),bn(H,"happy"),H.laugh=1.4}else Ht=ic[q]*R*(U.q==null?1:[.6,1,1.35][U.q])*(U.stale?.5:1)*(1+Math.max(0,H.pat/d-.5)*.4);return Q&&U.stale&&(Ht*=.5),Ht=Math.round(Ht),z.money+=Ht,ft(U.stale?q==="matcha"?"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":Co.indexOf(q)>=0?"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":"\uFF08\u653E\u592A\u4E45\uFF09+\xA5{0}":U.q===2?"\u2728 \u6975\u54C1 +\xA5{0}":"+\xA5{0}",ut,U.stale?"meh":"money",Ht),Sn(H),H.got.filter(Boolean).length===H.want.length&&(z.served++,z.combo++,H.st="done",setTimeout(()=>Ni(H,!0),Q?1600:0)),!0}let He={};ko.forEach((h,b)=>{if(!r.staff[h.k])return;let T=new Ot(new on(.92,2.55),new _n({map:jn("../../img/"+h.img+".webp"),transparent:!0,alphaTest:.4}));T.position.set(b?5:-4.85,1.28,-1.75),T.rotation.x=-.12,v.add(T),He[h.k]={m:T,cd:2+b*3,lv:r.staff[h.k],hop:0,name:h.n}});function nn(h){h.hop=.35}function Et(h,b){ft(b,h.m.position.clone().add(new j(h===He.girl?.9:-.9,1,.5)),"ok")}function ri(h){let b=He.girl;if(b&&(b.cd-=h,b.cd<=0)){b.cd=b.lv>=2?2:3.6;for(let U=0;U<we.length;U++)if(Jt(U,!0)){nn(b);break}}let T=He.boy;if(T&&(T.cd-=h,T.cd<=0)){T.cd=T.lv>=2?6.5:11;let U=[];z.cust.forEach(H=>{H&&H.st==="wait"&&H.want.forEach((me,Le)=>{!H.got[Le]&&(me==="sanshoku"||me==="mitarashi"||me==="daifuku")&&U.push(me)})});let q=we.filter(H=>H.item).map(H=>H.item.kind),Q=U.find(H=>{let me=q.indexOf(H);return me>=0?(q.splice(me,1),!1):!0});if(Q&&ue()>=0){let H;Q==="daifuku"?H=W():(H=Nt(Q==="sanshoku"?["pink","white","green"]:["white","white","white"]),Q==="mitarashi"&&Ve(H,1,!0)),H.position.copy(T.m.position).add(new j(-.5,.1,.7)),v.add(H),oe(H,Q),Et(T,"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01"),nn(T)}else T.cd=2}for(let U in He){let q=He[U];q.hop>0&&(q.hop=Math.max(0,q.hop-h),q.m.position.y=1.28+Math.sin((.35-q.hop)/.35*Math.PI)*.14)}}let Qt=new ga,Fi=new lt;function Dn(h){let b=i.getBoundingClientRect();Fi.set((h.clientX-b.left)/b.width*2-1,-(h.clientY-b.top)/b.height*2+1),Qt.setFromCamera(Fi,D);let T=xt.cur()!=="main",U=T?xt.pickObjs().concat(we.map(H=>H.plate)):tt.slice();we.forEach(H=>H.item&&U.push(H.item.o)),T||(z.grill.forEach(H=>H&&U.push(H.o)),z.board&&U.push(z.board.o),z.tea&&U.push(z.tea.o));let q=Qt.intersectObjects(U,!0)[0];if(!q)return null;let Q=q.object;for(let[H,me]of we.entries())if(me.item&&At(me.item.o,Q))return{act:"case",i:H};if(T){for(;Q&&!Q.userData.act;)Q=Q.parent;return Q?{act:Q.userData.act,o:Q,i:Q.userData.i}:null}for(let H of z.grill)if(H&&At(H.o,Q))return{act:"grill",o:Q};if(z.board&&At(z.board.o,Q))return{act:"board"};if(z.tea&&At(z.tea.o,Q))return{act:"tea"};for(;Q&&!Q.userData.act;)Q=Q.parent;return Q?{act:Q.userData.act,o:Q,i:Q.userData.i}:null}let un=null;i.addEventListener("pointerdown",h=>{if(!z.started||z.paused||z.over)return;let b=Dn(h);if(un={p:b,x:h.clientX,moved:0},b&&b.act==="tea"&&z.tea&&z.tea.stage>=2&&z.tea.foam<1){pt=h.clientX,qe=0,mt=0,un.whisk=!0;try{i.setPointerCapture(h.pointerId)}catch{}}}),i.addEventListener("pointermove",h=>{un&&un.whisk&&jt(h.clientX)});let bt=h=>{if(!un)return;let b=un;if(un=null,Qe&&(Qe.visible=!1),b.whisk){pt=null;return}let T=b.p;T&&Kt(T)};i.addEventListener("pointerup",bt),i.addEventListener("pointercancel",()=>{un=null,Qe&&(Qe.visible=!1)});function Kt(h){if(typeof h.act=="string"&&h.act.slice(0,2)==="k:")return xt.tap(h.act.slice(2),h.o);switch(h.act){case"skewer":case"skin":case"anko":case"berry":re(h.act,h.o);break;case"dough":re(h.o.userData.c,h.o);break;case"board":w();break;case"grill":Ie(h.o);break;case"sauce":Fe("\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC");break;case"tea":case"tin":case"kettle":Ke(h.act);break;case"trash":if(z.board){let b=z.board.o,T=z.board.parts.length>=6;z.board=null,T&&Fe("\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E"),Je(b,Oe.trash.position.clone().add(new j(0,.5,0)),.35,()=>v.remove(b))}else if(z.tea&&!z.tea.done){let b=z.tea.o;z.tea=null,Je(b,Oe.trash.position.clone().add(new j(0,.5,0)),.35,()=>v.remove(b))}else Fe("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break;case"case":Dt(h.i);break}}window.__wg3act=(h,b)=>Kt(Object.assign({act:h,o:Oe[h]||(h==="dough"?Oe[b]:null)},h==="dough"?{o:Oe[b]}:{},h==="case"?{i:b}:{})),window.__wg3whisk=h=>jt(h),window.__wg3cpos=h=>{let b=z._KT.dbg.cooks[h],T=new j;b.o.getWorldPosition(T),T.y+=.03;let U=i.getBoundingClientRect(),[q,Q]=ke(T);return[q+U.left,Q+U.top]},window.__wg3pk=(h,b)=>{let T=Dn({clientX:h,clientY:b});return T&&{act:T.act,i:T.i}},z._icons=()=>Ut,window.__wg3kpos=(h,b,T)=>{let U=z._KT.pos(h,b,T);U.y+=.08;let q=i.getBoundingClientRect(),[Q,H]=ke(U);return[Q+q.left,H+q.top]},window.__wg3pos=(h,b)=>{let T;h==="case"?T=we[b].plate.getWorldPosition(new j).add(new j(0,.15,0)):h==="grillitem"?T=z.grill[b].o.position.clone():h==="teabowl"?T=z.tea.o.position.clone().add(new j(0,.2,0)):T=Oe[h].position.clone().add(new j(0,h==="board"||h==="tea"?.08:.25,0));let U=i.getBoundingClientRect(),[q,Q]=ke(T);return[q+U.left,Q+U.top]};function kn(){let h=z.board,b=[];if(h&&h.mode==="skewer"&&(h.parts.length<3?b.push(Oe.pink,Oe.white,Oe.green):b.push(Oe.board)),h&&h.mode==="tower"){let T=h.parts.join();T==="skin"?b.push(Oe.anko):T==="skin,anko"?b.push(Oe.berry):b.push(Oe.board)}return z.tea&&(z.tea.stage===0?b.push(Oe.tin):z.tea.stage===1&&b.push(Oe.kettle)),z.grill.forEach(T=>T&&T.t>=4&&!T.burnt&&b.push(T.o)),b}function zt(){let h=z.board;return z.tea&&z.tea.stage>=2&&z.tea.foam<1?["\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1"]:h&&h.wrap?["\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09",h.wrap]:h&&h.mode==="skewer"?[h.parts.length<3?"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32"]:h&&h.mode==="tower"?[h.parts[0]==="skin"?"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210"]:null}let xt=uu({scene:v,BY:Lt,L:Xe,toast:Fe,floatText:ft,tween:Tt,pop:We,flyTo:Je,shake:I,toon:k,ol:_,mesh:E,canvasTex:X,bowl:qt,root:t,olMat:N,G:z,toCase:oe,freeCase:ue,mainVis(h){for(let b in Oe)Oe[b].visible=h,Oe[b].userData.lbl&&(Oe[b].userData.lbl.visible=h);z.board&&(z.board.o.visible=h),z.grill.forEach(b=>b&&(b.o.visible=h)),z.tea&&(z.tea.o.visible=h),Qe&&!h&&(Qe.visible=!1)}});xt.init(r.own),z._KT=xt;let wn=cn("div","wg-kits",t);function Qi(){let h=xt.kits();if(!h.length){wn.style.display="none";return}wn.style.display="flex",wn.innerHTML=[{id:"main",e:"\u{1F361}",s:"\u4E3B\u5EDA\u623F"}].concat(h).map(b=>`<button data-x="kit" data-k="${b.id}" class="${xt.cur()===b.id?"on":""}"><span>${b.e}</span><small>${Xe(b.s)}</small></button>`).join("")}Qi();{let h=Se.querySelector("#wgBookNew");h&&(h.innerHTML=xt.bookHTML(r.own,te))}l.maneki&&!r.mrf&&(r.mrf=1,l.maneki=0,c.add(2e3),o());let pu={open:"guide-open-c1582a82",point:"guide-point-df2622f9",wink:"guide-wink-69d79d10",yay:"guide-yay-8145dadf"},Gs=cn("div","wg-tut",t);Gs.style.display="none";let Na="",es=(h,b)=>h.position.clone().add(new j(0,b==null?.3:b,0));function mu(){let h=z.board,b=["pink","white","green"];if(!h)return{t:es(Oe.skewer),x:"\u5148\u9EDE\u300C\u7AF9\u7C64\u300D\u653E\u5230\u4F5C\u696D\u677F\u4E0A"};if(h.mode!=="skewer")return{t:es(Oe.trash),x:"\u9019\u4E0D\u662F\u4E32\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86"};let T=h.parts;return T.every((U,q)=>U===b[q])?T.length<3?{t:es(Oe[b[T.length]]),x:["\u4F9D\u5E8F\u9EDE\u300C\u7C89\u767D\u7389\u300D","\u63A5\u8457\u9EDE\u300C\u767D\u767D\u7389\u300D","\u6700\u5F8C\u9EDE\u300C\u7DA0\u767D\u7389\u300D"][T.length]}:{t:es(Oe.board,.1),x:"\u4E09\u9846\u90FD\u4E32\u597D\u4E86\uFF0C\u9EDE\u300C\u4F5C\u696D\u677F\u300D\u5B8C\u6210"}:{t:es(Oe.trash),x:"\u9806\u5E8F\u4E0D\u5C0D\u56C9\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86\uFF08\u8981\u7167 \u7C89\u2192\u767D\u2192\u7DA0\uFF09"}}let ac=()=>we.findIndex(h=>h.item&&h.item.kind==="sanshoku"),Po=[{pose:"open",say:1,x:"\u6B61\u8FCE\u4F86\u5230\u548C\u679C\u5B50\u5C4B\uFF01\u6211\u662F\u5C0F\u591C\uFF0C\u4F86\u6559\u4F60\u600E\u9EBC\u505A\u548C\u83D3\u5B50\uFF5E"},{pose:"point",say:1,x:"\u5BA2\u4EBA\u6703\u7AD9\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u3002\u982D\u4E0A\u7684\u6CE1\u6CE1\u662F\u4ED6\u60F3\u5403\u7684\u548C\u83D3\u5B50\uFF0C\u4E0B\u9762\u7684\u9577\u689D\u662F\u8010\u5FC3\uFF0C\u6B78\u96F6\u4ED6\u5C31\u6C23\u8D70\u56C9",t:()=>z.cust[1]?z.cust[1].m.position.clone().add(new j(.5,.7,.3)):null},{pose:"point",dyn:mu,done:()=>ac()>=0},{pose:"point",x:"\u505A\u597D\u7684\u548C\u83D3\u5B50\u6703\u9032\u5C55\u793A\u6AC3\u3002\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u7CF0\u5B50\uFF0C\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA",t:()=>{let h=ac();return h<0?null:es(we[h].plate,.3)},done:()=>z.served>0||z.money>0},{pose:"wink",say:1,x:"\u8CFA\u5230\u9322\u4E86\uFF01\u4F5C\u696D\u677F\u5176\u5BE6\u662F\u81EA\u7531\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\uFF0C\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF5E"},{pose:"point",say:1,x:"\u300C\u5546\u5E97\u300D\u53EF\u4EE5\u8CB7\u5347\u7D1A\u3001\u5E97\u54E1\uFF0C\u9084\u80FD\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\u3002\u8CB7\u4E86\u65B0\u5546\u54C1\u6703\u591A\u4E00\u9593\u65B0\u5EDA\u623F\uFF0C\u7528\u5DE6\u908A\u7684\u6309\u9215\u5207\u63DB\uFF1B\u6BCF\u9053\u83DC\u4E5F\u80FD\u66AB\u6642\u4E0B\u67B6"},{pose:"yay",say:1,x:"\u6E96\u5099\u597D\u4E86\u55CE\uFF1F\u63A5\u4E0B\u4F86\u5C31\u662F\u771F\u6B63\u7684\u71DF\u696D\u56C9\uFF0C\u52A0\u6CB9\uFF01",last:1}],Pn=null;function gu(){let h=s[0];if(!h)return;let b=1,T=new Ot(new on(2.24,2.8),new _n({map:jn(n[h].ok),transparent:!0,alphaTest:.4}));T.position.set(Ge[b],1.4,-1.65),T.rotation.x=-.12,v.add(T);let U=cn("div","bub on",K),q={name:h,i:b,m:T,b:U,want:["sanshoku"],got:[],pat:d,st:"wait",face:"ok",anim:0,tutor:1};z.cust[b]=q,Sn(q)}function rc(h){xt.set("main"),Qi(),Pn={i:0,replay:h},z.tut=!0,gu(),Gs.style.display="block",oc()}function oc(){Na="",lc()}function lc(){if(!Pn)return;let h=Po[Pn.i];if(h.done&&h.done())return cc();let b,T=h.x;if(h.dyn){let ts=h.dyn();b=ts.t,T=ts.x}else h.t&&(b=h.t());let U=t.getBoundingClientRect(),q=U.width,Q=U.height,H=null;if(b){let ts=i.getBoundingClientRect(),[bu,Mu]=ke(b),Ua=Math.max(46,ts.height*.12);H={l:Math.round(bu+ts.left-U.left-Ua),t:Math.round(Mu+ts.top-U.top-Ua),w:Math.round(Ua*2),h:Math.round(Ua*2)}}let me=!!H&&H.t+H.h>Q*.64&&H.t>Q*.22,Le=H&&!me&&H.l<q*.02+Q*.66?"right":"left",ut=[Pn.i,T,q,Q,me,Le,H&&H.l,H&&H.t].join("|");if(ut===Na)return;Na=ut;let Ht=Math.max(14,Math.min(26,Q*.043)),Mt=Math.max(17,Math.min(34,Q*.056)),Xn="../../img/"+pu[h.pose]+".webp",qn=!!h.last,Oi=`<div class="vn-nm"><b>${Xe("\u5C0F\u591C")}</b><i>${Xe("\u65B0\u624B\u6559\u5B78")}\u3000${Pn.i+1} / ${Po.length}</i><span class="sp"></span>${qn?"":`<button data-x="tutskip">${Xe("\u8DF3\u904E\u6559\u5B78")} \u25B6\u25B6</button>`}</div>`,Ws=`<div class="vn-tx">${Xe(T)}</div>`,xi=h.say?`<div class="vn-go">${qn?Xe("\u958B\u59CB\u71DF\u696D")+" \u25B6":"\u25BC"}</div>`:"",yu=H?`<div class="tut-hole" style="left:${H.l}px;top:${H.t}px;width:${H.w}px;height:${H.h}px"></div>`:'<div class="tut-dim"></div>',vu=me?`<div class="vn-box top"><div class="vn-face"><img src="${Xn}" alt="" draggable="false"></div><div class="vn-main">${Oi}${Ws}${xi}</div></div>`:`<img class="vn-por${Le==="right"?" r":""}" src="${Xn}" alt="" draggable="false" style="${Le}:1.5%"><div class="vn-box bot">${Oi}${Ws}${xi}</div>`;Gs.innerHTML=`<div class="vn${h.say?" vsay":""}" ${h.say?'data-x="tutnext"':""} style="width:${q}px;height:${Q}px;--vh:${Q}px;--ft:${Ht.toFixed(1)}px;--fn:${Mt.toFixed(1)}px">${yu}${vu}</div>`}function cc(){if(Pn){if(Po[Pn.i].last)return hc(!1);Pn.i++,oc()}}function hc(h){if(!Pn)return;let b=Pn.replay;Pn=null,z.tut=!1,Gs.style.display="none",Gs.innerHTML="",Na="";let T=z.cust[1];if(T&&T.tutor&&(v.remove(T.m),T.b.remove(),T.sy&&T.sy.remove(),z.cust[1]=null),z.cust.forEach((U,q)=>{U&&(v.remove(U.m),U.b.remove(),U.sy&&U.sy.remove(),z.cust[q]=null)}),z.board&&(v.remove(z.board.o),z.board=null),z._clearCase(),z.money=0,z.served=0,z.angry=0,z.combo=0,z.made=0,z.t=0,z.nextCust=2,!b){r.tut=1,o();return}if(z.started=!1,Ae.style.display="flex",e.ingame)try{parent.postMessage({type:"wg3x"},location.origin)}catch{}}z._tut=()=>Pn,Cn();let uc=performance.now(),Vs=0,dc=[];function Io(){{let ut=document.querySelector(".cback");ut&&(M.style.left=ut.getBoundingClientRect().right+8+"px")}let h=t.clientWidth||innerWidth,b=t.clientHeight||innerHeight;u.setSize(h,b,!1),D.aspect=h/b;let T=window.__wgcam||{need:11.55,min:8,h:.47,z:.85,ly:2.17,lz:1.1},U=T.need/2/Math.tan(Ul.degToRad(D.fov)/2)/D.aspect,q=Math.max(T.min,U),Q=T.ly+Math.min(1.1,Math.max(0,2.16-D.aspect)),H=()=>{D.position.set(0,T.h*q,T.z*q+T.lz),D.lookAt(0,Q,T.lz),D.updateProjectionMatrix(),D.updateMatrixWorld()};H();let me=new j(0,Lt,3.34),Le=new j;for(let ut=0;ut<40&&(Le.copy(me).project(D),!(Le.y>-.9));ut++)q*=1.03,H()}addEventListener("resize",Io),Io();function fc(h){let b=Math.min(.05,(h-uc)/1e3);uc=h,document.hidden||_u(z.started&&!z.paused&&!z.over&&!z.tut?b:0,b),u.render(v,D),requestAnimationFrame(fc)}function _u(h,b){z.tut&&lc();for(let H=Re.length-1;H>=0;H--){let me=Re[H];me.t+=b;let Le=Math.min(1,me.t/me.dur);me.fn(Le),Le>=1&&(Re.splice(H,1),me.done&&me.done())}if(Vs+=b,pe.forEach((H,me)=>H.rotation.z=Math.sin(Vs*1.3+me)*.04),Oe.grill.userData.coal.material.emissiveIntensity=.7+Math.sin(Vs*5)*.2,dc.forEach(H=>{H.userData.base&&(H.position.y=H.userData.base.y)}),dc=[],fe.textContent=(H=>H?Xe(...H):"")(xt.cur()==="main"?zt():xt.hint()),fe.style.display=fe.textContent&&!xt.busy()&&!z.tut?"block":"none",!h){pc();return}z.t+=h,xt.step(h),z.nextCust-=h,z.nextCust<=0&&z.t<Ia-10&&(Ji(),z.nextCust=Math.max(4.5,9-z.t/30)+a()*3),z.cust.forEach(H=>{if(!H)return;H.anim+=h;let me=Ge[H.i];if(H.st==="walk")H.m.position.x+=Math.min(4*h,me-H.m.position.x),H.m.position.y=1.4+Math.abs(Math.sin(H.anim*9))*.06,bn(H,"walk"),Math.abs(me-H.m.position.x)<.02&&(H.st="wait",H.m.position.y=1.4,bn(H,"ok"),H.b.classList.add("on"));else if(H.st==="wait"){H.pat-=h;let Le=H.pat/d;H.laugh>0?H.laugh-=h:bn(H,Le<.35?"worry":"ok");let ut=H.b.querySelector(".pat i");ut&&(ut.style.width=Math.max(0,Le*100)+"%",ut.style.background=Le<.35?"#e85a4a":Le<.6?"#f0b43a":"#7cc06a"),H.pat<=0&&(z.angry++,z.combo=0,Ni(H,!1),ft("\u6C23\u8D70\u4E86\u2026",H.m.position.clone().add(new j(0,.8,.5)),"bad"))}else H.st==="leave"&&H.face==="walk"&&(H.m.position.x+=4*h,H.m.position.y=1.4+Math.abs(Math.sin(H.anim*9))*.06)}),z.board&&z.board.mode==="tower"&&z.board.o.children.forEach((H,me)=>{H!==z.board.wrapM&&(H.position.x=Math.sin(Vs*2.3)*.0035*Math.pow(me,1.7),H.rotation.z=Math.sin(Vs*2.3+.4)*.004*Math.pow(me,1.2))}),ri(h),z.grill.forEach(H=>{if(!H)return;H.t+=h;let me=H.t/4;Ve(H.o,me),H.t>=11&&!H.burnt&&(H.burnt=!0,Fe("\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01")),H.o.position.y=P(0).y}),we.forEach(H=>{let me=H.item;if(!me)return;me.age+=h;let Le=xt.shelf(me.kind)?xt.shelf(me.kind)*f:me.kind==="matcha"?S:m;!me.stale&&me.age>Le&&(me.stale=!0,me.o.traverse(ut=>{ut.isMesh&&ut.material&&ut.material.color&&ut.material!==N&&(ut.material=ut.material.clone(),ut.material.color.lerp(new et(10130054),.35))}),ft(xt.stale(me.kind)||(me.kind==="matcha"?"\u6DBC\u6389\u4E86":"\u8B8A\u786C\u4E86"),me.o.position.clone().add(new j(0,.5,0)),"meh"))}),z.t>=Ia&&!z.over&&!z.cust.some(H=>H&&H.st==="wait")&&xu(),pc();let T=Math.max(0,Ia-z.t),U=16+Math.min(1,z.t/Ia)*8.5,q=Math.floor(U)%24,Q=Math.floor((U-Math.floor(U))*60/5)*5;document.getElementById("wgT").textContent=T>0?Xe("\u7B2C {0} \u5929",r.day)+" \u{1F552} "+String(q).padStart(2,"0")+":"+String(Q).padStart(2,"0"):Xe("\u{1F3EE} \u6253\u70CA\u4E2D"),document.getElementById("wgM").textContent="\u{1F4B0} \xA5"+z.money.toLocaleString(),document.getElementById("wgS").textContent="\u{1F60A} "+z.served+(z.angry?"\u3000\u{1F620} "+z.angry:"")}function pc(){let h=i.getBoundingClientRect();z.cust.forEach(b=>{if(!b)return;let[T,U]=ke(b.m.position.clone().add(new j(.78,.55,0)));if(b.b.style.transform=`translate(${T}px,${U}px)`,b.sy){let[q,Q]=ke(b.m.position.clone().add(new j(0,1.5,0)));b.sy.style.transform=`translate(${q}px,${Q}px)`}b.b.style.setProperty("--s",Math.min(1.25,Math.max(.7,h.height/420)))})}function mc(){let h=[z.falls?Xe("\u5012\u584C {0} \u6B21",z.falls):"",z.kmade?Xe("\u65B0\u5EDA\u623F\u505A\u51FA {0} \u9053",z.kmade):""].filter(Boolean).join("\u30FB");return`<div class="card"><h2>\u{1F3EE} ${Xe("\u6253\u70CA\u56C9")}</h2>
      ${te("\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>",z.money.toLocaleString(),c.get().toLocaleString())}
      ${te("\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D",z.served,z.angry)}
      ${te("\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64",z.made,z.maxTower)}${h?"<p>"+h+"</p>":""}
      <button data-x="shop" class="sub">\u{1F3EA} ${Xe("\u5546\u5E97")}</button> <button data-x="again">${Xe("\u958B\u4E0B\u4E00\u5929")}</button> <a class="sub" href="../../index.html">${Xe("\u56DE\u904A\u6232")}</a></div>`}function xu(){z.over=!0,c.add(z.money),r.day+=1,r.best.tower=Math.max(r.best.tower,z.maxTower),r.best.money=Math.max(r.best.money,z.money),r.tot.served+=z.served,r.tot.made+=z.made,r.tot.falls+=z.falls,o(),ce.innerHTML=mc(),ce.style.display="flex"}return requestAnimationFrame(fc),z}function cn(i,e,t){let n=document.createElement(i);return n.className=e,t.appendChild(n),n}function x0(i,e,t,n,s,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function y0(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}return Ru(v0);})();
