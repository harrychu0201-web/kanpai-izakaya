var Wagashi3D=(()=>{var Do=Object.defineProperty;var Tu=Object.getOwnPropertyDescriptor;var Eu=Object.getOwnPropertyNames;var Au=Object.prototype.hasOwnProperty;var Ru=(i,e)=>{for(var t in e)Do(i,t,{get:e[t],enumerable:!0})},Cu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Eu(e))!Au.call(i,s)&&s!==t&&Do(i,s,{get:()=>e[s],enumerable:!(n=Tu(e,s))||n.enumerable});return i};var ku=i=>Cu(Do({},"__esModule",{value:!0}),i);var M0={};Ru(M0,{L:()=>Ve,LANGS:()=>ic,STAFF:()=>Po,UPG:()=>ac,pickLang:()=>pu,start:()=>y0});var jc=0,cl=1,Xc=2;var _a=1,Fr=2,Ps=3,Ii=0,hn=1,Xt=2,ji=0,Is=1,hl=2,ul=3,dl=4,qc=5;var Xi=100,Yc=101,Kc=102,$c=103,Zc=104,Jc=200,Qc=201,eh=202,th=203,fl=204,pl=205,nh=206,ih=207,sh=208,ah=209,rh=210,oh=211,lh=212,ch=213,hh=214,or=0,lr=1,cr=2,gs=3,hr=4,ur=5,dr=6,fr=7,xa=0,uh=1,dh=2,ni=0,ml=1,gl=2,_l=3,xl=4,yl=5,vl=6,bl=7;var Ml=300,qi=301,Ls=302,Or=303,Br=304,pr=1e3,Kn=1001,mr=1002,Jt=1003,fh=1004;var ya=1005;var yn=1006,zr=1007;var gi=1008;var Mn=1009,Sl=1010,wl=1011,Ds=1012,Hr=1013,Bn=1014,zn=1015,Hn=1016,Gr=1017,Vr=1018,Yi=1020,Tl=35902,El=35899,Al=1021,Rl=1022,Gn=1023,pi=1026,_i=1027,va=1028,Wr=1029,Li=1030,jr=1031;var Xr=1033,ba=33776,Ma=33777,Sa=33778,wa=33779,qr=35840,Yr=35841,Kr=35842,$r=35843,Zr=36196,Jr=37492,Qr=37496,eo=37488,to=37489,Ta=37490,no=37491,io=37808,so=37809,ao=37810,ro=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,_o=37821,xo=36492,yo=36494,vo=36495,bo=36283,Mo=36284,Ea=36285,So=36286;var Js=2300,gr=2301,sr=2302,tl=2303,nl=2400,il=2401,sl=2402;var ph=3200;var Ns=0,mh=1,xi="",ln="srgb",Qs="srgb-linear",ea="linear",kt="srgb";var ar=7680;var gh=519,_h=512,xh=513,yh=514,Cl=515,vh=516,bh=517,kl=518,Pl=519,Mh=35044;var Il="300 es",kn=2e3,_s=2001;function Pu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Iu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=xs("canvas");return i.style.display="block",i}var xc={},ys=null;function Ll(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function wh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=wh(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=wh(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ks(...i){let e=i.join(" ");e in xc||(xc[e]=!0,nt(...i))}function Th(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var Eh={[or]:or,[cr]:dr,[hr]:hr,[gs]:ur,[lr]:lr,[dr]:cr,[fr]:fr,[ur]:gs},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,$s=Math.PI/180,vs=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Dl(i,e){return(i%e+e)%e}function Lu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Du(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function Nu(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function Uu(i,e=1){return e-Math.abs(Dl(i,e*2)-e)}function Fu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zu(i,e){return i+Math.random()*(e-i)}function Hu(i){return i*(.5-Math.random())}function Gu(i){i!==void 0&&(yc=i);let e=yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vu(i){return i*$s}function Wu(i){return i*vs}function ju(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qu(i,e,t,n,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),f=r((e+n)/2),p=a((e-n)/2),d=r((e-n)/2),m=a((n-e)/2),w=r((n-e)/2);switch(s){case"XYX":i.set(o*f,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*w,l*m,o*c);break;case"YXY":i.set(l*m,o*f,l*w,o*c);break;case"ZYZ":i.set(l*w,l*m,o*f,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(i,e){if(e.constructor===Float32Array)return i;let t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rh(i,e){if(e.constructor===Float32Array)return i;let t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fl={DEG2RAD:$s,RAD2DEG:vs,generateUUID:Us,clamp:_t,euclideanModulo:Dl,mapLinear:Lu,inverseLerp:Du,lerp:Zs,damp:Nu,pingpong:Uu,smoothstep:Fu,smootherstep:Ou,randInt:Bu,randFloat:zu,randFloatSpread:Hu,seededRandom:Gu,degToRad:Vu,radToDeg:Wu,isPowerOfTwo:ju,ceilPowerOfTwo:Xu,floorPowerOfTwo:Nl,setQuaternionFromProperEuler:qu,normalize:Rh,denormalize:Ah},Gl=class Gl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gl.prototype.isVector2=!0;var st=Gl,Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=a[r+0],m=a[r+1],w=a[r+2],R=a[r+3];if(p!==R||l!==d||c!==m||f!==w){let g=l*d+c*m+f*w+p*R;g<0&&(d=-d,m=-m,w=-w,R=-R,g=-g);let u=1-o;if(g<.9995){let b=Math.acos(g),D=Math.sin(b);u=Math.sin(u*b)/D,o=Math.sin(o*b)/D,l=l*u+d*o,c=c*u+m*o,f=f*u+w*o,p=p*u+R*o}else{l=l*u+d*o,c=c*u+m*o,f=f*u+w*o,p=p*u+R*o;let b=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=b,c*=b,f*=b,p*=b}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=a[r],d=a[r+1],m=a[r+2],w=a[r+3];return e[t]=o*w+f*p+l*m-c*d,e[t+1]=l*w+f*d+c*p-o*m,e[t+2]=c*w+f*m+o*d-l*p,e[t+3]=f*w-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(a/2),d=l(n/2),m=l(s/2),w=l(a/2);switch(r){case"XYZ":this._x=d*f*p+c*m*w,this._y=c*m*p-d*f*w,this._z=c*f*w+d*m*p,this._w=c*f*p-d*m*w;break;case"YXZ":this._x=d*f*p+c*m*w,this._y=c*m*p-d*f*w,this._z=c*f*w-d*m*p,this._w=c*f*p+d*m*w;break;case"ZXY":this._x=d*f*p-c*m*w,this._y=c*m*p+d*f*w,this._z=c*f*w+d*m*p,this._w=c*f*p-d*m*w;break;case"ZYX":this._x=d*f*p-c*m*w,this._y=c*m*p+d*f*w,this._z=c*f*w-d*m*p,this._w=c*f*p+d*m*w;break;case"YZX":this._x=d*f*p+c*m*w,this._y=c*m*p+d*f*w,this._z=c*f*w-d*m*p,this._w=c*f*p-d*m*w;break;case"XZY":this._x=d*f*p-c*m*w,this._y=c*m*p-d*f*w,this._z=c*f*w+d*m*p,this._w=c*f*p+d*m*w;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(f-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-n*c,this._z=a*f+r*c+n*l-s*o,this._w=r*f-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vl=class Vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),f=2*(o*t-a*s),p=2*(a*n-r*t);return this.x=t+l*c+r*p-o*f,this.y=n+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;var j=Vl,No=new j,vc=new Jn,Wl=class Wl{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],m=n[5],w=n[8],R=s[0],g=s[3],u=s[6],b=s[1],D=s[4],k=s[7],A=s[2],L=s[5],_=s[8];return a[0]=r*R+o*b+l*A,a[3]=r*g+o*D+l*L,a[6]=r*u+o*k+l*_,a[1]=c*R+f*b+p*A,a[4]=c*g+f*D+p*L,a[7]=c*u+f*k+p*_,a[2]=d*R+m*b+w*A,a[5]=d*g+m*D+w*L,a[8]=d*u+m*k+w*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*r*f-t*o*c-n*a*f+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*r-o*c,d=o*l-f*a,m=c*a-r*l,w=t*p+n*d+s*m;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=p*R,e[1]=(s*c-f*n)*R,e[2]=(o*n-s*r)*R,e[3]=d*R,e[4]=(f*t-s*l)*R,e[5]=(s*a-o*t)*R,e[6]=m*R,e[7]=(n*l-c*t)*R,e[8]=(r*t-n*a)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wl.prototype.isMatrix3=!0;var ot=Wl,Uo=new ot,bc=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yu(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===kt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===kt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:bc,fromXYZ:Mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:bc,fromXYZ:Mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var xt=Yu();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,_r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=xs("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=fi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ku=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Fo(s[r].image)):a.push(Fo(s[r]))}else a=Fo(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?_r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var $u=0,Oo=new j,mn=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,a=yn,r=gi,o=Gn,l=Mn,c=i.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Us(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ml;mn.DEFAULT_ANISOTROPY=1;var jl=class jl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],m=l[5],w=l[9],R=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-R)<.01&&Math.abs(w-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+R)<.1&&Math.abs(w+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,k=(m+1)/2,A=(u+1)/2,L=(f+d)/4,_=(p+R)/4,E=(w+g)/4;return D>k&&D>A?D<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(D),s=L/n,a=_/n):k>A?k<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(k),n=L/s,a=E/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=_/a,s=E/a),this.set(n,s,a,t),this}let b=Math.sqrt((g-w)*(g-w)+(p-R)*(p-R)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(g-w)/b,this.y=(p-R)/b,this.z=(d-f)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jl.prototype.isVector4=!0;var Wt=jl,xr=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new mn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ur=class Ur{constructor(e,t,n,s,a,r,o,l,c,f,p,d,m,w,R,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,f,p,d,m,w,R,g)}set(e,t,n,s,a,r,o,l,c,f,p,d,m,w,R,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=m,u[7]=w,u[11]=R,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ur().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),a=1/ns.setFromMatrixColumn(e,1).length(),r=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let d=r*f,m=r*p,w=o*f,R=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=m+w*c,t[5]=d-R*c,t[9]=-o*l,t[2]=R-d*c,t[6]=w+m*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*f,m=l*p,w=c*f,R=c*p;t[0]=d+R*o,t[4]=w*o-m,t[8]=r*c,t[1]=r*p,t[5]=r*f,t[9]=-o,t[2]=m*o-w,t[6]=R+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*f,m=l*p,w=c*f,R=c*p;t[0]=d-R*o,t[4]=-r*p,t[8]=w+m*o,t[1]=m+w*o,t[5]=r*f,t[9]=R-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*f,m=r*p,w=o*f,R=o*p;t[0]=l*f,t[4]=w*c-m,t[8]=d*c+R,t[1]=l*p,t[5]=R*c+d,t[9]=m*c-w,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,m=r*c,w=o*l,R=o*c;t[0]=l*f,t[4]=R-d*p,t[8]=w*p+m,t[1]=p,t[5]=r*f,t[9]=-o*f,t[2]=-c*f,t[6]=m*p+w,t[10]=d-R*p}else if(e.order==="XZY"){let d=r*l,m=r*c,w=o*l,R=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+R,t[5]=r*f,t[9]=m*p-w,t[2]=w*p-m,t[6]=o*f,t[10]=R*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,Ju)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),vi.crossVectors(n,wn),vi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),vi.crossVectors(n,wn)),vi.normalize(),Oa.crossVectors(wn,vi),s[0]=vi.x,s[4]=Oa.x,s[8]=wn.x,s[1]=vi.y,s[5]=Oa.y,s[9]=wn.y,s[2]=vi.z,s[6]=Oa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],m=n[13],w=n[2],R=n[6],g=n[10],u=n[14],b=n[3],D=n[7],k=n[11],A=n[15],L=s[0],_=s[4],E=s[8],W=s[12],G=s[1],q=s[5],z=s[9],$=s[13],F=s[2],V=s[6],he=s[10],ne=s[14],be=s[3],te=s[7],fe=s[11],xe=s[15];return a[0]=r*L+o*G+l*F+c*be,a[4]=r*_+o*q+l*V+c*te,a[8]=r*E+o*z+l*he+c*fe,a[12]=r*W+o*$+l*ne+c*xe,a[1]=f*L+p*G+d*F+m*be,a[5]=f*_+p*q+d*V+m*te,a[9]=f*E+p*z+d*he+m*fe,a[13]=f*W+p*$+d*ne+m*xe,a[2]=w*L+R*G+g*F+u*be,a[6]=w*_+R*q+g*V+u*te,a[10]=w*E+R*z+g*he+u*fe,a[14]=w*W+R*$+g*ne+u*xe,a[3]=b*L+D*G+k*F+A*be,a[7]=b*_+D*q+k*V+A*te,a[11]=b*E+D*z+k*he+A*fe,a[15]=b*W+D*$+k*ne+A*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],m=e[14],w=e[3],R=e[7],g=e[11],u=e[15],b=l*m-c*d,D=o*m-c*p,k=o*d-l*p,A=r*m-c*f,L=r*d-l*f,_=r*p-o*f;return t*(R*b-g*D+u*k)-n*(w*b-g*A+u*L)+s*(w*D-R*A+u*_)-a*(w*k-R*L+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(r*f-o*c)-n*(a*f-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],m=e[11],w=e[12],R=e[13],g=e[14],u=e[15],b=t*o-n*r,D=t*l-s*r,k=t*c-a*r,A=n*l-s*o,L=n*c-a*o,_=s*c-a*l,E=f*R-p*w,W=f*g-d*w,G=f*u-m*w,q=p*g-d*R,z=p*u-m*R,$=d*u-m*g,F=b*$-D*z+k*q+A*G-L*W+_*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(o*$-l*z+c*q)*V,e[1]=(s*z-n*$-a*q)*V,e[2]=(R*_-g*L+u*A)*V,e[3]=(d*L-p*_-m*A)*V,e[4]=(l*G-r*$-c*W)*V,e[5]=(t*$-s*G+a*W)*V,e[6]=(g*k-w*_-u*D)*V,e[7]=(f*_-d*k+m*D)*V,e[8]=(r*z-o*G+c*E)*V,e[9]=(n*G-t*z-a*E)*V,e[10]=(w*L-R*k+u*b)*V,e[11]=(p*k-f*L-m*b)*V,e[12]=(o*W-r*q-l*E)*V,e[13]=(t*q-n*W+s*E)*V,e[14]=(R*D-w*A-g*b)*V,e[15]=(f*A-p*D+d*b)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,f=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,f=r+r,p=o+o,d=a*c,m=a*f,w=a*p,R=r*f,g=r*p,u=o*p,b=l*c,D=l*f,k=l*p,A=n.x,L=n.y,_=n.z;return s[0]=(1-(R+u))*A,s[1]=(m+k)*A,s[2]=(w-D)*A,s[3]=0,s[4]=(m-k)*L,s[5]=(1-(d+u))*L,s[6]=(g+b)*L,s[7]=0,s[8]=(w+D)*_,s[9]=(g-b)*_,s[10]=(1-(d+R))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Dn.copy(this);let c=1/r,f=1/o,p=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=f,Dn.elements[5]*=f,Dn.elements[6]*=f,Dn.elements[8]*=p,Dn.elements[9]*=p,Dn.elements[10]*=p,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=kn,l=!1){let c=this.elements,f=2*a/(t-e),p=2*a/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),w,R;if(l)w=a/(r-a),R=r*a/(r-a);else if(o===kn)w=-(r+a)/(r-a),R=-2*r*a/(r-a);else if(o===_s)w=-r/(r-a),R=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=w,c[14]=R,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=kn,l=!1){let c=this.elements,f=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),w,R;if(l)w=1/(r-a),R=r/(r-a);else if(o===kn)w=-2/(r-a),R=-(r+a)/(r-a);else if(o===_s)w=-1/(r-a),R=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=w,c[14]=R,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ur.prototype.isMatrix4=!0;var Gt=Ur,ns=new j,Dn=new Gt,Zu=new j(0,0,0),Ju=new j(1,1,1),vi=new j,Oa=new j,wn=new j,Sc=new Gt,wc=new Jn,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,m),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wc.setFromEuler(this),this.setFromQuaternion(wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,Tc=new j,is=new Jn,li=new Gt,Ba=new j,js=new j,ed=new j,td=new Jn,Ec=new j(1,0,0),Ac=new j(0,1,0),Rc=new j(0,0,1),Cc={type:"added"},nd={type:"removed"},ss={type:"childadded",child:null},Bo={type:"childremoved",child:null},gn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Qn,n=new Jn,s=new j(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ot}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(js,Ba,this.up):li.lookAt(Ba,js,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),is.setFromRotationMatrix(li),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),ss.child=e,this.dispatchEvent(ss),ss.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),f=r(e.images),p=r(e.shapes),d=r(e.skeletons),m=r(e.animations),w=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),w.length>0&&(n.nodes=w)}return n.object=s,n;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new j(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let R of e.hand.values()){let g=t.getJointPose(R,n),u=this._getHandJoint(c,R);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),m=.02,w=.005;c.inputState.pinching&&d>m+w?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-w&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},za={h:0,s:0,l:0};function zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Dl(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=zo(r,a,e+1/3),this.g=zo(r,a,e),this.b=zo(r,a,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(a){a!==void 0&&parseFloat(a)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return xt.workingToColorSpace(fn.copy(this),e),Math.round(_t(fn.r*255,0,255))*65536+Math.round(_t(fn.g*255,0,255))*256+Math.round(_t(fn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,a=fn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-n)/p+2;break;case a:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=ln){xt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(za);let n=Zs(bi.h,za.h,t),s=Zs(bi.s,za.s,t),a=Zs(bi.l,za.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new et;et.NAMES=Ch;var ws=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new j,ci=new j,Ho=new j,hi=new j,as=new j,rs=new j,kc=new j,Go=new j,Vo=new j,Wo=new j,jo=new Wt,Xo=new Wt,qo=new Wt,Ti=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Nn.subVectors(s,t),ci.subVectors(n,t),Ho.subVectors(e,t);let r=Nn.dot(Nn),o=Nn.dot(ci),l=Nn.dot(Ho),c=ci.dot(ci),f=ci.dot(Ho),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let d=1/p,m=(c*l-o*f)*d,w=(r*f-o*l)*d;return a.set(1-m-w,w,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,hi.x),l.addScaledVector(r,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return jo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),jo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(jo,a.x),r.addScaledVector(Xo,a.y),r.addScaledVector(qo,a.z),r}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ci.subVectors(e,t),Nn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Nn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;as.subVectors(s,n),rs.subVectors(a,n),Go.subVectors(e,n);let l=as.dot(Go),c=rs.dot(Go);if(l<=0&&c<=0)return t.copy(n);Vo.subVectors(e,s);let f=as.dot(Vo),p=rs.dot(Vo);if(f>=0&&p<=f)return t.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),t.copy(n).addScaledVector(as,r);Wo.subVectors(e,a);let m=as.dot(Wo),w=rs.dot(Wo);if(w>=0&&m<=w)return t.copy(a);let R=m*c-l*w;if(R<=0&&c>=0&&w<=0)return o=c/(c-w),t.copy(n).addScaledVector(rs,o);let g=f*w-m*p;if(g<=0&&p-f>=0&&m-w>=0)return kc.subVectors(a,s),o=(p-f)/(p-f+(m-w)),t.copy(s).addScaledVector(kc,o);let u=1/(g+R+d);return r=R*u,o=d*u,t.copy(n).addScaledVector(as,r).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Un):Un.fromBufferAttribute(a,r),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Ga.subVectors(this.max,Xs),os.subVectors(e.a,Xs),ls.subVectors(e.b,Xs),cs.subVectors(e.c,Xs),Mi.subVectors(ls,os),Si.subVectors(cs,ls),Oi.subVectors(os,cs);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Oi.z,Oi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Oi.z,0,-Oi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Oi.y,Oi.x,0];return!Yo(t,os,ls,cs,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Yo(t,os,ls,cs,Ga))?!1:(Va.crossVectors(Mi,Si),t=[Va.x,Va.y,Va.z],Yo(t,os,ls,cs,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new j,new j,new j,new j,new j,new j,new j,new j],Un=new j,Ha=new On,os=new j,ls=new j,cs=new j,Mi=new j,Si=new j,Oi=new j,Xs=new j,Ga=new j,Va=new j,Bi=new j;function Yo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Bi.fromArray(i,a);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),f=n.dot(Bi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Zt=new j,Wa=new st,sd=0,$n=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.array)}};var na=class extends $n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends $n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends $n{constructor(e,t,n){super(new Float32Array(e),t,n)}},ad=new On,qs=new j,Ko=new j,Ts=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Ko)),this.expandByPoint(qs.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rd=0,Cn=new Gt,$o=new gn,hs=new j,Tn=new On,Ys=new On,an=new j,En=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pu(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ot().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Tn.min,Ys.min),Tn.expandByPoint(an),an.addVectors(Tn.max,Ys.max),Tn.expandByPoint(an)):(Tn.expandByPoint(Ys.min),Tn.expandByPoint(Ys.max))}Tn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)an.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(an));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)an.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),an.add(hs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new $n(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)o[W]=new j,l[W]=new j;let f=new j,p=new j,d=new j,m=new st,w=new st,R=new st,g=new j,u=new j;function b(W,G,q){c[W]=c[G]=c[q]=1,f.fromBufferAttribute(n,W),p.fromBufferAttribute(n,G),d.fromBufferAttribute(n,q),m.fromBufferAttribute(a,W),w.fromBufferAttribute(a,G),R.fromBufferAttribute(a,q),p.sub(f),d.sub(f),w.sub(m),R.sub(m);let z=1/(w.x*R.y-R.x*w.y);isFinite(z)&&(g.copy(p).multiplyScalar(R.y).addScaledVector(d,-w.y).multiplyScalar(z),u.copy(d).multiplyScalar(w.x).addScaledVector(p,-R.x).multiplyScalar(z),o[W].add(g),o[G].add(g),o[q].add(g),l[W].add(u),l[G].add(u),l[q].add(u))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let W=0,G=D.length;W<G;++W){let q=D[W],z=q.start,$=q.count;for(let F=z,V=z+$;F<V;F+=3)b(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let k=new j,A=new j,L=new j,_=new j;function E(W){L.fromBufferAttribute(s,W),_.copy(L);let G=o[W];k.copy(G),k.sub(L.multiplyScalar(L.dot(G))).normalize(),A.crossVectors(_,G);let z=A.dot(l[W])<0?-1:1;r.setXYZW(W,k.x,k.y,k.z,z)}for(let W=0,G=n.count;W<G;++W)c[W]&&E(W);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new j,a=new j,r=new j,o=new j,l=new j,c=new j,f=new j,p=new j;if(e)for(let d=0,m=e.count;d<m;d+=3){let w=e.getX(d+0),R=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,R),r.fromBufferAttribute(t,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(n,w),l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),m=0,w=0;for(let R=0,g=l.length;R<g;R++){o.isInterleavedBufferAttribute?m=l[R]*o.data.stride+o.offset:m=l[R]*f;for(let u=0;u<f;u++)d[w++]=c[m++]}return new $n(d,f,p)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let a=e.morphAttributes;for(let c in a){let f=[],p=a[c];for(let d=0,m=p.length;d<m;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zo=new j,od=new j,ld=new ot,Fn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zo.subVectors(n,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ld.getNormalMatrix(e),s=this.coplanarPoint(Zo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cd=0,ei=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Is,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=pl,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new j,Jo=new j,ja=new j,Xa=new j,sa=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jo.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(Jo);let a=e.distanceTo(t)*.5,r=-this.direction.dot(ja),o=Xa.dot(this.direction),l=-Xa.dot(ja),c=Xa.lengthSq(),f=Math.abs(1-r*r),p,d,m,w;if(f>0)if(p=r*l-o,d=r*o-l,w=a*f,p>=0)if(d>=-w)if(d<=w){let R=1/f;p*=R,d*=R,m=p*(p+r*d+2*o)+d*(r*p+d+2*l)+c}else d=a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;else d=-a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-w?(p=Math.max(0,-(-r*a+o)),d=p>0?-a:Math.min(Math.max(-a,-l),a),m=-p*p+d*(d+2*l)+c):d<=w?(p=0,d=Math.min(Math.max(-a,-l),a),m=d*(d+2*l)+c):(p=Math.max(0,-(r*a+o)),d=p>0?a:Math.min(Math.max(-a,-l),a),m=-p*p+d*(d+2*l)+c);else d=r>0?-a:a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jo).addScaledVector(ja,d),m}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(a=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(a=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-r.x,d=e.y-r.y,m=e.z-r.z,w=t.x-r.x,R=t.y-r.y,g=t.z-r.z,u=n.x-r.x,b=n.y-r.y,D=n.z-r.z,k=Math.abs(l),A=Math.abs(c),L=Math.abs(f),_,E,W,G,q,z,$,F,V,he,ne,be;if(k>=A&&k>=L?(W=l,z=p,V=w,be=u,l>=0?(_=c,E=f,G=d,q=m,$=R,F=g,he=b,ne=D):(_=f,E=c,G=m,q=d,$=g,F=R,he=D,ne=b)):A>=L?(W=c,z=d,V=R,be=b,c>=0?(_=f,E=l,G=m,q=p,$=g,F=w,he=D,ne=u):(_=l,E=f,G=p,q=m,$=w,F=g,he=u,ne=D)):(W=f,z=m,V=g,be=D,f>=0?(_=l,E=c,G=p,q=d,$=w,F=R,he=u,ne=b):(_=c,E=l,G=d,q=p,$=R,F=w,he=b,ne=u)),W===0)return null;let te=_/W,fe=E/W,xe=1/W,ze=G-te*z,tt=q-fe*z,ue=$-te*V,De=F-fe*V,He=he-te*be,Je=ne-fe*be,Ne=He*De-Je*ue,Ye=ze*Je-tt*He,It=ue*tt-De*ze;if(s){if(Ne<0||Ye<0||It<0)return null}else if((Ne<0||Ye<0||It<0)&&(Ne>0||Ye>0||It>0))return null;let Qe=Ne+Ye+It;if(Qe===0)return null;let yt=xe*(Ne*z+Ye*V+It*be);return(Qe>0?yt<0:yt>0)?null:this.at(yt/Qe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pc=new Gt,zi=new sa,qa=new Ts,Ic=new j,Ya=new j,Ka=new j,$a=new j,Qo=new j,Za=new j,Lc=new j,Ja=new j,Bt=class extends gn{constructor(e=new En,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Za.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(Qo.fromBufferAttribute(p,e),r?Za.addScaledVector(Qo,f):Za.addScaledVector(Qo.sub(t),f))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(a),zi.copy(e.ray).recast(e.near),!(qa.containsPoint(zi.origin)===!1&&(zi.intersectSphere(qa,Ic)===null||zi.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Pc.copy(a).invert(),zi.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,d=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let w=0,R=d.length;w<R;w++){let g=d[w],u=r[g.materialIndex],b=Math.max(g.start,m.start),D=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let k=b,A=D;k<A;k+=3){let L=o.getX(k),_=o.getX(k+1),E=o.getX(k+2);s=Qa(this,u,e,n,c,f,p,L,_,E),s&&(s.faceIndex=Math.floor(k/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let w=Math.max(0,m.start),R=Math.min(o.count,m.start+m.count);for(let g=w,u=R;g<u;g+=3){let b=o.getX(g),D=o.getX(g+1),k=o.getX(g+2);s=Qa(this,r,e,n,c,f,p,b,D,k),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let w=0,R=d.length;w<R;w++){let g=d[w],u=r[g.materialIndex],b=Math.max(g.start,m.start),D=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let k=b,A=D;k<A;k+=3){let L=k,_=k+1,E=k+2;s=Qa(this,u,e,n,c,f,p,L,_,E),s&&(s.faceIndex=Math.floor(k/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let w=Math.max(0,m.start),R=Math.min(l.count,m.start+m.count);for(let g=w,u=R;g<u;g+=3){let b=g,D=g+1,k=g+2;s=Qa(this,r,e,n,c,f,p,b,D,k),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hd(i,e,t,n,s,a,r,o){let l;if(e.side===hn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Ii,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function Qa(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,Ya),i.getVertexPosition(l,Ka),i.getVertexPosition(c,$a);let f=hd(i,e,t,n,Ya,Ka,$a,Lc);if(f){let p=new j;Ti.getBarycoord(Lc,Ya,Ka,$a,p),s&&(f.uv=Ti.getInterpolatedAttribute(s,o,l,c,p,new st)),a&&(f.uv1=Ti.getInterpolatedAttribute(a,o,l,c,p,new st)),r&&(f.normal=Ti.getInterpolatedAttribute(r,o,l,c,p,new j),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new j,materialIndex:0};Ti.getNormal(Ya,Ka,$a,d.normal),f.face=d,f.barycoord=p}return f}var Es=class extends mn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=Jt,f=Jt,p,d){super(null,r,o,l,c,f,s,a,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=new Ts,ud=new st(.5,.5),er=new j,Ei=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,a=new Fn,r=new Fn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],d=a[6],m=a[7],w=a[8],R=a[9],g=a[10],u=a[11],b=a[12],D=a[13],k=a[14],A=a[15];if(s[0].setComponents(c-r,m-f,u-w,A-b).normalize(),s[1].setComponents(c+r,m+f,u+w,A+b).normalize(),s[2].setComponents(c+o,m+p,u+R,A+D).normalize(),s[3].setComponents(c-o,m-p,u-R,A-D).normalize(),n)s[4].setComponents(l,d,g,k).normalize(),s[5].setComponents(c-l,m-d,u-g,A-k).normalize();else if(s[4].setComponents(c-l,m-d,u-g,A-k).normalize(),t===kn)s[5].setComponents(c+l,m+d,u+g,A+k).normalize();else if(t===_s)s[5].setComponents(l,d,g,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=ud.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(er.x=s.normal.x>0?e.max.x:e.min.x,er.y=s.normal.y>0?e.max.y:e.min.y,er.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dc=new Gt,vr=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Dc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Dc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends mn{constructor(e=[],t=qi,n,s,a,r,o,l,c,f){super(e,t,n,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends mn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends mn{constructor(e,t,n=Bn,s,a,r,o=Jt,l=Jt,c,f=pi,p=1){if(f!==pi&&f!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,a,r,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends mi{constructor(e,t=Bn,n=qi,s,a,r=Jt,o=Jt,l,c=pi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends En{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],d=0,m=0;w("z","y","x",-1,-1,n,t,e,r,a,0),w("z","y","x",1,-1,n,t,-e,r,a,1),w("x","z","y",1,1,e,n,t,s,r,2),w("x","z","y",1,-1,e,n,-t,s,r,3),w("x","y","z",1,-1,e,t,n,s,a,4),w("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2));function w(R,g,u,b,D,k,A,L,_,E,W){let G=k/_,q=A/E,z=k/2,$=A/2,F=L/2,V=_+1,he=E+1,ne=0,be=0,te=new j;for(let fe=0;fe<he;fe++){let xe=fe*q-$;for(let ze=0;ze<V;ze++){let tt=ze*G-z;te[R]=tt*b,te[g]=xe*D,te[u]=F,c.push(te.x,te.y,te.z),te[R]=0,te[g]=0,te[u]=L>0?1:-1,f.push(te.x,te.y,te.z),p.push(ze/_),p.push(1-fe/E),ne+=1}}for(let fe=0;fe<E;fe++)for(let xe=0;xe<_;xe++){let ze=d+xe+V*fe,tt=d+xe+V*(fe+1),ue=d+(xe+1)+V*(fe+1),De=d+(xe+1)+V*fe;l.push(ze,tt,De),l.push(tt,ue,De),be+=6}o.addGroup(m,be,W),m+=be,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gi=class i extends En{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new j,f=new st;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(r[d]/e+1)/2,f.y=(r[d+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends En{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],d=[],m=[],w=0,R=[],g=n/2,u=0;b(),r===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(m,2));function b(){let k=new j,A=new j,L=0,_=(t-e)/n;for(let E=0;E<=a;E++){let W=[],G=E/a,q=G*(t-e)+e;for(let z=0;z<=s;z++){let $=z/s,F=$*l+o,V=Math.sin(F),he=Math.cos(F);A.x=q*V,A.y=-G*n+g,A.z=q*he,p.push(A.x,A.y,A.z),k.set(V,_,he).normalize(),d.push(k.x,k.y,k.z),m.push($,1-G),W.push(w++)}R.push(W)}for(let E=0;E<s;E++)for(let W=0;W<a;W++){let G=R[W][E],q=R[W+1][E],z=R[W+1][E+1],$=R[W][E+1];(e>0||W!==0)&&(f.push(G,q,$),L+=3),(t>0||W!==a-1)&&(f.push(q,z,$),L+=3)}c.addGroup(u,L,0),u+=L}function D(k){let A=w,L=new st,_=new j,E=0,W=k===!0?e:t,G=k===!0?1:-1;for(let z=1;z<=s;z++)p.push(0,g*G,0),d.push(0,G,0),m.push(.5,.5),w++;let q=w;for(let z=0;z<=s;z++){let F=z/s*l+o,V=Math.cos(F),he=Math.sin(F);_.x=W*he,_.y=g*G,_.z=W*V,p.push(_.x,_.y,_.z),d.push(0,G,0),L.x=V*.5+.5,L.y=he*.5*G+.5,m.push(L.x,L.y),w++}for(let z=0;z<s;z++){let $=A+z,F=q+z;k===!0?f.push(F,F+1,$):f.push(F+1,F,$),E+=3}c.addGroup(u,E,k===!0?1:2),u+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vi=class i extends Pt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ai=class i extends En{constructor(e=[new st(0,-.5),new st(.5,0),new st(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],f=1/t,p=new j,d=new st,m=new j,w=new j,R=new j,g=0,u=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,u=e[b+1].y-e[b].y,m.x=u*1,m.y=-g,m.z=u*0,R.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:R.normalize(),l.push(R.x,R.y,R.z);break;default:g=e[b+1].x-e[b].x,u=e[b+1].y-e[b].y,m.x=u*1,m.y=-g,m.z=u*0,w.copy(m),m.x+=R.x,m.y+=R.y,m.z+=R.z,m.normalize(),l.push(m.x,m.y,m.z),R.copy(w)}for(let b=0;b<=t;b++){let D=n+b*f*s,k=Math.sin(D),A=Math.cos(D);for(let L=0;L<=e.length-1;L++){p.x=e[L].x*k,p.y=e[L].y,p.z=e[L].x*A,r.push(p.x,p.y,p.z),d.x=b/t,d.y=L/(e.length-1),o.push(d.x,d.y);let _=l[3*L+0]*k,E=l[3*L+1],W=l[3*L+0]*A;c.push(_,E,W)}}for(let b=0;b<t;b++)for(let D=0;D<e.length-1;D++){let k=D+b*e.length,A=k,L=k+e.length,_=k+e.length+1,E=k+1;a.push(A,L,E),a.push(_,E,L)}this.setIndex(a),this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var cn=class i extends En{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=e/o,d=t/l,m=[],w=[],R=[],g=[];for(let u=0;u<f;u++){let b=u*d-r;for(let D=0;D<c;D++){let k=D*p-a;w.push(k,-b,0),R.push(0,0,1),g.push(D/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let D=b+c*u,k=b+c*(u+1),A=b+1+c*(u+1),L=b+1+c*u;m.push(D,k,L),m.push(k,A,L)}this.setIndex(m),this.setAttribute("position",new Ut(w,3)),this.setAttribute("normal",new Ut(R,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Kt=class i extends En{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new j,d=new j,m=[],w=[],R=[],g=[];for(let u=0;u<=n;u++){let b=[],D=u/n,k=r+D*o,A=e*Math.cos(k),L=Math.sqrt(e*e-A*A),_=0;u===0&&r===0?_=.5/t:u===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let W=E/t,G=s+W*a;p.x=-L*Math.cos(G),p.y=A,p.z=L*Math.sin(G),w.push(p.x,p.y,p.z),d.copy(p).normalize(),R.push(d.x,d.y,d.z),g.push(W+_,1-D),b.push(c++)}f.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let D=f[u][b+1],k=f[u][b],A=f[u+1][b],L=f[u+1][b+1];(u!==0||r>0)&&m.push(D,k,L),(u!==n-1||l<Math.PI)&&m.push(k,A,L)}this.setIndex(m),this.setAttribute("position",new Ut(w,3)),this.setAttribute("normal",new Ut(R,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ca=class i extends En{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new j,m=new j,w=new j;for(let R=0;R<=n;R++){let g=r+R/n*o;for(let u=0;u<=s;u++){let b=u/s*a;m.x=(e+t*Math.cos(g))*Math.cos(b),m.y=(e+t*Math.cos(g))*Math.sin(b),m.z=t*Math.sin(g),c.push(m.x,m.y,m.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),w.subVectors(m,d).normalize(),f.push(w.x,w.y,w.z),p.push(u/s),p.push(R/n)}}for(let R=1;R<=n;R++)for(let g=1;g<=s;g++){let u=(s+1)*R+g-1,b=(s+1)*(R-1)+g-1,D=(s+1)*(R-1)+g,k=(s+1)*R+g;l.push(u,b,k),l.push(b,D,k)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nc(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Nc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ol(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var kh={clone:Ki,merge:xn},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},br=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ha=class extends ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new et(16777215),this.specular=new et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ri=class extends ei{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new et(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wi=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mr=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sr=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wr=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case il:a=e,o=2*t-n;break;case sl:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case il:r=e,l=2*n-t;break;case sl:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,w=(n-t)/(s-t),R=w*w,g=R*w,u=-d*g+2*d*R-d*w,b=(1+d)*g+(-1.5-2*d)*R+(-.5+d)*w+1,D=(-1-m)*g+(1.5+m)*R+.5*w,k=m*g-m*R;for(let A=0;A!==o;++A)a[A]=u*r[f+A]+b*r[c+A]+D*r[l+A]+k*r[p+A];return a}},Tr=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),p=1-f;for(let d=0;d!==o;++d)a[d]=r[c+d]*p+r[l+d]*f;return a}},Er=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ar=class extends Ci{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let w=(n-t)/(s-t),R=1-w;for(let g=0;g!==o;++g)a[g]=r[c+g]*R+r[l+g]*w;return a}let d=o*2,m=e-1;for(let w=0;w!==o;++w){let R=r[c+w],g=r[l+w],u=m*d+w*2,b=p[u],D=p[u+1],k=e*d+w*2,A=f[k],L=f[k+1],_=gd(n,t,b,A,s);a[w]=Ph(_,R,D,L,g)}return a}};function Ph(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function md(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function gd(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=Ph(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=md(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),tr(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Er(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ar(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case sr:t=this.InterpolantFactoryMethodSmooth;break;case tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return sr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;tr(this.settings)&&(Uc(this.settings.inTangents,e),Uc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;tr(this.settings)&&(Fc(this.settings.inTangents,e),Fc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){at("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Iu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sr,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,m=p+n;for(let w=0;w!==n;++w){let R=t[p+w];if(R!==t[d+w]||R!==t[m+w]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,d=r*n;for(let m=0;m!==n;++m)t[d+m]=t[p+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,tr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=gr;var ki=class extends An{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Js;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Rr.prototype.ValueTypeName="color";var Cr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Cr.prototype.ValueTypeName="number";var kr=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Jn.slerpFlat(a,0,r,c-o,r,c,l);return a}},ua=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kr(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends An{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Js;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Pr.prototype.ValueTypeName="vector";var rr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Oc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Oc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Oc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ir=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],w=c[p+1];if(m.global&&(m.lastIndex=0),m.test(f))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ih=new Ir,As=class{constructor(e){this.manager=e!==void 0?e:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,Lr=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=rr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let p=ds.get(r);p===void 0&&(p=[],ds.set(r,p)),p.push({onLoad:t,onError:s})}return r}let o=xs("img");function l(){f(),t&&t(this);let p=ds.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onLoad&&m.onLoad(this)}ds.delete(this),a.manager.itemEnd(e)}function c(p){f(),s&&s(p),rr.remove(`image:${e}`);let d=ds.get(this)||[];for(let m=0;m<d.length;m++){let w=d[m];w.onError&&w.onError(p)}ds.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rr.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var da=class extends As{constructor(e){super(e)}load(e,t,n,s){let a=new mn,r=new Lr(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}},fa=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rs=class extends fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},el=new Gt,Bc=new j,zc=new j,Dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nr=new j,ir=new Jn,Yn=new j,pa=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nr,ir,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nr,ir,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new j,Hc=new st,Gc=new st,pn=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Gc),t.subVectors(Gc,Hc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ma=class extends pa{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},al=class extends Dr{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new al}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=-90,ps=1,ks=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(fs,ps,e,t);s.layers=this.layers,this.add(s);let a=new pn(fs,ps,e,t);a.layers=this.layers,this.add(a);let r=new pn(fs,ps,e,t);r.layers=this.layers,this.add(r);let o=new pn(fs,ps,e,t);o.layers=this.layers,this.add(o);let l=new pn(fs,ps,e,t);l.layers=this.layers,this.add(l);let c=new pn(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,m),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Nr=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bl="\\[\\]\\.:\\/",_d=new RegExp("["+Bl+"]","g"),zl="[^"+Bl+"]",xd="[^"+Bl.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",zl),vd=/(WCOD+)?/.source.replace("WCOD",xd),bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),Sd=new RegExp("^"+yd+vd+bd+Md+"$"),wd=["material","materials","bones","map"],rl=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);wd.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=rl;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w0=new Float32Array(1);var Vc=new Gt,ga=class{constructor(e,t,n=0,s=1/0){this.ray=new sa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(e,t=!0,n=[]){return ol(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)ol(e[s],this,n,t);return n.sort(Wc),n}};function Wc(i,e){return i.distance-e.distance}function ol(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let a=i.children;for(let r=0,o=a.length;r<o;r++)ol(a[r],e,t,!0)}}var Xl=class Xl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};Xl.prototype.isMatrix2=!0;var ll=Xl;function Hl(i,e,t,n){let s=Td(n);switch(t){case Al:return i*e;case va:return i*e/s.components*s.byteLength;case Wr:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case jr:return i*e*2/s.components*s.byteLength;case Rl:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Xr:return i*e*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yr:case $r:return Math.max(i,16)*Math.max(e,8)/4;case qr:case Kr:return Math.max(i,8)*Math.max(e,8)/2;case Zr:case Jr:case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case Ta:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xo:case yo:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bo:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Td(i){switch(i){case Mn:case Sl:return{byteLength:1,components:1};case Ds:case wl:case Hn:return{byteLength:2,components:1};case Gr:case Vr:return{byteLength:2,components:4};case Bn:case Hr:case zn:return{byteLength:4,components:1};case Tl:case El:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function eu(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Ad(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let f=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,f);else{p.sort((m,w)=>m.start-w.start);let d=0;for(let m=1;m<p.length;m++){let w=p[d],R=p[m];R.start<=w.start+w.count+1?w.count=Math.max(w.count,R.start+R.count-w.start):(++d,p[d]=R)}p.length=d+1;for(let m=0,w=p.length;m<w;m++){let R=p[m];i.bufferSubData(c,R.start*f.BYTES_PER_ELEMENT,f,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vf=`#ifdef USE_ENVMAP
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
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
}`,Af=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform float backgroundBlurriness;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Rd,alphahash_pars_fragment:Cd,alphamap_fragment:kd,alphamap_pars_fragment:Pd,alphatest_fragment:Id,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Nd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:zd,iridescence_fragment:Hd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:jd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Kd,color_vertex:$d,common:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:af,envmap_fragment:rf,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:vf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:df,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:xf,lights_pars_begin:yf,lights_toon_fragment:bf,lights_toon_pars_fragment:Mf,lights_phong_fragment:Sf,lights_phong_pars_fragment:wf,lights_physical_fragment:Tf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Af,lights_fragment_maps:Rf,lights_fragment_end:Cf,lightprobes_pars_fragment:kf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Nf,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:Hf,morphcolor_vertex:Gf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Wf,morphtarget_vertex:jf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:Kf,normal_vertex:$f,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:ap,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:_p,specularmap_fragment:xp,specularmap_pars_fragment:yp,tonemapping_fragment:vp,tonemapping_pars_fragment:bp,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Tp,uv_vertex:Ep,worldpos_vertex:Ap,background_vert:Rp,background_frag:Cp,backgroundCube_vert:kp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Lp,depth_vert:Dp,depth_frag:Np,distance_vert:Up,distance_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:Hp,meshbasic_vert:Gp,meshbasic_frag:Vp,meshlambert_vert:Wp,meshlambert_frag:jp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Kp,meshphong_vert:$p,meshphong_frag:Zp,meshphysical_vert:Jp,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:am,sprite_vert:rm,sprite_frag:om},Oe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},si={basic:{uniforms:xn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:xn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:xn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:xn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:xn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:xn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:xn([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:xn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:xn([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:xn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:xn([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:xn([Oe.common,Oe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:xn([Oe.lights,Oe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};si.physical={uniforms:xn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var wo={r:0,b:0,g:0},lm=new Gt,tu=new ot;tu.set(-1,0,0,0,1,0,0,0,1);function cm(i,e,t,n,s,a){let r=new et(0),o=s===!0?0:1,l,c,f=null,p=0,d=null;function m(b){let D=b.isScene===!0?b.background:null;if(D&&D.isTexture){let k=b.backgroundBlurriness>0;D=e.get(D,k)}return D}function w(b){let D=!1,k=m(b);k===null?g(r,o):k&&k.isColor&&(g(k,1),D=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(b,D){let k=m(D);k&&k.isCubeTexture?(c===void 0&&(c=new Bt(new rn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ki(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,L,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=k,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(D.backgroundRotation)).transpose(),k.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tu),c.material.toneMapped=xt.getTransfer(k.colorSpace)!==kt,(f!==k||p!==k.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=k,p=k.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):k&&k.isTexture&&(l===void 0&&(l=new Bt(new cn(2,2),new ti({name:"BackgroundMaterial",uniforms:Ki(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=k,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=xt.getTransfer(k.colorSpace)!==kt,k.matrixAutoUpdate===!0&&k.updateMatrix(),l.material.uniforms.uvTransform.value.copy(k.matrix),(f!==k||p!==k.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=k,p=k.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,D){b.getRGB(wo,Ol(i)),t.buffers.color.setClear(wo.r,wo.g,wo.b,D,a)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,D=1){r.set(b),o=D,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(r,o)},render:w,addToRenderList:R,dispose:u}}function hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(q,z,$,F,V){let he=!1,ne=p(q,F,$,z);a!==ne&&(a=ne,c(a.object)),he=m(q,F,$,V),he&&w(q,F,$,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(he||r)&&(r=!1,k(q,z,$,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function p(q,z,$,F){let V=F.wireframe===!0,he=n[z.id];he===void 0&&(he={},n[z.id]=he);let ne=q.isInstancedMesh===!0?q.id:0,be=he[ne];be===void 0&&(be={},he[ne]=be);let te=be[$.id];te===void 0&&(te={},be[$.id]=te);let fe=te[V];return fe===void 0&&(fe=d(l()),te[V]=fe),fe}function d(q){let z=[],$=[],F=[];for(let V=0;V<t;V++)z[V]=0,$[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:F,object:q,attributes:{},index:null}}function m(q,z,$,F){let V=a.attributes,he=z.attributes,ne=0,be=$.getAttributes();for(let te in be)if(be[te].location>=0){let xe=V[te],ze=he[te];if(ze===void 0&&(te==="instanceMatrix"&&q.instanceMatrix&&(ze=q.instanceMatrix),te==="instanceColor"&&q.instanceColor&&(ze=q.instanceColor)),xe===void 0||xe.attribute!==ze||ze&&xe.data!==ze.data)return!0;ne++}return a.attributesNum!==ne||a.index!==F}function w(q,z,$,F){let V={},he=z.attributes,ne=0,be=$.getAttributes();for(let te in be)if(be[te].location>=0){let xe=he[te];xe===void 0&&(te==="instanceMatrix"&&q.instanceMatrix&&(xe=q.instanceMatrix),te==="instanceColor"&&q.instanceColor&&(xe=q.instanceColor));let ze={};ze.attribute=xe,xe&&xe.data&&(ze.data=xe.data),V[te]=ze,ne++}a.attributes=V,a.attributesNum=ne,a.index=F}function R(){let q=a.newAttributes;for(let z=0,$=q.length;z<$;z++)q[z]=0}function g(q){u(q,0)}function u(q,z){let $=a.newAttributes,F=a.enabledAttributes,V=a.attributeDivisors;$[q]=1,F[q]===0&&(i.enableVertexAttribArray(q),F[q]=1),V[q]!==z&&(i.vertexAttribDivisor(q,z),V[q]=z)}function b(){let q=a.newAttributes,z=a.enabledAttributes;for(let $=0,F=z.length;$<F;$++)z[$]!==q[$]&&(i.disableVertexAttribArray($),z[$]=0)}function D(q,z,$,F,V,he,ne){ne===!0?i.vertexAttribIPointer(q,z,$,V,he):i.vertexAttribPointer(q,z,$,F,V,he)}function k(q,z,$,F){R();let V=F.attributes,he=$.getAttributes(),ne=z.defaultAttributeValues;for(let be in he){let te=he[be];if(te.location>=0){let fe=V[be];if(fe===void 0&&(be==="instanceMatrix"&&q.instanceMatrix&&(fe=q.instanceMatrix),be==="instanceColor"&&q.instanceColor&&(fe=q.instanceColor)),fe!==void 0){let xe=fe.normalized,ze=fe.itemSize,tt=e.get(fe);if(tt===void 0)continue;let ue=tt.buffer,De=tt.type,He=tt.bytesPerElement,Je=De===i.INT||De===i.UNSIGNED_INT||fe.gpuType===Hr;if(fe.isInterleavedBufferAttribute){let Ne=fe.data,Ye=Ne.isInterleavedBuffer===!0?Ne.stride:Ne.itemSize,It=fe.offset;if(Ne.isInstancedInterleavedBuffer||Ne.isInstancedBufferAttribute){for(let Qe=0;Qe<te.locationSize;Qe++)u(te.location+Qe,Ne.meshPerAttribute);q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let Qe=0;Qe<te.locationSize;Qe++)g(te.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Qe=0;Qe<te.locationSize;Qe++)D(te.location+Qe,ze/te.locationSize,De,xe,Ye*He,(It+ze/te.locationSize*Qe)*He,Je)}else{if(fe.isInstancedBufferAttribute){for(let Ne=0;Ne<te.locationSize;Ne++)u(te.location+Ne,fe.meshPerAttribute);q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ne=0;Ne<te.locationSize;Ne++)g(te.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Ne=0;Ne<te.locationSize;Ne++)D(te.location+Ne,ze/te.locationSize,De,xe,ze*He,ze/te.locationSize*Ne*He,Je)}}else if(ne!==void 0){let xe=ne[be];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(te.location,xe);break;case 3:i.vertexAttrib3fv(te.location,xe);break;case 4:i.vertexAttrib4fv(te.location,xe);break;default:i.vertexAttrib1fv(te.location,xe)}}}}b()}function A(){W();for(let q in n){let z=n[q];for(let $ in z){let F=z[$];for(let V in F){let he=F[V];for(let ne in he)f(he[ne].object),delete he[ne];delete F[V]}}delete n[q]}}function L(q){if(n[q.id]===void 0)return;let z=n[q.id];for(let $ in z){let F=z[$];for(let V in F){let he=F[V];for(let ne in he)f(he[ne].object),delete he[ne];delete F[V]}}delete n[q.id]}function _(q){for(let z in n){let $=n[z];for(let F in $){let V=$[F];if(V[q.id]===void 0)continue;let he=V[q.id];for(let ne in he)f(he[ne].object),delete he[ne];delete V[q.id]}}}function E(q){for(let z in n){let $=n[z],F=q.isInstancedMesh===!0?q.id:0,V=$[F];if(V!==void 0){for(let he in V){let ne=V[he];for(let be in ne)f(ne[be].object),delete ne[be];delete V[he]}delete $[F],Object.keys($).length===0&&delete n[z]}}}function W(){G(),r=!0,a!==s&&(a=s,c(a.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:G,dispose:A,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:R,enableAttribute:g,disableUnusedAttributes:b}}function um(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function dm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==zn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(nt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),k=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:b,maxVaryings:D,maxFragmentUniforms:k,maxSamples:A,samples:L}}function fm(i){let e=this,t=null,n=0,s=!1,a=!1,r=new Fn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,m){let w=p.clippingPlanes,R=p.clipIntersection,g=p.clipShadows,u=i.get(p);if(!s||w===null||w.length===0||a&&!g)a?f(null):c();else{let b=a?0:n,D=b*4,k=u.clippingState||null;l.value=k,k=f(w,d,D,m);for(let A=0;A!==D;++A)k[A]=t[A];u.clippingState=k,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,m,w){let R=p!==null?p.length:0,g=null;if(R!==0){if(g=l.value,w!==!0||g===null){let u=m+R*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<u)&&(g=new Float32Array(u));for(let D=0,k=m;D!==R;++D,k+=4)r.copy(p[D]).applyMatrix4(b,o),r.normal.toArray(g,k),g[k+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,g}}var Ca=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),a=new ti({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ji});a.uniforms.tEquirect.value=t;let r=new Bt(s,a),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=yn),new ks(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},Lh=256,pm=3,mm=20,nu=256,iu=16,gm=3,_m=new j,xm=new et,Eo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Bt(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=_m}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,w=l.autoClearStencil,R=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(e.background=l.getClearColor(xm));let g=new ks(n,s,f);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=w,e.background=R,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lh,Nl(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===Ls?this._setSize(e.image.length===0?Lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dh(e,!1,!1),n=Math.log2(e)-pm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qi||e.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=vm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/iu);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-gm)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bm());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}};function Dh(i,e,t){return new Ca(i,{minFilter:gi,generateMipmaps:e,type:Hn,colorSpace:Qs,depthBuffer:t})}function ka(i,e,t){return new ti({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:hn,blending:ji,depthTest:!1,depthWrite:!1})}function ym(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nu}u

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
	`)}function vm(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iu}},`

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
	`)}function bm(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`)}function Nh(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?r(d):a(d)}function a(d){if(d&&d.isTexture){let m=d.mapping;if(m===Or||m===Br)if(e.has(d)){let w=e.get(d).texture;return o(w,d.mapping)}else{let w=d.image;if(w&&w.height>0){let R=new Ca(w.height);return R.fromEquirectangularTexture(i,d),e.set(d,R),d.addEventListener("dispose",c),o(R.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,w=m===Or||m===Br,R=m===qi||m===Ls;if(w||R){let g=t.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Eo(i)),g=w?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return w&&b&&b.height>0||R&&b&&l(b)?(n===null&&(n=new Eo(i)),g=w?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,m){return m===Or?d.mapping=qi:m===Br&&(d.mapping=Ls),d}function l(d){let m=0,w=6;for(let R=0;R<w;R++)d[R]!==void 0&&m++;return m===w}function c(d){let m=d.target;m.removeEventListener("dispose",c);let w=e.get(m);w!==void 0&&(e.delete(m),w.dispose())}function f(d){let m=d.target;m.removeEventListener("dispose",f);let w=t.get(m);w!==void 0&&(t.delete(m),w.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Sm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function wm(i,e,t,n){let s={},a=new WeakMap,r=new FinalizationRegistry(w=>delete s[w]);function o(w){l(w.target)}function l(w){w.index!==null&&e.remove(w.index);for(let g in w.attributes)e.remove(w.attributes[g]);w.removeEventListener("dispose",o),delete s[w.id],r.unregister(w);let R=a.get(w);R&&(e.remove(R),a.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function c(w,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),r.register(R,R.id,R),t.memory.geometries++),R}function f(w){let R=w.attributes;for(let g in R)e.update(R[g],i.ARRAY_BUFFER)}function p(w){let R=w.index,g=w.attributes.position,u=0;if(g===void 0)return;let b=R!==null?R.array.length:g.array.length/3-1,D=g.count>=65535?ia:na,k=new D(Math.ceil(b/3)*6,1),A=k.array;if(R!==null){let _=R.array;u=R.version;for(let E=0,W=0;E<b;E+=3){let G=_[E+0],q=_[E+1],z=_[E+2];A[W++]=G,A[W++]=q,A[W++]=q,A[W++]=z,A[W++]=z,A[W++]=G}}else{u=g.version;for(let _=0,E=0;_<b;_+=3){let W=_+0,G=_+1,q=_+2;A[E++]=W,A[E++]=G,A[E++]=G,A[E++]=q,A[E++]=q,A[E++]=W}}k.version=u;let L=a.get(w);L&&e.remove(L),a.set(w,k)}function d(w){let R=a.get(w);if(R){let g=w.index;g!==null&&R.version<g.version&&p(w)}else p(w);return a.get(w)}function m(){for(let w in s){let R=s[w].deref();R!==void 0&&l(R)}}return{get:c,update:f,getWireframeAttribute:d,dispose:m}}function Tm(i,e,t){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,d){i.drawElements(n,d,a,p*r),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,a,p*r,m),t.update(d,n,m))}function f(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,p,0,m);let R=0;for(let g=0;g<m;g++)R+=d[g];t.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Em(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:at("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,e,t){let n=new WeakMap,s=new Wt;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==p){let W=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",W)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],D=0;m===!0&&(D=1),w===!0&&(D=2),R===!0&&(D=3);let k=o.attributes.position.count*D,A=1;k>e.maxTextureSize&&(A=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);let L=new Float32Array(k*A*4*p),_=new ta(L,k,A,p);_.type=zn,_.needsUpdate=!0;let E=D*4;for(let G=0;G<p;G++){let q=g[G],z=u[G],$=b[G],F=k*A*4*G;for(let V=0;V<q.count;V++){let he=V*E;m===!0&&(s.fromBufferAttribute(q,V),L[F+he+0]=s.x,L[F+he+1]=s.y,L[F+he+2]=s.z,L[F+he+3]=0),w===!0&&(s.fromBufferAttribute(z,V),L[F+he+4]=s.x,L[F+he+5]=s.y,L[F+he+6]=s.z,L[F+he+7]=0),R===!0&&(s.fromBufferAttribute($,V),L[F+he+8]=s.x,L[F+he+9]=s.y,L[F+he+10]=s.z,L[F+he+11]=$.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new st(k,A)},n.set(o,d),o.addEventListener("dispose",W)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let R=0;R<c.length;R++)m+=c[R];let w=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",w),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Rm(i,e,t,n,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,d=e.get(c,p);if(a.get(d)!==f&&(e.update(d),a.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==f&&(m.update(),a.set(m,f))}return d}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}var Cm={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[xl]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[bl]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function km(i,e,t,n,s,a){let r=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new En;f.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let p=new br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(f,p),m=new ma(-1,1,1,-1,0,1),w=null,R=null,g=!1,u,b=null,D=[],k=!1;this.setSize=function(A,L){r.setSize(A,L),o!==null&&o.setSize(A,L),l!==null&&l.setSize(A,L);for(let _=0;_<D.length;_++){let E=D[_];E.setSize&&E.setSize(A,L)}},this.setEffects=function(A){D=A,k=D.length>0&&D[0].isRenderPass===!0;let L=r.width,_=r.height;D.length>0&&o===null&&(o=new vn(L,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(L,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&D.some(W=>W.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new mi(L,_),a===!0&&(c.format=_i,c.type=Yi)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let W=0;W<D.length;W++){let G=D[W];G.setSize&&G.setSize(L,_),E&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(A,L){if(g||A.toneMapping===ni&&D.length===0)return!1;if(b=L,L!==null){let _=L.width,E=L.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return k===!1&&A.setRenderTarget(r),u=A.toneMapping,A.toneMapping=ni,!0},this.hasRenderPass=function(){return k},this.end=function(A,L){A.toneMapping=u,g=!0;let _=r,E=o;for(let W=0;W<D.length;W++){let G=D[W];G.enabled!==!1&&(G.render(A,E,_,L),G.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(w!==A.outputColorSpace||R!==A.toneMapping){w=A.outputColorSpace,R=A.toneMapping,p.defines={},xt.getTransfer(w)===kt&&(p.defines.SRGB_TRANSFER="");let W=Cm[R];W&&(p.defines[W]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(b),A.render(d,m),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var su=new mn,au=new mi(1,1),ru=new oa(1),ou=new ta,lu=new yr,cu=new aa,Fh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Hh=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=Fh[s];if(a===void 0&&(a=new Float32Array(s),Fh[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ro(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),tn(t,n)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),tn(t,n)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),tn(t,n)}}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Co(i){return i.version===0&&(i.compareFunction=Pl,i.needsUpdate=!0),i}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Co(au):a=su,t.setTexture2D(e||a,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lu,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Co(ru):a=cu,t.setTextureCube(e||a,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ou,s)}function $m(i){switch(i){case 5126:return Pm;case 35664:return Im;case 35665:return Lm;case 35666:return Dm;case 35674:return Nm;case 35675:return Um;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Km}}function Zm(i,e){i.uniform1fv(this.addr,e)}function Jm(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function Qm(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function eg(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function tg(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ng(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ig(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sg(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function rg(i,e){i.uniform3iv(this.addr,e)}function og(i,e){i.uniform4iv(this.addr,e)}function lg(i,e){i.uniform1uiv(this.addr,e)}function cg(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function ug(i,e){i.uniform4uiv(this.addr,e)}function dg(i,e,t){let n=this.cache,s=e.length,a=Ro(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Co(au):r=su;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function fg(i,e,t){let n=this.cache,s=e.length,a=Ro(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||lu,a[r])}function pg(i,e,t){let n=this.cache,s=e.length,a=Ro(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Co(ru):r=cu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function mg(i,e,t){let n=this.cache,s=e.length,a=Ro(t,s);en(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ou,a[r])}function gg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Qm;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return ag;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function Gh(i,e){i.seq.push(e),i.map[e.id]=e}function _g(i,e,t){let n=i.name,s=n.length;for(ql.lastIndex=0;;){let a=ql.exec(n),r=ql.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Gh(t,c===void 0?new Kl(o,i,e):new $l(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Zl(o),Gh(t,p)),t=p}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);_g(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xg=37297,yg=0;function vg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Wh=new ot;function bg(i){xt._getMatrix(Wh,xt.workingColorSpace,i);let e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+vg(i.getShaderSource(e),o)}else return a}function Mg(i,e){let t=bg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sg={[ml]:"Linear",[gl]:"Reinhard",[_l]:"Cineon",[xl]:"ACESFilmic",[vl]:"AgX",[bl]:"Neutral",[yl]:"Custom"};function wg(i,e){let t=Sg[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var To=new j;function Tg(){xt.getLuminanceCoefficients(To);let i=To.x.toFixed(4),e=To.y.toFixed(4),t=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Ra(i){return i!==""}function Xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(Cg,kg)}function kg(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jl(t)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Pg,Ig)}function Ig(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Kh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Lg={[_a]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Dg(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[Ls]:"ENVMAP_MODE_REFRACTION"};function Ug(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fg={[xa]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function Og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[i.combine]||"ENVMAP_BLENDING_NONE"}function Bg(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Dg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ug(t),p=Og(t),d=Eg(t),m=Ag(a),w=s.createProgram(),R,g,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ra).join(`
`),R.length>0&&(R+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(R=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?gt.tonemapping_pars_fragment:"",t.toneMapping!==ni?wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),r=Jl(r),r=Xh(r,t),r=qh(r,t),o=Jl(o),o=Xh(o,t),o=qh(o,t),r=Yh(r),o=Yh(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,R=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=u+R+r,D=u+g+o,k=Vh(s,s.VERTEX_SHADER,b),A=Vh(s,s.FRAGMENT_SHADER,D);s.attachShader(w,k),s.attachShader(w,A),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function L(G){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(w)||"",z=s.getShaderInfoLog(k)||"",$=s.getShaderInfoLog(A)||"",F=q.trim(),V=z.trim(),he=$.trim(),ne=!0,be=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,k,A);else{let te=jh(s,k,"vertex"),fe=jh(s,A,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+F+`
`+te+`
`+fe)}else F!==""?nt("WebGLProgram: Program Info Log:",F):(V===""||he==="")&&(be=!1);be&&(G.diagnostics={runnable:ne,programLog:F,vertexShader:{log:V,prefix:R},fragmentShader:{log:he,prefix:g}})}s.deleteShader(k),s.deleteShader(A),_=new Fs(s,w),E=Rg(s,w)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(w,xg)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=k,this.fragmentShader=A,this}var zg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=zg++,this.code=e,this.usedTimes=0}};function Hg(i){return i===Li||i===Ta||i===Ea}function Gg(i,e,t,n,s,a){let r=new Ms,o=new Ql,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function w(_,E,W,G,q,z){let $=G.fog,F=q.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,he=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ne=e.get(_.envMap||V,he),be=d[_.type],te=n.precision;_.precision!==null&&(te=n.getMaxPrecision(_.precision),te!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",te,"instead."));let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xe=fe!==void 0?fe.length:0,ze=0;F.morphAttributes.position!==void 0&&(ze=1),F.morphAttributes.normal!==void 0&&(ze=2),F.morphAttributes.color!==void 0&&(ze=3);let tt,ue,De,He;if(be){let ke=si[be];tt=ke.vertexShader,ue=ke.fragmentShader}else{tt=_.vertexShader,ue=_.fragmentShader;let ke=o.getVertexShaderStage(_),dt=o.getFragmentShaderStage(_);o.update(_,ke,dt),De=ke.id,He=dt.id}let Je=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),Ye=q.isInstancedMesh===!0,It=q.isBatchedMesh===!0,Qe=!!_.map,yt=!!_.matcap,wt=!!ne,ht=wt&&ne.isPMREMTexture===!0,jt=!!_.aoMap,Mt=!!_.lightMap,Ft=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,Ie=!!_.displacementMap,Re=!!_.emissiveMap,lt=!!_.metalnessMap,zt=!!_.roughnessMap,Nt=_.anisotropy>0,X=_.clearcoat>0,qt=_.diffuseRoughness>0,Ue=_.dispersion>0,pt=_.retroreflectivity>0,N=_.iridescence>0,Lt=_.sheen>0,je=_.transmission>0,Ke=Nt&&!!_.anisotropyMap,I=X&&!!_.clearcoatMap,M=X&&!!_.clearcoatNormalMap,Z=X&&!!_.clearcoatRoughnessMap,ye=qt&&!!_.diffuseRoughnessMap,pe=N&&!!_.iridescenceMap,Te=N&&!!_.iridescenceThicknessMap,Ee=Lt&&!!_.sheenColorMap,se=Lt&&!!_.sheenRoughnessMap,ae=!!_.specularMap,we=!!_.specularColorMap,O=!!_.specularIntensityMap,le=je&&!!_.transmissionMap,ie=je&&!!_.thicknessMap,Se=!!_.gradientMap,ve=!!_.alphaMap,Me=_.alphaTest>0,$e=!!_.alphaHash,ct=!!_.extensions,me=ni;_.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(me=i.toneMapping);let Ze=ht?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,qe={shaderID:be,shaderType:_.type,shaderName:_.name,vertexShader:tt,fragmentShader:ue,defines:_.defines,customVertexShaderID:De,customFragmentShaderID:He,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:te,batching:It,batchingColor:It&&q._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&q.instanceColor!==null,instancingMorph:Ye&&q.morphTexture!==null,outputColorSpace:Je===null?i.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Qe,matcap:yt,envMap:wt,envMapMode:wt&&ne.mapping,envMapPMREM:ht,envMapMaxLod:ht?Ze.length-1:null,envMapSize:ht?Ze[0].width:null,aoMap:jt,lightMap:Mt,bumpMap:Ft,normalMap:Tt,displacementMap:Ie,emissiveMap:Re,normalMapObjectSpace:Tt&&_.normalMapType===mh,normalMapTangentSpace:Tt&&_.normalMapType===Ns,packedNormalMap:Tt&&_.normalMapType===Ns&&Hg(_.normalMap.format),metalnessMap:lt,roughnessMap:zt,anisotropy:Nt,anisotropyMap:Ke,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:qt,diffuseRoughnessMap:ye,dispersion:Ue,retroreflection:pt,iridescence:N,iridescenceMap:pe,iridescenceThicknessMap:Te,sheen:Lt,sheenColorMap:Ee,sheenRoughnessMap:se,specularMap:ae,specularColorMap:we,specularIntensityMap:O,transmission:je,transmissionMap:le,thicknessMap:ie,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:Me,alphaHash:$e,combine:_.combine,mapUv:Qe&&m(_.map.channel),aoMapUv:jt&&m(_.aoMap.channel),lightMapUv:Mt&&m(_.lightMap.channel),bumpMapUv:Ft&&m(_.bumpMap.channel),normalMapUv:Tt&&m(_.normalMap.channel),displacementMapUv:Ie&&m(_.displacementMap.channel),emissiveMapUv:Re&&m(_.emissiveMap.channel),metalnessMapUv:lt&&m(_.metalnessMap.channel),roughnessMapUv:zt&&m(_.roughnessMap.channel),anisotropyMapUv:Ke&&m(_.anisotropyMap.channel),clearcoatMapUv:I&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&m(_.sheenRoughnessMap.channel),specularMapUv:ae&&m(_.specularMap.channel),specularColorMapUv:we&&m(_.specularColorMap.channel),specularIntensityMapUv:O&&m(_.specularIntensityMap.channel),transmissionMapUv:le&&m(_.transmissionMap.channel),thicknessMapUv:ie&&m(_.thicknessMap.channel),alphaMapUv:ve&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Tt||Nt),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!F.attributes.uv&&(Qe||ve),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ne,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ze,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(ke=>ke.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Qe&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:Re&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function R(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let W in _.defines)E.push(W),E.push(_.defines[W]);return _.isRawShaderMaterial===!1&&(g(E,_),u(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function u(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function b(_){let E=d[_.type],W;if(E){let G=si[E];W=kh.clone(G.uniforms)}else W=_.uniforms;return W}function D(_,E){let W=f.get(E);return W!==void 0?++W.usedTimes:(W=new Bg(i,E,_,s),c.push(W),f.set(E,W)),W}function k(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function L(){o.dispose()}return{getParameters:w,getProgramCacheKey:R,getUniforms:b,acquireProgram:D,releaseProgram:k,releaseShaderCache:A,programs:c,dispose:L}}function Vg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,w,R,g,u){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:m,material:w,materialVariant:r(d),groupOrder:R,renderOrder:d.renderOrder,z:g,group:u},i[e]=b):(b.id=d.id,b.object=d,b.geometry=m,b.material=w,b.materialVariant=r(d),b.groupOrder=R,b.renderOrder=d.renderOrder,b.z=g,b.group=u),e++,b}function l(d,m,w,R,g,u,b){b.reversedDepth===!0&&(g=-g);let D=o(d,m,w,R,g,u);w.transmission>0?n.push(D):w.transparent===!0?s.push(D):t.push(D)}function c(d,m,w,R,g,u){let b=o(d,m,w,R,g,u);w.transmission>0?n.unshift(b):w.transparent===!0?s.unshift(b):t.unshift(b)}function f(d,m){t.length>1&&t.sort(d||Wg),n.length>1&&n.sort(m||$h),s.length>1&&s.sort(m||$h)}function p(){for(let d=e,m=i.length;d<m;d++){let w=i[d];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function jg(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Zh,i.set(n,[r])):s>=a.length?(r=new Zh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new et};break;case"SpotLight":t={position:new j,direction:new j,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yg=0;function Kg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){let e=new Xg,t=qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,a=new Gt,r=new Gt;function o(c){let f=0,p=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let m=0,w=0,R=0,g=0,u=0,b=0,D=0,k=0,A=0,L=0,_=0,E=0,W=0,G=0;c.sort(Kg);for(let z=0,$=c.length;z<$;z++){let F=c[z],V=F.color,he=F.intensity,ne=F.distance,be=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Li?be=F.shadow.map.texture:be=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=V.r*he,p+=V.g*he,d+=V.b*he;else if(F.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(F.sh.coefficients[te],he);G++}else if(F.isSunLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let fe=F.shadow,xe=t.get(F);xe.shadowIntensity=fe.intensity,xe.shadowBias=fe.bias,xe.shadowNormalBias=fe.normalBias,xe.shadowRadius=fe.radius,xe.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),n.sunShadow[w]=xe,n.sunShadowMap[w]=be;let ze=fe.getViewportCount();for(let tt=0;tt<ze;tt++)n.sunShadowMatrix[R+tt]=fe.getMatrix(tt),n.sunShadowCascade[R+tt]=fe._cascadeData[tt];R+=ze,w++}n.sun[m]=te,m++}else if(F.isDirectionalLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let fe=F.shadow,xe=t.get(F);xe.shadowIntensity=fe.intensity,xe.shadowBias=fe.bias,xe.shadowNormalBias=fe.normalBias,xe.shadowRadius=fe.radius,xe.shadowMapSize=fe.mapSize,n.directionalShadow[g]=xe,n.directionalShadowMap[g]=be,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=te,g++}else if(F.isSpotLight){let te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(V).multiplyScalar(he),te.distance=ne,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,n.spot[b]=te;let fe=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,fe.updateMatrices(F),F.castShadow&&W++),n.spotLightMatrix[b]=fe.matrix,F.castShadow){let xe=t.get(F);xe.shadowIntensity=fe.intensity,xe.shadowBias=fe.bias,xe.shadowNormalBias=fe.normalBias,xe.shadowRadius=fe.radius,xe.shadowMapSize=fe.mapSize,n.spotShadow[b]=xe,n.spotShadowMap[b]=be,_++}b++}else if(F.isRectAreaLight){let te=e.get(F);te.color.copy(V).multiplyScalar(he),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),n.rectArea[D]=te,D++}else if(F.isPointLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let fe=F.shadow,xe=t.get(F);xe.shadowIntensity=fe.intensity,xe.shadowBias=fe.bias,xe.shadowNormalBias=fe.normalBias,xe.shadowRadius=fe.radius,xe.shadowMapSize=fe.mapSize,xe.shadowCameraNear=fe.camera.near,xe.shadowCameraFar=fe.camera.far,n.pointShadow[u]=xe,n.pointShadowMap[u]=be,n.pointShadowMatrix[u]=F.shadow.matrix,L++}n.point[u]=te,u++}else if(F.isHemisphereLight){let te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(he),te.groundColor.copy(F.groundColor).multiplyScalar(he),n.hemi[k]=te,k++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let q=n.hash;(q.sunLength!==m||q.directionalLength!==g||q.pointLength!==u||q.spotLength!==b||q.rectAreaLength!==D||q.hemiLength!==k||q.numSunShadows!==w||q.numDirectionalShadows!==A||q.numPointShadows!==L||q.numSpotShadows!==_||q.numSpotMaps!==E||q.numLightProbes!==G)&&(n.sun.length=m,n.directional.length=g,n.spot.length=b,n.rectArea.length=D,n.point.length=u,n.hemi.length=k,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-W,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=G,q.sunLength=m,q.directionalLength=g,q.pointLength=u,q.spotLength=b,q.rectAreaLength=D,q.hemiLength=k,q.numSunShadows=w,q.numDirectionalShadows=A,q.numPointShadows=L,q.numSpotShadows=_,q.numSpotMaps=E,q.numLightProbes=G,n.version=Yg++)}function l(c,f){let p=0,d=0,m=0,w=0,R=0,g=0,u=f.matrixWorldInverse;for(let b=0,D=c.length;b<D;b++){let k=c[b];if(k.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(k.matrixWorld),A.direction.transformDirection(u),p++}else if(k.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(k.matrixWorld),s.setFromMatrixPosition(k.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),d++}else if(k.isSpotLight){let A=n.spot[w];A.position.setFromMatrixPosition(k.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(k.matrixWorld),s.setFromMatrixPosition(k.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),w++}else if(k.isRectAreaLight){let A=n.rectArea[R];A.position.setFromMatrixPosition(k.matrixWorld),A.position.applyMatrix4(u),r.identity(),a.copy(k.matrixWorld),a.premultiply(u),r.extractRotation(a),A.halfWidth.set(k.width*.5,0,0),A.halfHeight.set(0,k.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),R++}else if(k.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(k.matrixWorld),A.position.applyMatrix4(u),m++}else if(k.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(k.matrixWorld),A.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:n}}function Jh(i){let e=new $g(i),t=[],n=[],s=[];function a(p){f.camera=p,t.length=0,n.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Zg(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Jh(i),e.set(s,[o])):a>=r.length?(o=new Jh(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`,e0=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],t0=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Qh=new Gt,Aa=new j,Yl=new j;function n0(i,e,t){let n=new Ei,s=new st,a=new st,r=new Wt,o=new Mr,l=new Sr,c={},f=t.maxTextureSize,p={[Ii]:hn,[hn]:Ii,[Xt]:Xt},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Jg,fragmentShader:Qg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let w=new En;w.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Bt(w,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let u=this.type;this.render=function(L,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;this.type===Fr&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let W=i.getRenderTarget(),G=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ji),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=u!==this.type;$&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=L.length;F<V;F++){let he=L[F],ne=he.shadow;if(ne===void 0){nt("WebGLShadowMap:",he,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let be=ne.getFrameExtents();s.multiply(be),a.copy(ne.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/be.x),s.x=a.x*be.x,ne.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/be.y),s.y=a.y*be.y,ne.mapSize.y=a.y));let te=i.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=te,ne.map===null||$===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===Ps){if(he.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new vn(s.x,s.y,{format:Li,type:Hn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),ne.map.texture.name=he.name+".shadowMap",ne.map.depthTexture=new mi(s.x,s.y,zn),ne.map.depthTexture.name=he.name+".shadowMapDepth",ne.map.depthTexture.format=pi,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Jt,ne.map.depthTexture.magFilter=Jt}else he.isPointLight?(ne.map=new Ca(s.x),ne.map.depthTexture=new oa(s.x,Bn)):(ne.map=new vn(s.x,s.y),ne.map.depthTexture=new mi(s.x,s.y,Bn)),ne.map.depthTexture.name=he.name+".shadowMap",ne.map.depthTexture.format=pi,this.type===_a?(ne.map.depthTexture.compareFunction=te?kl:Cl,ne.map.depthTexture.minFilter=yn,ne.map.depthTexture.magFilter=yn):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Jt,ne.map.depthTexture.magFilter=Jt);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==s.x||ne.map.height!==s.y)&&ne.map.setSize(s.x,s.y);let fe=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();he.isPointLight!==!0&&ne.updateMatrices(he,E);let xe=(ne.camera.layers.mask&4294967294)!==0?ne.camera.layers:E.layers;for(let ze=0;ze<fe;ze++){let tt=ne.getCamera(ze);if(he.isPointLight){let ue=ne.camera,De=ne.matrix,He=he.distance||ue.far;He!==ue.far&&(ue.far=He,ue.updateProjectionMatrix()),Aa.setFromMatrixPosition(he.matrixWorld),ue.position.copy(Aa),Yl.copy(ue.position),Yl.add(e0[ze]),ue.up.copy(t0[ze]),ue.lookAt(Yl),ue.updateMatrixWorld(),De.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Qh.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),ne._frustum.setFromProjectionMatrix(Qh,ue.coordinateSystem,ue.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)i.setRenderTarget(ne.map,ze),i.clear();else{ze===0&&(i.setRenderTarget(ne.map),i.clear());let ue=ne.getViewport(ze);r.set(a.x*ue.x,a.y*ue.y,a.x*ue.z,a.y*ue.w),z.viewport(r)}n=ne.getFrustum(ze),k(_,E,tt,he,xe,this.type)}ne.isPointLightShadow!==!0&&this.type===Ps&&b(ne,E),ne.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(W,G,q)};function b(L,_){let E=e.update(R);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null?L.mapPass=new vn(s.x,s.y,{format:Li,type:Hn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),d.uniforms.shadow_pass.value=L.map.depthTexture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,R,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value.set(L.map.width,L.map.height),m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(_,null,E,m,R,null)}function D(L,_,E,W){let G=null,q=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(q!==void 0)G=q;else if(G=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=G.uuid,$=_.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let V=F[$];V===void 0&&(V=G.clone(),F[$]=V,_.addEventListener("dispose",A)),G=V}if(G.visible=_.visible,G.wireframe=_.wireframe,W===Ps?G.side=_.shadowSide!==null?_.shadowSide:_.side:G.side=_.shadowSide!==null?_.shadowSide:p[_.side],G.alphaMap=_.alphaMap,G.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,G.map=_.map,G.clipShadows=_.clipShadows,G.clippingPlanes=_.clippingPlanes,G.clipIntersection=_.clipIntersection,G.displacementMap=_.displacementMap,G.displacementScale=_.displacementScale,G.displacementBias=_.displacementBias,G.wireframeLinewidth=_.wireframeLinewidth,G.linewidth=_.linewidth,E.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let z=i.properties.get(G);z.light=E}return G}function k(L,_,E,W,G,q){if(L.visible===!1)return;if(L.layers.test(G)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&q===Ps)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);let F=e.update(L),V=L.material;if(Array.isArray(V)){let he=F.groups;for(let ne=0,be=he.length;ne<be;ne++){let te=he[ne],fe=V[te.materialIndex];if(fe&&fe.visible){let xe=D(L,fe,W,q);L.onBeforeShadow(i,L,_,E,F,xe,te),i.renderBufferDirect(E,null,F,xe,L,te),L.onAfterShadow(i,L,_,E,F,xe,te)}}}else if(V.visible){let he=D(L,V,W,q);L.onBeforeShadow(i,L,_,E,F,he,null),i.renderBufferDirect(E,null,F,he,L,null),L.onAfterShadow(i,L,_,E,F,he,null)}}let $=L.children;for(let F=0,V=$.length;F<V;F++)k($[F],_,E,W,G,q)}function A(L){L.target.removeEventListener("dispose",A);for(let E in c){let W=c[E],G=L.target.uuid;G in W&&(W[G].dispose(),delete W[G])}}}function i0(i,e){function t(){let O=!1,le=new Wt,ie=null,Se=new Wt(0,0,0,0);return{setMask:function(ve){ie!==ve&&!O&&(i.colorMask(ve,ve,ve,ve),ie=ve)},setLocked:function(ve){O=ve},setClear:function(ve,Me,$e,ct,me){me===!0&&(ve*=ct,Me*=ct,$e*=ct),le.set(ve,Me,$e,ct),Se.equals(le)===!1&&(i.clearColor(ve,Me,$e,ct),Se.copy(le))},reset:function(){O=!1,ie=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,ie=null,Se=null,ve=null;return{setReversed:function(Me){if(le!==Me){let $e=e.get("EXT_clip_control");Me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),le=Me;let ct=ve;ve=null,this.setClear(ct)}},getReversed:function(){return le},setTest:function(Me){Me?Ne(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!O&&(i.depthMask(Me),ie=Me)},setFunc:function(Me){if(le&&(Me=Eh[Me]),Se!==Me){switch(Me){case or:i.depthFunc(i.NEVER);break;case lr:i.depthFunc(i.ALWAYS);break;case cr:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case hr:i.depthFunc(i.EQUAL);break;case ur:i.depthFunc(i.GEQUAL);break;case dr:i.depthFunc(i.GREATER);break;case fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Me}},setLocked:function(Me){O=Me},setClear:function(Me){ve!==Me&&(ve=Me,le&&(Me=1-Me),i.clearDepth(Me))},reset:function(){O=!1,ie=null,Se=null,ve=null,le=!1}}}function s(){let O=!1,le=null,ie=null,Se=null,ve=null,Me=null,$e=null,ct=null,me=null;return{setTest:function(Ze){O||(Ze?Ne(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(Ze){le!==Ze&&!O&&(i.stencilMask(Ze),le=Ze)},setFunc:function(Ze,qe,ke){(ie!==Ze||Se!==qe||ve!==ke)&&(i.stencilFunc(Ze,qe,ke),ie=Ze,Se=qe,ve=ke)},setOp:function(Ze,qe,ke){(Me!==Ze||$e!==qe||ct!==ke)&&(i.stencilOp(Ze,qe,ke),Me=Ze,$e=qe,ct=ke)},setLocked:function(Ze){O=Ze},setClear:function(Ze){me!==Ze&&(i.clearStencil(Ze),me=Ze)},reset:function(){O=!1,le=null,ie=null,Se=null,ve=null,Me=null,$e=null,ct=null,me=null}}}let a=new t,r=new n,o=new s,l={},c=new WeakMap,f={},p={},d={},m=new WeakMap,w=[],R=null,g=!1,u=null,b=null,D=null,k=null,A=null,L=null,_=null,E=new et(0,0,0),W=0,G=!1,q=null,z=null,$=null,F=null,V=null,he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,be=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec(te)[1]),ne=be>=1):te.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ne=be>=2);let fe=null,xe={},ze=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ue=new Wt().fromArray(ze),De=new Wt().fromArray(tt);function He(O,le,ie,Se){let ve=new Uint8Array(4),Me=i.createTexture();i.bindTexture(O,Me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ie;$e++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(le+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Me}let Je={};Je[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),Je[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Je[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ne(i.DEPTH_TEST),r.setFunc(gs),Ft(!1),Tt(cl),Ne(i.CULL_FACE),jt(ji);function Ne(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function Ye(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function It(O,le){return d[O]!==le?(i.bindFramebuffer(O,le),d[O]=le,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Qe(O,le){let ie=w,Se=!1;if(O){ie=m.get(le),ie===void 0&&(ie=[],m.set(le,ie));let ve=O.textures;if(ie.length!==ve.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,$e=ve.length;Me<$e;Me++)ie[Me]=i.COLOR_ATTACHMENT0+Me;ie.length=ve.length,Se=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ie)}function yt(O){return R!==O?(i.useProgram(O),R=O,!0):!1}let wt={[Xi]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};wt[$c]=i.MIN,wt[Zc]=i.MAX;let ht={[Jc]:i.ZERO,[Qc]:i.ONE,[eh]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(O,le,ie,Se,ve,Me,$e,ct,me,Ze){if(O===ji){g===!0&&(Ye(i.BLEND),g=!1);return}if(g===!1&&(Ne(i.BLEND),g=!0),O!==qc){if(O!==u||Ze!==G){if((b!==Xi||A!==Xi)&&(i.blendEquation(i.FUNC_ADD),b=Xi,A=Xi),Ze)switch(O){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hl:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",O);break}else switch(O){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ul:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",O);break}D=null,k=null,L=null,_=null,E.set(0,0,0),W=0,u=O,G=Ze}return}ve=ve||le,Me=Me||ie,$e=$e||Se,(le!==b||ve!==A)&&(i.blendEquationSeparate(wt[le],wt[ve]),b=le,A=ve),(ie!==D||Se!==k||Me!==L||$e!==_)&&(i.blendFuncSeparate(ht[ie],ht[Se],ht[Me],ht[$e]),D=ie,k=Se,L=Me,_=$e),(ct.equals(E)===!1||me!==W)&&(i.blendColor(ct.r,ct.g,ct.b,me),E.copy(ct),W=me),u=O,G=!1}function Mt(O,le){O.side===Xt?Ye(i.CULL_FACE):Ne(i.CULL_FACE);let ie=O.side===hn;le&&(ie=!ie),Ft(ie),O.blending===Is&&O.transparent===!1?jt(ji):jt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let Se=O.stencilWrite;o.setTest(Se),Se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){q!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),q=O)}function Tt(O){O!==jc?(Ne(i.CULL_FACE),O!==z&&(O===cl?i.cullFace(i.BACK):O===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),z=O}function Ie(O){O!==$&&(ne&&i.lineWidth(O),$=O)}function Re(O,le,ie){O?(Ne(i.POLYGON_OFFSET_FILL),(F!==le||V!==ie)&&(F=le,V=ie,r.getReversed()&&(le=-le,ie=-ie),i.polygonOffset(le,ie))):Ye(i.POLYGON_OFFSET_FILL)}function lt(O){O?Ne(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function zt(O){O===void 0&&(O=i.TEXTURE0+he-1),fe!==O&&(i.activeTexture(O),fe=O)}function Nt(O,le,ie){ie===void 0&&(fe===null?ie=i.TEXTURE0+he-1:ie=fe);let Se=xe[ie];Se===void 0&&(Se={type:void 0,texture:void 0},xe[ie]=Se),(Se.type!==O||Se.texture!==le)&&(fe!==ie&&(i.activeTexture(ie),fe=ie),i.bindTexture(O,le||Je[O]),Se.type=O,Se.texture=le)}function X(){let O=xe[fe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function pt(){try{i.texSubImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function N(){try{i.texSubImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function Ke(){try{i.texStorage2D(...arguments)}catch(O){at("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){at("WebGLState:",O)}}function M(){try{i.texImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function Z(){try{i.texImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function ye(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function pe(O,le){p[O]!==le&&(i.pixelStorei(O,le),p[O]=le)}function Te(O){ue.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ue.copy(O))}function Ee(O){De.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),De.copy(O))}function se(O,le){let ie=c.get(le);ie===void 0&&(ie=new WeakMap,c.set(le,ie));let Se=ie.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(le,O.name),i.uniformBlockBinding(le,Se,Se),ie.set(O,Se))}function ae(O,le,ie){let ve=c.get(le).get(O);l[ve]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ie),l[ve]=ie)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},fe=null,xe={},d={},l={},m=new WeakMap,w=[],R=null,g=!1,u=null,b=null,D=null,k=null,A=null,L=null,_=null,E=new et(0,0,0),W=0,G=!1,q=null,z=null,$=null,F=null,V=null,ue.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Ne,disable:Ye,bindFramebuffer:It,drawBuffers:Qe,useProgram:yt,setBlending:jt,setMaterial:Mt,setFlipSided:Ft,setCullFace:Tt,setLineWidth:Ie,setPolygonOffset:Re,setScissorTest:lt,activeTexture:zt,bindTexture:Nt,unbindTexture:X,compressedTexImage2D:qt,compressedTexImage3D:Ue,texImage2D:M,texImage3D:Z,pixelStorei:pe,getParameter:ye,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:Ke,texStorage3D:I,texSubImage2D:pt,texSubImage3D:N,compressedTexSubImage2D:Lt,compressedTexSubImage3D:je,scissor:Te,viewport:Ee,reset:we}}function s0(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,f=new WeakMap,p=new Set,d,m=new WeakMap,w=new Set,R=new FinalizationRegistry(I=>w.delete(I)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,M){return g?new OffscreenCanvas(I,M):xs("canvas")}function b(I,M,Z){let ye=1,pe=Ke(I);if((pe.width>Z||pe.height>Z)&&(ye=Z/Math.max(pe.width,pe.height)),ye<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let Te=Math.floor(ye*pe.width),Ee=Math.floor(ye*pe.height);d===void 0&&(d=u(Te,Ee));let se=M?u(Te,Ee):d;return se.width=Te,se.height=Ee,se.getContext("2d").drawImage(I,0,0,Te,Ee),nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Te+"x"+Ee+")."),se}else return"data"in I&&nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function D(I){return I.generateMipmaps}function k(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(I,M,Z,ye,pe,Te=!1){if(I!==null){if(i[I]!==void 0)return i[I];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee;ye&&(Ee=e.get("EXT_texture_norm16"),Ee||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===i.RED&&(Z===i.FLOAT&&(se=i.R32F),Z===i.HALF_FLOAT&&(se=i.R16F),Z===i.UNSIGNED_BYTE&&(se=i.R8),Z===i.UNSIGNED_SHORT&&Ee&&(se=Ee.R16_EXT),Z===i.SHORT&&Ee&&(se=Ee.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.R8UI),Z===i.UNSIGNED_SHORT&&(se=i.R16UI),Z===i.UNSIGNED_INT&&(se=i.R32UI),Z===i.BYTE&&(se=i.R8I),Z===i.SHORT&&(se=i.R16I),Z===i.INT&&(se=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(se=i.RG32F),Z===i.HALF_FLOAT&&(se=i.RG16F),Z===i.UNSIGNED_BYTE&&(se=i.RG8),Z===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RG16_EXT),Z===i.SHORT&&Ee&&(se=Ee.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RG8UI),Z===i.UNSIGNED_SHORT&&(se=i.RG16UI),Z===i.UNSIGNED_INT&&(se=i.RG32UI),Z===i.BYTE&&(se=i.RG8I),Z===i.SHORT&&(se=i.RG16I),Z===i.INT&&(se=i.RG32I)),M===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Z===i.UNSIGNED_INT&&(se=i.RGB32UI),Z===i.BYTE&&(se=i.RGB8I),Z===i.SHORT&&(se=i.RGB16I),Z===i.INT&&(se=i.RGB32I)),M===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Z===i.UNSIGNED_INT&&(se=i.RGBA32UI),Z===i.BYTE&&(se=i.RGBA8I),Z===i.SHORT&&(se=i.RGBA16I),Z===i.INT&&(se=i.RGBA32I)),M===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RGB16_EXT),Z===i.SHORT&&Ee&&(se=Ee.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),M===i.RGBA){let ae=Te?ea:xt.getTransfer(pe);Z===i.FLOAT&&(se=i.RGBA32F),Z===i.HALF_FLOAT&&(se=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(se=ae===kt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RGBA16_EXT),Z===i.SHORT&&Ee&&(se=Ee.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(I,M){let Z;return I?M===null||M===Bn||M===Yi?Z=i.DEPTH24_STENCIL8:M===zn?Z=i.DEPTH32F_STENCIL8:M===Ds&&(Z=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===Yi?Z=i.DEPTH_COMPONENT24:M===zn?Z=i.DEPTH_COMPONENT32F:M===Ds&&(Z=i.DEPTH_COMPONENT16),Z}function E(I,M){return D(I)===!0||I.isFramebufferTexture&&I.minFilter!==Jt&&I.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function W(I){let M=new WeakRef(I);n.get(I).__ref=M,w.add(M),R.register(I,M,M)}function G(I){let M=n.get(I).__ref;M!==void 0&&(w.delete(M),R.unregister(M))}function q(I){$(I.target)}function z(I){F(I.target)}function $(I){I.removeEventListener("dispose",q),G(I),he(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&p.delete(I)}function F(I){I.removeEventListener("dispose",z),G(I),be(I)}function V(){for(let I of w){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):$(M))}w.clear(),p.clear()}function he(I){let M=n.get(I);if(M.__webglInit===void 0)return;let Z=I.source,ye=m.get(Z);if(ye){let pe=ye[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&ne(I),Object.keys(ye).length===0&&m.delete(Z)}n.remove(I)}function ne(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let Z=I.source,ye=m.get(Z);delete ye[M.__cacheKey],r.memory.textures--}function be(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&$(Z),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let Te=0;Te<M.__webglFramebuffer[pe].length;Te++)i.deleteFramebuffer(M.__webglFramebuffer[pe][Te]);else i.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[pe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ye=I.textures;for(let pe=0,Te=ye.length;pe<Te;pe++){let Ee=n.get(ye[pe]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),r.memory.textures--),n.remove(ye[pe])}n.remove(I)}let te=0;function fe(){te=0}function xe(){return te}function ze(I){te=I}function tt(){let I=te;return I>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,I}function ue(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function De(I,M){let Z=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let ye=I.image;if(ye===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Z,I,M);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function He(I,M){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Mt(Z,I,M);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function Je(I,M){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Mt(Z,I,M);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function Ne(I,M){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Ft(Z,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let Ye={[pr]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},It={[Jt]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Qe={[_h]:i.NEVER,[Pl]:i.ALWAYS,[xh]:i.LESS,[Cl]:i.LEQUAL,[yh]:i.EQUAL,[kl]:i.GEQUAL,[vh]:i.GREATER,[bh]:i.NOTEQUAL};function yt(I,M){if(M.type===zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===zr||M.magFilter===ya||M.magFilter===gi||M.minFilter===yn||M.minFilter===zr||M.minFilter===ya||M.minFilter===gi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ye[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ye[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ye[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,It[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,It[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Jt||M.minFilter!==ya&&M.minFilter!==gi||M.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function wt(I,M){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",q),W(M));let ye=M.source,pe=m.get(ye);pe===void 0&&(pe={},m.set(ye,pe));let Te=ue(M);if(Te!==I.__cacheKey){pe[Te]===void 0&&(pe[Te]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),pe[Te].usedTimes++;let Ee=pe[I.__cacheKey];Ee!==void 0&&(pe[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&ne(M)),I.__cacheKey=Te,I.__webglTexture=pe[Te].texture}return Z}function ht(I,M,Z){return Math.floor(Math.floor(I/Z)/M)}function jt(I,M,Z,ye){let Te=I.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Z,ye,M.data);else{Te.sort((O,le)=>O.start-le.start);let Ee=0;for(let O=1;O<Te.length;O++){let le=Te[Ee],ie=Te[O],Se=le.start+le.count,ve=ht(ie.start,M.width,4),Me=ht(le.start,M.width,4);ie.start<=Se+1&&ve===Me&&ht(ie.start+ie.count-1,M.width,4)===ve?le.count=Math.max(le.count,ie.start+ie.count-le.start):(++Ee,Te[Ee]=ie)}Te.length=Ee+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let O=0,le=Te.length;O<le;O++){let ie=Te[O],Se=Math.floor(ie.start/4),ve=Math.ceil(ie.count/4),Me=Se%M.width,$e=Math.floor(Se/M.width),ct=ve,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Me,$e,ct,me,Z,ye,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Mt(I,M,Z){let ye=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ye=i.TEXTURE_3D);let pe=wt(I,M),Te=M.source;t.bindTexture(ye,I.__webglTexture,i.TEXTURE0+Z);let Ee=n.get(Te);if(Te.version!==Ee.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let me=xt.getPrimaries(xt.workingColorSpace),Ze=M.colorSpace===xi?null:xt.getPrimaries(M.colorSpace),qe=M.colorSpace===xi||me===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=b(M.image,!1,s.maxTextureSize);ae=je(M,ae);let we=a.convert(M.format,M.colorSpace),O=a.convert(M.type),le=L(M.internalFormat,we,O,M.normalized,M.colorSpace,M.isVideoTexture);yt(ye,M);let ie,Se=M.mipmaps,ve=M.isVideoTexture!==!0,Me=Ee.__version===void 0||pe===!0,$e=Te.dataReady,ct=E(M,ae);if(M.isDepthTexture)le=_(M.format===_i,M.type),Me&&(ve?t.texStorage2D(i.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,le,ae.width,ae.height,0,we,O,null));else if(M.isDataTexture)if(Se.length>0){ve&&Me&&t.texStorage2D(i.TEXTURE_2D,ct,le,Se[0].width,Se[0].height);for(let me=0,Ze=Se.length;me<Ze;me++)ie=Se[me],ve?$e&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,we,O,ie.data):t.texImage2D(i.TEXTURE_2D,me,le,ie.width,ie.height,0,we,O,ie.data);M.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(i.TEXTURE_2D,ct,le,ae.width,ae.height),$e&&jt(M,ae,we,O)):t.texImage2D(i.TEXTURE_2D,0,le,ae.width,ae.height,0,we,O,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,le,Se[0].width,Se[0].height,ae.depth);for(let me=0,Ze=Se.length;me<Ze;me++)if(ie=Se[me],M.format!==Gn)if(we!==null)if(ve){if($e)if(M.layerUpdates.size>0){let qe=Hl(ie.width,ie.height,M.format,M.type);for(let ke of M.layerUpdates){let dt=ie.data.subarray(ke*qe/ie.data.BYTES_PER_ELEMENT,(ke+1)*qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ke,ie.width,ie.height,1,we,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,we,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,le,ie.width,ie.height,ae.depth,0,ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,we,O,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,le,ie.width,ie.height,ae.depth,0,we,O,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&Me&&t.texStorage2D(i.TEXTURE_2D,ct,le,Se[0].width,Se[0].height);for(let me=0,Ze=Se.length;me<Ze;me++)ie=Se[me],M.format!==Gn?we!==null?ve?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,we,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,me,le,ie.width,ie.height,0,ie.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?$e&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,we,O,ie.data):t.texImage2D(i.TEXTURE_2D,me,le,ie.width,ie.height,0,we,O,ie.data)}else if(M.isDataArrayTexture)if(ve){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,le,ae.width,ae.height,ae.depth),$e)if(M.layerUpdates.size>0){let me=Hl(ae.width,ae.height,M.format,M.type);for(let Ze of M.layerUpdates){let qe=ae.data.subarray(Ze*me/ae.data.BYTES_PER_ELEMENT,(Ze+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ae.width,ae.height,1,we,O,qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,O,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,we,O,ae.data);else if(M.isData3DTexture)ve?(Me&&t.texStorage3D(i.TEXTURE_3D,ct,le,ae.width,ae.height,ae.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,O,ae.data)):t.texImage3D(i.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,we,O,ae.data);else if(M.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(i.TEXTURE_2D,ct,le,ae.width,ae.height);else{let me=ae.width,Ze=ae.height;for(let qe=0;qe<ct;qe++)t.texImage2D(i.TEXTURE_2D,qe,le,me,Ze,0,we,O,null),me>>=1,Ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ae.parentNode!==me){me.appendChild(ae),p.add(M),me.onpaint=Ze=>{let qe=Ze.changedElements;for(let ke of p)qe.includes(ke.image)&&(ke.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let qe=i.RGBA,ke=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,ke,dt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ve&&Me){let me=Ke(Se[0]);t.texStorage2D(i.TEXTURE_2D,ct,le,me.width,me.height)}for(let me=0,Ze=Se.length;me<Ze;me++)ie=Se[me],ve?$e&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,we,O,ie):t.texImage2D(i.TEXTURE_2D,me,le,we,O,ie);M.generateMipmaps=!1}else if(ve){if(Me){let me=Ke(ae);t.texStorage2D(i.TEXTURE_2D,ct,le,me.width,me.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,O,ae)}else t.texImage2D(i.TEXTURE_2D,0,le,we,O,ae);D(M)&&M.mipmapsAutoUpdate===!0&&k(ye),Ee.__version=Te.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ft(I,M,Z){if(M.image.length!==6)return;let ye=wt(I,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let Te=n.get(pe);if(pe.version!==Te.__version||ye===!0){t.activeTexture(i.TEXTURE0+Z);let Ee=xt.getPrimaries(xt.workingColorSpace),se=M.colorSpace===xi?null:xt.getPrimaries(M.colorSpace),ae=M.colorSpace===xi||Ee===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,O=M.image[0]&&M.image[0].isDataTexture,le=[];for(let ke=0;ke<6;ke++)!we&&!O?le[ke]=b(M.image[ke],!0,s.maxCubemapSize):le[ke]=O?M.image[ke].image:M.image[ke],le[ke]=je(M,le[ke]);let ie=le[0],Se=a.convert(M.format,M.colorSpace),ve=a.convert(M.type),Me=L(M.internalFormat,Se,ve,M.normalized,M.colorSpace),$e=M.isVideoTexture!==!0,ct=Te.__version===void 0||ye===!0,me=pe.dataReady,Ze=E(M,ie);yt(i.TEXTURE_CUBE_MAP,M);let qe;if(M.isDepthTexture){if(Me=_(M.format===_i,M.type),ct)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Me,ie.width,ie.height,0,Se,ve,null)}else if(we){$e&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Me,ie.width,ie.height);for(let ke=0;ke<6;ke++){qe=le[ke].mipmaps;for(let dt=0;dt<qe.length;dt++){let Et=qe[dt];M.format!==Gn?Se!==null?$e?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,0,0,Et.width,Et.height,Se,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,Me,Et.width,Et.height,0,Et.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,0,0,Et.width,Et.height,Se,ve,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,Me,Et.width,Et.height,0,Se,ve,Et.data)}}}else{if(qe=M.mipmaps,$e&&ct){qe.length>0&&Ze++;let ke=Ke(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Me,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(O){$e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,le[ke].width,le[ke].height,Se,ve,le[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Me,le[ke].width,le[ke].height,0,Se,ve,le[ke].data);for(let dt=0;dt<qe.length;dt++){let on=qe[dt].image[ke].image;$e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,0,0,on.width,on.height,Se,ve,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,Me,on.width,on.height,0,Se,ve,on.data)}}else{$e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Se,ve,le[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Me,Se,ve,le[ke]);for(let dt=0;dt<qe.length;dt++){let Et=qe[dt];$e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,0,0,Se,ve,Et.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,Me,Se,ve,Et.image[ke])}}}D(M)&&M.mipmapsAutoUpdate===!0&&k(i.TEXTURE_CUBE_MAP),Te.__version=pe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Tt(I,M,Z,ye,pe,Te){let Ee=a.convert(Z.format,Z.colorSpace),se=a.convert(Z.type),ae=L(Z.internalFormat,Ee,se,Z.normalized,Z.colorSpace),we=n.get(M),O=n.get(Z);if(O.__renderTarget=M,!we.__hasExternalTextures){let le=Math.max(1,M.width>>Te),ie=Math.max(1,M.height>>Te);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Te,ae,le,ie,M.depth,0,Ee,se,null):t.texImage2D(pe,Te,ae,le,ie,0,Ee,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),N(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,pe,O.__webglTexture,0,pt(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,pe,O.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ye=M.depthTexture,pe=ye&&ye.isDepthTexture?ye.type:null,Te=_(M.stencilBuffer,pe),Ee=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(M),Te,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(M),Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let ye=M.textures;for(let pe=0;pe<ye.length;pe++){let Te=ye[pe],Ee=a.convert(Te.format,Te.colorSpace),se=a.convert(Te.type),ae=L(Te.internalFormat,Ee,se,Te.normalized,Te.colorSpace);N(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(M),ae,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(I,M,Z){let ye=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(M.depthTexture);pe.__renderTarget=M;let Te=ye?M.depthTexture.image[0]:M.depthTexture.image;(!pe.__webglTexture||Te.width!==M.width||Te.height!==M.height)&&(Te.width=M.width,Te.height=M.height,M.depthTexture.needsUpdate=!0),ye?Ne(M.depthTexture,0):De(M.depthTexture,0);let Ee=pe.__webglTexture,se=pt(M),ae=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,we=M.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===pi)N(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ae,Ee,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,we,ae,Ee,0);else if(M.depthTexture.format===_i)N(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ae,Ee,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,we,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let M=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ye=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ye){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ye.removeEventListener("dispose",pe)};ye.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=ye}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let ye=0;ye<6;ye++)Re(M.__webglFramebuffer[ye],I,ye);else I.texture.mipmaps.length>0?Re(M.__webglFramebuffer[0],I,0):Re(M.__webglFramebuffer,I,0);else if(Z){M.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ye]),M.__webglDepthbuffer[ye]===void 0)M.__webglDepthbuffer[ye]=i.createRenderbuffer(),Ie(M.__webglDepthbuffer[ye],I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Te)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ie(M.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(I,M,Z){let ye=n.get(I);M!==void 0&&Tt(ye.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&lt(I)}function Nt(I){let M=I.texture,Z=n.get(I),ye=n.get(M);I.addEventListener("dispose",z),W(I);let pe=I.textures,Te=I.isWebGLCubeRenderTarget===!0,Ee=pe.length>1;if(Ee||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=M.version,r.memory.textures++),Te){Z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){Z.__webglFramebuffer[se]=[];for(let ae=0;ae<M.mipmaps.length;ae++)Z.__webglFramebuffer[se][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[se]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)Z.__webglFramebuffer[se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let se=0,ae=pe.length;se<ae;se++){let we=n.get(pe[se]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&N(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let se=0;se<pe.length;se++){let ae=pe[se];Z.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);let we=a.convert(ae.format,ae.colorSpace),O=a.convert(ae.type),le=L(ae.internalFormat,we,O,ae.normalized,ae.colorSpace,I.isXRRenderTarget===!0),ie=pt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,le,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),yt(i.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Tt(Z.__webglFramebuffer[se][ae],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else Tt(Z.__webglFramebuffer[se],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);D(M)?k(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let se=0,ae=pe.length;se<ae;se++){let we=pe[se],O=n.get(we),le=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,O.__webglTexture),yt(le,we),Tt(Z.__webglFramebuffer,I,we,i.COLOR_ATTACHMENT0+se,le,0),D(we)&&k(le)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ye.__webglTexture),yt(se,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Tt(Z.__webglFramebuffer[ae],I,M,i.COLOR_ATTACHMENT0,se,ae);else Tt(Z.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,se,0);D(M)?k(se):M.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function X(I){let M=I.textures;for(let Z=0,ye=M.length;Z<ye;Z++){let pe=M[Z];if(D(pe)&&pe.mipmapsAutoUpdate===!0){let Te=A(I),Ee=n.get(pe).__webglTexture;t.bindTexture(Te,Ee),k(Te),t.unbindTexture()}}}let qt=[];function Ue(I){if(I.samples>0){if(N(I)===!1){let M=I.textures,Z=I.width,ye=I.height,pe=i.COLOR_BUFFER_BIT,Te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),se=M.length>1;if(se)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<M.length;we++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let O=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Z,ye,0,0,Z,ye,pe,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+we),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qt.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let O=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function pt(I){return Math.min(s.maxSamples,I.samples)}function N(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Lt(I){let M=r.render.frame;f.get(I)!==M&&(f.set(I,M),I.update())}function je(I,M){let Z=I.colorSpace,ye=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Qs&&Z!==xi&&(xt.getTransfer(Z)===kt?(ye!==Gn||pe!==Mn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Z)),M}function Ke(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=fe,this.getTextureUnits=xe,this.setTextureUnits=ze,this.setTexture2D=De,this.setTexture2DArray=He,this.setTexture3D=Je,this.setTextureCube=Ne,this.rebindTextures=zt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=N,this.dispose=V}function a0(i,e){function t(n,s=xi){let a,r=xt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Gr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===wl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Hr)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Al)return i.ALPHA;if(n===Rl)return i.RGB;if(n===Gn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===va)return i.RED;if(n===Wr)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===jr)return i.RG_INTEGER;if(n===Xr)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Sa||n===wa)if(r===kt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qr||n===Yr||n===Kr||n===$r)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===qr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zr||n===Jr||n===Qr||n===eo||n===to||n===Ta||n===no)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Zr||n===Jr)return r===kt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Qr)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===eo)return a.COMPRESSED_R11_EAC;if(n===to)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return a.COMPRESSED_RG11_EAC;if(n===no)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===io||n===so||n===ao||n===ro||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===io)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===so)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===po)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===go)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_o)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===yo||n===vo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===xo)return r===kt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===Mo||n===Ea||n===So)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===bo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o0=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ti({vertexShader:r0,fragmentShader:o0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Zn{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,m=null,w=null,R=typeof XRWebGLBinding!="undefined",g=new tc,u={},b=t.getContextAttributes(),D=null,k=null,A=[],L=[],_=new st,E=null,W=null,G=new pn;G.viewport=new Wt;let q=new pn;q.viewport=new Wt;let z=[G,q],$=new Nr,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let De=A[ue];return De===void 0&&(De=new Ss,A[ue]=De),De.getTargetRaySpace()},this.getControllerGrip=function(ue){let De=A[ue];return De===void 0&&(De=new Ss,A[ue]=De),De.getGripSpace()},this.getHand=function(ue){let De=A[ue];return De===void 0&&(De=new Ss,A[ue]=De),De.getHandSpace()};function he(ue){let De=L.indexOf(ue.inputSource);if(De===-1)return;let He=A[De];He!==void 0&&(He.update(ue.inputSource,ue.frame,c||r),He.dispatchEvent({type:ue.type,data:ue.inputSource}))}function ne(){s.removeEventListener("select",he),s.removeEventListener("selectstart",he),s.removeEventListener("selectend",he),s.removeEventListener("squeeze",he),s.removeEventListener("squeezestart",he),s.removeEventListener("squeezeend",he),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",be);for(let ue=0;ue<A.length;ue++){let De=L[ue];De!==null&&(L[ue]=null,A[ue].disconnect(De))}F=null,V=null,g.reset();for(let ue in u)delete u[ue];if(e.setRenderTarget(D),m=null,d=null,p=null,s=null,k=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),W!==null){let ue=W.camera;ue.fov=W.fov,ue.zoom=W.zoom,ue.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){a=ue,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){o=ue,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",he),s.addEventListener("selectstart",he),s.addEventListener("selectend",he),s.addEventListener("squeeze",he),s.addEventListener("squeezestart",he),s.addEventListener("squeezeend",he),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",be),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,Je=null,Ne=null;b.depth&&(Ne=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=b.stencil?_i:pi,Je=b.stencil?Yi:Bn);let Ye={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:a};p=this.getBinding(),d=p.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),k=new vn(d.textureWidth,d.textureHeight,{format:Gn,type:Mn,depthTexture:new mi(d.textureWidth,d.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let He={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),k=new vn(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function be(ue){for(let De=0;De<ue.removed.length;De++){let He=ue.removed[De],Je=L.indexOf(He);Je>=0&&(L[Je]=null,A[Je].disconnect(He))}for(let De=0;De<ue.added.length;De++){let He=ue.added[De],Je=L.indexOf(He);if(Je===-1){for(let Ye=0;Ye<A.length;Ye++)if(Ye>=L.length){L.push(He),Je=Ye;break}else if(L[Ye]===null){L[Ye]=He,Je=Ye;break}if(Je===-1)break}let Ne=A[Je];Ne&&Ne.connect(He)}}function te(ue,De){De===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(De.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let De=ue.near,He=ue.far;g.texture!==null&&(g.depthNear>0&&(De=g.depthNear),g.depthFar>0&&(He=g.depthFar)),$.near=q.near=G.near=De,$.far=q.far=G.far=He,(F!==$.near||V!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),F=$.near,V=$.far),$.layers.mask=ue.layers.mask|6,G.layers.mask=$.layers.mask&-5,q.layers.mask=$.layers.mask&-3;let Je=ue.parent,Ne=$.cameras;te($,Je);for(let Ye=0;Ye<Ne.length;Ye++)te(Ne[Ye],Je);$.projectionMatrix.copy(G.projectionMatrix),$.projectionMatrixInverse.copy(G.projectionMatrixInverse),W===null&&ue.isPerspectiveCamera&&(W={camera:ue,fov:ue.fov,zoom:ue.zoom}),fe(ue,$,Je)};function fe(ue,De,He){He===null?ue.matrix.copy(De.matrixWorld):(ue.matrix.copy(He.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(De.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(De.projectionMatrix),ue.projectionMatrixInverse.copy(De.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=vs*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ue){l=ue,d!==null&&(d.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh($)},this.getCameraTexture=function(ue){return u[ue]};let xe=null;function ze(ue,De){if(f=De.getViewerPose(c||r),w=De,f!==null){let He=f.views;m!==null&&(e.setRenderTargetFramebuffer(k,m.framebuffer),e.setRenderTarget(k));let Je=!1;He.length!==$.cameras.length&&($.cameras.length=0,Je=!0);for(let Qe=0;Qe<He.length;Qe++){let yt=He[Qe],wt=null;if(m!==null)wt=m.getViewport(yt);else{let jt=p.getViewSubImage(d,yt);wt=jt.viewport,Qe===0&&(e.setRenderTargetTextures(k,jt.colorTexture,jt.depthStencilTexture),e.setRenderTarget(k))}let ht=z[Qe];ht===void 0&&(ht=new pn,ht.layers.enable(Qe),ht.viewport=new Wt,z[Qe]=ht),ht.matrix.fromArray(yt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(yt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(wt.x,wt.y,wt.width,wt.height),Qe===0&&($.matrix.copy(ht.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Je===!0&&$.cameras.push(ht)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){p=n.getBinding();let Qe=p.getDepthInformation(He[0]);Qe&&Qe.isValid&&Qe.texture&&g.init(Qe,s.renderState)}if(Ne&&Ne.includes("camera-access")&&R){e.state.unbindTexture(),p=n.getBinding();for(let Qe=0;Qe<He.length;Qe++){let yt=He[Qe].camera;if(yt){let wt=u[yt];wt||(wt=new la,u[yt]=wt);let ht=p.getCameraImage(yt);wt.sourceTexture=ht}}}}for(let He=0;He<A.length;He++){let Je=L[He],Ne=A[He];Je!==null&&Ne!==void 0&&Ne.update(Je,De,c||r)}xe&&xe(ue,De),De.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:De}),w=null}let tt=new eu;tt.setAnimationLoop(ze),this.setAnimationLoop=function(ue){xe=ue},this.dispose=function(){}}},l0=new Gt,hu=new ot;hu.set(-1,0,0,0,1,0,0,0,1);function c0(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Ol(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,b,D,k){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(g,u):u.isMeshLambertMaterial?(a(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(g,u),p(g,u)):u.isMeshPhongMaterial?(a(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(g,u),d(g,u),u.isMeshPhysicalMaterial&&m(g,u,k)):u.isMeshMatcapMaterial?(a(g,u),w(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),R(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,b,D):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===hn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===hn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let b=e.get(u),D=b.envMap,k=b.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(l0.makeRotationFromEuler(k)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hu),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,b,D){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*b,g.scale.value=D*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,b){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===hn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function w(g,u){u.matcap&&(g.matcap.value=u.matcap)}function R(g,u){let b=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h0(i,e,t,n){let s={},a={};function r(b,D){let k=D.program;n.uniformBlockBinding(b,k,s[b.id])}function o(b,D){let k=s[b.id];k===void 0&&(w(b),k=l(b),s[b.id]=k,b.addEventListener("dispose",g));let A=D.program;n.updateUBOMapping(b,A);let L=e.render.frame;a[b.id]!==L&&(c(b),a[b.id]=L)}function l(b){let D=i.createBuffer(),k=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,k,A),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(b){let D=s[b.id],k=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let L=0,_=k.length;L<_;L++){let E=k[L];if(Array.isArray(E))for(let W=0,G=E.length;W<G;W++)f(E[W],L,W,A);else f(E,L,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,D,k,A){if(d(b,D,k,A)===!0){let L=b.__offset,_=b.value;if(Array.isArray(_)){let E=0;for(let W=0;W<_.length;W++){let G=_[W],q=R(G,!0);p(G,b.__data,E),E+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}function p(b,D,k){typeof b=="number"||typeof b=="boolean"?D[k]=b:b.isMatrix3?(D[k]=b.elements[0],D[k+1]=b.elements[1],D[k+2]=b.elements[2],D[k+3]=0,D[k+4]=b.elements[3],D[k+5]=b.elements[4],D[k+6]=b.elements[5],D[k+7]=0,D[k+8]=b.elements[6],D[k+9]=b.elements[7],D[k+10]=b.elements[8],D[k+11]=0):ArrayBuffer.isView(b)?D.set(b.subarray(0,D.length-k),k):b.toArray(D,k)}function d(b,D,k,A){let L=b.value,_=D+"_"+k;if(Array.isArray(L)){A[_]===void 0&&(A[_]=[]);let E=A[_],W=!1;for(let G=0;G<L.length;G++)m(L[G],E,G)===!0&&(W=!0);return W}return m(L,A,_)}function m(b,D,k){if(D[k]===void 0)return typeof b=="number"||typeof b=="boolean"?D[k]=b:ArrayBuffer.isView(b)?D[k]=b.slice():D[k]=b.clone(),!0;{let A=D[k];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return D[k]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function w(b){let D=b.uniforms,k=0,A=16;for(let _=0,E=D.length;_<E;_++){let W=Array.isArray(D[_])?D[_]:[D[_]];for(let G=0,q=W.length;G<q;G++){let z=W[G],$=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(D[_])||Array.isArray(z.value),V=k;for(let ne=0,be=$.length;ne<be;ne++){let te=$[ne],fe=R(te,F),xe=k%A,ze=xe%fe.boundary,tt=xe+ze;k+=ze,tt!==0&&A-tt<fe.storage&&(k+=A-tt),ne===0&&(V=k),k+=fe.storage}let he=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new he((k-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let L=k%A;return L>0&&(k+=A-L),b.__size=k,b.__cache={},this}function R(b,D){let k={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(k.boundary=4,k.storage=4):b.isVector2?(k.boundary=8,k.storage=8):b.isVector3||b.isColor?(k.boundary=16,k.storage=12):b.isVector4?(k.boundary=16,k.storage=16):b.isMatrix3?(k.boundary=16,k.storage=48):b.isMatrix4?(k.boundary=16,k.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(k.boundary=16,k.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),D===!0&&(k.boundary=16,k.storage=Math.ceil(k.storage/16)*16),k}function g(b){let D=b.target;D.removeEventListener("dispose",g),i.deleteBuffer(s[D.id]),delete s[D.id],delete a[D.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:u}}var u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function d0(){return ii===null&&(ii=new Es(u0,16,16,Li,Hn),ii.name="DFG_LUT",ii.minFilter=yn,ii.magFilter=yn,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Ao=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Mn}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=r;let R=m,g=new Set([Xr,jr,Wr]),u=new Set([Mn,Bn,Ds,Yi,Gr,Vr]),b=new Uint32Array(4),D=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},A=null,L=null,_=[],E=[],W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,q=!1,z=null,$=null,F=null,V=null;this._outputColorSpace=ln;let he=0,ne=0,be=null,te=-1,fe=null,xe=new Wt,ze=new Wt,tt=null,ue=new et(0),De=0,He=t.width,Je=t.height,Ne=1,Ye=null,It=null,Qe=new Wt(0,0,He,Je),yt=new Wt(0,0,He,Je),wt=!1,ht=new Ei,jt=new vr,Mt=!1,Ft=!1,Tt=new Gt,Ie=new j,Re=new Wt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Nt(){return be===null?Ne:1}let X=n;function qt(x,B){return t.getContext(x,B)}let Ue,pt,N,Lt,je,Ke,I,M,Z,ye,pe,Te,Ee,se,ae,we,O,le,ie,Se,ve,Me,$e;try{let x={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),X===null){let B="webgl2";if(X=qt(B,x),X===null)throw qt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(x){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),at("WebGLRenderer: "+x.message),x}function ct(){Ue=new Sm(X),Ue.init(),ve=new a0(X,Ue),pt=new dm(X,Ue,e,ve),N=new i0(X,Ue),pt.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),$=X.createFramebuffer(),F=X.createFramebuffer(),V=X.createFramebuffer(),Lt=new Em(X),je=new Vg,Ke=new s0(X,Ue,N,je,pt,ve,Lt),I=new Mm(G),M=new Ad(X),Me=new hm(X,M),Z=new wm(X,M,Lt,Me),ye=new Rm(X,Z,M,Me,Lt),le=new Am(X,pt,Ke),ae=new fm(je),pe=new Gg(G,I,Ue,pt,Me,ae),Te=new c0(G,je),Ee=new jg,se=new Zg(Ue),O=new cm(G,I,N,ye,w,l),we=new n0(G,ye,pt),$e=new h0(X,Lt,pt,N),ie=new um(X,Ue,Lt),Se=new Tm(X,Ue,Lt),Lt.programs=pe.programs,G.capabilities=pt,G.extensions=Ue,G.properties=je,G.renderLists=Ee,G.shadowMap=we,G.state=N,G.info=Lt}R!==Mn&&(W=new km(R,t.width,t.height,o,s,a));let me=new nc(G,X);this.xr=me,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let x=Ue.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ue.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(x){x!==void 0&&(Ne=x,this.setSize(He,Je,!1))},this.getSize=function(x){return x.set(He,Je)},this.setSize=function(x,B,Q=!0){if(me.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}He=x,Je=B,t.width=Math.floor(x*Ne),t.height=Math.floor(B*Ne),Q===!0&&(t.style.width=x+"px",t.style.height=B+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(He*Ne,Je*Ne).floor()},this.setDrawingBufferSize=function(x,B,Q){He=x,Je=B,Ne=Q,t.width=Math.floor(x*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(R===Mn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(xe)},this.getViewport=function(x){return x.copy(Qe)},this.setViewport=function(x,B,Q,Y){x.isVector4?Qe.set(x.x,x.y,x.z,x.w):Qe.set(x,B,Q,Y),N.viewport(xe.copy(Qe).multiplyScalar(Nt()).round())},this.getScissor=function(x){return x.copy(yt)},this.setScissor=function(x,B,Q,Y){x.isVector4?yt.set(x.x,x.y,x.z,x.w):yt.set(x,B,Q,Y),N.scissor(ze.copy(yt).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(x){N.setScissorTest(wt=x)},this.setOpaqueSort=function(x){Ye=x},this.setTransparentSort=function(x){It=x},this.getClearColor=function(x){return x.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,Q=!0){let Y=0;if(x){let J=!1;if(be!==null){let Ce=be.texture.format;J=g.has(Ce)}if(J){let Ce=be.texture.type,Ge=u.has(Ce),Ae=O.getClearColor(),Fe=O.getClearAlpha(),Xe=Ae.r,rt=Ae.g,it=Ae.b;Ge?(b[0]=Xe,b[1]=rt,b[2]=it,b[3]=Fe,X.clearBufferuiv(X.COLOR,0,b)):(D[0]=Xe,D[1]=rt,D[2]=it,D[3]=Fe,X.clearBufferiv(X.COLOR,0,D))}else Y|=X.COLOR_BUFFER_BIT}B&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),z=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),O.dispose(),Ee.dispose(),se.dispose(),Ke.dispose(),je.dispose(),I.dispose(),ye.dispose(),Z.dispose(),Me.dispose(),$e.dispose(),pe.dispose(),me.dispose(),me.removeEventListener("sessionstart",Pn),me.removeEventListener("sessionend",Zi),In.stop()};function Ze(x){x.preventDefault(),Ll("WebGLRenderer: Context Lost."),q=!0}function qe(){Ll("WebGLRenderer: Context Restored."),q=!1;let x=Lt.autoReset,B=we.enabled,Q=we.autoUpdate,Y=we.needsUpdate,J=we.type;ct(),Lt.autoReset=x,we.enabled=B,we.autoUpdate=Q,we.needsUpdate=Y,we.type=J}function ke(x){at("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function dt(x){let B=x.target;B.removeEventListener("dispose",dt),Et(B)}function Et(x){on(x),je.remove(x)}function on(x){let B=je.get(x).programs;B!==void 0&&(B.forEach(function(Q){pe.releaseProgram(Q)}),x.isShaderMaterial&&pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,Q,Y,J,Ce){B===null&&(B=lt);let Ge=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ae=re(x,B,Q,Y,J);N.setMaterial(Y,Ge);let Fe=Q.index,Xe=1;if(Y.wireframe===!0){if(Fe=Z.getWireframeAttribute(Q),Fe===void 0)return;Xe=2}let rt=Q.drawRange,it=Q.attributes.position,Be=rt.start*Xe,mt=(rt.start+rt.count)*Xe;Ce!==null&&(Be=Math.max(Be,Ce.start*Xe),mt=Math.min(mt,(Ce.start+Ce.count)*Xe)),Fe!==null?(Be=Math.max(Be,0),mt=Math.min(mt,Fe.count)):it!=null&&(Be=Math.max(Be,0),mt=Math.min(mt,it.count));let Ot=mt-Be;if(Ot<0||Ot===1/0)return;Me.setup(J,Y,Ae,Q,Fe);let Dt,St=ie;if(Fe!==null&&(Dt=M.get(Fe),St=Se,St.setIndex(Dt)),J.isMesh)Y.wireframe===!0?(N.setLineWidth(Y.wireframeLinewidth*Nt()),St.setMode(X.LINES)):St.setMode(X.TRIANGLES);else if(J.isLine){let nn=Y.linewidth;nn===void 0&&(nn=1),N.setLineWidth(nn*Nt()),J.isLineSegments?St.setMode(X.LINES):J.isLineLoop?St.setMode(X.LINE_LOOP):St.setMode(X.LINE_STRIP)}else J.isPoints?St.setMode(X.POINTS):J.isSprite&&St.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))St.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let nn=J._multiDrawStarts,We=J._multiDrawCounts,Yt=J._multiDrawCount,bt=Fe?M.get(Fe).bytesPerElement:1,oi=je.get(Y).currentProgram.getUniforms();for(let sn=0;sn<Yt;sn++)oi.setValue(X,"_gl_DrawID",sn),St.render(nn[sn]/bt,We[sn])}else if(J.isInstancedMesh)St.renderInstances(Be,Ot,J.count);else if(Q.isInstancedBufferGeometry){let nn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,We=Math.min(Q.instanceCount,nn);St.renderInstances(Be,Ot,We)}else St.render(Be,Ot)};function $i(x,B,Q,Y){z!==null&&x.isNodeMaterial&&z.setObject(Y,x),Mt===!0&&ae.setState(x,Q,!1),x.transparent===!0&&x.side===Xt&&x.forceSinglePass===!1?(x.side=hn,x.needsUpdate=!0,C(x,B,Y),x.side=Ii,x.needsUpdate=!0,C(x,B,Y),x.side=Xt):C(x,B,Y)}this.compile=function(x,B,Q=null){Q===null&&(Q=x),z!==null&&z.renderStart(x,B,Q),L=se.get(Q),L.init(B),E.push(L),Q.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),x!==Q&&x.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),L.setupLights(),z!==null&&z.updateLights(L.state.lightsArray),Ft=this.localClippingEnabled,Mt=ae.init(this.clippingPlanes,Ft),Mt===!0&&ae.setGlobalState(this.clippingPlanes,B),z!==null&&we.render(L.state.shadowsArray,Q,B);let Y=new Set;return x.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Ge=0;Ge<Ce.length;Ge++){let Ae=Ce[Ge];$i(Ae,Q,B,J),Y.add(Ae)}else $i(Ce,Q,B,J),Y.add(Ce)}),L=E.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(x,B,Q=null){let Y=this.compile(x,B,Q);return new Promise(J=>{function Ce(){if(Y.forEach(function(Ge){let Fe=je.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&Y.delete(Ge)}),Y.size===0){J(x);return}setTimeout(Ce,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Wn=null;function Hs(x){Wn&&Wn(x)}function Pn(){In.stop()}function Zi(){In.start()}let In=new eu;In.setAnimationLoop(Hs),typeof self!="undefined"&&In.setContext(self),this.setAnimationLoop=function(x){Wn=x,me.setAnimationLoop(x),x===null?In.stop():In.start()},me.addEventListener("sessionstart",Pn),me.addEventListener("sessionend",Zi),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;z!==null&&z.renderStart(x,B);let Q=me.enabled===!0&&me.isPresenting===!0,Y=W!==null&&(be===null||Q)&&W.begin(G,be);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(B),B=me.getCamera()),x.isScene===!0&&x.onBeforeRender(G,x,B,be),L=se.get(x,E.length),L.init(B),L.state.textureUnits=Ke.getTextureUnits(),E.push(L),Tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?jt.setFromArrayCamera(B):ht.setFromProjectionMatrix(Tt,kn,B.reversedDepth),Ft=this.localClippingEnabled,Mt=ae.init(this.clippingPlanes,Ft),A=Ee.get(x,_.length),A.init(),_.push(A),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ge=G.xr.getDepthSensingMesh();Ge!==null&&ai(Ge,B,-1/0,G.sortObjects)}ai(x,B,0,G.sortObjects),A.finish(),z!==null&&z.updateLights(L.state.lightsArray),G.sortObjects===!0&&A.sort(Ye,It),zt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,zt&&O.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&ae.beginShadows();let J=L.state.shadowsArray;if(we.render(J,x,B),Mt===!0&&ae.endShadows(),(Y&&W.hasRenderPass())===!1){let Ge=A.opaque,Ae=A.transmissive;if(L.setupLights(),B.isArrayCamera){let Fe=B.cameras;if(Ae.length>0)for(let Xe=0,rt=Fe.length;Xe<rt;Xe++){let it=Fe[Xe];Ni(Ge,Ae,x,it)}zt&&O.render(x);for(let Xe=0,rt=Fe.length;Xe<rt;Xe++){let it=Fe[Xe];Sn(A,x,it,it.viewport)}}else Ae.length>0&&Ni(Ge,Ae,x,B),zt&&O.render(x),Sn(A,x,B)}be!==null&&ne===0&&(Ke.updateMultisampleRenderTarget(be),Ke.updateRenderTargetMipmap(be)),Y&&W.end(G),x.isScene===!0&&x.onAfterRender(G,x,B),Me.resetDefaultState(),te=-1,fe=null,E.pop(),E.length>0?(L=E[E.length-1],Ke.setTextureUnits(L.state.textureUnits),Mt===!0&&ae.setGlobalState(G.clippingPlanes,L.state.camera)):L=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function ai(x,B,Q,Y){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)Q=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)L.pushLight(x),x.castShadow&&L.pushShadow(x);else if(x.isSprite){let Ge=B.isArrayCamera?jt:ht;if(!x.frustumCulled||x.intersectsFrustum(Ge)){Y&&Re.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Tt);let Ae=ye.update(x),Fe=x.material;Fe.visible&&A.push(x,Ae,Fe,Q,Re.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let Ge=B.isArrayCamera?jt:ht;if(!x.frustumCulled||x.intersectsFrustum(Ge)){let Ae=ye.update(x),Fe=x.material;if(Y&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Re.copy(x.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Re.copy(Ae.boundingSphere.center)),Re.applyMatrix4(x.matrixWorld).applyMatrix4(Tt)),Array.isArray(Fe)){let Xe=Ae.groups;for(let rt=0,it=Xe.length;rt<it;rt++){let Be=Xe[rt],mt=Fe[Be.materialIndex];mt&&mt.visible&&A.push(x,Ae,mt,Q,Re.z,Be,B)}}else Fe.visible&&A.push(x,Ae,Fe,Q,Re.z,null,B)}}}let Ce=x.children;for(let Ge=0,Ae=Ce.length;Ge<Ae;Ge++)ai(Ce[Ge],B,Q,Y)}function Sn(x,B,Q,Y){let{opaque:J,transmissive:Ce,transparent:Ge}=x;L.setupLightsView(Q),Mt===!0&&ae.setGlobalState(G.clippingPlanes,Q),Y&&N.viewport(xe.copy(Y)),J.length>0&&ri(J,B,Q),Ce.length>0&&ri(Ce,B,Q),Ge.length>0&&ri(Ge,B,Q),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Ni(x,B,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Y.id]===void 0){let Be=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:Be?Hn:Mn,minFilter:gi,samples:Math.max(4,pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ce=L.state.transmissionRenderTarget[Y.id],Ge=Y.viewport||xe;Ce.setSize(Ge.z*G.transmissionResolutionScale,Ge.w*G.transmissionResolutionScale);let Ae=G.getRenderTarget(),Fe=G.getActiveCubeFace(),Xe=G.getActiveMipmapLevel();G.setRenderTarget(Ce),G.getClearColor(ue),De=G.getClearAlpha(),De<1&&G.setClearColor(16777215,.5),G.clear(),zt&&O.render(Q);let rt=G.toneMapping;G.toneMapping=ni;let it=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),L.setupLightsView(Y),Mt===!0&&ae.setGlobalState(G.clippingPlanes,Y),ri(x,Q,Y),Ke.updateMultisampleRenderTarget(Ce),Ke.updateRenderTargetMipmap(Ce),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let mt=0,Ot=B.length;mt<Ot;mt++){let Dt=B[mt],{object:St,geometry:nn,material:We,group:Yt}=Dt;if(We.side===Xt&&St.layers.test(Y.layers)){let bt=We.side;We.side=hn,We.needsUpdate=!0,P(St,Q,Y,nn,We,Yt),We.side=bt,We.needsUpdate=!0,Be=!0}}Be===!0&&(Ke.updateMultisampleRenderTarget(Ce),Ke.updateRenderTargetMipmap(Ce))}G.setRenderTarget(Ae,Fe,Xe),G.setClearColor(ue,De),it!==void 0&&(Y.viewport=it),G.toneMapping=rt}function ri(x,B,Q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Ce=x.length;J<Ce;J++){let Ge=x[J],{object:Ae,geometry:Fe,group:Xe}=Ge,rt=Ge.material;rt.allowOverride===!0&&Y!==null&&(rt=Y),Ae.layers.test(Q.layers)&&P(Ae,B,Q,Fe,rt,Xe)}}function P(x,B,Q,Y,J,Ce){z!==null&&J.isNodeMaterial&&z.setObject(x,J),x.onBeforeRender(G,B,Q,Y,J,Ce),x.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),J.onBeforeRender(G,B,Q,Y,x,Ce),J.transparent===!0&&J.side===Xt&&J.forceSinglePass===!1?(J.side=hn,J.needsUpdate=!0,G.renderBufferDirect(Q,B,Y,J,x,Ce),J.side=Ii,J.needsUpdate=!0,G.renderBufferDirect(Q,B,Y,J,x,Ce),J.side=Xt):G.renderBufferDirect(Q,B,Y,J,x,Ce),x.onAfterRender(G,B,Q,Y,J,Ce)}function y(x){let B=0;for(let Q of x)Q.texture!==null&&B++;return B}function C(x,B,Q){B.isScene!==!0&&(B=lt);let Y=je.get(x),J=L.state.lights,Ce=L.state.shadowsArray,Ge=J.state.version,Ae=pe.getParameters(x,J.state,Ce,B,Q,L.state.lightProbeGridArray),Fe=pe.getProgramCacheKey(Ae),Xe=Y.programs;Y.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let rt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;Y.envMap=I.get(x.envMap||Y.environment,rt),Y.envMapRotation=Y.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,Xe===void 0&&(x.addEventListener("dispose",dt),Xe=new Map,Y.programs=Xe,Y.programVariants=new Map);let it=Xe.get(Fe);if(it!==void 0){if(Y.currentProgram===it&&Y.lightsStateVersion===Ge)return ce(x,Ae),it}else Ae.uniforms=pe.getUniforms(x),z!==null&&x.isNodeMaterial&&z.build(x,Q,Ae),x.onBeforeCompile(Ae,G),it=pe.acquireProgram(Ae,Fe),Xe.set(Fe,it),Y.uniforms=Ae.uniforms;let Be=Y.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Be.clippingPlanes=ae.uniform),ce(x,Ae),Y.needsLights=_e(x),Y.lightsStateVersion=Ge,Y.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.lightProbe.value=J.state.probe,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=y(L.state.lightProbeGridArray),Y.currentProgram=it,Y.uniformsList=null,it}function v(x,B,Q,Y,J){let Ce=je.get(x),Ge=Ce.currentProgram.id+","+Y+","+J,Ae=Ce.programVariants.get(Ge);return Ae===void 0?(Ae=C(x,B,Q),Ce.programVariants.set(Ge,Ae)):(Ce.currentProgram=Ae,Ce.uniformsList=null,Ce.outputColorSpace=Y,Ce.toneMapping=J),Ae}function de(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=Fs.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function ce(x,B){let Q=je.get(x);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function re(x,B,Q,Y,J){B.isScene!==!0&&(B=lt),Ke.resetTextureUnits();let Ce=B.fog,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Ae=be===null?G.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:xt.workingColorSpace,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Xe=I.get(Y.envMap||Ge,Fe),rt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,it=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,Ot=!!Q.morphAttributes.color,Dt=ni;Y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Dt=G.toneMapping);let St=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,nn=St!==void 0?St.length:0,We=je.get(Y),Yt=L.state.lights;if(Mt===!0&&(Ft===!0||x!==fe)){let Vt=x===fe&&Y.id===te;ae.setState(Y,x,Vt)}let bt=!1,oi=!1;Y.version===We.__version?We.needsLights&&We.lightsStateVersion!==Yt.state.version||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==Xe||Y.fog===!0&&We.fog!==Ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ae.numPlanes||We.numIntersection!==ae.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==it||We.morphTargets!==Be||We.morphNormals!==mt||We.morphColors!==Ot||We.morphTargetsCount!==nn||We.numLightProbeGrids!==y(L.state.lightProbeGridArray)?bt=!0:(We.outputColorSpace!==Ae||We.toneMapping!==Dt)&&(oi=!0):(bt=!0,We.__version=Y.version);let sn=We.currentProgram;(bt===!0||oi===!0)&&(sn=oi===!0?v(Y,B,J,Ae,Dt):C(Y,B,J),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,sn,We));let Ui=!1,Ln=!1,jn=!1,ut=sn.getUniforms(),Qt=We.uniforms;if(N.useProgram(sn.program)&&(Ui=!0,Ln=!0,jn=!0),Y.id!==te&&(te=Y.id,Ln=!0),Ui||fe!==x){N.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ut.setValue(X,"projectionMatrix",x.projectionMatrix),ut.setValue(X,"viewMatrix",x.matrixWorldInverse);let $t=ut.map.cameraPosition;$t!==void 0&&$t.setValue(X,Ie.setFromMatrixPosition(x.matrixWorld)),pt.logarithmicDepthBuffer&&ut.setValue(X,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ut.setValue(X,"isOrthographic",x.isOrthographicCamera===!0),fe!==x&&(fe=x,Ln=!0,jn=!0)}if(We.needsLights&&(Yt.state.sunShadowMap.length>0&&ut.setValue(X,"sunShadowMap",Yt.state.sunShadowMap,Ke),Yt.state.directionalShadowMap.length>0&&ut.setValue(X,"directionalShadowMap",Yt.state.directionalShadowMap,Ke),Yt.state.spotShadowMap.length>0&&ut.setValue(X,"spotShadowMap",Yt.state.spotShadowMap,Ke),Yt.state.pointShadowMap.length>0&&ut.setValue(X,"pointShadowMap",Yt.state.pointShadowMap,Ke)),J.isSkinnedMesh){ut.setOptional(X,J,"bindMatrix"),ut.setOptional(X,J,"bindMatrixInverse");let Vt=J.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ut.setValue(X,"boneTexture",Vt.boneTexture,Ke))}J.isBatchedMesh&&(ut.setOptional(X,J,"batchingTexture"),ut.setValue(X,"batchingTexture",J._matricesTexture,Ke),ut.setOptional(X,J,"batchingIdTexture"),ut.setValue(X,"batchingIdTexture",J._indirectTexture,Ke),ut.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&ut.setValue(X,"batchingColorTexture",J._colorsTexture,Ke));let bn=Q.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&le.update(J,Q,sn),(Ln||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,ut.setValue(X,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Qt.envMapIntensity.value=B.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=d0()),Ln){if(ut.setValue(X,"toneMappingExposure",G.toneMappingExposure),We.needsLights&&oe(Qt,jn),Ce&&Y.fog===!0&&Te.refreshFogUniforms(Qt,Ce),Te.refreshMaterialUniforms(Qt,Y,Ne,Je,L.state.transmissionRenderTarget[x.id]),We.needsLights&&We.numLightProbeGrids>0){let Vt=k,$t=0;for(let At of L.state.lightProbeGridArray)At.texture!==null&&(Vt.textures[$t]=At.texture,Vt.min[$t]=At.boundingBox.min,Vt.max[$t]=At.boundingBox.max,Vt.resolution[$t]=At.resolution,$t++);for(let At in Vt)Vt[At].length=$t;Qt.probesSH.value=Vt.textures,Qt.probesMin.value=Vt.min,Qt.probesMax.value=Vt.max,Qt.probesResolution.value=Vt.resolution}Fs.upload(X,de(We),Qt,Ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fs.upload(X,de(We),Qt,Ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ut.setValue(X,"center",J.center),ut.setValue(X,"modelViewMatrix",J.modelViewMatrix),ut.setValue(X,"normalMatrix",J.normalMatrix),ut.setValue(X,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Vt=Y.uniformsGroups;for(let $t=0,At=Vt.length;$t<At;$t++){let Ji=Vt[$t];$e.update(Ji,sn),$e.bind(Ji,sn)}}return sn}function oe(x,B){x.ambientLightColor.needsUpdate=B,x.lightProbe.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function _e(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(x,B,Q){let Y=je.get(x);Y.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),je.get(x.texture).__webglTexture=B,je.get(x.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let Q=je.get(x);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,Q=0){be=x,he=B,ne=Q;let Y=null,J=!1,Ce=!1;if(x){let Ae=je.get(x);if(Ae.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(X.FRAMEBUFFER,Ae.__webglFramebuffer),xe.copy(x.viewport),ze.copy(x.scissor),tt=x.scissorTest,N.viewport(xe),N.scissor(ze),N.setScissorTest(tt),te=-1;return}else if(Ae.__webglFramebuffer===void 0)Ke.setupRenderTarget(x);else if(Ae.__hasExternalTextures)Ke.rebindTextures(x,je.get(x.texture).__webglTexture,je.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let rt=x.depthTexture;if(Ae.__boundDepthTexture!==rt){if(rt!==null&&je.has(rt)&&(x.width!==rt.image.width||x.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(x)}}let Fe=x.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ce=!0);let Xe=je.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?Y=Xe[B][Q]:Y=Xe[B],J=!0):x.samples>0&&Ke.useMultisampledRTT(x)===!1?Y=je.get(x).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[Q]:Y=Xe,xe.copy(x.viewport),ze.copy(x.scissor),tt=x.scissorTest}else xe.copy(Qe).multiplyScalar(Ne).floor(),ze.copy(yt).multiplyScalar(Ne).floor(),tt=wt;if(Q!==0&&(Y=$),N.bindFramebuffer(X.FRAMEBUFFER,Y)&&N.drawBuffers(x,Y),N.viewport(xe),N.scissor(ze),N.setScissorTest(tt),J){let Ae=je.get(x.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,Q)}else if(Ce){let Ae=B;for(let Fe=0;Fe<x.textures.length;Fe++){let Xe=je.get(x.textures[Fe]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,Q,Ae)}}else if(x!==null&&Q!==0){let Ae=je.get(x.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ae.__webglTexture,Q)}te=-1};function Pe(x){let B=je.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=pt.textureFormatReadable(x.format),B.__typeReadable=pt.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,Q,Y,J,Ce,Ge,Ae=0){if(!(x&&x.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=je.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){N.bindFramebuffer(X.FRAMEBUFFER,Fe);try{let Xe=x.textures[Ae],rt=Xe.format,it=Xe.type;x.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let Be=Pe(Xe);if(Be.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-Y&&Q>=0&&Q<=x.height-J&&X.readPixels(B,Q,Y,J,ve.convert(rt),ve.convert(it),Ce)}finally{let Xe=be!==null?je.get(be).__webglFramebuffer:null;N.bindFramebuffer(X.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(x,B,Q,Y,J,Ce,Ge,Ae=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=je.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(B>=0&&B<=x.width-Y&&Q>=0&&Q<=x.height-J){N.bindFramebuffer(X.FRAMEBUFFER,Fe);let Xe=x.textures[Ae],rt=Xe.format,it=Xe.type;x.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let Be=Pe(Xe);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,mt),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(B,Q,Y,J,ve.convert(rt),ve.convert(it),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Ot=be!==null?je.get(be).__webglFramebuffer:null;N.bindFramebuffer(X.FRAMEBUFFER,Ot);let Dt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Th(X,Dt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,mt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(mt),X.deleteSync(Dt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,Q=0){let Y=Math.pow(2,-Q),J=Math.floor(x.image.width*Y),Ce=Math.floor(x.image.height*Y),Ge=B!==null?B.x:0,Ae=B!==null?B.y:0;Ke.setTexture2D(x,0),X.copyTexSubImage2D(X.TEXTURE_2D,Q,0,0,Ge,Ae,J,Ce),N.unbindTexture()},this.copyTextureToTexture=function(x,B,Q=null,Y=null,J=0,Ce=0){let Ge,Ae,Fe,Xe,rt,it,Be,mt,Ot,Dt=x.isCompressedTexture?x.mipmaps[Ce]:x.image;if(Q!==null)Ge=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Fe=Q.isBox3?Q.max.z-Q.min.z:1,Xe=Q.min.x,rt=Q.min.y,it=Q.isBox3?Q.min.z:0;else{let ut=Math.pow(2,-J);Ge=Math.floor(Dt.width*ut),Ae=Math.floor(Dt.height*ut),x.isDataArrayTexture?Fe=Dt.depth:x.isData3DTexture?Fe=Math.floor(Dt.depth*ut):Fe=1,Xe=0,rt=0,it=0}Y!==null?(Be=Y.x,mt=Y.y,Ot=Y.z):(Be=0,mt=0,Ot=0);let St=ve.convert(B.format),nn=ve.convert(B.type),We;B.isData3DTexture?(Ke.setTexture3D(B,0),We=X.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ke.setTexture2DArray(B,0),We=X.TEXTURE_2D_ARRAY):(Ke.setTexture2D(B,0),We=X.TEXTURE_2D),N.activeTexture(X.TEXTURE0),N.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(X.UNPACK_ALIGNMENT,B.unpackAlignment);let Yt=N.getParameter(X.UNPACK_ROW_LENGTH),bt=N.getParameter(X.UNPACK_IMAGE_HEIGHT),oi=N.getParameter(X.UNPACK_SKIP_PIXELS),sn=N.getParameter(X.UNPACK_SKIP_ROWS),Ui=N.getParameter(X.UNPACK_SKIP_IMAGES);N.pixelStorei(X.UNPACK_ROW_LENGTH,Dt.width),N.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Dt.height),N.pixelStorei(X.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(X.UNPACK_SKIP_ROWS,rt),N.pixelStorei(X.UNPACK_SKIP_IMAGES,it);let Ln=x.isDataArrayTexture||x.isData3DTexture,jn=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let ut=je.get(x),Qt=je.get(B),bn=je.get(ut.__renderTarget),Vt=je.get(Qt.__renderTarget);N.bindFramebuffer(X.READ_FRAMEBUFFER,bn.__webglFramebuffer),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let $t=0;$t<Fe;$t++)Ln&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,je.get(x).__webglTexture,J,it+$t),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,je.get(B).__webglTexture,Ce,Ot+$t)),X.blitFramebuffer(Xe,rt,Xe+Ge,rt+Ae,Be,mt,Be+Ge,mt+Ae,X.DEPTH_BUFFER_BIT,X.NEAREST);N.bindFramebuffer(X.READ_FRAMEBUFFER,null),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||x.isRenderTargetTexture||je.has(x)){let ut=je.get(x),Qt=je.get(B);N.bindFramebuffer(X.READ_FRAMEBUFFER,F),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,V);for(let bn=0;bn<Fe;bn++)Ln?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ut.__webglTexture,J,it+bn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ut.__webglTexture,J),jn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.__webglTexture,Ce,Ot+bn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Qt.__webglTexture,Ce),J!==0?X.blitFramebuffer(Xe,rt,Xe+Ge,rt+Ae,Be,mt,Be+Ge,mt+Ae,X.COLOR_BUFFER_BIT,X.NEAREST):jn?X.copyTexSubImage3D(We,Ce,Be,mt,Ot+bn,Xe,rt,Ge,Ae):X.copyTexSubImage2D(We,Ce,Be,mt,Xe,rt,Ge,Ae);N.bindFramebuffer(X.READ_FRAMEBUFFER,null),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else jn?x.isDataTexture||x.isData3DTexture?X.texSubImage3D(We,Ce,Be,mt,Ot,Ge,Ae,Fe,St,nn,Dt.data):B.isCompressedArrayTexture?X.compressedTexSubImage3D(We,Ce,Be,mt,Ot,Ge,Ae,Fe,St,Dt.data):X.texSubImage3D(We,Ce,Be,mt,Ot,Ge,Ae,Fe,St,nn,Dt):x.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,Be,mt,Ge,Ae,St,nn,Dt.data):x.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,Be,mt,Dt.width,Dt.height,St,Dt.data):X.texSubImage2D(X.TEXTURE_2D,Ce,Be,mt,Ge,Ae,St,nn,Dt);N.pixelStorei(X.UNPACK_ROW_LENGTH,Yt),N.pixelStorei(X.UNPACK_IMAGE_HEIGHT,bt),N.pixelStorei(X.UNPACK_SKIP_PIXELS,oi),N.pixelStorei(X.UNPACK_SKIP_ROWS,sn),N.pixelStorei(X.UNPACK_SKIP_IMAGES,Ui),Ce===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&X.generateMipmap(We),N.unbindTexture()},this.initRenderTarget=function(x){je.get(x).__webglFramebuffer===void 0&&Ke.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ke.setTextureCube(x,0):x.isData3DTexture?Ke.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ke.setTexture2DArray(x,0):Ke.setTexture2D(x,0),N.unbindTexture()},this.resetState=function(){he=0,ne=0,be=null,N.reset(),Me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var du={\u4E09\u8272\u7CF0\u5B50:{"zh-Hans":"\u4E09\u8272\u56E2\u5B50",en:"Tricolor Dango",ja:"\u4E09\u8272\u56E3\u5B50",ko:"\uC0BC\uC0C9 \uB2F9\uACE0",id:"Dango Tiga Warna"},\u91AC\u6CB9\u7CF0\u5B50:{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50",en:"Mitarashi Dango",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0",id:"Dango Mitarashi"},\u8349\u8393\u5927\u798F:{"zh-Hans":"\u8349\u8393\u5927\u798F",en:"Strawberry Daifuku",ja:"\u3044\u3061\u3054\u5927\u798F",ko:"\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Stroberi"},\u62B9\u8336:{"zh-Hans":"\u62B9\u8336",en:"Matcha",ja:"\u62B9\u8336",ko:"\uB9D0\uCC28",id:"Matcha"},"\u96A8\u4FBF\u505A\uFF01":{"zh-Hans":"\u968F\u4FBF\u505A\uFF01",en:"Surprise me!",ja:"\u304A\u307E\u304B\u305B\uFF01",ko:"\uC544\uBB34\uAC70\uB098!",id:"Terserah!"},\u5275\u4F5C\u548C\u83D3\u5B50:{"zh-Hans":"\u521B\u4F5C\u548C\u83D3\u5B50",en:"Original Creation",ja:"\u5275\u4F5C\u548C\u83D3\u5B50",ko:"\uCC3D\uC791 \uD654\uACFC\uC790",id:"Kreasi Wagashi"},\u795E\u79D8\u5927\u798F:{"zh-Hans":"\u795E\u79D8\u5927\u798F",en:"Mystery Daifuku",ja:"\u30CA\u30BE\u5927\u798F",ko:"\uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0",id:"Daifuku Misteri"},\u5C55\u793A\u6AC3\u52A0\u5927:{"zh-Hans":"\u5C55\u793A\u67DC\u52A0\u5927",en:"Bigger Display Case",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u62E1\u5F35",ko:"\uC9C4\uC5F4\uC7A5 \uD655\uC7A5",id:"Etalase Lebih Besar"},"\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C":{"zh-Hans":"\u5C55\u793A\u67DC\u4ECE 6 \u683C\u53D8 8 \u683C",en:"Display case goes from 6 to 8 slots",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C6\u67A0\u304B\u30898\u67A0\u306B",ko:"\uC9C4\uC5F4\uC7A5\uC774 6\uCE78\uC5D0\uC11C 8\uCE78\uC73C\uB85C",id:"Etalase dari 6 jadi 8 slot"},\u9577\u70AD\u706B:{"zh-Hans":"\u957F\u70AD\u706B",en:"Long Grill",ja:"\u9577\u3044\u70AD\u706B\u53F0",ko:"\uAE34 \uC22F\uBD88",id:"Panggangan Panjang"},"\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32":{"zh-Hans":"\u70AD\u706B\u53EF\u4EE5\u540C\u65F6\u70E4 3 \u4E32",en:"Grill 3 skewers at once",ja:"\u4E00\u5EA6\u306B3\u672C\u713C\u3051\u308B",ko:"\uD55C \uBC88\uC5D0 \uAF2C\uCE58 3\uAC1C \uAD7D\uAE30",id:"Bisa memanggang 3 tusuk sekaligus"},\u4FDD\u9BAE\u73BB\u7483\u6AC3:{"zh-Hans":"\u4FDD\u9C9C\u73BB\u7483\u67DC",en:"Fresh-Keeping Case",ja:"\u4FDD\u51B7\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9",ko:"\uC2E0\uC120 \uC9C4\uC5F4\uC7A5",id:"Etalase Penjaga Kesegaran"},"\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC":{"zh-Hans":"\u9EBB\u7CEC\u66F4\u665A\u53D8\u786C\u3001\u62B9\u8336\u66F4\u665A\u53D8\u51C9",en:"Mochi hardens later, matcha cools later",ja:"\u9905\u304C\u56FA\u304F\u306A\u308A\u306B\u304F\u304F\u3001\u62B9\u8336\u304C\u51B7\u3081\u306B\u304F\u3044",ko:"\uB5A1\uC774 \uB2A6\uAC8C \uAD73\uACE0 \uB9D0\uCC28\uAC00 \uB2A6\uAC8C \uC2DD\uC74C",id:"Mochi lebih lama mengeras, matcha lebih lama dingin"},\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577:{"zh-Hans":"\u4FDD\u9C9C\u65F6\u95F4\u518D\u52A0\u957F",en:"Stays fresh even longer",ja:"\u3055\u3089\u306B\u9577\u6301\u3061",ko:"\uC2E0\uC120\uD568\uC774 \uB354 \uC624\uB798 \uAC10",id:"Tetap segar lebih lama lagi"},\u7B49\u5019\u9577\u6905:{"zh-Hans":"\u7B49\u5019\u957F\u6905",en:"Waiting Bench",ja:"\u5F85\u5408\u30D9\u30F3\u30C1",ko:"\uB300\uAE30 \uBCA4\uCE58",id:"Bangku Tunggu"},"\u5BA2\u4EBA\u8010\u5FC3 +20%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +20%",en:"Customer patience +20%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +20%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +20%",id:"Kesabaran pelanggan +20%"},"\u5BA2\u4EBA\u8010\u5FC3 +40%":{"zh-Hans":"\u5BA2\u4EBA\u8010\u5FC3 +40%",en:"Customer patience +40%",ja:"\u304A\u5BA2\u3055\u3093\u306E\u6211\u6162 +40%",ko:"\uC190\uB2D8 \uC778\uB0B4\uC2EC +40%",id:"Kesabaran pelanggan +40%"},\u624B\u5BEB\u62DB\u724C:{"zh-Hans":"\u624B\u5199\u62DB\u724C",en:"Handwritten Sign",ja:"\u624B\u66F8\u304D\u306E\u770B\u677F",ko:"\uC190\uAE00\uC528 \uAC04\uD310",id:"Papan Nama Tulisan Tangan"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +15%",en:"Wagashi sell for +15%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +15%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +15%",id:"Harga wagashi +15%"},"\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%":{"zh-Hans":"\u548C\u83D3\u5B50\u5356\u5F97\u66F4\u8D35 +30%",en:"Wagashi sell for +30%",ja:"\u548C\u83D3\u5B50\u306E\u5024\u6BB5 +30%",ko:"\uD654\uACFC\uC790 \uAC00\uACA9 +30%",id:"Harga wagashi +30%"},\u62DB\u8CA1\u8C93:{"zh-Hans":"\u62DB\u8D22\u732B",en:"Lucky Cat",ja:"\u62DB\u304D\u732B",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54",id:"Kucing Keberuntungan"},"\u8C93\u54AA\u4F86\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8CA1\u8C93\u6253\u62DB\u547C\uFF0C\u9084\u6703\u7559\u4E0B\u9999\u6CB9\u9322":{"zh-Hans":"\u732B\u54AA\u6765\u4E86\u4E0D\u5077\u5403\uFF0C\u6539\u8DDF\u62DB\u8D22\u732B\u6253\u62DB\u547C\uFF0C\u8FD8\u4F1A\u7559\u4E0B\u9999\u6CB9\u94B1",en:"Visiting cats greet the lucky cat instead of stealing, and leave a coin",ja:"\u732B\u304C\u3064\u307E\u307F\u98DF\u3044\u305B\u305A\u62DB\u304D\u732B\u306B\u3042\u3044\u3055\u3064\u3057\u3066\u3001\u304A\u8CFD\u92AD\u3092\u7F6E\u3044\u3066\u3044\u304F",ko:"\uACE0\uC591\uC774\uAC00 \uD6D4\uCCD0 \uBA39\uC9C0 \uC54A\uACE0 \uB9C8\uB124\uD0A4\uB124\uCF54\uC5D0\uAC8C \uC778\uC0AC\uD558\uACE0 \uB3D9\uC804\uC744 \uB450\uACE0 \uAC10",id:"Kucing tidak mencuri, malah menyapa kucing keberuntungan dan meninggalkan koin"},\u5C0F\u6625:{"zh-Hans":"\u5C0F\u6625",en:"Koharu",ja:"\u5C0F\u6625",ko:"\uCF54\uD558\uB8E8",id:"Koharu"},\u770B\u5E97:{"zh-Hans":"\u770B\u5E97",en:"Shopkeeper",ja:"\u5E97\u756A",ko:"\uAC00\uAC8C \uB2F4\uB2F9",id:"Penjaga Toko"},"\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u6703\u8D95\u8D70\u5077\u5403\u7684\u8C93":{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\uFF0C\u4E5F\u4F1A\u8D76\u8D70\u5077\u5403\u7684\u732B",en:"Hands display-case wagashi to the customers who ordered them, and chases off cats",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3057\u3001\u3064\u307E\u307F\u98DF\u3044\u732B\u3082\u8FFD\u3044\u6255\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uACE0, \uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774\uB3C4 \uCAD3\uC544\uB0C4",id:"Memberikan wagashi di etalase ke pelanggan yang memesan, dan mengusir kucing"},\u624B\u8173\u66F4\u5FEB:{"zh-Hans":"\u624B\u811A\u66F4\u5FEB",en:"Works faster",ja:"\u3082\u3063\u3068\u7D20\u65E9\u304F",ko:"\uB354 \uBE68\uB77C\uC9D0",id:"Lebih cepat"},\u963F\u8AA0:{"zh-Hans":"\u963F\u8BDA",en:"Makoto",ja:"\u8AA0",ko:"\uB9C8\uCF54\uD1A0",id:"Makoto"},\u8077\u4EBA:{"zh-Hans":"\u804C\u4EBA",en:"Craftsman",ja:"\u8077\u4EBA",ko:"\uC7A5\uC778",id:"Pengrajin"},"\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B":{"zh-Hans":"\u5BA2\u4EBA\u70B9\u7684\u4E09\u8272\u56E2\u5B50\u3001\u9171\u6CB9\u56E2\u5B50\u3001\u8349\u8393\u5927\u798F\u67DC\u5B50\u91CC\u6CA1\u6709\u65F6\uFF0C\u5E2E\u5FD9\u505A\u4E00\u4E2A",en:"Makes a Tricolor Dango, Mitarashi Dango or Strawberry Daifuku when a customer orders one that is not in the case",ja:"\u6CE8\u6587\u3055\u308C\u305F\u4E09\u8272\u56E3\u5B50\u30FB\u307F\u305F\u3089\u3057\u56E3\u5B50\u30FB\u3044\u3061\u3054\u5927\u798F\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u306A\u3044\u3068\u304D\u3001\u4F5C\u3063\u3066\u304F\u308C\u308B",ko:"\uC8FC\uBB38\uD55C \uC0BC\uC0C9 \uB2F9\uACE0, \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0, \uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0\uAC00 \uC9C4\uC5F4\uC7A5\uC5D0 \uC5C6\uC73C\uBA74 \uD558\uB098 \uB9CC\uB4E4\uC5B4 \uC90C",id:"Membuat Dango Tiga Warna, Dango Mitarashi, atau Daifuku Stroberi yang dipesan tapi tidak ada di etalase"},\u505A\u5F97\u66F4\u5FEB:{"zh-Hans":"\u505A\u5F97\u66F4\u5FEB",en:"Makes them faster",ja:"\u3082\u3063\u3068\u65E9\u304F\u4F5C\u308B",ko:"\uB354 \uBE68\uB9AC \uB9CC\uB4E6",id:"Membuat lebih cepat"},"\u2190 \u56DE\u904A\u6232":{"zh-Hans":"\u2190 \u56DE\u6E38\u620F",en:"\u2190 Back to game",ja:"\u2190 \u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\u2190 \uAC8C\uC784\uC73C\uB85C",id:"\u2190 Kembali ke game"},"\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411":{"zh-Hans":"\u{1F4F1} \u8BF7\u628A\u624B\u673A\u8F6C\u6210\u6A2A\u5411",en:"\u{1F4F1} Please rotate your phone to landscape",ja:"\u{1F4F1} \u30B9\u30DE\u30DB\u3092\u6A2A\u5411\u304D\u306B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\u{1F4F1} \uD734\uB300\uD3F0\uC744 \uAC00\uB85C\uB85C \uB3CC\uB824 \uC8FC\uC138\uC694",id:"\u{1F4F1} Putar ponsel ke mode lanskap"},\u548C\u679C\u5B50\u5C4B:{"zh-Hans":"\u548C\u679C\u5B50\u5C4B",en:"Wagashi Shop",ja:"\u548C\u83D3\u5B50\u5C4B",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C",id:"Toko Wagashi"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B",en:"Kanpai! Izakaya",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C",id:"Kanpai! Izakaya"},\u7C89\u767D\u7389:{"zh-Hans":"\u7C89\u767D\u7389",en:"Pink Mochi",ja:"\u30D4\u30F3\u30AF\u767D\u7389",ko:"\uBD84\uD64D \uACBD\uB2E8",id:"Mochi Pink"},\u767D\u767D\u7389:{"zh-Hans":"\u767D\u767D\u7389",en:"White Mochi",ja:"\u767D\u3044\u767D\u7389",ko:"\uD770 \uACBD\uB2E8",id:"Mochi Putih"},\u7DA0\u767D\u7389:{"zh-Hans":"\u7EFF\u767D\u7389",en:"Green Mochi",ja:"\u7DD1\u306E\u767D\u7389",ko:"\uCD08\uB85D \uACBD\uB2E8",id:"Mochi Hijau"},\u7AF9\u7C64:{"zh-Hans":"\u7AF9\u7B7E",en:"Skewer",ja:"\u7AF9\u4E32",ko:"\uAF2C\uCE58",id:"Tusuk Sate"},\u9905\u76AE:{"zh-Hans":"\u997C\u76AE",en:"Mochi Wrap",ja:"\u9905\u306E\u76AE",ko:"\uB5A1\uD53C",id:"Kulit Mochi"},\u7D05\u8C46\u9921:{"zh-Hans":"\u7EA2\u8C46\u9985",en:"Red Bean",ja:"\u3042\u3093\u3053",ko:"\uD325\uC18C",id:"Pasta Kacang Merah"},\u8349\u8393:{"zh-Hans":"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054",ko:"\uB538\uAE30",id:"Stroberi"},\u62B9\u8336\u7C89:{"zh-Hans":"\u62B9\u8336\u7C89",en:"Matcha Powder",ja:"\u62B9\u8336\u7C89",ko:"\uB9D0\uCC28 \uAC00\uB8E8",id:"Bubuk Matcha"},\u71B1\u6C34:{"zh-Hans":"\u70ED\u6C34",en:"Hot Water",ja:"\u304A\u6E6F",ko:"\uB728\uAC70\uC6B4 \uBB3C",id:"Air Panas"},\u70AD\u706B:{"zh-Hans":"\u70AD\u706B",en:"Charcoal Grill",ja:"\u70AD\u706B",ko:"\uC22F\uBD88",id:"Panggangan"},\u4F5C\u696D\u677F:{"zh-Hans":"\u4F5C\u4E1A\u677F",en:"Work Board",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uD310",id:"Papan Kerja"},\u91AC\u6C41:{"zh-Hans":"\u9171\u6C41",en:"Sauce",ja:"\u305F\u308C",ko:"\uC18C\uC2A4",id:"Saus"},\u8336\u5E2D:{"zh-Hans":"\u8336\u5E2D",en:"Tea Mat",ja:"\u8336\u5E2D",ko:"\uB2E4\uC11D",id:"Tikar Teh"},\u4E1F\u6389:{"zh-Hans":"\u4E22\u6389",en:"Trash",ja:"\u6368\u3066\u308B",ko:"\uBC84\uB9AC\uAE30",id:"Buang"},\u505A\u6CD5:{"zh-Hans":"\u505A\u6CD5",en:"Recipes",ja:"\u4F5C\u308A\u65B9",ko:"\uB9CC\uB4DC\uB294 \uBC95",id:"Resep"},"<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"<b>\u4E09\u8272\u56E2\u5B50</b>\uFF1A\u70B9\u7AF9\u7B7E \u2192 \u4F9D\u5E8F\u70B9\u7C89\u30FB\u767D\u30FB\u7EFF \u2192 \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"<b>Tricolor Dango</b>: tap Skewer \u2192 Pink, White, Green in order \u2192 tap the Work Board",ja:"<b>\u4E09\u8272\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u30D4\u30F3\u30AF\u30FB\u767D\u30FB\u7DD1\u306E\u9806\u306B \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"<b>\uC0BC\uC0C9 \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uBD84\uD64D\xB7\uD770\xB7\uCD08\uB85D \uC21C\uC11C\uB85C \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD558\uBA74 \uC644\uC131",id:"<b>Dango Tiga Warna</b>: ketuk Tusuk Sate \u2192 Pink, Putih, Hijau berurutan \u2192 ketuk Papan Kerja"},"<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210":{"zh-Hans":"<b>\u9171\u6CB9\u56E2\u5B50</b>\uFF1A\u7AF9\u7B7E \u2192 \u767D\u767D\u767D \u2192 \u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC4\uFF08\u95EA\u5149\uFF09\u65F6\u70B9\u5B83\uFF0C\u6CBE\u9171\u5B8C\u6210",en:"<b>Mitarashi Dango</b>: Skewer \u2192 White \xD73 \u2192 tap the Work Board to put it on the grill \u2192 tap it when golden (sparkling) to dip in sauce",ja:"<b>\u307F\u305F\u3089\u3057\u56E3\u5B50</b>\uFF1A\u7AF9\u4E32 \u2192 \u767D\xD73 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u70AD\u706B\u3078 \u2192 \u3053\u3093\u304C\u308A\uFF08\u30AD\u30E9\u30C3\uFF09\u3057\u305F\u3089\u30BF\u30C3\u30D7\u3001\u305F\u308C\u3092\u4ED8\u3051\u3066\u5B8C\u6210",ko:"<b>\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0</b>: \uAF2C\uCE58 \u2192 \uD770\uC0C9 \xD73 \u2192 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC22F\uBD88\uC5D0 \uC62C\uB9AC\uAE30 \u2192 \uB178\uB987\uD574\uC9C0\uBA74(\uBC18\uC9DD) \uD0ED\uD574\uC11C \uC18C\uC2A4 \uBB3B\uD788\uAE30",id:"<b>Dango Mitarashi</b>: Tusuk Sate \u2192 Putih \xD73 \u2192 ketuk Papan Kerja untuk dipanggang \u2192 ketuk saat keemasan (berkilau) untuk dicelup saus"},"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86":{"zh-Hans":"<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u70B9\u997C\u76AE \u2192 \u7EA2\u8C46\u9985 \u2192 \u8349\u8393 \u2192 \u8FDE\u70B9\u4F5C\u4E1A\u677F 3 \u4E0B\u5305\u8D77\u6765",en:"<b>Strawberry Daifuku</b>: Mochi Wrap \u2192 Red Bean Paste \u2192 Strawberry \u2192 tap the Work Board 3 times to wrap it",ja:"<b>\u3044\u3061\u3054\u5927\u798F</b>\uFF1A\u9905\u306E\u76AE \u2192 \u3042\u3093\u3053 \u2192 \u3044\u3061\u3054 \u2192 \u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\u3067\u5305\u3080",ko:"<b>\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0</b>: \uB5A1\uD53C \u2192 \uD325\uC18C \u2192 \uB538\uAE30 \u2192 \uC791\uC5C5\uD310\uC744 3\uBC88 \uD0ED\uD574\uC11C \uAC10\uC2F8\uAE30",id:"<b>Daifuku Stroberi</b>: Kulit Mochi \u2192 Pasta Kacang Merah \u2192 Stroberi \u2192 ketuk Papan Kerja 3 kali untuk membungkus"},"<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1":{"zh-Hans":"<b>\u62B9\u8336</b>\uFF1A\u70B9\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u70ED\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u6765\u56DE\u5237</b>\u5230\u8D77\u6CE1",en:"<b>Matcha</b>: tap the Tea Mat for a bowl \u2192 Matcha Powder \u2192 Hot Water \u2192 <b>swipe left and right</b> over the bowl until frothy",ja:"<b>\u62B9\u8336</b>\uFF1A\u8336\u5E2D\u306B\u8336\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u304A\u6E6F \u2192 \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092<b>\u5DE6\u53F3\u306B\u5F80\u5FA9</b>\u3057\u3066\u6CE1\u7ACB\u3066\u308B",ko:"<b>\uB9D0\uCC28</b>: \uB2E4\uC11D\uC744 \uD0ED\uD574 \uADF8\uB987 \uB193\uAE30 \u2192 \uB9D0\uCC28 \uAC00\uB8E8 \u2192 \uB728\uAC70\uC6B4 \uBB3C \u2192 \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 <b>\uC88C\uC6B0\uB85C \uC655\uBCF5</b>\uD574 \uAC70\uD488 \uB0B4\uAE30",id:"<b>Matcha</b>: ketuk Tikar Teh untuk mangkuk \u2192 Bubuk Matcha \u2192 Air Panas \u2192 <b>geser kiri-kanan</b> di atas mangkuk sampai berbusa"},"\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002":{"zh-Hans":"\u505A\u597D\u7684\u4F1A\u8FDB\u5C55\u793A\u67DC\uFF1B<b>\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u4F1A\u53D8\u786C\u3001\u62B9\u8336\u4F1A\u53D8\u51C9\uFF08\u53EA\u5356\u534A\u4EF7\uFF09\u3002",en:"Finished items go into the display case; <b>tap a wagashi in the case</b> to give it to the customer who ordered it. Left too long, mochi hardens and matcha cools (half price).",ja:"\u3067\u304D\u305F\u3082\u306E\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3078\u3002<b>\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u30BF\u30C3\u30D7</b>\u3059\u308B\u3068\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305B\u308B\u3002\u7F6E\u304D\u3059\u304E\u308B\u3068\u9905\u306F\u56FA\u304F\u3001\u62B9\u8336\u306F\u51B7\u3081\u308B\uFF08\u534A\u984D\uFF09\u3002",ko:"\uC644\uC131\uD488\uC740 \uC9C4\uC5F4\uC7A5\uC73C\uB85C \uAC11\uB2C8\uB2E4. <b>\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uD0ED</b>\uD558\uBA74 \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC804\uB2EC\uB3FC\uC694. \uB108\uBB34 \uC624\uB798 \uB450\uBA74 \uB5A1\uC740 \uAD73\uACE0 \uB9D0\uCC28\uB294 \uC2DD\uC5B4\uC694(\uBC18\uAC12).",id:"Yang sudah jadi masuk etalase; <b>ketuk wagashi di etalase</b> untuk memberikannya ke pemesan. Kalau terlalu lama, mochi mengeras dan matcha dingin (setengah harga)."},"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002":{"zh-Hans":"<b>\u81EA\u7531\u521B\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u4E1A\u677F\u4E0A\u53E0\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u7AF9\u7B7E\u60F3\u4E32\u591A\u957F\u5C31\u591A\u957F\uFF1B\u997C\u76AE\u5F00\u5934\u5305\u522B\u7684\u4E1C\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u521B\u4F5C\u54C1\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u5938\u5F20\u8D8A\u503C\u94B1\uFF09\uFF0C\u6CA1\u4EBA\u70B9\u5C31\u5F53\u62DB\u5F85\u9001\u7ED9\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8BA9\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002",en:'<b>Free creation</b>: stack any ingredient on the Work Board (the taller, the wobblier \u2014 too tall and it falls); skewers can be as long as you like; wrap anything in a Mochi Wrap for a Mystery Daifuku. Give creations to "Surprise me!" customers (the crazier, the pricier), or treat the customer who has waited longest so they wait a bit more.',ja:"<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u3069\u3093\u306A\u98DF\u6750\u3082\u4F5C\u696D\u53F0\u306B\u7A4D\u3081\u308B\uFF08\u9AD8\u3044\u307B\u3069\u63FA\u308C\u3066\u3001\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u7AF9\u4E32\u306F\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B\u3002\u9905\u306E\u76AE\u3067\u4F55\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\u3002\u5275\u4F5C\u54C1\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u3078\uFF08\u6D3E\u624B\u306A\u307B\u3069\u9AD8\u3044\uFF09\u3002\u3044\u306A\u3051\u308C\u3070\u4E00\u756A\u5F85\u3063\u3066\u3044\u308B\u4EBA\u3078\u30B5\u30FC\u30D3\u30B9\u3059\u308B\u3068\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066\u304F\u308C\u308B\u3002",ko:'<b>\uC790\uC720 \uCC3D\uC791</b>: \uC5B4\uB5A4 \uC7AC\uB8CC\uB4E0 \uC791\uC5C5\uD310\uC5D0 \uC313\uC744 \uC218 \uC788\uC5B4\uC694(\uB192\uC744\uC218\uB85D \uD754\uB4E4\uB9AC\uACE0 \uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694). \uAF2C\uCE58\uB294 \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C, \uB5A1\uD53C\uB85C \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0. \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C(\uACFC\uD560\uC218\uB85D \uBE44\uC2F8\uC694), \uC5C6\uC73C\uBA74 \uAC00\uC7A5 \uC624\uB798 \uAE30\uB2E4\uB9B0 \uC190\uB2D8\uC5D0\uAC8C \uC11C\uBE44\uC2A4\uB85C \uC8FC\uBA74 \uC870\uAE08 \uB354 \uAE30\uB2E4\uB824 \uC918\uC694.',id:'<b>Kreasi bebas</b>: tumpuk bahan apa pun di Papan Kerja (makin tinggi makin goyang, terlalu tinggi bisa roboh); tusuk sate boleh sepanjang apa pun; bungkus apa saja dengan Kulit Mochi jadi Daifuku Misteri. Berikan kreasi ke pelanggan "Terserah!" (makin heboh makin mahal), atau jadikan bonus untuk pelanggan yang menunggu paling lama agar ia mau menunggu sedikit lagi.'},"\u5C0F\u5FC3\u5077\u5403\u7684\u8C93\uFF0C\u770B\u5230\u5C31\u9EDE\u7260\uFF01":{"zh-Hans":"\u5C0F\u5FC3\u5077\u5403\u7684\u732B\uFF0C\u770B\u5230\u5C31\u70B9\u7260\uFF01",en:"Watch out for the snack-stealing cat \u2014 tap it when you see it!",ja:"\u3064\u307E\u307F\u98DF\u3044\u732B\u306B\u6CE8\u610F\u3001\u898B\u3064\u3051\u305F\u3089\u30BF\u30C3\u30D7\uFF01",ko:"\uD6D4\uCCD0 \uBA39\uB294 \uACE0\uC591\uC774 \uC870\uC2EC, \uBCF4\uC774\uBA74 \uD0ED!",id:"Awas kucing pencuri camilan, ketuk kalau terlihat!"},\u77E5\u9053\u4E86:{"zh-Hans":"\u77E5\u9053\u4E86",en:"Got it",ja:"\u308F\u304B\u3063\u305F",ko:"\uC54C\uACA0\uC5B4\uC694",id:"Mengerti"},"\u7B2C {0} \u5929":{"zh-Hans":"\u7B2C {0} \u5929",en:"Day {0}",ja:"{0}\u65E5\u76EE",ko:"{0}\uC77C\uCC28",id:"Hari ke-{0}"},\u9322\u5305:{"zh-Hans":"\u94B1\u5305",en:"Wallet",ja:"\u8CA1\u5E03",ko:"\uC9C0\uAC11",id:"Dompet"},"\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002":{"zh-Hans":"\u5BA2\u4EBA\u5728\u5C55\u793A\u67DC\u540E\u9762\u70B9\u5355\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u4EB2\u624B\u505A\uFF1A\u4E32\u56E2\u5B50\u3001\u70E4\u9171\u6CB9\u56E2\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002",en:"Customers order behind the display case, and you make everything by hand at the counter: skewer dango, grill mitarashi, wrap daifuku, whisk matcha.",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5411\u3053\u3046\u3067\u6CE8\u6587\u3002\u3042\u306A\u305F\u306F\u4F5C\u696D\u53F0\u3067\u624B\u4F5C\u308A\uFF1A\u56E3\u5B50\u3092\u4E32\u306B\u523A\u3057\u3001\u307F\u305F\u3089\u3057\u3092\u713C\u304D\u3001\u5927\u798F\u3092\u5305\u307F\u3001\u62B9\u8336\u3092\u70B9\u3066\u308B\u3002",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0\uC11C \uC8FC\uBB38\uD558\uACE0, \uB2F9\uC2E0\uC740 \uC791\uC5C5\uB300\uC5D0\uC11C \uC9C1\uC811 \uB9CC\uB4E4\uC5B4\uC694: \uB2F9\uACE0 \uAF2C\uCE58, \uBBF8\uD0C0\uB77C\uC2DC \uAD7D\uAE30, \uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uAE30, \uB9D0\uCC28 \uC813\uAE30.",id:"Pelanggan memesan di balik etalase, dan kamu membuat semuanya dengan tangan: tusuk dango, panggang mitarashi, bungkus daifuku, kocok matcha."},"\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\u3002\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\uFF0C\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u5F53\u62DB\u5F85\u9001\u4EBA\uFF5E",en:'The Work Board is <b>free</b>: stack anything, skewer anything, wrap anything. Give your weird creations to "Surprise me!" customers, or hand them out as treats~',ja:"\u4F5C\u696D\u53F0\u306F<b>\u81EA\u7531</b>\uFF1A\u4F55\u3067\u3082\u7A4D\u3081\u308B\u3001\u4F55\u3067\u3082\u523A\u305B\u308B\u3001\u4F55\u3067\u3082\u5305\u3081\u308B\u3002\u3067\u304D\u305F\u5909\u306A\u3082\u306E\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u3059\u304B\u3001\u30B5\u30FC\u30D3\u30B9\u3067\u30D7\u30EC\u30BC\u30F3\u30C8\uFF5E",ko:'\uC791\uC5C5\uD310\uC740 <b>\uC790\uC720</b>\uC608\uC694: \uBB50\uB4E0 \uC313\uACE0, \uBB50\uB4E0 \uAFF0\uACE0, \uBB50\uB4E0 \uAC10\uC300 \uC218 \uC788\uC5B4\uC694. \uC774\uC0C1\uD55C \uCC3D\uC791\uD488\uC740 "\uC544\uBB34\uAC70\uB098!" \uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAC70\uB098 \uC11C\uBE44\uC2A4\uB85C \uC8FC\uC138\uC694~',id:'Papan Kerja itu <b>bebas</b>: tumpuk apa saja, tusuk apa saja, bungkus apa saja. Kreasi anehmu bisa diberikan ke pelanggan "Terserah!" atau dijadikan bonus~'},\u958B\u5E97:{"zh-Hans":"\u5F00\u5E97",en:"Open shop",ja:"\u958B\u5E97",ko:"\uAC1C\uC810",id:"Buka toko"},\u5546\u5E97:{"zh-Hans":"\u5546\u5E97",en:"Shop",ja:"\u30B7\u30E7\u30C3\u30D7",ko:"\uC0C1\uC810",id:"Toko"},\u5347\u7D1A:{"zh-Hans":"\u5347\u7EA7",en:"Upgrades",ja:"\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9",ko:"\uC5C5\uADF8\uB808\uC774\uB4DC",id:"Peningkatan"},\u5E97\u54E1:{"zh-Hans":"\u5E97\u5458",en:"Staff",ja:"\u5E97\u54E1",ko:"\uC9C1\uC6D0",id:"Staf"},\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A:{"zh-Hans":"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7",en:"Already at max level",ja:"\u6700\u9AD8\u30EC\u30D9\u30EB\u3067\u3059",ko:"\uC774\uBBF8 \uCD5C\uACE0 \uB808\uBCA8",id:"Sudah level maksimum"},\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548:{"zh-Hans":"\u4E70\u4E86\u7684\u4E1C\u897F\u4E0B\u4E00\u6B21\u5F00\u5E97\u751F\u6548",en:"Purchases take effect the next time you open",ja:"\u8CFC\u5165\u3057\u305F\u3082\u306E\u306F\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4\uD55C \uAC83\uC740 \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Pembelian berlaku saat toko dibuka berikutnya"},\u95DC\u9589:{"zh-Hans":"\u5173\u95ED",en:"Close",ja:"\u9589\u3058\u308B",ko:"\uB2EB\uAE30",id:"Tutup"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u751F\u6548",en:"Bought! Takes effect next opening",ja:"\u8CFC\u5165\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u6709\u52B9",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uC801\uC6A9",id:"Dibeli! Berlaku saat buka berikutnya"},"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED":{"zh-Hans":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u4F1A\u6765\u4E0A\u73ED",en:"Hired! They start next opening",ja:"\u96C7\u3063\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u51FA\u52E4",ko:"\uACE0\uC6A9 \uC644\uB8CC! \uB2E4\uC74C \uAC1C\uC810\uBD80\uD130 \uCD9C\uADFC",id:"Direkrut! Mulai kerja saat buka berikutnya"},"\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B":{"zh-Hans":"\u5C55\u793A\u67DC\u6EE1\u4E86\uFF01\u5148\u5356\u6389\u4E00\u4E9B",en:"The display case is full! Sell some first",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u304C\u3044\u3063\u3071\u3044\uFF01\u5148\u306B\u58F2\u308D\u3046",ko:"\uC9C4\uC5F4\uC7A5\uC774 \uAF49 \uCC3C\uC5B4\uC694! \uBA3C\uC800 \uC880 \uD314\uC544\uC694",id:"Etalase penuh! Jual dulu sebagian"},"\u5B8C\u6210\uFF01{0}":{"zh-Hans":"\u5B8C\u6210\uFF01{0}",en:"Done! {0}",ja:"\u5B8C\u6210\uFF01{0}",ko:"\uC644\uC131! {0}",id:"Jadi! {0}"},"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09":{"zh-Hans":"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u70B9\u4F5C\u4E1A\u677F\uFF09",en:"Wrapping a daifuku \u2014 finish it first (tap the Work Board)",ja:"\u5927\u798F\u3092\u5305\u307F\u4E2D\u3001\u5148\u306B\u5305\u307F\u7D42\u3048\u3066\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uAC10\uC2F8\uB294 \uC911, \uBA3C\uC800 \uB05D\uB0B4\uC694(\uC791\uC5C5\uD310 \uD0ED)",id:"Sedang membungkus daifuku, selesaikan dulu (ketuk Papan Kerja)"},"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB":{"zh-Hans":"\u5DF2\u7ECF\u6709\u7AF9\u7B7E\u4E86\uFF0C\u518D\u70B9\u767D\u7389\u3001\u7EA2\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB",en:"There is already a skewer \u2014 add mochi, red bean or strawberry",ja:"\u3082\u3046\u7AF9\u4E32\u304C\u3042\u308B\u3088\u3001\u767D\u7389\u30FB\u3042\u3093\u3053\u30FB\u3044\u3061\u3054\u3092\u523A\u305D\u3046",ko:"\uC774\uBBF8 \uAF2C\uCE58\uAC00 \uC788\uC5B4\uC694, \uACBD\uB2E8\xB7\uD325\xB7\uB538\uAE30\uB97C \uAFF0\uC5B4\uC694",id:"Sudah ada tusuk sate, tambahkan mochi, kacang merah, atau stroberi"},"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09":{"zh-Hans":"\u997C\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",en:"Mochi wrap won't go on a skewer (\xB4\u30FB\u03C9\u30FB`)",ja:"\u9905\u306E\u76AE\u306F\u4E32\u306B\u523A\u305B\u306A\u3044\u3088\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09",ko:"\uB5A1\uD53C\uB294 \uAF2C\uCE58\uC5D0 \uC548 \uAFF0\uC838\uC694 (\xB4\u30FB\u03C9\u30FB`)",id:"Kulit mochi tidak bisa ditusuk (\xB4\u30FB\u03C9\u30FB`)"},"\u4E32\u597D\u9577\uFF01":{"zh-Hans":"\u4E32\u597D\u957F\uFF01",en:"So long!",ja:"\u9577\u3063\uFF01",ko:"\uC5C4\uCCAD \uAE38\uB2E4!",id:"Panjang banget!"},"\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09":{"zh-Hans":"\u8FD9\u4E32\u5DF2\u7ECF\u6BD4\u4F5C\u4E1A\u677F\u957F\u4E86\uFF08\u7B11\uFF09",en:"This skewer is longer than the board now (lol)",ja:"\u4F5C\u696D\u53F0\u3088\u308A\u9577\u304F\u306A\u3063\u305F\uFF08\u7B11\uFF09",ko:"\uC791\uC5C5\uD310\uBCF4\uB2E4 \uAE38\uC5B4\uC84C\uC5B4\uC694 (\u314B\u314B)",id:"Tusuknya sudah lebih panjang dari papan (wkwk)"},"\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427":{"zh-Hans":"\u2026\u53EF\u4EE5\u62FF\u53BB\u9493\u9C7C\u4E86\u5427",en:"\u2026you could go fishing with that",ja:"\u2026\u3082\u3046\u91E3\u308A\u306B\u4F7F\u3048\u308B\u3067\u3057\u3087",ko:"\u2026\uC774\uC81C \uB09A\uC2DC\uD574\uB3C4 \uB418\uACA0\uB294\uB370",id:"\u2026bisa dipakai mancing nih"},"\u758A\u597D\u9AD8\uFF01":{"zh-Hans":"\u53E0\u597D\u9AD8\uFF01",en:"So tall!",ja:"\u9AD8\u3063\uFF01",ko:"\uC5C4\uCCAD \uB192\uB2E4!",id:"Tinggi banget!"},"\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09":{"zh-Hans":"\u518D\u53E0\u4E0B\u53BB\u4F1A\u5012\u5594\u2026\uFF08\u8981\u8BD5\u8BD5\u770B\u5417\uFF09",en:"Any higher and it'll fall\u2026 (wanna try?)",ja:"\u3053\u308C\u4EE5\u4E0A\u7A4D\u3080\u3068\u5012\u308C\u308B\u3088\u2026\uFF08\u8A66\u3057\u3066\u307F\u308B\uFF1F\uFF09",ko:"\uB354 \uC313\uC73C\uBA74 \uBB34\uB108\uC9C8\uAC78\u2026(\uD574 \uBCFC\uB798?)",id:"Kalau ditambah bisa roboh\u2026 (mau coba?)"},"\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09":{"zh-Hans":"\u8F70\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",en:"CRASH \u2014 the tower fell (\xB4\uFF1B\u03C9\uFF1B`)",ja:"\u30AC\u30E9\u30AC\u30E9\u2014\u2014\u5854\u304C\u5012\u308C\u305F\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09",ko:"\uC640\uB974\uB974 \u2014 \uD0D1\uC774 \uBB34\uB108\uC84C\uB2E4 (\xB4\uFF1B\u03C9\uFF1B`)",id:"BRUK \u2014 menaranya roboh (\xB4\uFF1B\u03C9\uFF1B`)"},\u54C8\u54C8\u54C8\u54C8\u54C8:{"zh-Hans":"\u54C8\u54C8\u54C8\u54C8\u54C8",en:"Hahahaha",ja:"\u3042\u306F\u306F\u306F\u306F\u306F",ko:"\u314B\u314B\u314B\u314B\u314B",id:"Wkwkwkwk"},"\u6211\u6709\u9304\u5230\uFF01":{"zh-Hans":"\u6211\u6709\u5F55\u5230\uFF01",en:"I got that on video!",ja:"\u64AE\u3063\u3061\u3083\u3063\u305F\uFF01",ko:"\uBC29\uAE08 \uCC0D\uC5C8\uC5B4!",id:"Aku rekam tadi!"},"\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u8001\u677F\u4F60\u8FD8\u597D\u5417\uFF08\u7B11\uFF09",en:"Boss, you okay? (lol)",ja:"\u5E97\u9577\u3001\u5927\u4E08\u592B\uFF1F\uFF08\u7B11\uFF09",ko:"\uC0AC\uC7A5\uB2D8 \uAD1C\uCC2E\uC544\uC694? (\u314B\u314B)",id:"Bos, kamu nggak apa-apa? (wkwk)"},"\u9019\u662F\u8868\u6F14\u55CE\uFF1F":{"zh-Hans":"\u8FD9\u662F\u8868\u6F14\u5417\uFF1F",en:"Is this a show?",ja:"\u3053\u308C\u3063\u3066\u30B7\u30E7\u30FC\uFF1F",ko:"\uC774\uAC70 \uACF5\uC5F0\uC774\uC5D0\uC694?",id:"Ini pertunjukan ya?"},"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86":{"zh-Hans":"\u4F5C\u4E1A\u677F\u662F\u7A7A\u7684\uFF1A\u70B9\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u6765",en:"The Work Board is empty: tap any ingredient to put it on",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u3063\u307D\uFF1A\u597D\u304D\u306A\u98DF\u6750\u3092\u30BF\u30C3\u30D7\u3057\u3066\u8F09\u305B\u3088\u3046",ko:"\uC791\uC5C5\uD310\uC774 \uBE44\uC5C8\uC5B4\uC694: \uC544\uBB34 \uC7AC\uB8CC\uB098 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Papan Kerja kosong: ketuk bahan apa saja untuk menaruhnya"},\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F:{"zh-Hans":"\u7AF9\u7B7E\u4E0A\u8FD8\u6CA1\u6709\u4E1C\u897F",en:"Nothing on the skewer yet",ja:"\u7AF9\u4E32\u306B\u307E\u3060\u4F55\u3082\u306A\u3044",ko:"\uAF2C\uCE58\uC5D0 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC5B4\uC694",id:"Tusuk sate masih kosong"},"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u70AD\u706B\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The grill is full \u2014 take the ready ones off first",ja:"\u70AD\u706B\u304C\u3044\u3063\u3071\u3044\u3001\u713C\u3051\u305F\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uC22F\uBD88\uC774 \uAF49 \uCC3C\uC5B4\uC694, \uB2E4 \uAD6C\uC6B4 \uAC78 \uBA3C\uC800 \uAEBC\uB0B4\uC694",id:"Panggangan penuh, angkat yang sudah matang dulu"},"\u8D85\u9577\u4E32\uFF01":{"zh-Hans":"\u8D85\u957F\u4E32\uFF01",en:"Super-long skewer!",ja:"\u8D85\u30ED\u30F3\u30B0\u4E32\uFF01",ko:"\uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58!",id:"Tusuk super panjang!"},\u5275\u4F5C\u4E32:{"zh-Hans":"\u521B\u4F5C\u4E32",en:"Original Skewer",ja:"\u5275\u4F5C\u4E32",ko:"\uCC3D\uC791 \uAF2C\uCE58",id:"Tusuk Kreasi"},"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09":{"zh-Hans":"\u997C\u76AE\u4E0A\u653E\u70B9\u4E1C\u897F\u518D\u5305\uFF08\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09",en:"Put something on the wrap first (red bean \u2192 strawberry = Strawberry Daifuku)",ja:"\u76AE\u306B\u4F55\u304B\u8F09\u305B\u3066\u304B\u3089\u5305\u3082\u3046\uFF08\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\uFF09",ko:"\uB5A1\uD53C \uC704\uC5D0 \uBB54\uAC00 \uC62C\uB9AC\uACE0 \uAC10\uC2F8\uC694(\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0)",id:"Taruh sesuatu di kulit dulu (kacang merah \u2192 stroberi = Daifuku Stroberi)"},"{0} \u5C64\u9AD8\u5854\uFF01":{"zh-Hans":"{0} \u5C42\u9AD8\u5854\uFF01",en:"{0}-layer tower!",ja:"{0}\u6BB5\u30BF\u30EF\u30FC\uFF01",ko:"{0}\uCE35 \uD0D1!",id:"Menara {0} tingkat!"},"\u634F\uFF01":{"zh-Hans":"\u634F\uFF01",en:"Pinch!",ja:"\u3064\u307E\u3093\u3067\uFF01",ko:"\uAF2C\uC9D1\uACE0!",id:"Cubit!"},"\u5305\uFF01":{"zh-Hans":"\u5305\uFF01",en:"Wrap!",ja:"\u5305\u3093\u3067\uFF01",ko:"\uAC10\uC2F8\uACE0!",id:"Bungkus!"},"\u63C9\u5713\uFF01":{"zh-Hans":"\u63C9\u5706\uFF01",en:"Roll!",ja:"\u307E\u308B\u3081\u3066\uFF01",ko:"\uB3D9\uAE00\uAC8C!",id:"Bulatkan!"},"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":{"zh-Hans":"\u5DE8\u65E0\u9738\u795E\u79D8\u5927\u798F\uFF01",en:"Giant Mystery Daifuku!",ja:"\u5DE8\u5927\u30CA\u30BE\u5927\u798F\uFF01",ko:"\uCD08\uB300\uD615 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0!",id:"Daifuku Misteri Raksasa!"},"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":{"zh-Hans":"\u2026\u91CC\u9762\u4EC0\u4E48\u90FD\u6CA1\u6709",en:"\u2026there's nothing inside",ja:"\u2026\u4E2D\u306B\u4F55\u3082\u5165\u3063\u3066\u306A\u3044",ko:"\u2026\uC548\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uB124",id:"\u2026isinya kosong"},"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":{"zh-Hans":"\u54AC\u4E86\u4E09\u53E3\u8FD8\u6CA1\u54AC\u5230\u5E95\uFF01",en:"Three bites and I still haven't hit the bottom!",ja:"3\u53E3\u304B\u3058\u3063\u3066\u3082\u307E\u3060\u5E95\u306B\u5C4A\u304B\u306A\u3044\uFF01",ko:"\uC138 \uC785 \uBA39\uC5C8\uB294\uB370 \uC544\uC9C1 \uBC14\uB2E5\uC774 \uC548 \uBCF4\uC5EC!",id:"Sudah tiga gigitan belum sampai dasar!"},"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u53D1\uFF01",en:"One bite\u2026 strawberry explosion!",ja:"\u304B\u3058\u3063\u305F\u3089\u2026\u3044\u3061\u3054\u5927\u7206\u767A\uFF01",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 \uB538\uAE30 \uB300\uD3ED\uBC1C!",id:"Sekali gigit\u2026 ledakan stroberi!"},"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u5927\u798F\u91CC\u9762\u5305\u56E2\u5B50\uFF1F\uFF01\u5957\u5A03\u5417\uFF08\u7B11\uFF09",en:"Dango inside a daifuku?! Is this a nesting doll? (lol)",ja:"\u5927\u798F\u306E\u4E2D\u306B\u56E3\u5B50\uFF1F\uFF01\u30DE\u30C8\u30EA\u30E7\u30FC\u30B7\u30AB\uFF1F\uFF08\u7B11\uFF09",ko:"\uB2E4\uC774\uD6C4\uCFE0 \uC548\uC5D0 \uB2F9\uACE0?! \uB9C8\uD2B8\uB8CC\uC2DC\uCE74\uC57C? (\u314B\u314B)",id:"Dango di dalam daifuku?! Boneka matryoshka ya? (wkwk)"},"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u591A\u5230\u6EE1\u51FA\u6765\u4E86\uFF5E",en:"So much red bean it's spilling out~",ja:"\u3042\u3093\u3053\u304C\u3042\u3075\u308C\u305D\u3046\uFF5E",ko:"\uD325\uC774 \uB118\uCCD0\uD758\uB7EC~",id:"Kacang merahnya sampai tumpah~"},"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":{"zh-Hans":"\u54AC\u5F00\u8FD8\u6709\u4E00\u5C42\u76AE\u2026\u5343\u5C42\u5927\u798F\uFF1F",en:"Another wrap inside\u2026 a mille-feuille daifuku?",ja:"\u4E2D\u306B\u3082\u3046\u4E00\u679A\u76AE\u2026\u30DF\u30EB\u30D5\u30A3\u30FC\u30E6\u5927\u798F\uFF1F",ko:"\uC548\uC5D0 \uB610 \uB5A1\uD53C\uAC00\u2026 \uBC00\uD440\uC720 \uB2E4\uC774\uD6C4\uCFE0?",id:"Di dalamnya ada kulit lagi\u2026 daifuku mille-feuille?"},"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":{"zh-Hans":"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01",en:"Just strawberry? The refreshing kind!",ja:"\u3044\u3061\u3054\u3060\u3051\uFF1F\u3055\u3063\u3071\u308A\u6D3E\u3060\u306D\uFF01",ko:"\uB538\uAE30\uB9CC? \uC0C1\uD07C\uD30C\uAD6C\uB098!",id:"Cuma stroberi? Tipe segar!"},"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916":{"zh-Hans":"\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",en:"One bite\u2026 it's {0}! Didn't see that coming",ja:"\u304B\u3058\u3063\u305F\u3089\u2026{0}\uFF01\u610F\u5916\uFF5E",ko:"\uD55C \uC785 \uBB3C\uC5C8\uB354\uB2C8\u2026 {0}! \uC758\uC678\uB124",id:"Sekali gigit\u2026 ternyata {0}! Tak terduga"},\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427:{"zh-Hans":"\u8FD9\u53EF\u4EE5\u5F53\u9493\u7AFF\u4E86\u5427",en:"You could use this as a fishing rod",ja:"\u3053\u308C\u91E3\u308A\u7AFF\u306B\u306A\u308B\u3067\u3057\u3087",ko:"\uC774\uAC70 \uB09A\uC2EF\uB300\uB85C \uC368\uB3C4 \uB418\uACA0\uB2E4",id:"Ini bisa jadi joran pancing"},"\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01":{"zh-Hans":"\u8FD9\u4E32\u6BD4\u6211\u7684\u624B\u8FD8\u957F\uFF01",en:"This skewer is longer than my arm!",ja:"\u3053\u306E\u4E32\u3001\u79C1\u306E\u8155\u3088\u308A\u9577\u3044\uFF01",ko:"\uC774 \uAF2C\uCE58 \uB0B4 \uD314\uBCF4\uB2E4 \uAE38\uC5B4!",id:"Tusuk ini lebih panjang dari lenganku!"},"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":{"zh-Hans":"\u597D\u957F\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u5417\uFF08\u7B11\uFF09",en:"Such a long skewer \u2014 can I finish it? (lol)",ja:"\u9577\u3044\u4E32\u3001\u98DF\u3079\u304D\u308C\u308B\u304B\u306A\uFF08\u7B11\uFF09",ko:"\uC5C4\uCCAD \uAE34 \uAF2C\uCE58, \uB2E4 \uBA39\uC744 \uC218 \uC788\uC744\uAE4C (\u314B\u314B)",id:"Panjang sekali, bisa habis nggak ya (wkwk)"},"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":{"zh-Hans":"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u9519\u8036",en:"A strawberry skewer?! Actually not bad",ja:"\u3044\u3061\u3054\u4E32\uFF1F\uFF01\u610F\u5916\u3068\u3044\u3044\u304B\u3082",ko:"\uB538\uAE30 \uAF2C\uCE58?! \uC758\uC678\uB85C \uAD1C\uCC2E\uC740\uB370",id:"Tusuk stroberi?! Lumayan juga"},"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":{"zh-Hans":"\u7EA2\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u521B\u610F\uFF5E",en:"Red bean on a skewer? Creative~",ja:"\u3042\u3093\u3053\u3082\u523A\u305B\u308B\u306E\uFF1F\u72EC\u5275\u7684\uFF5E",ko:"\uD325\uB3C4 \uAFF8 \uC218 \uC788\uC5B4? \uCC3D\uC758\uC801\uC774\uB124~",id:"Kacang merah bisa ditusuk? Kreatif~"},"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":{"zh-Hans":"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01",en:"All one color! Jackpot!",ja:"\u5168\u90E8\u540C\u3058\u8272\uFF01\u3042\u304C\u308A\uFF01",ko:"\uC62C \uD55C \uC0C9\uAE54! \uB300\uBC15!",id:"Semua satu warna! Jackpot!"},"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":{"zh-Hans":"\u4E09\u8272\u56E2\u5B50\u2026\u5012\u8FC7\u6765\uFF1F",en:"Tricolor dango\u2026 upside down?",ja:"\u4E09\u8272\u56E3\u5B50\u2026\u9006\u3055\u307E\uFF1F",ko:"\uC0BC\uC0C9 \uB2F9\uACE0\u2026 \uAC70\uAFB8\uB85C?",id:"Dango tiga warna\u2026 terbalik?"},\u9019\u914D\u8272\u5F88\u6709\u500B\u6027:{"zh-Hans":"\u8FD9\u914D\u8272\u5F88\u6709\u4E2A\u6027",en:"What a bold color combo",ja:"\u500B\u6027\u7684\u306A\u914D\u8272\u3060\u306D",ko:"\uBC30\uC0C9\uC774 \uAC1C\uC131 \uC788\uB124",id:"Kombinasi warnanya unik"},\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594:{"zh-Hans":"\u8001\u677F\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594",en:"Boss is in a good mood today",ja:"\u5E97\u9577\u3001\u4ECA\u65E5\u306F\u3054\u6A5F\u5ACC\u3060\u306D",ko:"\uC0AC\uC7A5\uB2D8 \uC624\uB298 \uAE30\uBD84 \uC88B\uC73C\uC2DC\uB124",id:"Bos lagi senang hari ini ya"},"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":{"zh-Hans":"\u8FD9\u662F\u548C\u83D3\u5B50\u8FD8\u662F\u5EFA\u7B51\u7269\uFF1F",en:"Is this wagashi or architecture?",ja:"\u3053\u308C\u306F\u548C\u83D3\u5B50\uFF1F\u305D\u308C\u3068\u3082\u5EFA\u7BC9\uFF1F",ko:"\uC774\uAC74 \uD654\uACFC\uC790\uC57C, \uAC74\uCD95\uBB3C\uC774\uC57C?",id:"Ini wagashi atau bangunan?"},"\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09":{"zh-Hans":"\u8FD9\u8981\u4ECE\u54EA\u91CC\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09",en:"Where do I even start\u2026 (photo first)",ja:"\u3069\u3053\u304B\u3089\u98DF\u3079\u308C\u3070\u2026\uFF08\u307E\u305A\u5199\u771F\uFF09",ko:"\uC5B4\uB514\uBD80\uD130 \uBA39\uC5B4\uC57C \uD558\uC9C0\u2026(\uC0AC\uC9C4 \uBA3C\uC800)",id:"Mulai makan dari mana\u2026 (foto dulu)"},"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5":{"zh-Hans":"\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u4F20\u9650\u52A8",en:"So tall! Posting this to my story",ja:"\u9AD8\u3044\uFF01\u30B9\u30C8\u30FC\u30EA\u30FC\u306B\u8F09\u305B\u3088\u3046",ko:"\uB192\uB2E4! \uC2A4\uD1A0\uB9AC\uC5D0 \uC62C\uB824\uC57C\uC9C0",id:"Tinggi! Mau aku unggah ke story"},"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":{"zh-Hans":"\u4E0A\u9762\u8FD8\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09",en:"There is even a flag on top (lol)",ja:"\u3066\u3063\u307A\u3093\u306B\u65D7\u307E\u3067\uFF08\u7B11\uFF09",ko:"\uC704\uC5D0 \uAE43\uBC1C\uAE4C\uC9C0 \uAF42\uD600 \uC788\uC5B4 (\u314B\u314B)",id:"Ada benderanya juga di atas (wkwk)"},"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":{"zh-Hans":"\u8349\u8393\u6D3E\u5BF9\uFF5E\uFF01",en:"Strawberry party~!",ja:"\u3044\u3061\u3054\u30D1\u30FC\u30C6\u30A3\u30FC\uFF5E\uFF01",ko:"\uB538\uAE30 \uD30C\uD2F0~!",id:"Pesta stroberi~!"},"\u5C31\u2026\u4E00\u9846{0}\uFF1F":{"zh-Hans":"\u5C31\u2026\u4E00\u9897{0}\uFF1F",en:"Just\u2026 one {0}?",ja:"\u2026{0}\u3072\u3068\u3064\u3060\u3051\uFF1F",ko:"\uADF8\uB0E5\u2026 {0} \uD558\uB098?",id:"Cuma\u2026 satu {0}?"},"\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027":{"zh-Hans":"\u770B\u8D77\u6765\u2026\u5F88\u6709\u4E2A\u6027",en:"It looks\u2026 very unique",ja:"\u898B\u305F\u76EE\u304C\u2026\u500B\u6027\u7684",ko:"\uBCF4\uAE30\uC5D0\u2026 \uAC1C\uC131 \uB118\uCE58\uB124",id:"Kelihatannya\u2026 unik sekali"},"\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86":{"zh-Hans":"\u8FD9\u662F\u827A\u672F\uFF0C\u6211\u6536\u4E0B\u4E86",en:"This is art. I'll take it",ja:"\u3053\u308C\u306F\u82B8\u8853\u3001\u3044\u305F\u3060\u304D\u307E\u3059",ko:"\uC774\uAC74 \uC608\uC220\uC774\uC57C, \uBC1B\uC744\uAC8C",id:"Ini seni, aku terima"},"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":{"zh-Hans":"\u6B38\uFF1F\u9001\u6211\u7684\u5417\uFF01",en:"Huh? For me?!",ja:"\u3048\uFF1F\u304F\u308C\u308B\u306E\uFF01",ko:"\uC5B4? \uB098 \uC8FC\uB294 \uAC70\uC57C!",id:"Eh? Buat aku?!"},"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA":{"zh-Hans":"\u60CA\u559C\uFF01\u5C31\u662F\u8FD9\u79CD\u611F\u89C9",en:"Surprise! That's exactly the vibe",ja:"\u30B5\u30D7\u30E9\u30A4\u30BA\uFF01\u3053\u3046\u3044\u3046\u306E\u3060\u3088",ko:"\uC11C\uD504\uB77C\uC774\uC988! \uBC14\uB85C \uC774 \uB290\uB08C",id:"Kejutan! Ini dia rasanya"},"\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u597D\uFF0C\u7B49\u5B83\u53D8\u91D1\u9EC4",en:"Not ready \u2014 wait until it turns golden",ja:"\u307E\u3060\u713C\u3051\u3066\u306A\u3044\u3001\u3053\u3093\u304C\u308A\u3059\u308B\u307E\u3067\u5F85\u3063\u3066",ko:"\uC544\uC9C1 \uB35C \uAD6C\uC6CC\uC84C\uC5B4\uC694, \uB178\uB987\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sampai keemasan"},"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86":{"zh-Hans":"\u8981\u5148\u4E32\u4E09\u9897\u767D\u56E2\u5B50\uFF0C\u518D\u70B9\u4F5C\u4E1A\u677F\u653E\u4E0A\u6765",en:"Skewer three white mochi first, then tap the Work Board to put it here",ja:"\u767D\u3044\u56E3\u5B50\u30923\u3064\u4E32\u306B\u523A\u3057\u3066\u304B\u3089\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3053\u3053\u3078",ko:"\uD770 \uACBD\uB2E8 3\uAC1C\uB97C \uAFF0\uACE0 \uC791\uC5C5\uD310\uC744 \uD0ED\uD574\uC11C \uC62C\uB824\uC694",id:"Tusuk tiga mochi putih dulu, lalu ketuk Papan Kerja untuk menaruhnya"},"\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E4\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt, into the trash~",ja:"\u7126\u3052\u3061\u3083\u3063\u305F\u3001\u30DD\u30A4\uFF5E",ko:"\uD0D4\uB2E4, \uBC84\uB9AC\uC790~",id:"Gosong, buang~"},"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u70B9\u300C\u62B9\u8336\u7C89\u300D",en:'Tap "Matcha Powder"',ja:"\u300C\u62B9\u8336\u7C89\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uD0ED',id:'Ketuk "Bubuk Matcha"'},"\u9EDE\u300C\u71B1\u6C34\u300D":{"zh-Hans":"\u70B9\u300C\u70ED\u6C34\u300D",en:'Tap "Hot Water"',ja:"\u300C\u304A\u6E6F\u300D\u3092\u30BF\u30C3\u30D7",ko:'"\uB728\uAC70\uC6B4 \uBB3C"\uC744 \uD0ED',id:'Ketuk "Air Panas"'},"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01":{"zh-Hans":"\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF01",en:"Swipe left and right over the bowl!",ja:"\u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\uFF01",ko:"\uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C!",id:"Geser kiri-kanan di atas mangkuk!"},"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897":{"zh-Hans":"\u5148\u70B9\u300C\u8336\u5E2D\u300D\u653E\u7897",en:'Tap the "Tea Mat" for a bowl first',ja:"\u5148\u306B\u300C\u8336\u5E2D\u300D\u3067\u8336\u7897\u3092\u7F6E\u3053\u3046",ko:'\uBA3C\uC800 "\uB2E4\uC11D"\uC744 \uD0ED\uD574 \uADF8\uB987\uC744 \uB193\uC544\uC694',id:'Ketuk "Tikar Teh" dulu untuk mangkuk'},\u7C89\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7C89\u5DF2\u7ECF\u653E\u4E86",en:"Powder is already in",ja:"\u7C89\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uAC00\uB8E8\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Bubuknya sudah masuk"},"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":{"zh-Hans":"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D",en:'Add "Matcha Powder" first',ja:"\u5148\u306B\u300C\u62B9\u8336\u7C89\u300D\u3092\u5165\u308C\u3066",ko:'\uBA3C\uC800 "\uB9D0\uCC28 \uAC00\uB8E8"\uB97C \uB123\uC5B4\uC694',id:'Masukkan "Bubuk Matcha" dulu'},\u6C34\u5DF2\u7D93\u5012\u4E86:{"zh-Hans":"\u6C34\u5DF2\u7ECF\u5012\u4E86",en:"Water is already in",ja:"\u304A\u6E6F\u306F\u3082\u3046\u5165\u308C\u305F\u3088",ko:"\uBB3C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Airnya sudah dituang"},"\u8D77\u6CE1\u4E86\uFF01":{"zh-Hans":"\u8D77\u6CE1\u4E86\uFF01",en:"Frothy!",ja:"\u6CE1\u7ACB\u3063\u305F\uFF01",ko:"\uAC70\uD488 \uC644\uC131!",id:"Berbusa!"},\u9019\u683C\u662F\u7A7A\u7684:{"zh-Hans":"\u8FD9\u683C\u662F\u7A7A\u7684",en:"This slot is empty",ja:"\u3053\u306E\u67A0\u306F\u7A7A\u3063\u307D",ko:"\uC774 \uCE78\uC740 \uBE44\uC5B4 \uC788\uC5B4\uC694",id:"Slot ini kosong"},\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001:{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001",en:"No customer to give it to right now",ja:"\u4ECA\u306F\u6E21\u305B\u308B\u304A\u5BA2\u3055\u3093\u304C\u3044\u306A\u3044",ko:"\uC9C0\uAE08 \uC904 \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada pelanggan untuk diberi sekarang"},"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}":{"zh-Hans":"\u73B0\u5728\u6CA1\u6709\u5BA2\u4EBA\u70B9{0}",en:"Nobody ordered {0} right now",ja:"\u4ECA{0}\u3092\u983C\u3093\u3067\u3044\u308B\u304A\u5BA2\u3055\u3093\u306F\u3044\u306A\u3044",ko:"\uC9C0\uAE08 {0}\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC774 \uC5C6\uC5B4\uC694",id:"Tidak ada yang memesan {0} sekarang"},"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9":{"zh-Hans":"\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u590D",en:"On the house! Patience restored",ja:"\u30B5\u30FC\u30D3\u30B9\uFF01\u6211\u6162\u304C\u56DE\u5FA9",ko:"\uC11C\uBE44\uC2A4! \uC778\uB0B4\uC2EC \uD68C\uBCF5",id:"Gratis! Kesabaran pulih"},"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u51C9\u4E86\uFF09+\xA5{0}",en:"(cold) +\xA5{0}",ja:"\uFF08\u51B7\u3081\u305F\uFF09+\xA5{0}",ko:"(\uC2DD\uC74C) +\xA5{0}",id:"(dingin) +\xA5{0}"},"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u53D8\u786C\uFF09+\xA5{0}",en:"(hardened) +\xA5{0}",ja:"\uFF08\u56FA\u304F\u306A\u3063\u305F\uFF09+\xA5{0}",ko:"(\uAD73\uC74C) +\xA5{0}",id:"(keras) +\xA5{0}"},"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01":{"zh-Hans":"\u5C0F\u6625\uFF1A\u4E0D\u53EF\u4EE5\u5077\u5403\uFF01",en:"Koharu: No snacking!",ja:"\u5C0F\u6625\uFF1A\u3064\u307E\u307F\u98DF\u3044\u30C0\u30E1\uFF01",ko:"\uCF54\uD558\uB8E8: \uD6D4\uCCD0 \uBA39\uC73C\uBA74 \uC548 \uB3FC!",id:"Koharu: Jangan mencuri!"},"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01":{"zh-Hans":"\u963F\u8BDA\uFF1A\u505A\u597D\u4E86\uFF01",en:"Makoto: Done!",ja:"\u8AA0\uFF1A\u3067\u304D\u305F\u3088\uFF01",ko:"\uB9C8\uCF54\uD1A0: \uB2E4 \uB410\uC5B4!",id:"Makoto: Sudah jadi!"},"\u6709\u96BB\u8C93\u6E9C\u9032\u4F86\u4E86\u2026\u5FEB\u9EDE\u7260\uFF01":{"zh-Hans":"\u6709\u53EA\u732B\u6E9C\u8FDB\u6765\u4E86\u2026\u5FEB\u70B9\u7260\uFF01",en:"A cat snuck in\u2026 tap it, quick!",ja:"\u732B\u304C\u5165\u3063\u3066\u304D\u305F\u2026\u65E9\u304F\u30BF\u30C3\u30D7\uFF01",ko:"\uACE0\uC591\uC774\uAC00 \uB4E4\uC5B4\uC654\uC5B4\u2026 \uBE68\uB9AC \uD0ED!",id:"Ada kucing masuk\u2026 cepat ketuk!"},"\u55B5\uFF5E":{"zh-Hans":"\u55B5\uFF5E",en:"Meow~",ja:"\u30CB\u30E3\uFF5E",ko:"\uC57C\uC639~",id:"Meong~"},"\u55B5\uFF01":{"zh-Hans":"\u55B5\uFF01",en:"Meow!",ja:"\u30CB\u30E3\u30C3\uFF01",ko:"\uC57C\uC639!",id:"Meong!"},"\u55B5\uFF5E\uFF08\u62DB\u8CA1\u8C93\u524D\u8F29\u597D\uFF09":{"zh-Hans":"\u55B5\uFF5E\uFF08\u62DB\u8D22\u732B\u524D\u8F88\u597D\uFF09",en:"Meow~ (hello, Lucky Cat senpai)",ja:"\u30CB\u30E3\uFF5E\uFF08\u62DB\u304D\u732B\u5148\u8F29\u3053\u3093\u306B\u3061\u306F\uFF09",ko:"\uC57C\uC639~(\uB9C8\uB124\uD0A4\uB124\uCF54 \uC120\uBC30\uB2D8 \uC548\uB155\uD558\uC138\uC694)",id:"Meong~ (halo, senpai Kucing Keberuntungan)"},"\u9999\u6CB9\u9322 +\xA5{0}":{"zh-Hans":"\u9999\u6CB9\u94B1 +\xA5{0}",en:"Offering +\xA5{0}",ja:"\u304A\u8CFD\u92AD +\xA5{0}",ko:"\uC0C8\uC804 +\xA5{0}",id:"Koin persembahan +\xA5{0}"},"\u55B5\u266A":{"zh-Hans":"\u55B5\u266A",en:"Meow\u266A",ja:"\u30CB\u30E3\u266A",ko:"\uC57C\uC639\u266A",id:"Meong\u266A"},"\u88AB\u8C93\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09":{"zh-Hans":"\u88AB\u732B\u5077\u5403\u4E86\uFF08=\u2180\u03C9\u2180=\uFF09",en:"The cat ate it (=\u2180\u03C9\u2180=)",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F\uFF08=\u2180\u03C9\u2180=\uFF09",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC5B4 \uBC84\uB838\uC5B4 (=\u2180\u03C9\u2180=)",id:"Dimakan kucing (=\u2180\u03C9\u2180=)"},"\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC":{"zh-Hans":"\u70E4\u597D\u7684\u9171\u6CB9\u56E2\u5B50\u70B9\u4E00\u4E0B\uFF0C\u4F1A\u81EA\u5DF1\u6CBE\u9171",en:"Tap a grilled mitarashi dango and it dips itself in sauce",ja:"\u713C\u3051\u305F\u307F\u305F\u3089\u3057\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u81EA\u52D5\u3067\u305F\u308C\u304C\u4ED8\u304F",ko:"\uB2E4 \uAD6C\uC6B4 \uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uB97C \uD0ED\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC18C\uC2A4\uB97C \uBB3B\uD600\uC694",id:"Ketuk dango mitarashi yang matang, otomatis dicelup saus"},"\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E":{"zh-Hans":"\u597D\u4E0D\u5BB9\u6613\u53E0\u7684\u2026\u597D\u53EF\u60DC\uFF5E",en:"All that stacking\u2026 what a waste~",ja:"\u305B\u3063\u304B\u304F\u7A4D\u3093\u3060\u306E\u306B\u2026\u3082\u3063\u305F\u3044\u306A\u3044\uFF5E",ko:"\uD798\uB4E4\uAC8C \uC313\uC558\uB294\uB370\u2026 \uC544\uAE5D\uB2E4~",id:"Sudah susah payah ditumpuk\u2026 sayang sekali~"},\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F:{"zh-Hans":"\u6CA1\u6709\u8981\u4E22\u7684\u4E1C\u897F",en:"Nothing to throw away",ja:"\u6368\u3066\u308B\u3082\u306E\u304C\u306A\u3044",ko:"\uBC84\uB9B4 \uAC8C \uC5C6\uC5B4\uC694",id:"Tidak ada yang dibuang"},"\u{1F408} \u8C93\u8981\u5077\u5403\u5C55\u793A\u6AC3\uFF01\u9EDE\u7260\u8D95\u8D70":{"zh-Hans":"\u{1F408} \u732B\u8981\u5077\u5403\u5C55\u793A\u67DC\uFF01\u70B9\u7260\u8D76\u8D70",en:"\u{1F408} The cat is going for the display case! Tap it to shoo it away",ja:"\u{1F408} \u732B\u304C\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u3092\u72D9\u3063\u3066\u308B\uFF01\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u6255\u304A\u3046",ko:"\u{1F408} \uACE0\uC591\uC774\uAC00 \uC9C4\uC5F4\uC7A5\uC744 \uB178\uB824\uC694! \uD0ED\uD574\uC11C \uCAD3\uC544\uB0B4\uC694",id:"\u{1F408} Kucing mengincar etalase! Ketuk untuk mengusirnya"},"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1":{"zh-Hans":"\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u6765\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1",en:"\u{1F375} Swipe left and right over the bowl until it froths",ja:"\u{1F375} \u8336\u7897\u306E\u4E0A\u3067\u6307\u3092\u5DE6\u53F3\u306B\u5F80\u5FA9\u3001\u6CE1\u7ACB\u3064\u307E\u3067",ko:"\u{1F375} \uADF8\uB987 \uC704\uC5D0\uC11C \uC190\uAC00\uB77D\uC744 \uC88C\uC6B0\uB85C, \uAC70\uD488\uC774 \uB0A0 \uB54C\uAE4C\uC9C0",id:"\u{1F375} Geser kiri-kanan di atas mangkuk sampai berbusa"},"\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09":{"zh-Hans":"\u{1F353} \u8FDE\u70B9\u4F5C\u4E1A\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u6765\uFF08{0}/3\uFF09",en:"\u{1F353} Keep tapping the Work Board to wrap the daifuku ({0}/3)",ja:"\u{1F353} \u4F5C\u696D\u53F0\u3092\u9023\u6253\u3057\u3066\u5927\u798F\u3092\u5305\u3082\u3046\uFF08{0}/3\uFF09",ko:"\u{1F353} \uC791\uC5C5\uD310\uC744 \uC5F0\uD0C0\uD574\uC11C \uB2E4\uC774\uD6C4\uCFE0\uB97C \uAC10\uC2F8\uC694({0}/3)",id:"\u{1F353} Ketuk Papan Kerja terus untuk membungkus daifuku ({0}/3)"},"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":{"zh-Hans":"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7EFF\u3001\u9171\u6CB9\u56E2\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u957F\u90FD\u53EF\u4EE5",en:"\u{1F361} Tricolor is Pink\u2192White\u2192Green, Mitarashi is White\xD73; skewer as long as you like",ja:"\u{1F361} \u4E09\u8272\u306F\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\u3001\u307F\u305F\u3089\u3057\u306F\u767D\u767D\u767D\u3002\u3044\u304F\u3089\u3067\u3082\u9577\u304F\u3067\u304D\u308B",ko:"\u{1F361} \uC0BC\uC0C9\uC740 \uBD84\uD64D\u2192\uD770\u2192\uCD08\uB85D, \uBBF8\uD0C0\uB77C\uC2DC\uB294 \uD770\uD770\uD770; \uC6D0\uD558\uB294 \uB9CC\uD07C \uAE38\uAC8C",id:"\u{1F361} Tiga Warna: Pink\u2192Putih\u2192Hijau, Mitarashi: Putih\xD73; tusuk sepanjang apa pun"},"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32":{"zh-Hans":"\u{1F361} \u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210\uFF0C\u6216\u7EE7\u7EED\u4E32\u6210\u8D85\u957F\u4E32",en:"\u{1F361} Tap the Work Board to finish, or keep going for a super-long skewer",ja:"\u{1F361} \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210\u3001\u7D9A\u3051\u3066\u8D85\u30ED\u30F3\u30B0\u4E32\u306B\u3057\u3066\u3082OK",ko:"\u{1F361} \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131\uD558\uAC70\uB098 \uACC4\uC18D \uAFF0\uC5B4 \uCD08\uC7A5\uAC70\uB9AC \uAF2C\uCE58\uB85C",id:"\u{1F361} Ketuk Papan Kerja untuk selesai, atau lanjutkan jadi tusuk super panjang"},"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":{"zh-Hans":"\u{1F353} \u997C\u76AE\u2192\u7EA2\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u522B\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u70B9\u4F5C\u4E1A\u677F\u5305\uFF09",en:"\u{1F353} Wrap \u2192 Red Bean \u2192 Strawberry = Strawberry Daifuku; wrap anything else for a Mystery Daifuku (tap the Work Board to wrap)",ja:"\u{1F353} \u76AE\u2192\u3042\u3093\u3053\u2192\u3044\u3061\u3054\uFF1D\u3044\u3061\u3054\u5927\u798F\u3002\u307B\u304B\u3092\u5305\u3080\u3068\u30CA\u30BE\u5927\u798F\uFF08\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5305\u3080\uFF09",ko:"\u{1F353} \uB5A1\uD53C\u2192\uD325\u2192\uB538\uAE30=\uB538\uAE30 \uB2E4\uC774\uD6C4\uCFE0; \uB2E4\uB978 \uAC78 \uAC10\uC2F8\uBA74 \uBBF8\uC2A4\uD130\uB9AC \uB2E4\uC774\uD6C4\uCFE0(\uC791\uC5C5\uD310 \uD0ED)",id:"\u{1F353} Kulit \u2192 Kacang Merah \u2192 Stroberi = Daifuku Stroberi; bungkus yang lain jadi Daifuku Misteri (ketuk Papan Kerja)"},"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210":{"zh-Hans":"\u{1F5FC} \u60F3\u53E0\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u4F1A\u5012\uFF09\uFF1B\u70B9\u4F5C\u4E1A\u677F\u5B8C\u6210",en:"\u{1F5FC} Stack as high as you like (too high and it falls); tap the Work Board to finish",ja:"\u{1F5FC} \u3044\u304F\u3089\u3067\u3082\u7A4D\u3081\u308B\uFF08\u9AD8\u3059\u304E\u308B\u3068\u5012\u308C\u308B\uFF09\u3002\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3067\u5B8C\u6210",ko:"\u{1F5FC} \uC6D0\uD558\uB294 \uB9CC\uD07C \uC313\uC544\uC694(\uB108\uBB34 \uB192\uC73C\uBA74 \uBB34\uB108\uC838\uC694); \uC791\uC5C5\uD310\uC744 \uD0ED\uD574 \uC644\uC131",id:"\u{1F5FC} Tumpuk setinggi apa pun (terlalu tinggi bisa roboh); ketuk Papan Kerja untuk selesai"},"\u6C23\u8D70\u4E86\u2026":{"zh-Hans":"\u6C14\u8D70\u4E86\u2026",en:"Stormed off\u2026",ja:"\u6012\u3063\u3066\u5E30\u3063\u305F\u2026",ko:"\uD654\uB098\uC11C \uAC14\uC5B4\u2026",id:"Pergi dengan kesal\u2026"},"\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01":{"zh-Hans":"\u9171\u6CB9\u56E2\u5B50\u70E4\u7126\u4E86\uFF01",en:"The mitarashi dango got burnt!",ja:"\u307F\u305F\u3089\u3057\u56E3\u5B50\u304C\u7126\u3052\u305F\uFF01",ko:"\uBBF8\uD0C0\uB77C\uC2DC \uB2F9\uACE0\uAC00 \uD0D4\uC5B4\uC694!",id:"Dango mitarashi gosong!"},\u6DBC\u6389\u4E86:{"zh-Hans":"\u51C9\u6389\u4E86",en:"Gone cold",ja:"\u51B7\u3081\u305F",ko:"\uC2DD\uC5C8\uC5B4\uC694",id:"Sudah dingin"},\u8B8A\u786C\u4E86:{"zh-Hans":"\u53D8\u786C\u4E86",en:"Hardened",ja:"\u56FA\u304F\u306A\u3063\u305F",ko:"\uAD73\uC5C8\uC5B4\uC694",id:"Mengeras"},"\u{1F3EE} \u6253\u70CA\u4E2D":{"zh-Hans":"\u{1F3EE} \u6253\u70CA\u4E2D",en:"\u{1F3EE} Closing",ja:"\u{1F3EE} \u9589\u5E97\u4E2D",ko:"\u{1F3EE} \uB9C8\uAC10 \uC911",id:"\u{1F3EE} Tutup"},"\u5012\u584C {0} \u6B21":{"zh-Hans":"\u5012\u584C {0} \u6B21",en:"{0} collapses",ja:"\u5012\u58CA {0} \u56DE",ko:"\uBD95\uAD34 {0}\uD68C",id:"Roboh {0} kali"},"\u8D95\u8D70\u8C93 {0} \u6B21":{"zh-Hans":"\u8D76\u8D70\u732B {0} \u6B21",en:"Shooed cats {0} times",ja:"\u732B\u3092\u8FFD\u3044\u6255\u3063\u305F {0} \u56DE",ko:"\uACE0\uC591\uC774 \uCAD3\uC544\uB0C4 {0}\uD68C",id:"Mengusir kucing {0} kali"},"\u88AB\u8C93\u5077\u5403 {0} \u500B":{"zh-Hans":"\u88AB\u732B\u5077\u5403 {0} \u4E2A",en:"{0} eaten by the cat",ja:"\u732B\u306B\u98DF\u3079\u3089\u308C\u305F {0} \u500B",ko:"\uACE0\uC591\uC774\uAC00 \uBA39\uC740 \uAC83 {0}\uAC1C",id:"{0} dimakan kucing"},"\u62DB\u8CA1\u8C93\u6536\u5230\u9999\u6CB9\u9322 \xA5{0}":{"zh-Hans":"\u62DB\u8D22\u732B\u6536\u5230\u9999\u6CB9\u94B1 \xA5{0}",en:"Lucky-cat offerings \xA5{0}",ja:"\u62DB\u304D\u732B\u306E\u304A\u8CFD\u92AD \xA5{0}",ko:"\uB9C8\uB124\uD0A4\uB124\uCF54 \uC0C8\uC804 \xA5{0}",id:"Koin kucing keberuntungan \xA5{0}"},\u6253\u70CA\u56C9:{"zh-Hans":"\u6253\u70CA\u5570",en:"Closing time",ja:"\u9589\u5E97\uFF5E",ko:"\uB9C8\uAC10~",id:"Tutup~"},"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>":{"zh-Hans":"\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u94B1\u5305 <b>\xA5{1}</b>",en:"Today's income <b>\xA5{0}</b>\u3000Wallet <b>\xA5{1}</b>",ja:"\u4ECA\u65E5\u306E\u58F2\u4E0A <b>\xA5{0}</b>\u3000\u8CA1\u5E03 <b>\xA5{1}</b>",ko:"\uC624\uB298 \uC218\uC785 <b>\xA5{0}</b>\u3000\uC9C0\uAC11 <b>\xA5{1}</b>",id:"Pendapatan hari ini <b>\xA5{0}</b>\u3000Dompet <b>\xA5{1}</b>"},"\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D":{"zh-Hans":"\u5F00\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C14\u8D70 {1} \u4F4D",en:"{0} happy customers \xB7 {1} stormed off",ja:"\u6E80\u8DB3\u3057\u305F\u304A\u5BA2\u3055\u3093 {0} \u4EBA\u30FB\u6012\u3063\u3066\u5E30\u3063\u305F {1} \u4EBA",ko:"\uB9CC\uC871\uD55C \uC190\uB2D8 {0}\uBA85 \xB7 \uD654\uB098\uC11C \uAC04 \uC190\uB2D8 {1}\uBA85",id:"{0} pelanggan senang \xB7 {1} pergi kesal"},"\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64":{"zh-Hans":"\u521B\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u53E0\u4E86 {1} \u5C42",en:"{0} creations \xB7 tallest stack {1} layers",ja:"\u5275\u4F5C {0} \u500B\u30FB\u6700\u9AD8 {1} \u6BB5",ko:"\uCC3D\uC791 {0}\uAC1C \xB7 \uCD5C\uACE0 {1}\uCE35",id:"{0} kreasi \xB7 tumpukan tertinggi {1} tingkat"},\u958B\u4E0B\u4E00\u5929:{"zh-Hans":"\u5F00\u4E0B\u4E00\u5929",en:"Next day",ja:"\u6B21\u306E\u65E5\u3078",ko:"\uB2E4\uC74C \uB0A0",id:"Hari berikutnya"},\u66AB\u505C\u4E2D:{"zh-Hans":"\u6682\u505C\u4E2D",en:"Paused",ja:"\u4E00\u6642\u505C\u6B62\u4E2D",ko:"\uC77C\uC2DC\uC815\uC9C0",id:"Dijeda"},\u7E7C\u7E8C:{"zh-Hans":"\u7EE7\u7EED",en:"Resume",ja:"\u518D\u958B",ko:"\uACC4\uC18D",id:"Lanjut"},\u56DE\u904A\u6232:{"zh-Hans":"\u56DE\u6E38\u620F",en:"Back to game",ja:"\u30B2\u30FC\u30E0\u306B\u623B\u308B",ko:"\uAC8C\uC784\uC73C\uB85C",id:"Kembali ke game"},"{0}\uFF08{1}\uFF09":{"zh-Hans":"{0}\uFF08{1}\uFF09",en:"{0} ({1})",ja:"{0}\uFF08{1}\uFF09",ko:"{0} ({1})",id:"{0} ({1})"},\u7E7C\u7E8C\u71DF\u696D:{"zh-Hans":"\u7EE7\u7EED\u8425\u4E1A",en:"Keep Open",ja:"\u55B6\u696D\u3092\u518D\u958B",ko:"\uC601\uC5C5 \uACC4\uC18D",id:"Lanjut Buka"},\u8A2D\u5B9A:{"zh-Hans":"\u8BBE\u7F6E",en:"Settings",ja:"\u8A2D\u5B9A",ko:"\uC124\uC815",id:"Pengaturan"},\u9280\u884C\u7A97\u53E3:{"zh-Hans":"\u94F6\u884C\u7A97\u53E3",en:"Bank Window",ja:"\u9280\u884C\u7A93\u53E3",ko:"\uC740\uD589 \uCC3D\uAD6C",id:"Loket Bank"},\u91CD\u65B0\u958B\u59CB:{"zh-Hans":"\u91CD\u65B0\u5F00\u59CB",en:"Restart",ja:"\u3084\u308A\u76F4\u3059",ko:"\uB2E4\uC2DC \uC2DC\uC791",id:"Mulai Ulang"},\u56DE\u5230\u4E3B\u9801:{"zh-Hans":"\u56DE\u5230\u4E3B\u9875",en:"Back to Home",ja:"\u30DB\u30FC\u30E0\u306B\u623B\u308B",ko:"\uD648\uC73C\uB85C",id:"Ke Beranda"},\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA:{"zh-Hans":"\u628A\u5C55\u793A\u67DC\u91CC\u7684\u548C\u83D3\u5B50\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA",en:"Hands wagashi from the case to the customers who ordered them",ja:"\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u548C\u83D3\u5B50\u3092\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3059",ko:"\uC9C4\uC5F4\uC7A5\uC758 \uD654\uACFC\uC790\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uC694",id:"Menyerahkan wagashi dari etalase ke pelanggan yang memesannya"},"\u548C \u83D3 \u5B50":{"zh-Hans":"\u548C \u83D3 \u5B50",en:"WAGASHI",ja:"\u548C \u83D3 \u5B50",ko:"\uD654 \uACFC \uC790",id:"WAGASHI"},\u7C89:{"zh-Hans":"\u7C89",en:"Pink",ja:"\u30D4\u30F3\u30AF",ko:"\uBD84\uD64D",id:"Merah muda"},\u767D:{"zh-Hans":"\u767D",en:"White",ja:"\u767D",ko:"\uD770\uC0C9",id:"Putih"},\u7DA0:{"zh-Hans":"\u7EFF",en:"Green",ja:"\u7DD1",ko:"\uCD08\uB85D",id:"Hijau"},\u767D\u7389:{"zh-Hans":"\u767D\u7389",en:"Mochi",ja:"\u767D\u7389",ko:"\uACBD\uB2E8",id:"Mochi"},"\u552E\u50F9 \xA5{0}":{"zh-Hans":"\u552E\u4EF7 \xA5{0}",en:"Price \xA5{0}",ja:"\u58F2\u5024 \xA5{0}",ko:"\uD310\uB9E4\uAC00 \xA5{0}",id:"Harga \xA5{0}"},\u4E3B\u5EDA\u623F:{"zh-Hans":"\u4E3B\u53A8\u623F",en:"Main Kitchen",ja:"\u30E1\u30A4\u30F3\u30AD\u30C3\u30C1\u30F3",ko:"\uBA54\uC778 \uC8FC\uBC29",id:"Dapur Utama"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u80FD\u505A":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u5C31\u80FD\u505A",en:"Purchased! You can make it from the next opening",ja:"\u8CFC\u5165\u3057\u307E\u3057\u305F\uFF01\u6B21\u306E\u958B\u5E97\u304B\u3089\u4F5C\u308C\u307E\u3059",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uC601\uC5C5\uBD80\uD130 \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694",id:"Sudah dibeli! Bisa dibuat mulai buka toko berikutnya"},"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u6703\u591A\u4E00\u9593\u300C{0}\u300D":{"zh-Hans":"\u4E70\u597D\u4E86\uFF01\u4E0B\u6B21\u5F00\u5E97\u4F1A\u591A\u4E00\u95F4\u300C{0}\u300D",en:'Purchased! A new "{0}" opens next time',ja:"\u8CFC\u5165\u3057\u307E\u3057\u305F\uFF01\u6B21\u306E\u958B\u5E97\u3067\u300C{0}\u300D\u304C\u5897\u3048\u307E\u3059",ko:"\uAD6C\uB9E4 \uC644\uB8CC! \uB2E4\uC74C \uC601\uC5C5\uBD80\uD130 \u300C{0}\u300D\uC774(\uAC00) \uC0DD\uACA8\uC694",id:'Sudah dibeli! "{0}" baru terbuka di buka toko berikutnya'},\u81F3\u5C11\u8981\u7559\u4E00\u9053\u83DC\u5728\u83DC\u55AE\u4E0A:{"zh-Hans":"\u81F3\u5C11\u8981\u7559\u4E00\u9053\u83DC\u5728\u83DC\u5355\u4E0A",en:"Keep at least one dish on the menu",ja:"\u30E1\u30CB\u30E5\u30FC\u306B\u6700\u4F4E1\u54C1\u306F\u6B8B\u3057\u3066\u304F\u3060\u3055\u3044",ko:"\uBA54\uB274\uC5D0 \uCD5C\uC18C \uD55C \uAC00\uC9C0\uB294 \uB0A8\uACA8 \uB450\uC138\uC694",id:"Sisakan minimal satu menu"},"\uFF08\u653E\u592A\u4E45\uFF09+\xA5{0}":{"zh-Hans":"\uFF08\u653E\u592A\u4E45\uFF09+\xA5{0}",en:"(Left too long) +\xA5{0}",ja:"\uFF08\u7F6E\u304D\u3059\u304E\uFF09+\xA5{0}",ko:"(\uB108\uBB34 \uC624\uB798 \uB460) +\xA5{0}",id:"(Terlalu lama) +\xA5{0}"},"\u2728 \u6975\u54C1 +\xA5{0}":{"zh-Hans":"\u2728 \u6781\u54C1 +\xA5{0}",en:"\u2728 Masterpiece +\xA5{0}",ja:"\u2728 \u6975\u4E0A +\xA5{0}",ko:"\u2728 \uADF9\uC0C1 +\xA5{0}",id:"\u2728 Sempurna +\xA5{0}"},"\u5148\u9EDE\u300C\u7AF9\u7C64\u300D\u653E\u5230\u4F5C\u696D\u677F\u4E0A":{"zh-Hans":"\u5148\u70B9\u300C\u7AF9\u7B7E\u300D\u653E\u5230\u4F5C\u4E1A\u677F\u4E0A",en:'First tap the "Skewer" to put it on the work board',ja:"\u307E\u305A\u300C\u7AF9\u4E32\u300D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u4F5C\u696D\u53F0\u306B\u7F6E\u3053\u3046",ko:"\uBA3C\uC800 \u300C\uAF2C\uCE58\u300D\uB97C \uB20C\uB7EC \uC791\uC5C5\uD310\uC5D0 \uC62C\uB824\uC694",id:'Ketuk "Tusuk Sate" dulu untuk menaruhnya di papan kerja'},"\u9019\u4E0D\u662F\u4E32\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86":{"zh-Hans":"\u8FD9\u4E0D\u662F\u4E32\uFF0C\u70B9\u300C\u4E22\u6389\u300D\u91CD\u6765",en:`That's not a skewer. Tap "Trash" and start over`,ja:"\u4E32\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u300C\u6368\u3066\u308B\u300D\u3067\u3084\u308A\u76F4\u305D\u3046",ko:"\uAF2C\uCE58\uAC00 \uC544\uB2C8\uC5D0\uC694. \u300C\uBC84\uB9AC\uAE30\u300D\uB97C \uB20C\uB7EC \uB2E4\uC2DC \uD574\uC694",id:'Ini bukan tusukan. Ketuk "Buang" lalu ulangi'},"\u9806\u5E8F\u4E0D\u5C0D\u56C9\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86\uFF08\u8981\u7167 \u7C89\u2192\u767D\u2192\u7DA0\uFF09":{"zh-Hans":"\u987A\u5E8F\u4E0D\u5BF9\u5570\uFF0C\u70B9\u300C\u4E22\u6389\u300D\u91CD\u6765\uFF08\u8981\u7167 \u7C89\u2192\u767D\u2192\u7EFF\uFF09",en:'Wrong order! Tap "Trash" and redo (Pink \u2192 White \u2192 Green)',ja:"\u9806\u756A\u304C\u9055\u3044\u307E\u3059\u3002\u300C\u6368\u3066\u308B\u300D\u3067\u3084\u308A\u76F4\u305D\u3046\uFF08\u30D4\u30F3\u30AF\u2192\u767D\u2192\u7DD1\uFF09",ko:"\uC21C\uC11C\uAC00 \uB2EC\uB77C\uC694. \u300C\uBC84\uB9AC\uAE30\u300D\uB97C \uB204\uB974\uACE0 \uB2E4\uC2DC \uD574\uC694 (\uBD84\uD64D\u2192\uD770\uC0C9\u2192\uCD08\uB85D)",id:'Urutannya salah! Ketuk "Buang" lalu ulangi (Merah muda \u2192 Putih \u2192 Hijau)'},"\u4F9D\u5E8F\u9EDE\u300C\u7C89\u767D\u7389\u300D":{"zh-Hans":"\u4F9D\u5E8F\u70B9\u300C\u7C89\u767D\u7389\u300D",en:'Tap "Pink Mochi" first',ja:"\u307E\u305A\u300C\u30D4\u30F3\u30AF\u767D\u7389\u300D\u3092\u30BF\u30C3\u30D7",ko:"\uBA3C\uC800 \u300C\uBD84\uD64D \uACBD\uB2E8\u300D\uC744 \uB20C\uB7EC\uC694",id:'Ketuk "Mochi Pink" dulu'},"\u63A5\u8457\u9EDE\u300C\u767D\u767D\u7389\u300D":{"zh-Hans":"\u63A5\u7740\u70B9\u300C\u767D\u767D\u7389\u300D",en:'Next, tap "White Mochi"',ja:"\u6B21\u306B\u300C\u767D\u3044\u767D\u7389\u300D\u3092\u30BF\u30C3\u30D7",ko:"\uB2E4\uC74C\uC740 \u300C\uD770 \uACBD\uB2E8\u300D\uC744 \uB20C\uB7EC\uC694",id:'Lalu ketuk "Mochi Putih"'},"\u6700\u5F8C\u9EDE\u300C\u7DA0\u767D\u7389\u300D":{"zh-Hans":"\u6700\u540E\u70B9\u300C\u7EFF\u767D\u7389\u300D",en:'Finally, tap "Green Mochi"',ja:"\u6700\u5F8C\u306B\u300C\u7DD1\u306E\u767D\u7389\u300D\u3092\u30BF\u30C3\u30D7",ko:"\uB9C8\uC9C0\uB9C9\uC73C\uB85C \u300C\uCD08\uB85D \uACBD\uB2E8\u300D\uC744 \uB20C\uB7EC\uC694",id:'Terakhir ketuk "Mochi Hijau"'},"\u4E09\u9846\u90FD\u4E32\u597D\u4E86\uFF0C\u9EDE\u300C\u4F5C\u696D\u677F\u300D\u5B8C\u6210":{"zh-Hans":"\u4E09\u9897\u90FD\u4E32\u597D\u4E86\uFF0C\u70B9\u300C\u4F5C\u4E1A\u677F\u300D\u5B8C\u6210",en:'All three are skewered. Tap the "Work Board" to finish',ja:"3\u3064\u523A\u305B\u307E\u3057\u305F\u3002\u300C\u4F5C\u696D\u53F0\u300D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5B8C\u6210",ko:"\uC138 \uAC1C \uBAA8\uB450 \uAFF0\uC5C8\uC5B4\uC694. \u300C\uC791\uC5C5\uD310\u300D\uC744 \uB20C\uB7EC \uC644\uC131\uD574\uC694",id:'Ketiganya sudah ditusuk. Ketuk "Papan Kerja" untuk selesai'},"\u6B61\u8FCE\u4F86\u5230\u548C\u679C\u5B50\u5C4B\uFF01\u6211\u662F\u5C0F\u591C\uFF0C\u4F86\u6559\u4F60\u600E\u9EBC\u505A\u548C\u83D3\u5B50\uFF5E":{"zh-Hans":"\u6B22\u8FCE\u6765\u5230\u548C\u679C\u5B50\u5C4B\uFF01\u6211\u662F\u5C0F\u591C\uFF0C\u6765\u6559\u4F60\u600E\u4E48\u505A\u548C\u83D3\u5B50\uFF5E",en:"Welcome to the wagashi shop! I'm Sayo, and I'll show you how to make wagashi~",ja:"\u548C\u83D3\u5B50\u5C4B\u3078\u3088\u3046\u3053\u305D\uFF01\u79C1\u306F\u5C0F\u591C\u3001\u548C\u83D3\u5B50\u306E\u4F5C\u308A\u65B9\u3092\u6559\u3048\u308B\u306D\uFF5E",ko:"\uD654\uACFC\uC790 \uAC00\uAC8C\uC5D0 \uC5B4\uC11C \uC640\uC694! \uC800\uB294 \uC0AC\uC694, \uD654\uACFC\uC790 \uB9CC\uB4DC\uB294 \uBC95\uC744 \uC54C\uB824 \uC904\uAC8C\uC694~",id:"Selamat datang di toko wagashi! Aku Sayo, aku akan mengajarimu membuat wagashi~"},"\u5BA2\u4EBA\u6703\u7AD9\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u3002\u982D\u4E0A\u7684\u6CE1\u6CE1\u662F\u4ED6\u60F3\u5403\u7684\u548C\u83D3\u5B50\uFF0C\u4E0B\u9762\u7684\u9577\u689D\u662F\u8010\u5FC3\uFF0C\u6B78\u96F6\u4ED6\u5C31\u6C23\u8D70\u56C9":{"zh-Hans":"\u5BA2\u4EBA\u4F1A\u7AD9\u5728\u5C55\u793A\u67DC\u540E\u9762\u3002\u5934\u4E0A\u7684\u6CE1\u6CE1\u662F\u4ED6\u60F3\u5403\u7684\u548C\u83D3\u5B50\uFF0C\u4E0B\u9762\u7684\u957F\u6761\u662F\u8010\u5FC3\uFF0C\u5F52\u96F6\u4ED6\u5C31\u6C14\u8D70\u5570",en:"Customers stand behind the case. The bubble shows the wagashi they want, and the bar below is their patience. When it runs out, they storm off!",ja:"\u304A\u5BA2\u3055\u3093\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306E\u5F8C\u308D\u306B\u7ACB\u3061\u307E\u3059\u3002\u982D\u306E\u4E0A\u306E\u5439\u304D\u51FA\u3057\u304C\u98DF\u3079\u305F\u3044\u548C\u83D3\u5B50\u3001\u4E0B\u306E\u68D2\u306F\u6211\u6162\u30B2\u30FC\u30B8\u3002\u30BC\u30ED\u306B\u306A\u308B\u3068\u6012\u3063\u3066\u5E30\u3063\u3061\u3083\u3046\u3088",ko:"\uC190\uB2D8\uC740 \uC9C4\uC5F4\uC7A5 \uB4A4\uC5D0 \uC11C\uC694. \uBA38\uB9AC \uC704 \uB9D0\uD48D\uC120\uC740 \uBA39\uACE0 \uC2F6\uC740 \uD654\uACFC\uC790, \uC544\uB798 \uB9C9\uB300\uB294 \uC778\uB0B4\uC2EC\uC774\uC5D0\uC694. 0\uC774 \uB418\uBA74 \uD654\uAC00 \uB098\uC11C \uAC00 \uBC84\uB824\uC694",id:"Pelanggan berdiri di belakang etalase. Gelembung di atas kepala adalah wagashi yang diinginkan, dan batang di bawahnya adalah kesabaran. Kalau habis, mereka pergi marah-marah"},"\u505A\u597D\u7684\u548C\u83D3\u5B50\u6703\u9032\u5C55\u793A\u6AC3\u3002\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u7CF0\u5B50\uFF0C\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA":{"zh-Hans":"\u505A\u597D\u7684\u548C\u83D3\u5B50\u4F1A\u8FDB\u5C55\u793A\u67DC\u3002\u70B9\u5C55\u793A\u67DC\u91CC\u7684\u56E2\u5B50\uFF0C\u4EA4\u7ED9\u70B9\u5B83\u7684\u5BA2\u4EBA",en:"Finished wagashi go into the case. Tap the dango in the case to give it to the customer who ordered it",ja:"\u3067\u304D\u305F\u548C\u83D3\u5B50\u306F\u30B7\u30E7\u30FC\u30B1\u30FC\u30B9\u306B\u5165\u308A\u307E\u3059\u3002\u30B1\u30FC\u30B9\u306E\u56E3\u5B50\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3001\u6CE8\u6587\u3057\u305F\u304A\u5BA2\u3055\u3093\u306B\u6E21\u305D\u3046",ko:"\uC644\uC131\uB41C \uD654\uACFC\uC790\uB294 \uC9C4\uC5F4\uC7A5\uC5D0 \uB4E4\uC5B4\uAC00\uC694. \uC9C4\uC5F4\uC7A5\uC758 \uB2F9\uACE0\uB97C \uB20C\uB7EC \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uAC74\uB124\uC694",id:"Wagashi yang selesai masuk ke etalase. Ketuk dango di etalase untuk memberikannya ke pelanggan yang memesan"},"\u8CFA\u5230\u9322\u4E86\uFF01\u4F5C\u696D\u677F\u5176\u5BE6\u662F\u81EA\u7531\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\uFF0C\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF5E":{"zh-Hans":"\u8D5A\u5230\u94B1\u4E86\uFF01\u4F5C\u4E1A\u677F\u5176\u5B9E\u662F\u81EA\u7531\u7684\uFF1A\u4EC0\u4E48\u90FD\u80FD\u53E0\u3001\u4EC0\u4E48\u90FD\u80FD\u4E32\u3001\u4EC0\u4E48\u90FD\u80FD\u5305\uFF0C\u505A\u51FA\u6765\u7684\u602A\u4E1C\u897F\u53EF\u4EE5\u7ED9\u70B9\u300C\u968F\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF5E",en:'You earned money! The work board is actually free-form: stack, skewer or wrap anything. Weird creations can go to customers who order "Surprise me!"~',ja:"\u304A\u91D1\u3092\u30B2\u30C3\u30C8\uFF01\u4F5C\u696D\u53F0\u306F\u5B9F\u306F\u81EA\u7531\u306A\u306E\u3002\u4F55\u3067\u3082\u91CD\u306D\u3066\u3001\u523A\u3057\u3066\u3001\u5305\u3081\u308B\u3088\u3002\u5909\u308F\u3063\u305F\u5275\u4F5C\u306F\u300C\u304A\u307E\u304B\u305B\uFF01\u300D\u306E\u304A\u5BA2\u3055\u3093\u306B\u51FA\u305D\u3046\uFF5E",ko:"\uB3C8\uC744 \uBC8C\uC5C8\uC5B4\uC694! \uC791\uC5C5\uD310\uC740 \uC0AC\uC2E4 \uC790\uC720\uC608\uC694. \uBB50\uB4E0 \uC313\uACE0, \uAFF0\uACE0, \uC2F8 \uBCFC \uC218 \uC788\uC5B4\uC694. \uBCC4\uB09C \uC791\uD488\uC740 \u300C\uC544\uBB34\uAC70\uB098!\u300D\uB97C \uC8FC\uBB38\uD55C \uC190\uB2D8\uC5D0\uAC8C \uC918\uC694~",id:'Dapat uang! Papan kerja sebenarnya bebas: apa pun bisa ditumpuk, ditusuk, atau dibungkus. Kreasi aneh bisa diberikan ke pelanggan yang memesan "Terserah!"~'},"\u300C\u5546\u5E97\u300D\u53EF\u4EE5\u8CB7\u5347\u7D1A\u3001\u5E97\u54E1\uFF0C\u9084\u80FD\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\u3002\u8CB7\u4E86\u65B0\u5546\u54C1\u6703\u591A\u4E00\u9593\u65B0\u5EDA\u623F\uFF0C\u7528\u5DE6\u908A\u7684\u6309\u9215\u5207\u63DB\uFF1B\u6BCF\u9053\u83DC\u4E5F\u80FD\u66AB\u6642\u4E0B\u67B6":{"zh-Hans":"\u300C\u5546\u5E97\u300D\u53EF\u4EE5\u4E70\u5347\u7EA7\u3001\u5E97\u5458\uFF0C\u8FD8\u80FD\u4E70\u65B0\u7684\u548C\u83D3\u5B50\u3002\u4E70\u4E86\u65B0\u5546\u54C1\u4F1A\u591A\u4E00\u95F4\u65B0\u53A8\u623F\uFF0C\u7528\u5DE6\u8FB9\u7684\u6309\u94AE\u5207\u6362\uFF1B\u6BCF\u9053\u83DC\u4E5F\u80FD\u6682\u65F6\u4E0B\u67B6",en:'In the "Shop" you can buy upgrades, staff and new wagashi. Each new product opens a new kitchen, switched with the buttons at the top left; you can also take any dish off the menu',ja:"\u300C\u30B7\u30E7\u30C3\u30D7\u300D\u3067\u306F\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3001\u5E97\u54E1\u3001\u65B0\u3057\u3044\u548C\u83D3\u5B50\u304C\u8CB7\u3048\u307E\u3059\u3002\u65B0\u5546\u54C1\u3092\u8CB7\u3046\u3068\u65B0\u3057\u3044\u30AD\u30C3\u30C1\u30F3\u304C\u5897\u3048\u3001\u5DE6\u4E0A\u306E\u30DC\u30BF\u30F3\u3067\u5207\u308A\u66FF\u3048\u307E\u3059\u3002\u3069\u306E\u54C1\u3082\u4E00\u6642\u7684\u306B\u8CA9\u58F2\u505C\u6B62\u306B\u3067\u304D\u307E\u3059",ko:"\u300C\uC0C1\uC810\u300D\uC5D0\uC11C \uC5C5\uADF8\uB808\uC774\uB4DC, \uC9C1\uC6D0, \uC0C8 \uD654\uACFC\uC790\uB97C \uC0B4 \uC218 \uC788\uC5B4\uC694. \uC0C8 \uC0C1\uD488\uC744 \uC0AC\uBA74 \uC0C8 \uC8FC\uBC29\uC774 \uC0DD\uAE30\uACE0 \uC67C\uCABD \uC704 \uBC84\uD2BC\uC73C\uB85C \uBC14\uAFD4\uC694. \uC5B4\uB5A4 \uBA54\uB274\uB4E0 \uC7A0\uC2DC \uB0B4\uB9B4 \uC218\uB3C4 \uC788\uC5B4\uC694",id:'Di "Toko" kamu bisa membeli peningkatan, staf, dan wagashi baru. Setiap produk baru membuka dapur baru, ganti dengan tombol di kiri atas; setiap menu juga bisa diturunkan sementara'},"\u6E96\u5099\u597D\u4E86\u55CE\uFF1F\u63A5\u4E0B\u4F86\u5C31\u662F\u771F\u6B63\u7684\u71DF\u696D\u56C9\uFF0C\u52A0\u6CB9\uFF01":{"zh-Hans":"\u51C6\u5907\u597D\u4E86\u5417\uFF1F\u63A5\u4E0B\u6765\u5C31\u662F\u771F\u6B63\u7684\u8425\u4E1A\u5570\uFF0C\u52A0\u6CB9\uFF01",en:"Ready? Real business starts now. Good luck!",ja:"\u6E96\u5099\u306F\u3044\u3044\uFF1F\u3053\u3053\u304B\u3089\u304C\u672C\u756A\u306E\u55B6\u696D\u3060\u3088\u3001\u304C\u3093\u3070\u3063\u3066\uFF01",ko:"\uC900\uBE44\uB410\uB098\uC694? \uC774\uC81C \uC9C4\uC9DC \uC601\uC5C5\uC774 \uC2DC\uC791\uB3FC\uC694. \uD798\uB0B4\uC694!",id:"Siap? Sekarang saatnya buka toko sungguhan. Semangat!"},\u958B\u59CB\u71DF\u696D:{"zh-Hans":"\u5F00\u59CB\u8425\u4E1A",en:"Start",ja:"\u55B6\u696D\u958B\u59CB",ko:"\uC601\uC5C5 \uC2DC\uC791",id:"Mulai"},\u4E0B\u4E00\u6B65:{"zh-Hans":"\u4E0B\u4E00\u6B65",en:"Next",ja:"\u6B21\u3078",ko:"\uB2E4\uC74C",id:"Berikutnya"},"\u65B0\u5EDA\u623F\u505A\u51FA {0} \u9053":{"zh-Hans":"\u65B0\u53A8\u623F\u505A\u51FA {0} \u9053",en:"{0} made in new kitchens",ja:"\u65B0\u30AD\u30C3\u30C1\u30F3\u3067 {0} \u54C1",ko:"\uC0C8 \uC8FC\uBC29\uC5D0\uC11C {0}\uAC1C \uC644\uC131",id:"{0} dibuat di dapur baru"},\u84B8\u7C60\u5EDA\u623F:{"zh-Hans":"\u84B8\u7B3C\u53A8\u623F",en:"Steamer Kitchen",ja:"\u84B8\u7C60\u30AD\u30C3\u30C1\u30F3",ko:"\uCC1C\uD1B5 \uC8FC\uBC29",id:"Dapur Kukusan"},\u84B8\u7C60:{"zh-Hans":"\u84B8\u7B3C",en:"Steamer",ja:"\u84B8\u7C60",ko:"\uCC1C\uD1B5",id:"Kukusan"},\u71D2\u70E4\u5EDA\u623F:{"zh-Hans":"\u70E7\u70E4\u53A8\u623F",en:"Griddle Kitchen",ja:"\u713C\u304D\u30AD\u30C3\u30C1\u30F3",ko:"\uAD7D\uAE30 \uC8FC\uBC29",id:"Dapur Panggang"},\u71D2\u70E4:{"zh-Hans":"\u70E7\u70E4",en:"Griddle",ja:"\u713C\u304D",ko:"\uAD7D\uAE30",id:"Panggang"},\u70E4\u7BB1\u5EDA\u623F:{"zh-Hans":"\u70E4\u7BB1\u53A8\u623F",en:"Oven Kitchen",ja:"\u30AA\u30FC\u30D6\u30F3\u30AD\u30C3\u30C1\u30F3",ko:"\uC624\uBE10 \uC8FC\uBC29",id:"Dapur Oven"},\u70E4\u7BB1:{"zh-Hans":"\u70E4\u7BB1",en:"Oven",ja:"\u30AA\u30FC\u30D6\u30F3",ko:"\uC624\uBE10",id:"Oven"},\u51B7\u83D3\u5EDA\u623F:{"zh-Hans":"\u51B7\u83D3\u53A8\u623F",en:"Chilled Kitchen",ja:"\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3",ko:"\uB0C9\uACFC \uC8FC\uBC29",id:"Dapur Dingin"},\u51B7\u83D3:{"zh-Hans":"\u51B7\u83D3",en:"Chilled",ja:"\u51B7\u83D3",ko:"\uB0C9\uACFC",id:"Dingin"},\u7CD6\u98F4\u5EDA\u623F:{"zh-Hans":"\u7CD6\u9974\u53A8\u623F",en:"Candy Kitchen",ja:"\u98F4\u30AD\u30C3\u30C1\u30F3",ko:"\uC0AC\uD0D5 \uC8FC\uBC29",id:"Dapur Permen"},\u7CD6\u98F4:{"zh-Hans":"\u7CD6\u9974",en:"Candy",ja:"\u98F4",ko:"\uC0AC\uD0D5",id:"Permen"},\u67CF\u9905:{"zh-Hans":"\u67CF\u997C",en:"Kashiwa Mochi",ja:"\u67CF\u9905",ko:"\uAC00\uC2DC\uC640\uBAA8\uCE58",id:"Kashiwa Mochi"},"\u7C73\u7C89\u7CF0\u5305\u7D05\u8C46\u3001\u6298\u8D77\u4F86\u3001\u5305\u4E0A\u67CF\u8449\uFF0C\u653E\u9032\u84B8\u7C60\u84B8\u5230\u525B\u597D\uFF08\u7AEF\u5348\u7684\u5473\u9053\uFF09":{"zh-Hans":"\u7C73\u7C89\u56E2\u5305\u7EA2\u8C46\u3001\u6298\u8D77\u6765\u3001\u5305\u4E0A\u67CF\u53F6\uFF0C\u653E\u8FDB\u84B8\u7B3C\u84B8\u5230\u521A\u597D\uFF08\u7AEF\u5348\u7684\u5473\u9053\uFF09",en:"Wrap red bean in rice dough, fold, wrap in an oak leaf and steam until just right (the taste of Children's Day)",ja:"\u7C73\u7C89\u306E\u751F\u5730\u3067\u3042\u3093\u3053\u3092\u5305\u307F\u3001\u6298\u3063\u3066\u67CF\u306E\u8449\u3067\u5DFB\u304D\u3001\u84B8\u7C60\u3067\u3061\u3087\u3046\u3069\u3088\u304F\u84B8\u3059\uFF08\u7AEF\u5348\u306E\u5473\uFF09",ko:"\uC300\uAC00\uB8E8 \uBC18\uC8FD\uC5D0 \uD325\uC18C\uB97C \uB123\uACE0 \uC811\uC5B4 \uB5A1\uAC08\uB098\uBB34 \uC78E\uC73C\uB85C \uC2FC \uB4A4 \uCC1C\uD1B5\uC5D0 \uC54C\uB9DE\uAC8C \uCA84\uC694 (\uB2E8\uC624\uC758 \uB9DB)",id:"Bungkus pasta kacang merah dengan adonan tepung beras, lipat, bungkus daun ek, lalu kukus sampai pas (rasa Hari Anak)"},\u84B8\u592A\u4E45\u8B8A\u786C\u4E86:{"zh-Hans":"\u84B8\u592A\u4E45\u53D8\u786C\u4E86",en:"Steamed too long and got hard",ja:"\u84B8\u3057\u3059\u304E\u3066\u56FA\u304F\u306A\u3063\u305F",ko:"\uB108\uBB34 \uC624\uB798 \uCA84\uC11C \uB531\uB531\uD574\uC84C\uC5B4\uC694",id:"Terlalu lama dikukus jadi keras"},\u9945\u982D:{"zh-Hans":"\u9992\u5934",en:"Manju",ja:"\u9945\u982D",ko:"\uB9CC\uC8FC",id:"Manju"},"\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D":{"zh-Hans":"\u6817\u5B50\u9992\u5934\uFF0F\u8336\u9992\u5934",en:"Chestnut Manju / Tea Manju",ja:"\u6817\u9945\u982D\uFF0F\u8336\u9945\u982D",ko:"\uBC24\uB9CC\uC8FC\uFF0F\uCC28\uB9CC\uC8FC",id:"Manju Kastanye / Manju Teh"},"\u63C9\u9EB5\u3001\u5305\u7D05\u8C46\uFF0C\u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF1B\u52A0\u6817\u5B50\u662F\u6817\u5B50\u9945\u982D\uFF0C\u63C9\u9EB5\u524D\u52A0\u62B9\u8336\u7C89\u662F\u8336\u9945\u982D":{"zh-Hans":"\u63C9\u9762\u3001\u5305\u7EA2\u8C46\uFF0C\u63A7\u5236\u84B8\u7B3C\u7684\u706B\u5019\uFF1B\u52A0\u6817\u5B50\u662F\u6817\u5B50\u9992\u5934\uFF0C\u63C9\u9762\u524D\u52A0\u62B9\u8336\u7C89\u662F\u8336\u9992\u5934",en:"Knead dough, wrap red bean and control the steamer heat; add a chestnut for chestnut manju, or add matcha before kneading for tea manju",ja:"\u751F\u5730\u3092\u3053\u306D\u3066\u3042\u3093\u3053\u3092\u5305\u307F\u3001\u84B8\u7C60\u306E\u706B\u52A0\u6E1B\u3092\u8ABF\u6574\u3002\u6817\u3092\u5165\u308C\u308B\u3068\u6817\u9945\u982D\u3001\u3053\u306D\u308B\u524D\u306B\u62B9\u8336\u3092\u6DF7\u305C\u308B\u3068\u8336\u9945\u982D",ko:"\uBC18\uC8FD\uC744 \uCE58\uB300 \uD325\uC18C\uB97C \uC2F8\uACE0 \uCC1C\uD1B5 \uBD88 \uC870\uC808\uC744 \uD574\uC694. \uBC24\uC744 \uB123\uC73C\uBA74 \uBC24\uB9CC\uC8FC, \uBC18\uC8FD \uC804\uC5D0 \uB9D0\uCC28 \uAC00\uB8E8\uB97C \uB123\uC73C\uBA74 \uCC28\uB9CC\uC8FC",id:"Uleni adonan, bungkus pasta kacang merah, atur api kukusan; tambah kastanye jadi manju kastanye, tambah matcha sebelum diuleni jadi manju teh"},\u8B8A\u4E7E\u4E86:{"zh-Hans":"\u53D8\u5E72\u4E86",en:"Dried out",ja:"\u4E7E\u71E5\u3057\u3066\u3057\u307E\u3063\u305F",ko:"\uB9D0\uB77C \uBC84\uB838\uC5B4\uC694",id:"Jadi kering"},\u6700\u4E2D:{"zh-Hans":"\u6700\u4E2D",en:"Monaka",ja:"\u6700\u4E2D",ko:"\uBAA8\uB098\uCE74",id:"Monaka"},"\u70E4\u51FA\u9165\u8106\u7684\u6700\u4E2D\u76AE\uFF0C\u586B\u4E0A\u7D05\u8C46\u9921\u593E\u8D77\u4F86":{"zh-Hans":"\u70E4\u51FA\u9165\u8106\u7684\u6700\u4E2D\u76AE\uFF0C\u586B\u4E0A\u7EA2\u8C46\u9985\u5939\u8D77\u6765",en:"Toast crisp monaka wafers, fill with red bean and sandwich them",ja:"\u30B5\u30AF\u30B5\u30AF\u306E\u6700\u4E2D\u306E\u76AE\u3092\u713C\u304D\u3001\u3042\u3093\u3053\u3092\u8A70\u3081\u3066\u631F\u3080",ko:"\uBC14\uC0AD\uD55C \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD7D\uACE0 \uD325\uC18C\uB97C \uCC44\uC6CC \uB07C\uC6CC\uC694",id:"Panggang kulit monaka yang renyah, isi pasta kacang merah, lalu tangkupkan"},\u76AE\u53D7\u6F6E\u4E86:{"zh-Hans":"\u76AE\u53D7\u6F6E\u4E86",en:"The wafer went soggy",ja:"\u76AE\u304C\u3057\u3051\u3063\u305F",ko:"\uAECD\uC9C8\uC774 \uB205\uB205\uD574\uC84C\uC5B4\uC694",id:"Kulitnya jadi lembap"},\u9285\u947C\u71D2:{"zh-Hans":"\u94DC\u9523\u70E7",en:"Dorayaki",ja:"\u3069\u3089\u713C\u304D",ko:"\uB3C4\uB77C\uC57C\uD0A4",id:"Dorayaki"},"\u9285\u677F\u4E0A\u70E4\u5169\u7247\u9B06\u9905\uFF0C\u5192\u6CE1\u6642\u7FFB\u9762\uFF0C\u593E\u4E0A\u7D05\u8C46\u9921":{"zh-Hans":"\u94DC\u677F\u4E0A\u70E4\u4E24\u7247\u677E\u997C\uFF0C\u5192\u6CE1\u65F6\u7FFB\u9762\uFF0C\u5939\u4E0A\u7EA2\u8C46\u9985",en:"Grill two pancakes on the griddle, flip when bubbles appear, and sandwich red bean between them",ja:"\u9244\u677F\u3067\u30D1\u30F3\u30B1\u30FC\u30AD\u30922\u679A\u713C\u304D\u3001\u6CE1\u304C\u51FA\u305F\u3089\u8FD4\u3057\u3066\u3001\u3042\u3093\u3053\u3092\u631F\u3080",ko:"\uCCA0\uD310\uC5D0 \uD32C\uCF00\uC774\uD06C \uB450 \uC7A5\uC744 \uAD7D\uACE0, \uAC70\uD488\uC774 \uB098\uBA74 \uB4A4\uC9D1\uC5B4 \uD325\uC18C\uB97C \uB07C\uC6CC\uC694",id:"Panggang dua pancake di plat, balik saat muncul gelembung, lalu apit dengan pasta kacang merah"},\u9BDB\u9B5A\u71D2:{"zh-Hans":"\u9CB7\u9C7C\u70E7",en:"Taiyaki",ja:"\u305F\u3044\u713C\u304D",ko:"\uBD95\uC5B4\uBE75",id:"Taiyaki"},"\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2":{"zh-Hans":"\u9CB7\u9C7C\u70E7\uFF0F\u4ECA\u5DDD\u70E7",en:"Taiyaki / Imagawayaki",ja:"\u305F\u3044\u713C\u304D\uFF0F\u4ECA\u5DDD\u713C",ko:"\uBD95\uC5B4\uBE75\uFF0F\uC774\uB9C8\uAC00\uC640\uC57C\uD0A4",id:"Taiyaki / Imagawayaki"},"\u9EB5\u7CCA\u3001\u7D05\u8C46\u9921\u3001\u9EB5\u7CCA\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\uFF1B\u7528\u5713\u6A21\u5C31\u662F\u4ECA\u5DDD\u71D2":{"zh-Hans":"\u9762\u7CCA\u3001\u7EA2\u8C46\u9985\u3001\u9762\u7CCA\uFF0C\u6293\u65F6\u673A\u7FFB\u9762\uFF1B\u7528\u5706\u6A21\u5C31\u662F\u4ECA\u5DDD\u70E7",en:"Batter, red bean, batter; flip at the right moment. Use the round mold for imagawayaki",ja:"\u751F\u5730\u3001\u3042\u3093\u3053\u3001\u751F\u5730\u306E\u9806\u306B\u5165\u308C\u3066\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u3088\u304F\u8FD4\u3059\u3002\u4E38\u3044\u578B\u306A\u3089\u4ECA\u5DDD\u713C",ko:"\uBC18\uC8FD, \uD325\uC18C, \uBC18\uC8FD \uC21C\uC11C\uB85C \uB123\uACE0 \uD0C0\uC774\uBC0D \uB9DE\uCDB0 \uB4A4\uC9D1\uC5B4\uC694. \uB465\uADFC \uD2C0\uC744 \uC4F0\uBA74 \uC774\uB9C8\uAC00\uC640\uC57C\uD0A4",id:"Adonan, pasta kacang merah, adonan; balik pada waktu yang tepat. Pakai cetakan bulat untuk imagawayaki"},\u76AE\u8B8A\u8EDF\u4E86:{"zh-Hans":"\u76AE\u53D8\u8F6F\u4E86",en:"The shell went soft",ja:"\u76AE\u304C\u67D4\u3089\u304B\u304F\u306A\u3063\u305F",ko:"\uAECD\uC9C8\uC774 \uB205\uB205\uD574\uC84C\uC5B4\uC694",id:"Kulitnya jadi lembek"},\u5361\u65AF\u7279\u62C9:{"zh-Hans":"\u5361\u65AF\u7279\u62C9",en:"Castella",ja:"\u30AB\u30B9\u30C6\u30E9",ko:"\uCE74\uC2A4\uD154\uB77C",id:"Castella"},"\u70E4\u7BB1\u63A7\u6EAB\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5\uFF0C\u518D\u7528\u5200\u5207\u6210\u6F02\u4EAE\u7684\u7B49\u5206":{"zh-Hans":"\u70E4\u7BB1\u63A7\u6E29\u70E4\u51FA\u84EC\u677E\u86CB\u7CD5\uFF0C\u518D\u7528\u5200\u5207\u6210\u6F02\u4EAE\u7684\u7B49\u5206",en:"Control the oven heat for a fluffy cake, then cut it into neat equal slices",ja:"\u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u3092\u4FDD\u3063\u3066\u3075\u308F\u3075\u308F\u306B\u713C\u304D\u3001\u30CA\u30A4\u30D5\u3067\u304D\u308C\u3044\u306B\u7B49\u5206\u3059\u308B",ko:"\uC624\uBE10 \uC628\uB3C4\uB97C \uC870\uC808\uD574 \uD3ED\uC2E0\uD558\uAC8C \uAD7D\uACE0, \uCE7C\uB85C \uACE0\uB974\uAC8C \uC798\uB77C\uC694",id:"Atur suhu oven untuk kue yang empuk, lalu potong rata dengan pisau"},\u786C\u5E03\u4E01:{"zh-Hans":"\u786C\u5E03\u4E01",en:"Hard Pudding",ja:"\u56FA\u3081\u30D7\u30EA\u30F3",ko:"\uB531\uB531 \uD478\uB529",id:"Puding Padat"},\u5FA9\u53E4\u786C\u5E03\u4E01:{"zh-Hans":"\u590D\u53E4\u786C\u5E03\u4E01",en:"Retro Hard Pudding",ja:"\u6614\u306A\u304C\u3089\u306E\u56FA\u3081\u30D7\u30EA\u30F3",ko:"\uBCF5\uACE0\uD48D \uB531\uB531 \uD478\uB529",id:"Puding Padat Retro"},"\u9694\u6C34\u63A7\u6EAB\u70E4\u5E03\u4E01\uFF0C\u6DCB\u4E0A\u7126\u7CD6\u7528\u5674\u69CD\u7099\u71D2":{"zh-Hans":"\u9694\u6C34\u63A7\u6E29\u70E4\u5E03\u4E01\uFF0C\u6DCB\u4E0A\u7126\u7CD6\u7528\u55B7\u67AA\u7099\u70E7",en:"Bake the pudding in a water bath at steady heat, pour caramel and torch it",ja:"\u6E6F\u305B\u3093\u3067\u6E29\u5EA6\u3092\u4FDD\u3063\u3066\u713C\u304D\u3001\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u3066\u30D0\u30FC\u30CA\u30FC\u3067\u7099\u308B",ko:"\uC911\uD0D5\uC73C\uB85C \uC628\uB3C4\uB97C \uB9DE\uCDB0 \uAD7D\uACE0, \uCE90\uB7EC\uBA5C\uC744 \uBD93\uACE0 \uD1A0\uCE58\uB85C \uADF8\uC744\uB824\uC694",id:"Panggang puding au bain-marie dengan suhu stabil, tuang karamel lalu bakar dengan torch"},\u7126\u7CD6\u5316\u6389\u4E86:{"zh-Hans":"\u7126\u7CD6\u5316\u6389\u4E86",en:"The caramel melted away",ja:"\u30AB\u30E9\u30E1\u30EB\u304C\u6EB6\u3051\u305F",ko:"\uCE90\uB7EC\uBA5C\uC774 \uB179\uC558\uC5B4\uC694",id:"Karamelnya meleleh"},\u6C34\u7F8A\u7FB9:{"zh-Hans":"\u6C34\u7F8A\u7FB9",en:"Mizu Yokan",ja:"\u6C34\u3088\u3046\u304B\u3093",ko:"\uBBF8\uC988\uC694\uCE78",id:"Mizu Yokan"},"\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9":{"zh-Hans":"\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9",en:"Mizu Yokan / Matcha Yokan",ja:"\u6C34\u3088\u3046\u304B\u3093\uFF0F\u62B9\u8336\u3088\u3046\u304B\u3093",ko:"\uBBF8\uC988\uC694\uCE78\uFF0F\uB9D0\uCC28 \uC694\uCE78",id:"Mizu Yokan / Yokan Matcha"},"\u5012\u9032\u6A21\u5177\u7B49\u5B83\u51DD\u56FA\uFF08\u5225\u592A\u65E9\u4E5F\u5225\u592A\u665A\uFF09\uFF0C\u518D\u7CBE\u6E96\u5207\u584A\uFF1B\u52A0\u62B9\u8336\u7C89\u662F\u62B9\u8336\u7F8A\u7FB9":{"zh-Hans":"\u5012\u8FDB\u6A21\u5177\u7B49\u5B83\u51DD\u56FA\uFF08\u522B\u592A\u65E9\u4E5F\u522B\u592A\u665A\uFF09\uFF0C\u518D\u7CBE\u51C6\u5207\u5757\uFF1B\u52A0\u62B9\u8336\u7C89\u662F\u62B9\u8336\u7F8A\u7FB9",en:"Pour into the mold and let it set (not too early, not too late), then cut precisely; add matcha for matcha yokan",ja:"\u578B\u306B\u6D41\u3057\u3066\u56FA\u307E\u308B\u306E\u3092\u5F85\u3061\uFF08\u65E9\u3059\u304E\u3066\u3082\u9045\u3059\u304E\u3066\u3082\u30C0\u30E1\uFF09\u3001\u6B63\u78BA\u306B\u5207\u308A\u5206\u3051\u308B\u3002\u62B9\u8336\u3092\u52A0\u3048\u308B\u3068\u62B9\u8336\u3088\u3046\u304B\u3093",ko:"\uD2C0\uC5D0 \uBD93\uACE0 \uAD73\uAE30\uB97C \uAE30\uB2E4\uB9B0 \uB4A4(\uB108\uBB34 \uBE60\uB974\uAC70\uB098 \uB2A6\uC73C\uBA74 \uC548 \uB3FC\uC694) \uC815\uD655\uD788 \uC798\uB77C\uC694. \uB9D0\uCC28 \uAC00\uB8E8\uB97C \uB123\uC73C\uBA74 \uB9D0\uCC28 \uC694\uCE78",id:"Tuang ke cetakan dan tunggu mengeras (jangan terlalu cepat atau lambat), lalu potong dengan tepat; tambah matcha untuk yokan matcha"},\u51FA\u6C34\u4E86:{"zh-Hans":"\u51FA\u6C34\u4E86",en:"It started weeping water",ja:"\u6C34\u304C\u51FA\u3066\u3057\u307E\u3063\u305F",ko:"\uBB3C\uC774 \uC0DD\uACBC\uC5B4\uC694",id:"Jadi berair"},\u8568\u9905:{"zh-Hans":"\u8568\u997C",en:"Warabimochi",ja:"\u308F\u3089\u3073\u9905",ko:"\uC640\uB77C\uBE44\uBAA8\uCE58",id:"Warabimochi"},"\u908A\u716E\u908A\u652A\u62CC\u9867\u706B\u5019\uFF0C\u5207\u584A\u5F8C\u6CBE\u6EFF\u9EC3\u8C46\u7C89":{"zh-Hans":"\u8FB9\u716E\u8FB9\u6405\u62CC\u987E\u706B\u5019\uFF0C\u5207\u5757\u540E\u6CBE\u6EE1\u9EC4\u8C46\u7C89",en:"Stir while cooking and watch the heat, cut it up, then coat in kinako",ja:"\u716E\u306A\u304C\u3089\u6DF7\u305C\u3066\u706B\u52A0\u6E1B\u3092\u898B\u3066\u3001\u5207\u3063\u305F\u3089\u304D\u306A\u7C89\u3092\u307E\u3076\u3059",ko:"\uB053\uC774\uBA74\uC11C \uC800\uC5B4 \uBD88\uC744 \uC870\uC808\uD558\uACE0, \uC790\uB978 \uB4A4 \uCF69\uAC00\uB8E8\uB97C \uBB3B\uD600\uC694",id:"Aduk sambil memasak dan jaga api, potong, lalu lumuri tepung kedelai"},\u9921\u871C:{"zh-Hans":"\u9985\u871C",en:"Anmitsu",ja:"\u3042\u3093\u307F\u3064",ko:"\uC548\uBBF8\uC4F0",id:"Anmitsu"},"\u9921\u871C\uFF0F\u871C\u8C46":{"zh-Hans":"\u9985\u871C\uFF0F\u871C\u8C46",en:"Anmitsu / Mamemitsu",ja:"\u3042\u3093\u307F\u3064\uFF0F\u8C46\u304B\u3093",ko:"\uC548\uBBF8\uC4F0\uFF0F\uBBF8\uC4F0\uB9C8\uBA54",id:"Anmitsu / Mamemitsu"},"\u73BB\u7483\u76C5\u88E1\u81EA\u7531\u64FA\u76E4\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF0C\u7A2E\u985E\u8D8A\u8C50\u5BCC\u8D8A\u9AD8\u5206":{"zh-Hans":"\u73BB\u7483\u76C5\u91CC\u81EA\u7531\u6446\u76D8\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7EA2\u8C46\u9985\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF0C\u79CD\u7C7B\u8D8A\u4E30\u5BCC\u8D8A\u9AD8\u5206",en:"Arrange freely in the glass bowl: agar, beans, fruit, red bean, ice cream and kuromitsu. The more variety, the higher the score",ja:"\u30AC\u30E9\u30B9\u306E\u5668\u306B\u81EA\u7531\u306B\u76DB\u308A\u3064\u3051\uFF1A\u5BD2\u5929\u3001\u8C46\u3001\u30D5\u30EB\u30FC\u30C4\u3001\u3042\u3093\u3053\u3001\u30A2\u30A4\u30B9\u3001\u9ED2\u871C\u3002\u7A2E\u985E\u304C\u591A\u3044\u307B\u3069\u9AD8\u5F97\u70B9",ko:"\uC720\uB9AC \uADF8\uB987\uC5D0 \uC790\uC720\uB86D\uAC8C \uB2F4\uC544\uC694: \uC6B0\uBB34, \uCF69, \uACFC\uC77C, \uD325\uC18C, \uC544\uC774\uC2A4\uD06C\uB9BC, \uD751\uB2F9 \uC2DC\uB7FD. \uC885\uB958\uAC00 \uB9CE\uC744\uC218\uB85D \uC810\uC218\uAC00 \uB192\uC544\uC694",id:"Tata bebas di mangkuk kaca: agar, kacang, buah, pasta kacang merah, es krim, dan sirup hitam. Makin beragam, makin tinggi nilainya"},\u51B0\u6DC7\u6DCB\u878D\u4E86:{"zh-Hans":"\u51B0\u6DC7\u6DCB\u878D\u4E86",en:"The ice cream melted",ja:"\u30A2\u30A4\u30B9\u304C\u6EB6\u3051\u305F",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC\uC774 \uB179\uC558\uC5B4\uC694",id:"Es krimnya meleleh"},\u51B0\u6DC7\u6DCB\u6700\u4E2D:{"zh-Hans":"\u51B0\u6DC7\u6DCB\u6700\u4E2D",en:"Ice Cream Monaka",ja:"\u30A2\u30A4\u30B9\u6700\u4E2D",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC \uBAA8\uB098\uCE74",id:"Monaka Es Krim"},"\u6700\u4E2D\u76AE\u593E\u51B0\u6DC7\u6DCB\uFF0C\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316":{"zh-Hans":"\u6700\u4E2D\u76AE\u5939\u51B0\u6DC7\u6DCB\uFF0C\u9A6C\u4E0A\u4EA4\u7ED9\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u4F1A\u878D\u5316",en:"Sandwich ice cream in a monaka wafer and serve right away or it will melt",ja:"\u6700\u4E2D\u306E\u76AE\u3067\u30A2\u30A4\u30B9\u3092\u631F\u307F\u3001\u3059\u3050\u304A\u5BA2\u3055\u3093\u306B\u6E21\u3055\u306A\u3044\u3068\u6EB6\u3051\u3061\u3083\u3046",ko:"\uBAA8\uB098\uCE74 \uAECD\uC9C8\uC5D0 \uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uB07C\uC6CC \uBC14\uB85C \uC190\uB2D8\uC5D0\uAC8C \uC918\uC694. \uC548 \uADF8\uB7EC\uBA74 \uB179\uC544\uC694",id:"Apit es krim dengan kulit monaka dan segera sajikan, kalau tidak akan meleleh"},\u878D\u5316\u4E86:{"zh-Hans":"\u878D\u5316\u4E86",en:"Melted",ja:"\u6EB6\u3051\u305F",ko:"\uB179\uC558\uC5B4\uC694",id:"Meleleh"},\u7CD6\u8863\u6C34\u679C:{"zh-Hans":"\u7CD6\u8863\u6C34\u679C",en:"Candied Fruit",ja:"\u30D5\u30EB\u30FC\u30C4\u98F4",ko:"\uD0D5\uD6C4\uB8E8",id:"Buah Berlapis Gula"},"\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6":{"zh-Hans":"\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u82F9\u679C\u7CD6",en:"Chocolate Banana / Candy Apple",ja:"\u30C1\u30E7\u30B3\u30D0\u30CA\u30CA\uFF0F\u308A\u3093\u3054\u98F4",ko:"\uCD08\uCF54\uBC14\uB098\uB098\uFF0F\uC0AC\uACFC \uC0AC\uD0D5",id:"Pisang Cokelat / Apel Karamel"},"\u6C34\u679C\u4E32\u7AF9\u7C64\uFF0C\u88F9\u4E0A\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF0C\u653E\u4E0A\u51B7\u537B\u67B6\u5224\u65B7\u51DD\u56FA\u6642\u6A5F":{"zh-Hans":"\u6C34\u679C\u4E32\u7AF9\u7B7E\uFF0C\u88F9\u4E0A\u5DE7\u514B\u529B\u6216\u7CD6\u6D46\uFF0C\u653E\u4E0A\u51B7\u5374\u67B6\u5224\u65AD\u51DD\u56FA\u65F6\u673A",en:"Skewer fruit, coat in chocolate or syrup, then judge when it has set on the cooling rack",ja:"\u30D5\u30EB\u30FC\u30C4\u3092\u4E32\u306B\u523A\u3057\u3001\u30C1\u30E7\u30B3\u304B\u98F4\u3092\u304B\u3051\u3066\u3001\u51B7\u5374\u30E9\u30C3\u30AF\u3067\u56FA\u307E\u308B\u30BF\u30A4\u30DF\u30F3\u30B0\u3092\u898B\u6975\u3081\u308B",ko:"\uACFC\uC77C\uC744 \uAF2C\uCE58\uC5D0 \uAFF0\uC5B4 \uCD08\uCF5C\uB9BF\uC774\uB098 \uC2DC\uB7FD\uC744 \uC785\uD788\uACE0, \uC2DD\uD798\uB300\uC5D0\uC11C \uAD73\uB294 \uD0C0\uC774\uBC0D\uC744 \uBD10\uC694",id:"Tusuk buah, lapisi cokelat atau sirup, lalu tentukan saat mengeras di rak pendingin"},\u7CD6\u8863\u51FA\u6C57\u4E86:{"zh-Hans":"\u7CD6\u8863\u51FA\u6C57\u4E86",en:"The coating started sweating",ja:"\u98F4\u306B\u6C57\u3092\u304B\u3044\u305F",ko:"\uCF54\uD305\uC774 \uB540\uC744 \uD758\uB838\uC5B4\uC694",id:"Lapisannya berkeringat"},"\u2728 \u5B8C\u7F8E\uFF01":{"zh-Hans":"\u2728 \u5B8C\u7F8E\uFF01",en:"\u2728 Perfect!",ja:"\u2728 \u30D1\u30FC\u30D5\u30A7\u30AF\u30C8\uFF01",ko:"\u2728 \uC644\uBCBD!",id:"\u2728 Sempurna!"},"\u{1F44D} \u4E0D\u932F\uFF01":{"zh-Hans":"\u{1F44D} \u4E0D\u9519\uFF01",en:"\u{1F44D} Nice!",ja:"\u{1F44D} \u3044\u3044\u306D\uFF01",ko:"\u{1F44D} \uC88B\uC544\uC694!",id:"\u{1F44D} Bagus!"},"\u{1F605} \u6709\u9EDE\u5931\u6557\u2026":{"zh-Hans":"\u{1F605} \u6709\u70B9\u5931\u8D25\u2026",en:"\u{1F605} A bit off\u2026",ja:"\u{1F605} \u3061\u3087\u3063\u3068\u5931\u6557\u2026",ko:"\u{1F605} \uC870\uAE08 \uC2E4\uD328\u2026",id:"\u{1F605} Agak gagal\u2026"},"\u934B\u5E95\u90FD\u8981\u7126\u4E86\uFF01\u5FEB\u652A\u62CC":{"zh-Hans":"\u9505\u5E95\u90FD\u8981\u7126\u4E86\uFF01\u5FEB\u6405\u62CC",en:"The bottom's about to burn! Stir!",ja:"\u5E95\u304C\u7126\u3052\u305D\u3046\uFF01\u65E9\u304F\u6DF7\u305C\u3066",ko:"\uBC14\uB2E5\uC774 \uD0C0\uACA0\uC5B4\uC694! \uC5B4\uC11C \uC800\uC5B4\uC694",id:"Dasar panci hampir gosong! Cepat aduk"},"\u592A\u71D9\u4E86\uFF01\u5FEB\u653E\u958B":{"zh-Hans":"\u592A\u70EB\u4E86\uFF01\u5FEB\u653E\u5F00",en:"Too hot! Let go!",ja:"\u71B1\u3059\u304E\u308B\uFF01\u96E2\u3057\u3066",ko:"\uB108\uBB34 \uB728\uAC70\uC6CC\uC694! \uC5B4\uC11C \uB193\uC544\uC694",id:"Terlalu panas! Lepaskan"},"\u71D2\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E":{"zh-Hans":"\u70E7\u7126\u4E86\uFF0C\u4E22\u6389\uFF5E",en:"Burnt. Throw it away~",ja:"\u7126\u3052\u305F\u3001\u6368\u3066\u3088\u3046\uFF5E",ko:"\uD0D4\uC5B4\uC694. \uBC84\uB824\uC694~",id:"Gosong. Buang saja~"},"\u7FFB\u9762\uFF01":{"zh-Hans":"\u7FFB\u9762\uFF01",en:"Flip!",ja:"\u88CF\u8FD4\u3057\uFF01",ko:"\uB4A4\uC9D1\uC5B4\uC694!",id:"Balik!"},"\u9084\u6C92\u597D\uFF0C\u518D\u7B49\u4E00\u4E0B":{"zh-Hans":"\u8FD8\u6CA1\u597D\uFF0C\u518D\u7B49\u4E00\u4E0B",en:"Not ready yet, wait a bit",ja:"\u307E\u3060\u3060\u3088\u3001\u3082\u3046\u5C11\u3057\u5F85\u3063\u3066",ko:"\uC544\uC9C1\uC774\uC5D0\uC694. \uC870\uAE08\uB9CC \uAE30\uB2E4\uB824\uC694",id:"Belum matang, tunggu sebentar"},"\u76DB\u76E4\u4E0A\u5DF2\u7D93\u6709\u5225\u7684\u6771\u897F\u4E86\uFF0C\u5148\u8655\u7406\u5B83":{"zh-Hans":"\u76DB\u76D8\u4E0A\u5DF2\u7ECF\u6709\u522B\u7684\u4E1C\u897F\u4E86\uFF0C\u5148\u5904\u7406\u5B83",en:"There's already something on the plate. Deal with that first",ja:"\u304A\u76BF\u306B\u3082\u3046\u5225\u306E\u3082\u306E\u304C\u3042\u308A\u307E\u3059\u3002\u5148\u306B\u7247\u4ED8\u3051\u3088\u3046",ko:"\uC811\uC2DC\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC694. \uBA3C\uC800 \uCC98\uB9AC\uD574\uC694",id:"Sudah ada yang lain di piring. Urus itu dulu"},"\u597D\u4E86\uFF01":{"zh-Hans":"\u597D\u4E86\uFF01",en:"Done!",ja:"\u3067\u304D\u305F\uFF01",ko:"\uB2E4 \uB410\uC5B4\uC694!",id:"Selesai!"},"\u71D2\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u70E7\u7126\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"Burnt! Tap it to throw it away",ja:"\u7126\u3052\u305F\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uD0D4\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Gosong! Ketuk untuk membuangnya"},\u7C73\u7C89\u7CF0:{"zh-Hans":"\u7C73\u7C89\u56E2",en:"Rice Dough",ja:"\u7C73\u7C89\u306E\u751F\u5730",ko:"\uC300\uAC00\uB8E8 \uBC18\uC8FD",id:"Adonan Tepung Beras"},\u5C0F\u9EA5\u9EB5\u5718:{"zh-Hans":"\u5C0F\u9EA6\u9762\u56E2",en:"Wheat Dough",ja:"\u5C0F\u9EA6\u7C89\u306E\u751F\u5730",ko:"\uBC00\uAC00\uB8E8 \uBC18\uC8FD",id:"Adonan Terigu"},\u67CF\u8449:{"zh-Hans":"\u67CF\u53F6",en:"Oak Leaf",ja:"\u67CF\u306E\u8449",ko:"\uB5A1\uAC08\uB098\uBB34 \uC78E",id:"Daun Ek"},\u6817\u5B50:{"zh-Hans":"\u6817\u5B50",en:"Chestnut",ja:"\u6817",ko:"\uBC24",id:"Kastanye"},\u4F5C\u696D\u53F0:{"zh-Hans":"\u4F5C\u4E1A\u53F0",en:"Prep Table",ja:"\u4F5C\u696D\u53F0",ko:"\uC791\uC5C5\uB300",id:"Meja Kerja"},"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E1F\u6389":{"zh-Hans":"\u4F5C\u4E1A\u53F0\u4E0A\u5DF2\u7ECF\u6709\u4E1C\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E22\u6389",en:"The table already has something. Finish it or throw it away",ja:"\u4F5C\u696D\u53F0\u306B\u3082\u3046\u4F55\u304B\u3042\u308A\u307E\u3059\u3002\u5148\u306B\u4ED5\u4E0A\u3052\u308B\u304B\u6368\u3066\u3088\u3046",ko:"\uC791\uC5C5\uB300\uC5D0 \uC774\uBBF8 \uBB54\uAC00 \uC788\uC5B4\uC694. \uBA3C\uC800 \uB05D\uB0B4\uAC70\uB098 \uBC84\uB824\uC694",id:"Meja sudah terisi. Selesaikan atau buang dulu"},"\u62B9\u8336\u7C89\u8981\u5728\u63C9\u9EB5\u4E4B\u524D\uFF0C\u52A0\u9032\u5C0F\u9EA5\u9EB5\u5718":{"zh-Hans":"\u62B9\u8336\u7C89\u8981\u5728\u63C9\u9762\u4E4B\u524D\uFF0C\u52A0\u8FDB\u5C0F\u9EA6\u9762\u56E2",en:"Add the matcha powder to the wheat dough before kneading",ja:"\u62B9\u8336\u306F\u3053\u306D\u308B\u524D\u306B\u5C0F\u9EA6\u7C89\u306E\u751F\u5730\u3078\u5165\u308C\u3088\u3046",ko:"\uB9D0\uCC28 \uAC00\uB8E8\uB294 \uBC18\uC8FD\uC744 \uCE58\uB300\uAE30 \uC804\uC5D0 \uBC00\uAC00\uB8E8 \uBC18\uC8FD\uC5D0 \uB123\uC5B4\uC694",id:"Tambahkan bubuk matcha ke adonan terigu sebelum diuleni"},\u62B9\u8336\u7C89\u62CC\u9032\u9EB5\u5718:{"zh-Hans":"\u62B9\u8336\u7C89\u62CC\u8FDB\u9762\u56E2",en:"Matcha mixed into the dough",ja:"\u62B9\u8336\u3092\u751F\u5730\u306B\u6DF7\u305C\u305F",ko:"\uB9D0\uCC28 \uAC00\uB8E8\uB97C \uBC18\uC8FD\uC5D0 \uC11E\uC5C8\uC5B4\uC694",id:"Matcha dicampur ke adonan"},"\u9EB5\u5718\u5148\u63C9\u597D\uFF08\u9EDE\u4F5C\u696D\u53F0 3 \u4E0B\uFF09":{"zh-Hans":"\u9762\u56E2\u5148\u63C9\u597D\uFF08\u70B9\u4F5C\u4E1A\u53F0 3 \u4E0B\uFF09",en:"Knead the dough first (tap the prep table 3 times)",ja:"\u5148\u306B\u751F\u5730\u3092\u3053\u306D\u3088\u3046\uFF08\u4F5C\u696D\u53F0\u30923\u56DE\u30BF\u30C3\u30D7\uFF09",ko:"\uBA3C\uC800 \uBC18\uC8FD\uC744 \uCE58\uB300\uC694 (\uC791\uC5C5\uB300\uB97C 3\uBC88 \uB20C\uB7EC\uC694)",id:"Uleni adonan dulu (ketuk meja kerja 3 kali)"},\u7D05\u8C46\u9921\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u7EA2\u8C46\u9985\u5DF2\u7ECF\u653E\u4E86",en:"Red bean is already in",ja:"\u3042\u3093\u3053\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uD325\uC18C\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Pasta kacang merah sudah dimasukkan"},\u5148\u653E\u7C73\u7C89\u7CF0\u6216\u5C0F\u9EA5\u9EB5\u5718:{"zh-Hans":"\u5148\u653E\u7C73\u7C89\u56E2\u6216\u5C0F\u9EA6\u9762\u56E2",en:"Start with rice dough or wheat dough",ja:"\u307E\u305A\u7C73\u7C89\u304B\u5C0F\u9EA6\u7C89\u306E\u751F\u5730\u3092\u7F6E\u3053\u3046",ko:"\uBA3C\uC800 \uC300\uAC00\uB8E8\uB098 \uBC00\uAC00\uB8E8 \uBC18\uC8FD\uC744 \uB193\uC544\uC694",id:"Mulai dengan adonan tepung beras atau terigu"},"\u6298\u8D77\u4F86\uFF01":{"zh-Hans":"\u6298\u8D77\u6765\uFF01",en:"Fold!",ja:"\u6298\u3063\u3066\uFF01",ko:"\uC811\uC5B4\uC694!",id:"Lipat!"},"\u63C9\uFF01":{"zh-Hans":"\u63C9\uFF01",en:"Knead!",ja:"\u3053\u306D\u308B\uFF01",ko:"\uCE58\uB300\uC694!",id:"Uleni!"},"\u518D\u63C9\uFF01":{"zh-Hans":"\u518D\u63C9\uFF01",en:"Knead more!",ja:"\u3082\u3063\u3068\u3053\u306D\u308B\uFF01",ko:"\uB354 \uCE58\uB300\uC694!",id:"Uleni lagi!"},"\u63C9\u597D\u4E86\uFF01":{"zh-Hans":"\u63C9\u597D\u4E86\uFF01",en:"Kneaded!",ja:"\u3053\u306D\u7D42\u308F\u308A\uFF01",ko:"\uB2E4 \uCE58\uB314\uC5B4\uC694!",id:"Selesai diuleni!"},\u5148\u653E\u7D05\u8C46\u9921:{"zh-Hans":"\u5148\u653E\u7EA2\u8C46\u9985",en:"Add red bean first",ja:"\u5148\u306B\u3042\u3093\u3053\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uD325\uC18C\uB97C \uB123\uC5B4\uC694",id:"Tambahkan pasta kacang merah dulu"},\u63A5\u8457\u9EDE\u67CF\u8449\u5305\u8D77\u4F86:{"zh-Hans":"\u63A5\u7740\u70B9\u67CF\u53F6\u5305\u8D77\u6765",en:"Next tap the oak leaf to wrap it",ja:"\u6B21\u306B\u67CF\u306E\u8449\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5305\u3082\u3046",ko:"\uB2E4\uC74C\uC740 \uB5A1\uAC08\uB098\uBB34 \uC78E\uC744 \uB20C\uB7EC \uC2F8\uC694",id:"Lalu ketuk daun ek untuk membungkus"},"\u9EB5\u5718\u63C9\u597D\u4E86\uFF0C\u653E\u7D05\u8C46\u9921\uFF08\u9084\u53EF\u4EE5\u52A0\u6817\u5B50\uFF09":{"zh-Hans":"\u9762\u56E2\u63C9\u597D\u4E86\uFF0C\u653E\u7EA2\u8C46\u9985\uFF08\u8FD8\u53EF\u4EE5\u52A0\u6817\u5B50\uFF09",en:"Dough is ready. Add red bean (and a chestnut if you like)",ja:"\u751F\u5730\u304C\u3067\u304D\u305F\u3088\u3001\u3042\u3093\u3053\u3092\u5165\u308C\u3088\u3046\uFF08\u6817\u3082\u5165\u308C\u3089\u308C\u308B\u3088\uFF09",ko:"\uBC18\uC8FD\uC774 \uB2E4 \uB410\uC5B4\uC694. \uD325\uC18C\uB97C \uB123\uC5B4\uC694 (\uBC24\uB3C4 \uB123\uC744 \uC218 \uC788\uC5B4\uC694)",id:"Adonan siap. Tambahkan pasta kacang merah (boleh tambah kastanye)"},\u5305\u4E0A\u67CF\u8449:{"zh-Hans":"\u5305\u4E0A\u67CF\u53F6",en:"Wrapped in oak leaf",ja:"\u67CF\u306E\u8449\u3067\u5305\u3093\u3060",ko:"\uB5A1\uAC08\uB098\uBB34 \uC78E\uC73C\uB85C \uC30C\uC5B4\uC694",id:"Dibungkus daun ek"},"\u5148\u653E\u7D05\u8C46\u9921\u3001\u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86":{"zh-Hans":"\u5148\u653E\u7EA2\u8C46\u9985\u3001\u70B9\u4F5C\u4E1A\u53F0\u6298\u8D77\u6765",en:"Add red bean, then tap the prep table to fold",ja:"\u3042\u3093\u3053\u3092\u5165\u308C\u3066\u3001\u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6298\u308D\u3046",ko:"\uD325\uC18C\uB97C \uB123\uACE0 \uC791\uC5C5\uB300\uB97C \uB20C\uB7EC \uC811\uC5B4\uC694",id:"Tambah pasta kacang merah, lalu ketuk meja kerja untuk melipat"},\u67CF\u8449\u662F\u5305\u67CF\u9905\u7528\u7684:{"zh-Hans":"\u67CF\u53F6\u662F\u5305\u67CF\u997C\u7528\u7684",en:"The oak leaf is for kashiwa mochi",ja:"\u67CF\u306E\u8449\u306F\u67CF\u9905\u7528\u3067\u3059",ko:"\uB5A1\uAC08\uB098\uBB34 \uC78E\uC740 \uAC00\uC2DC\uC640\uBAA8\uCE58\uC6A9\uC774\uC5D0\uC694",id:"Daun ek untuk kashiwa mochi"},\u8336\u9945\u982D\u4E0D\u52A0\u6817\u5B50:{"zh-Hans":"\u8336\u9992\u5934\u4E0D\u52A0\u6817\u5B50",en:"Tea manju takes no chestnut",ja:"\u8336\u9945\u982D\u306B\u306F\u6817\u3092\u5165\u308C\u307E\u305B\u3093",ko:"\uCC28\uB9CC\uC8FC\uC5D0\uB294 \uBC24\uC744 \uB123\uC9C0 \uC54A\uC544\uC694",id:"Manju teh tidak pakai kastanye"},"\u5148\u628A\u9EB5\u5718\u63C9\u597D\u3001\u5305\u7D05\u8C46\u9921":{"zh-Hans":"\u5148\u628A\u9762\u56E2\u63C9\u597D\u3001\u5305\u7EA2\u8C46\u9985",en:"Knead the dough and wrap the red bean first",ja:"\u5148\u306B\u751F\u5730\u3092\u3053\u306D\u3066\u3042\u3093\u3053\u3092\u5305\u3082\u3046",ko:"\uBA3C\uC800 \uBC18\uC8FD\uC744 \uCE58\uB300\uACE0 \uD325\uC18C\uB97C \uC2F8\uC694",id:"Uleni adonan dan bungkus pasta kacang merah dulu"},\u84B8\u7C60\u6EFF\u4E86:{"zh-Hans":"\u84B8\u7B3C\u6EE1\u4E86",en:"The steamers are full",ja:"\u84B8\u7C60\u304C\u3044\u3063\u3071\u3044\u3067\u3059",ko:"\uCC1C\uD1B5\uC774 \uAC00\uB4DD \uCC3C\uC5B4\uC694",id:"Kukusan penuh"},"\u9084\u5728\u84B8\uFF0C\u7B49\u5B83\u8B8A\u5F97\u900F\u4EAE":{"zh-Hans":"\u8FD8\u5728\u84B8\uFF0C\u7B49\u5B83\u53D8\u5F97\u900F\u4EAE",en:"Still steaming. Wait until it turns translucent",ja:"\u307E\u3060\u84B8\u3057\u3066\u3044\u308B\u9014\u4E2D\u3001\u900F\u304D\u901A\u308B\u307E\u3067\u5F85\u3068\u3046",ko:"\uC544\uC9C1 \uCC0C\uB294 \uC911\uC774\uC5D0\uC694. \uD22C\uBA85\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824\uC694",id:"Masih dikukus. Tunggu sampai tembus pandang"},"\u84B8\u904E\u982D\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u84B8\u8FC7\u5934\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"Over-steamed! Tap it to throw it away",ja:"\u84B8\u3057\u3059\u304E\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uB108\uBB34 \uCA98\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Terlalu lama! Ketuk untuk membuangnya"},"\u84B8\u597D\u4E86\uFF01":{"zh-Hans":"\u84B8\u597D\u4E86\uFF01",en:"Steamed!",ja:"\u84B8\u3057\u4E0A\u304C\u308A\uFF01",ko:"\uB2E4 \uCA98\uC5B4\uC694!",id:"Sudah matang!"},"\u{1F321}\uFE0F \u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF0C\u628A\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D":{"zh-Hans":"\u{1F321}\uFE0F \u63A7\u5236\u84B8\u7B3C\u7684\u706B\u5019\uFF0C\u628A\u6E29\u5EA6\u7EF4\u6301\u5728\u7EFF\u8272\u8303\u56F4",en:"\u{1F321}\uFE0F Control the steamer heat and keep the temperature in the green zone",ja:"\u{1F321}\uFE0F \u84B8\u7C60\u306E\u706B\u52A0\u6E1B\u3092\u8ABF\u6574\u3057\u3066\u3001\u6E29\u5EA6\u3092\u7DD1\u306E\u7BC4\u56F2\u306B\u4FDD\u3068\u3046",ko:"\u{1F321}\uFE0F \uCC1C\uD1B5 \uBD88\uC744 \uC870\uC808\uD574 \uC628\uB3C4\uB97C \uCD08\uB85D \uBC94\uC704\uB85C \uC720\uC9C0\uD574\uC694",id:"\u{1F321}\uFE0F Atur api kukusan dan jaga suhu di zona hijau"},\u8336\u9945\u982D:{"zh-Hans":"\u8336\u9992\u5934",en:"Tea Manju",ja:"\u8336\u9945\u982D",ko:"\uCC28\uB9CC\uC8FC",id:"Manju Teh"},\u6817\u5B50\u9945\u982D:{"zh-Hans":"\u6817\u5B50\u9992\u5934",en:"Chestnut Manju",ja:"\u6817\u9945\u982D",ko:"\uBC24\uB9CC\uC8FC",id:"Manju Kastanye"},\u5148\u628A\u6771\u897F\u6E96\u5099\u597D\u518D\u653E\u84B8\u7C60:{"zh-Hans":"\u5148\u628A\u4E1C\u897F\u51C6\u5907\u597D\u518D\u653E\u84B8\u7B3C",en:"Prepare it first, then put it in the steamer",ja:"\u5148\u306B\u6E96\u5099\u3057\u3066\u304B\u3089\u84B8\u7C60\u306B\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uC900\uBE44\uD55C \uB4A4 \uCC1C\uD1B5\uC5D0 \uB123\uC5B4\uC694",id:"Siapkan dulu, baru masukkan ke kukusan"},\u4E1F\u6389\u4E86:{"zh-Hans":"\u4E22\u6389\u4E86",en:"Thrown away",ja:"\u6368\u3066\u305F",ko:"\uBC84\uB838\uC5B4\uC694",id:"Dibuang"},\u9285\u947C\u71D2\u9EB5\u7CCA:{"zh-Hans":"\u94DC\u9523\u70E7\u9762\u7CCA",en:"Dorayaki Batter",ja:"\u3069\u3089\u713C\u304D\u306E\u751F\u5730",ko:"\uB3C4\uB77C\uC57C\uD0A4 \uBC18\uC8FD",id:"Adonan Dorayaki"},\u6700\u4E2D\u76AE:{"zh-Hans":"\u6700\u4E2D\u76AE",en:"Monaka Wafer",ja:"\u6700\u4E2D\u306E\u76AE",ko:"\uBAA8\uB098\uCE74 \uAECD\uC9C8",id:"Kulit Monaka"},\u9BDB\u9B5A\u71D2\u9EB5\u7CCA:{"zh-Hans":"\u9CB7\u9C7C\u70E7\u9762\u7CCA",en:"Taiyaki Batter",ja:"\u305F\u3044\u713C\u304D\u306E\u751F\u5730",ko:"\uBD95\uC5B4\uBE75 \uBC18\uC8FD",id:"Adonan Taiyaki"},\u9BDB\u9B5A\u71D2\u9921:{"zh-Hans":"\u9CB7\u9C7C\u70E7\u9985",en:"Taiyaki Filling",ja:"\u305F\u3044\u713C\u304D\u306E\u9921",ko:"\uBD95\uC5B4\uBE75 \uC18C",id:"Isian Taiyaki"},\u76DB\u76E4:{"zh-Hans":"\u76DB\u76D8",en:"Plate",ja:"\u76DB\u308A\u76BF",ko:"\uB2F4\uB294 \uC811\uC2DC",id:"Piring Saji"},\u9285\u677F:{"zh-Hans":"\u94DC\u677F",en:"Griddle",ja:"\u9285\u677F",ko:"\uAD6C\uB9AC \uCCA0\uD310",id:"Plat Tembaga"},\u70E4\u76AE\u53F0:{"zh-Hans":"\u70E4\u76AE\u53F0",en:"Wafer Toaster",ja:"\u76AE\u713C\u304D\u53F0",ko:"\uAECD\uC9C8 \uAD7D\uB294 \uB300",id:"Pemanggang Kulit"},\u9BDB\u9B5A\u6A21:{"zh-Hans":"\u9CB7\u9C7C\u6A21",en:"Fish Mold",ja:"\u305F\u3044\u713C\u304D\u578B",ko:"\uBD95\uC5B4\uBE75 \uD2C0",id:"Cetakan Ikan"},\u4ECA\u5DDD\u6A21:{"zh-Hans":"\u4ECA\u5DDD\u6A21",en:"Round Mold",ja:"\u4ECA\u5DDD\u578B",ko:"\uC774\uB9C8\uAC00\uC640 \uD2C0",id:"Cetakan Bulat"},"\u9285\u677F\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86":{"zh-Hans":"\u94DC\u677F\u4E0A\u6EE1\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u6765",en:"The griddle is full. Take off what's done first",ja:"\u9285\u677F\u304C\u3044\u3063\u3071\u3044\u3067\u3059\u3002\u713C\u3051\u305F\u3082\u306E\u3092\u5148\u306B\u53D6\u308D\u3046",ko:"\uCCA0\uD310\uC774 \uAC00\uB4DD \uCC3C\uC5B4\uC694. \uB2E4 \uAD6C\uC6CC\uC9C4 \uAC83\uBD80\uD130 \uAEBC\uB0B4\uC694",id:"Plat penuh. Angkat yang sudah matang dulu"},"\u9084\u5728\u70E4\uFF0C\u770B\u5230\u5192\u6CE1\u5C31\u7FFB\u9762":{"zh-Hans":"\u8FD8\u5728\u70E4\uFF0C\u770B\u5230\u5192\u6CE1\u5C31\u7FFB\u9762",en:"Still cooking. Flip when you see bubbles",ja:"\u307E\u3060\u713C\u3044\u3066\u3044\u308B\u9014\u4E2D\u3001\u6CE1\u304C\u51FA\u305F\u3089\u8FD4\u305D\u3046",ko:"\uC544\uC9C1 \uAD7D\uB294 \uC911\uC774\uC5D0\uC694. \uAC70\uD488\uC774 \uBCF4\uC774\uBA74 \uB4A4\uC9D1\uC5B4\uC694",id:"Masih dipanggang. Balik saat terlihat gelembung"},"\u9B06\u9905\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u677E\u997C\u70E4\u7126\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"The pancake burnt! Tap it to throw it away",ja:"\u30D1\u30F3\u30B1\u30FC\u30AD\u304C\u7126\u3052\u305F\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uD32C\uCF00\uC774\uD06C\uAC00 \uD0D4\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Pancake gosong! Ketuk untuk membuangnya"},"\u70E4\u597D\u4E86\uFF01":{"zh-Hans":"\u70E4\u597D\u4E86\uFF01",en:"Ready!",ja:"\u713C\u3051\u305F\uFF01",ko:"\uB2E4 \uAD6C\uC6CC\uC84C\uC5B4\uC694!",id:"Matang!"},"\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u9B06\u9905\u5148\u653E\u4E00\u65C1":{"zh-Hans":"\u76DB\u76D8\u4E0A\u6709\u522B\u7684\u4E1C\u897F\uFF0C\u677E\u997C\u5148\u653E\u4E00\u65C1",en:"The plate has something else. Set the pancake aside",ja:"\u304A\u76BF\u306B\u5225\u306E\u3082\u306E\u304C\u3042\u308B\u306E\u3067\u3001\u30D1\u30F3\u30B1\u30FC\u30AD\u306F\u8107\u3078",ko:"\uC811\uC2DC\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC11C \uD32C\uCF00\uC774\uD06C\uB294 \uC606\uC5D0 \uB46C\uC694",id:"Piring terisi yang lain, pancake disisihkan dulu"},\u653E\u4E0A\u76DB\u76E4:{"zh-Hans":"\u653E\u4E0A\u76DB\u76D8",en:"Placed on the plate",ja:"\u304A\u76BF\u306B\u306E\u305B\u305F",ko:"\uC811\uC2DC\uC5D0 \uC62C\uB838\uC5B4\uC694",id:"Ditaruh di piring"},\u70E4\u76AE\u53F0\u6EFF\u4E86:{"zh-Hans":"\u70E4\u76AE\u53F0\u6EE1\u4E86",en:"The wafer toaster is full",ja:"\u76AE\u713C\u304D\u53F0\u304C\u3044\u3063\u3071\u3044\u3067\u3059",ko:"\uAECD\uC9C8 \uAD7D\uB294 \uB300\uAC00 \uAC00\uB4DD \uCC3C\uC5B4\uC694",id:"Pemanggang kulit penuh"},\u76AE\u9084\u6C92\u70E4\u8106:{"zh-Hans":"\u76AE\u8FD8\u6CA1\u70E4\u8106",en:"The wafer isn't crisp yet",ja:"\u76AE\u304C\u307E\u3060\u30B5\u30AF\u30B5\u30AF\u3058\u3083\u306A\u3044\u3088",ko:"\uAECD\uC9C8\uC774 \uC544\uC9C1 \uBC14\uC0AD\uD558\uC9C0 \uC54A\uC544\uC694",id:"Kulitnya belum renyah"},"\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389":{"zh-Hans":"\u70E4\u7126\u4E86\uFF01\u70B9\u5B83\u4E22\u6389",en:"Burnt! Tap it to throw it away",ja:"\u7126\u3052\u305F\uFF01\u30BF\u30C3\u30D7\u3057\u3066\u6368\u3066\u3088\u3046",ko:"\uD0D4\uC5B4\uC694! \uB20C\uB7EC\uC11C \uBC84\uB824\uC694",id:"Gosong! Ketuk untuk membuangnya"},"\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u5148\u653E\u4E00\u65C1":{"zh-Hans":"\u76DB\u76D8\u4E0A\u6709\u522B\u7684\u4E1C\u897F\uFF0C\u5148\u653E\u4E00\u65C1",en:"The plate has something else. Set it aside",ja:"\u304A\u76BF\u306B\u5225\u306E\u3082\u306E\u304C\u3042\u308B\u306E\u3067\u3001\u8107\u3078\u7F6E\u3053\u3046",ko:"\uC811\uC2DC\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC11C \uC606\uC5D0 \uB46C\uC694",id:"Piring terisi yang lain, sisihkan dulu"},\u9921\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u9985\u5DF2\u7ECF\u653E\u4E86",en:"The filling is already in",ja:"\u9921\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uC18C\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Isian sudah dimasukkan"},\u5148\u70E4\u597D\u9B06\u9905\u6216\u6700\u4E2D\u76AE\u653E\u4E0A\u76DB\u76E4:{"zh-Hans":"\u5148\u70E4\u597D\u677E\u997C\u6216\u6700\u4E2D\u76AE\u653E\u4E0A\u76DB\u76D8",en:"Bake a pancake or wafer and put it on the plate first",ja:"\u5148\u306B\u30D1\u30F3\u30B1\u30FC\u30AD\u304B\u6700\u4E2D\u306E\u76AE\u3092\u713C\u3044\u3066\u304A\u76BF\u306B\u306E\u305B\u3088\u3046",ko:"\uBA3C\uC800 \uD32C\uCF00\uC774\uD06C\uB098 \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD6C\uC6CC \uC811\uC2DC\uC5D0 \uC62C\uB824\uC694",id:"Panggang pancake atau kulit monaka dan taruh di piring dulu"},\u586B\u4E0A\u7D05\u8C46\u9921:{"zh-Hans":"\u586B\u4E0A\u7EA2\u8C46\u9985",en:"Filled with red bean",ja:"\u3042\u3093\u3053\u3092\u8A70\u3081\u305F",ko:"\uD325\uC18C\uB97C \uCC44\uC6E0\uC5B4\uC694",id:"Diisi pasta kacang merah"},"\u76DB\u76E4\u662F\u7A7A\u7684\uFF1A\u5148\u70E4\u9B06\u9905\u6216\u6700\u4E2D\u76AE":{"zh-Hans":"\u76DB\u76D8\u662F\u7A7A\u7684\uFF1A\u5148\u70E4\u677E\u997C\u6216\u6700\u4E2D\u76AE",en:"The plate is empty. Bake a pancake or wafer first",ja:"\u304A\u76BF\u304C\u7A7A\u3067\u3059\u3002\u5148\u306B\u30D1\u30F3\u30B1\u30FC\u30AD\u304B\u6700\u4E2D\u306E\u76AE\u3092\u713C\u3053\u3046",ko:"\uC811\uC2DC\uAC00 \uBE44\uC5C8\uC5B4\uC694. \uBA3C\uC800 \uD32C\uCF00\uC774\uD06C\uB098 \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD6C\uC6CC\uC694",id:"Piring kosong. Panggang pancake atau kulit monaka dulu"},"\u9084\u6C92\u586B\u9921\uFF0C\u9EDE\u7D05\u8C46\u9921":{"zh-Hans":"\u8FD8\u6CA1\u586B\u9985\uFF0C\u70B9\u7EA2\u8C46\u9985",en:"No filling yet. Tap the red bean",ja:"\u307E\u3060\u9921\u304C\u5165\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u3042\u3093\u3053\u3092\u30BF\u30C3\u30D7",ko:"\uC544\uC9C1 \uC18C\uAC00 \uC5C6\uC5B4\uC694. \uD325\uC18C\uB97C \uB20C\uB7EC\uC694",id:"Belum ada isian. Ketuk pasta kacang merah"},"\u9285\u947C\u71D2\u8981\u5169\u7247\u9B06\u9905\uFF0C\u518D\u70E4\u4E00\u7247":{"zh-Hans":"\u94DC\u9523\u70E7\u8981\u4E24\u7247\u677E\u997C\uFF0C\u518D\u70E4\u4E00\u7247",en:"Dorayaki needs two pancakes. Bake one more",ja:"\u3069\u3089\u713C\u304D\u306B\u306F\u30D1\u30F3\u30B1\u30FC\u30AD\u304C2\u679A\u5FC5\u8981\u3067\u3059\u3002\u3082\u30461\u679A\u713C\u3053\u3046",ko:"\uB3C4\uB77C\uC57C\uD0A4\uB294 \uD32C\uCF00\uC774\uD06C\uAC00 \uB450 \uC7A5 \uD544\uC694\uD574\uC694. \uD55C \uC7A5 \uB354 \uAD6C\uC6CC\uC694",id:"Dorayaki butuh dua pancake. Panggang satu lagi"},"\u70E4\u6A21\u90FD\u6EFF\u4E86\uFF0C\u6216\u5148\u586B\u9921":{"zh-Hans":"\u70E4\u6A21\u90FD\u6EE1\u4E86\uFF0C\u6216\u5148\u586B\u9985",en:"The molds are full, or fill one first",ja:"\u578B\u304C\u3044\u3063\u3071\u3044\u3067\u3059\u3002\u5148\u306B\u9921\u3092\u5165\u308C\u3088\u3046",ko:"\uD2C0\uC774 \uAC00\uB4DD \uCC3C\uAC70\uB098 \uC18C\uB97C \uBA3C\uC800 \uB123\uC5B4\uC57C \uD574\uC694",id:"Cetakan penuh, atau isi dulu"},\u5148\u5728\u70E4\u6A21\u88E1\u5012\u4E00\u5C64\u9EB5\u7CCA:{"zh-Hans":"\u5148\u5728\u70E4\u6A21\u91CC\u5012\u4E00\u5C42\u9762\u7CCA",en:"Pour a layer of batter into a mold first",ja:"\u5148\u306B\u578B\u3078\u751F\u5730\u3092\u4E00\u5C64\u6D41\u305D\u3046",ko:"\uBA3C\uC800 \uD2C0\uC5D0 \uBC18\uC8FD\uC744 \uD55C \uACB9 \uBD80\uC5B4\uC694",id:"Tuang selapis adonan ke cetakan dulu"},"\u9084\u6C92\u70E4\u719F\uFF0C\u7B49\u7FFB\u9762\u7684\u6642\u6A5F":{"zh-Hans":"\u8FD8\u6CA1\u70E4\u719F\uFF0C\u7B49\u7FFB\u9762\u7684\u65F6\u673A",en:"Not cooked yet. Wait for the flip timing",ja:"\u307E\u3060\u713C\u3051\u3066\u3044\u307E\u305B\u3093\u3002\u8FD4\u3059\u30BF\u30A4\u30DF\u30F3\u30B0\u3092\u5F85\u3068\u3046",ko:"\uC544\uC9C1 \uB35C \uC775\uC5C8\uC5B4\uC694. \uB4A4\uC9D1\uC744 \uD0C0\uC774\uBC0D\uC744 \uAE30\uB2E4\uB824\uC694",id:"Belum matang. Tunggu waktu membalik"},\u4ECA\u5DDD\u71D2:{"zh-Hans":"\u4ECA\u5DDD\u70E7",en:"Imagawayaki",ja:"\u4ECA\u5DDD\u713C",ko:"\uC774\uB9C8\uAC00\uC640\uC57C\uD0A4",id:"Imagawayaki"},"\u9078\u4E86\u4ECA\u5DDD\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA":{"zh-Hans":"\u9009\u4E86\u4ECA\u5DDD\u6A21\uFF0C\u63A5\u7740\u70B9\u9762\u7CCA",en:"Round mold selected. Now tap the batter",ja:"\u4ECA\u5DDD\u578B\u3092\u9078\u3073\u307E\u3057\u305F\u3002\u6B21\u306B\u751F\u5730\u3092\u30BF\u30C3\u30D7",ko:"\uC774\uB9C8\uAC00\uC640 \uD2C0\uC744 \uACE8\uB790\uC5B4\uC694. \uC774\uC5B4\uC11C \uBC18\uC8FD\uC744 \uB20C\uB7EC\uC694",id:"Cetakan bulat dipilih. Lanjut ketuk adonan"},"\u9078\u4E86\u9BDB\u9B5A\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA":{"zh-Hans":"\u9009\u4E86\u9CB7\u9C7C\u6A21\uFF0C\u63A5\u7740\u70B9\u9762\u7CCA",en:"Fish mold selected. Now tap the batter",ja:"\u305F\u3044\u713C\u304D\u578B\u3092\u9078\u3073\u307E\u3057\u305F\u3002\u6B21\u306B\u751F\u5730\u3092\u30BF\u30C3\u30D7",ko:"\uBD95\uC5B4\uBE75 \uD2C0\uC744 \uACE8\uB790\uC5B4\uC694. \uC774\uC5B4\uC11C \uBC18\uC8FD\uC744 \uB20C\uB7EC\uC694",id:"Cetakan ikan dipilih. Lanjut ketuk adonan"},\u5012\u6389\u4E86:{"zh-Hans":"\u5012\u6389\u4E86",en:"Tipped out",ja:"\u6368\u3066\u307E\u3057\u305F",ko:"\uC3DF\uC544 \uBC84\uB838\uC5B4\uC694",id:"Dibuang"},\u86CB\u7CD5\u9EB5\u7CCA:{"zh-Hans":"\u86CB\u7CD5\u9762\u7CCA",en:"Cake Batter",ja:"\u30AB\u30B9\u30C6\u30E9\u306E\u751F\u5730",ko:"\uCF00\uC774\uD06C \uBC18\uC8FD",id:"Adonan Kue"},\u5E03\u4E01\u6DB2:{"zh-Hans":"\u5E03\u4E01\u6DB2",en:"Pudding Mix",ja:"\u30D7\u30EA\u30F3\u6DB2",ko:"\uD478\uB529 \uC561",id:"Cairan Puding"},\u7126\u7CD6:{"zh-Hans":"\u7126\u7CD6",en:"Caramel",ja:"\u30AB\u30E9\u30E1\u30EB",ko:"\uCE90\uB7EC\uBA5C",id:"Karamel"},\u6AFB\u6843:{"zh-Hans":"\u6A31\u6843",en:"Cherry",ja:"\u3055\u304F\u3089\u3093\u307C",ko:"\uCCB4\uB9AC",id:"Ceri"},\u5200\u5B50:{"zh-Hans":"\u5200\u5B50",en:"Knife",ja:"\u30CA\u30A4\u30D5",ko:"\uCE7C",id:"Pisau"},\u5674\u69CD:{"zh-Hans":"\u55B7\u67AA",en:"Torch",ja:"\u30D0\u30FC\u30CA\u30FC",ko:"\uD1A0\uCE58",id:"Torch"},\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86:{"zh-Hans":"\u4F5C\u4E1A\u53F0\u4E0A\u5DF2\u7ECF\u6709\u4E1C\u897F\u4E86",en:"The table already has something",ja:"\u4F5C\u696D\u53F0\u306B\u3082\u3046\u4F55\u304B\u3042\u308A\u307E\u3059",ko:"\uC791\uC5C5\uB300\uC5D0 \uC774\uBBF8 \uBB54\uAC00 \uC788\uC5B4\uC694",id:"Meja sudah terisi"},\u5012\u9032\u6728\u6846:{"zh-Hans":"\u5012\u8FDB\u6728\u6846",en:"Poured into the wooden frame",ja:"\u6728\u67A0\u306B\u6D41\u3057\u305F",ko:"\uB098\uBB34\uD2C0\uC5D0 \uBD80\uC5C8\uC5B4\uC694",id:"Dituang ke bingkai kayu"},\u5012\u9032\u5E03\u4E01\u676F:{"zh-Hans":"\u5012\u8FDB\u5E03\u4E01\u676F",en:"Poured into the pudding cup",ja:"\u30D7\u30EA\u30F3\u30AB\u30C3\u30D7\u306B\u5165\u308C\u305F",ko:"\uD478\uB529 \uCEF5\uC5D0 \uBD80\uC5C8\uC5B4\uC694",id:"Dituang ke cangkir puding"},\u5148\u5012\u9EB5\u7CCA\u6216\u5E03\u4E01\u6DB2:{"zh-Hans":"\u5148\u5012\u9762\u7CCA\u6216\u5E03\u4E01\u6DB2",en:"Pour batter or pudding mix first",ja:"\u5148\u306B\u751F\u5730\u304B\u30D7\u30EA\u30F3\u6DB2\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uBC18\uC8FD\uC774\uB098 \uD478\uB529 \uC561\uC744 \uBD80\uC5B4\uC694",id:"Tuang adonan atau cairan puding dulu"},\u5DF2\u7D93\u70E4\u904E\u4E86:{"zh-Hans":"\u5DF2\u7ECF\u70E4\u8FC7\u4E86",en:"Already baked",ja:"\u3082\u3046\u713C\u304D\u307E\u3057\u305F",ko:"\uC774\uBBF8 \uAD6C\uC6E0\uC5B4\uC694",id:"Sudah dipanggang"},"\u{1F321}\uFE0F \u70E4\u7BB1\u63A7\u6EAB\uFF1A\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D\uFF0C\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5":{"zh-Hans":"\u{1F321}\uFE0F \u70E4\u7BB1\u63A7\u6E29\uFF1A\u7EF4\u6301\u5728\u7EFF\u8272\u8303\u56F4\uFF0C\u70E4\u51FA\u84EC\u677E\u86CB\u7CD5",en:"\u{1F321}\uFE0F Oven control: stay in the green zone for a fluffy cake",ja:"\u{1F321}\uFE0F \u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u7BA1\u7406\uFF1A\u7DD1\u306E\u7BC4\u56F2\u3092\u4FDD\u3063\u3066\u3075\u308F\u3075\u308F\u306B",ko:"\u{1F321}\uFE0F \uC624\uBE10 \uC628\uB3C4 \uC870\uC808: \uCD08\uB85D \uBC94\uC704\uB97C \uC720\uC9C0\uD574 \uD3ED\uC2E0\uD558\uAC8C \uAD6C\uC6CC\uC694",id:"\u{1F321}\uFE0F Kontrol oven: tetap di zona hijau agar kue empuk"},"\u{1F321}\uFE0F \u9694\u6C34\u52A0\u71B1\uFF1A\u6EAB\u5EA6\u8981\u7A69\uFF0C\u5E03\u4E01\u624D\u4E0D\u6703\u6709\u8702\u7AA9":{"zh-Hans":"\u{1F321}\uFE0F \u9694\u6C34\u52A0\u70ED\uFF1A\u6E29\u5EA6\u8981\u7A33\uFF0C\u5E03\u4E01\u624D\u4E0D\u4F1A\u6709\u8702\u7A9D",en:"\u{1F321}\uFE0F Water bath: keep the heat steady so the pudding has no bubbles",ja:"\u{1F321}\uFE0F \u6E6F\u305B\u3093\uFF1A\u6E29\u5EA6\u3092\u5B89\u5B9A\u3055\u305B\u3066\u3001\u30D7\u30EA\u30F3\u306B\u3059\u304C\u5165\u3089\u306A\u3044\u3088\u3046\u306B",ko:"\u{1F321}\uFE0F \uC911\uD0D5: \uC628\uB3C4\uB97C \uC548\uC815\uC801\uC73C\uB85C \uC720\uC9C0\uD574\uC57C \uD478\uB529\uC5D0 \uAD6C\uBA4D\uC774 \uC548 \uC0DD\uACA8\uC694",id:"\u{1F321}\uFE0F Au bain-marie: jaga suhu stabil agar puding tidak berongga"},"\u70E4\u597D\u4E86\uFF01\u63A5\u8457\u7528\u5200\u5B50\u5207":{"zh-Hans":"\u70E4\u597D\u4E86\uFF01\u63A5\u7740\u7528\u5200\u5B50\u5207",en:"Baked! Now cut it with the knife",ja:"\u713C\u3051\u305F\uFF01\u6B21\u306F\u30CA\u30A4\u30D5\u3067\u5207\u308D\u3046",ko:"\uB2E4 \uAD6C\uC6CC\uC84C\uC5B4\uC694! \uC774\uC5B4\uC11C \uCE7C\uB85C \uC798\uB77C\uC694",id:"Matang! Sekarang potong dengan pisau"},"\u70E4\u597D\u4E86\uFF01\u6DCB\u7126\u7CD6\u518D\u7099\u71D2":{"zh-Hans":"\u70E4\u597D\u4E86\uFF01\u6DCB\u7126\u7CD6\u518D\u7099\u70E7",en:"Baked! Pour caramel, then torch it",ja:"\u713C\u3051\u305F\uFF01\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u3066\u7099\u308D\u3046",ko:"\uB2E4 \uAD6C\uC6CC\uC84C\uC5B4\uC694! \uCE90\uB7EC\uBA5C\uC744 \uBD93\uACE0 \uADF8\uC744\uB824\uC694",id:"Matang! Tuang karamel lalu bakar"},"\u9084\u6C92\u70E4\uFF0C\u5148\u9032\u70E4\u7BB1":{"zh-Hans":"\u8FD8\u6CA1\u70E4\uFF0C\u5148\u8FDB\u70E4\u7BB1",en:"Not baked yet. Into the oven first",ja:"\u307E\u3060\u713C\u3044\u3066\u3044\u307E\u305B\u3093\u3002\u5148\u306B\u30AA\u30FC\u30D6\u30F3\u3078",ko:"\uC544\uC9C1 \uC548 \uAD6C\uC6E0\uC5B4\uC694. \uBA3C\uC800 \uC624\uBE10\uC5D0 \uB123\uC5B4\uC694",id:"Belum dipanggang. Masukkan ke oven dulu"},\u5200\u5B50\u662F\u5207\u5361\u65AF\u7279\u62C9\u7684:{"zh-Hans":"\u5200\u5B50\u662F\u5207\u5361\u65AF\u7279\u62C9\u7684",en:"The knife is for cutting castella",ja:"\u30CA\u30A4\u30D5\u306F\u30AB\u30B9\u30C6\u30E9\u3092\u5207\u308B\u7528\u3067\u3059",ko:"\uCE7C\uC740 \uCE74\uC2A4\uD154\uB77C\uB97C \uC790\uB97C \uB54C \uC368\uC694",id:"Pisau untuk memotong castella"},"\u{1F52A} \u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D\uFF08\u5207 3 \u5200\uFF0C\u5206\u6210 4 \u7247\uFF09":{"zh-Hans":"\u{1F52A} \u5200\u5B50\u626B\u5230\u7B49\u5206\u7EBF\u65F6\u6309\u300C\u5207\uFF01\u300D\uFF08\u5207 3 \u5200\uFF0C\u5206\u6210 4 \u7247\uFF09",en:'\u{1F52A} Press "Cut!" when the knife crosses a division line (3 cuts, 4 slices)',ja:"\u{1F52A} \u30CA\u30A4\u30D5\u304C\u7B49\u5206\u7DDA\u306B\u6765\u305F\u3089\u300C\u5207\u308B\uFF01\u300D\u3092\u62BC\u305D\u3046\uFF083\u56DE\u5207\u3063\u30664\u7B49\u5206\uFF09",ko:"\u{1F52A} \uCE7C\uC774 \uB4F1\uBD84\uC120\uC5D0 \uC624\uBA74 \u300C\uC790\uB974\uAE30!\u300D\uB97C \uB20C\uB7EC\uC694 (3\uBC88 \uC798\uB77C 4\uC870\uAC01)",id:'\u{1F52A} Tekan "Potong!" saat pisau melewati garis pembagi (3 potongan, 4 irisan)'},\u7126\u7CD6\u5DF2\u7D93\u6DCB\u4E86:{"zh-Hans":"\u7126\u7CD6\u5DF2\u7ECF\u6DCB\u4E86",en:"Caramel already poured",ja:"\u30AB\u30E9\u30E1\u30EB\u306F\u3082\u3046\u304B\u3051\u307E\u3057\u305F",ko:"\uCE90\uB7EC\uBA5C\uC740 \uC774\uBBF8 \uBD80\uC5C8\uC5B4\uC694",id:"Karamel sudah dituang"},\u5E03\u4E01\u5148\u70E4\u597D:{"zh-Hans":"\u5E03\u4E01\u5148\u70E4\u597D",en:"Bake the pudding first",ja:"\u5148\u306B\u30D7\u30EA\u30F3\u3092\u713C\u3053\u3046",ko:"\uBA3C\uC800 \uD478\uB529\uC744 \uAD6C\uC6CC\uC694",id:"Panggang puding dulu"},\u7126\u7CD6\u662F\u6DCB\u5E03\u4E01\u7528\u7684:{"zh-Hans":"\u7126\u7CD6\u662F\u6DCB\u5E03\u4E01\u7528\u7684",en:"Caramel is for the pudding",ja:"\u30AB\u30E9\u30E1\u30EB\u306F\u30D7\u30EA\u30F3\u7528\u3067\u3059",ko:"\uCE90\uB7EC\uBA5C\uC740 \uD478\uB529\uC5D0 \uBD80\uC5B4\uC694",id:"Karamel untuk puding"},\u6DCB\u4E0A\u7126\u7CD6:{"zh-Hans":"\u6DCB\u4E0A\u7126\u7CD6",en:"Caramel poured",ja:"\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u305F",ko:"\uCE90\uB7EC\uBA5C\uC744 \uBD80\uC5C8\uC5B4\uC694",id:"Karamel dituang"},\u6AFB\u6843\u653E\u4E86:{"zh-Hans":"\u6A31\u6843\u653E\u4E86",en:"Cherry added",ja:"\u3055\u304F\u3089\u3093\u307C\u3092\u306E\u305B\u305F",ko:"\uCCB4\uB9AC\uB97C \uC62C\uB838\uC5B4\uC694",id:"Ceri ditambahkan"},\u6AFB\u6843\u662F\u88DD\u98FE\u5E03\u4E01\u7528\u7684:{"zh-Hans":"\u6A31\u6843\u662F\u88C5\u9970\u5E03\u4E01\u7528\u7684",en:"The cherry is a pudding topping",ja:"\u3055\u304F\u3089\u3093\u307C\u306F\u30D7\u30EA\u30F3\u306E\u98FE\u308A\u7528\u3067\u3059",ko:"\uCCB4\uB9AC\uB294 \uD478\uB529 \uC7A5\uC2DD\uC6A9\uC774\uC5D0\uC694",id:"Ceri untuk hiasan puding"},\u5148\u6DCB\u7126\u7CD6:{"zh-Hans":"\u5148\u6DCB\u7126\u7CD6",en:"Pour caramel first",ja:"\u5148\u306B\u30AB\u30E9\u30E1\u30EB\u3092\u304B\u3051\u3088\u3046",ko:"\uBA3C\uC800 \uCE90\uB7EC\uBA5C\uC744 \uBD80\uC5B4\uC694",id:"Tuang karamel dulu"},\u5674\u69CD\u662F\u7099\u71D2\u5E03\u4E01\u7126\u7CD6\u7528\u7684:{"zh-Hans":"\u55B7\u67AA\u662F\u7099\u70E7\u5E03\u4E01\u7126\u7CD6\u7528\u7684",en:"The torch is for browning the pudding caramel",ja:"\u30D0\u30FC\u30CA\u30FC\u306F\u30D7\u30EA\u30F3\u306E\u30AB\u30E9\u30E1\u30EB\u3092\u7099\u308B\u7528\u3067\u3059",ko:"\uD1A0\uCE58\uB294 \uD478\uB529 \uCE90\uB7EC\uBA5C\uC744 \uADF8\uC744\uB9B4 \uB54C \uC368\uC694",id:"Torch untuk membakar karamel puding"},"\u{1F525} \u6309\u4F4F\u5674\u69CD\u7099\u71D2\u7126\u7CD6\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u71D2\u904E\u982D\u6703\u82E6\uFF09":{"zh-Hans":"\u{1F525} \u6309\u4F4F\u55B7\u67AA\u7099\u70E7\u7126\u7CD6\uFF0C\u5728\u7EFF\u8272\u8303\u56F4\u653E\u5F00\uFF08\u70E7\u8FC7\u5934\u4F1A\u82E6\uFF09",en:"\u{1F525} Hold to torch the caramel and release in the green zone (burn it and it turns bitter)",ja:"\u{1F525} \u30D0\u30FC\u30CA\u30FC\u3092\u62BC\u3057\u7D9A\u3051\u3066\u30AB\u30E9\u30E1\u30EB\u3092\u7099\u308A\u3001\u7DD1\u306E\u7BC4\u56F2\u3067\u96E2\u305D\u3046\uFF08\u7126\u304C\u3059\u3068\u82E6\u304F\u306A\u308B\u3088\uFF09",ko:"\u{1F525} \uD1A0\uCE58\uB97C \uB204\uB974\uACE0 \uC788\uB2E4\uAC00 \uCD08\uB85D \uBC94\uC704\uC5D0\uC11C \uB193\uC544\uC694 (\uB108\uBB34 \uD0DC\uC6B0\uBA74 \uC368\uC694)",id:"\u{1F525} Tahan torch untuk membakar karamel dan lepas di zona hijau (terlalu gosong jadi pahit)"},"\u{1F525} \u6309\u4F4F\u7099\u71D2":{"zh-Hans":"\u{1F525} \u6309\u4F4F\u7099\u70E7",en:"\u{1F525} Hold to torch",ja:"\u{1F525} \u62BC\u3057\u3066\u7099\u308B",ko:"\u{1F525} \uB20C\uB7EC\uC11C \uADF8\uC744\uB9AC\uAE30",id:"\u{1F525} Tahan untuk membakar"},\u5BD2\u5929:{"zh-Hans":"\u5BD2\u5929",en:"Agar",ja:"\u5BD2\u5929",ko:"\uC6B0\uBB34",id:"Agar"},\u8568\u7C89:{"zh-Hans":"\u8568\u7C89",en:"Warabi Starch",ja:"\u308F\u3089\u3073\u7C89",ko:"\uACE0\uC0AC\uB9AC \uC804\uBD84",id:"Tepung Warabi"},\u9EC3\u8C46\u7C89:{"zh-Hans":"\u9EC4\u8C46\u7C89",en:"Kinako",ja:"\u304D\u306A\u7C89",ko:"\uCF69\uAC00\uB8E8",id:"Tepung Kedelai"},\u871C\u8C46:{"zh-Hans":"\u871C\u8C46",en:"Sweet Beans",ja:"\u871C\u8C46",ko:"\uBBF8\uC4F0\uB9C8\uBA54 \uCF69",id:"Kacang Manis"},\u6C34\u679C:{"zh-Hans":"\u6C34\u679C",en:"Fruit",ja:"\u30D5\u30EB\u30FC\u30C4",ko:"\uACFC\uC77C",id:"Buah"},\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u51B0\u6DC7\u6DCB",en:"Ice Cream",ja:"\u30A2\u30A4\u30B9",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC",id:"Es Krim"},\u9ED1\u871C:{"zh-Hans":"\u9ED1\u871C",en:"Kuromitsu",ja:"\u9ED2\u871C",ko:"\uD751\uB2F9 \uC2DC\uB7FD",id:"Sirup Hitam"},\u7F8A\u7FB9\u6A21:{"zh-Hans":"\u7F8A\u7FB9\u6A21",en:"Yokan Mold",ja:"\u3088\u3046\u304B\u3093\u578B",ko:"\uC694\uCE78 \uD2C0",id:"Cetakan Yokan"},\u8568\u9905\u934B:{"zh-Hans":"\u8568\u997C\u9505",en:"Warabi Pot",ja:"\u308F\u3089\u3073\u9905\u934B",ko:"\uC640\uB77C\uBE44\uBAA8\uCE58 \uB0C4\uBE44",id:"Panci Warabimochi"},\u73BB\u7483\u76C5:{"zh-Hans":"\u73BB\u7483\u76C5",en:"Glass Bowl",ja:"\u30AC\u30E9\u30B9\u306E\u5668",ko:"\uC720\uB9AC \uADF8\uB987",id:"Mangkuk Kaca"},\u5B8C\u6210:{"zh-Hans":"\u5B8C\u6210",en:"Finish",ja:"\u5B8C\u6210",ko:"\uC644\uC131",id:"Selesai"},\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u5BD2\u5929\u5DF2\u7ECF\u653E\u4E86",en:"The agar is already in",ja:"\u5BD2\u5929\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uC6B0\uBB34\uB294 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Agar sudah dimasukkan"},\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86\u6216\u4F5C\u696D\u53F0\u6709\u5225\u7684\u6771\u897F:{"zh-Hans":"\u5BD2\u5929\u5DF2\u7ECF\u653E\u4E86\u6216\u4F5C\u4E1A\u53F0\u6709\u522B\u7684\u4E1C\u897F",en:"The agar is already in, or the table has something else",ja:"\u5BD2\u5929\u306F\u5165\u308C\u6E08\u307F\u304B\u3001\u4F5C\u696D\u53F0\u306B\u5225\u306E\u3082\u306E\u304C\u3042\u308A\u307E\u3059",ko:"\uC6B0\uBB34\uB97C \uC774\uBBF8 \uB123\uC5C8\uAC70\uB098 \uC791\uC5C5\uB300\uC5D0 \uB2E4\uB978 \uAC8C \uC788\uC5B4\uC694",id:"Agar sudah ada atau meja terisi yang lain"},"\u62B9\u8336\u7F8A\u7FB9\uFF01":{"zh-Hans":"\u62B9\u8336\u7F8A\u7FB9\uFF01",en:"Matcha yokan!",ja:"\u62B9\u8336\u3088\u3046\u304B\u3093\uFF01",ko:"\uB9D0\uCC28 \uC694\uCE78!",id:"Yokan matcha!"},\u62B9\u8336\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u62B9\u8336\u51B0\u6DC7\u6DCB",en:"Matcha ice cream",ja:"\u62B9\u8336\u30A2\u30A4\u30B9",ko:"\uB9D0\uCC28 \uC544\uC774\uC2A4\uD06C\uB9BC",id:"Es krim matcha"},"\u62B9\u8336\u7C89\u53EF\u4EE5\u52A0\u9032\u6C34\u7F8A\u7FB9\uFF08\u5BD2\u5929\u4E4B\u5F8C\uFF09\u6216\u51B0\u6DC7\u6DCB\u6700\u4E2D":{"zh-Hans":"\u62B9\u8336\u7C89\u53EF\u4EE5\u52A0\u8FDB\u6C34\u7F8A\u7FB9\uFF08\u5BD2\u5929\u4E4B\u540E\uFF09\u6216\u51B0\u6DC7\u6DCB\u6700\u4E2D",en:"Matcha powder goes into mizu yokan (after the agar) or ice cream monaka",ja:"\u62B9\u8336\u306F\u6C34\u3088\u3046\u304B\u3093\uFF08\u5BD2\u5929\u306E\u3042\u3068\uFF09\u304B\u30A2\u30A4\u30B9\u6700\u4E2D\u306B\u5165\u308C\u3089\u308C\u307E\u3059",ko:"\uB9D0\uCC28 \uAC00\uB8E8\uB294 \uBBF8\uC988\uC694\uCE78(\uC6B0\uBB34 \uB2E4\uC74C)\uC774\uB098 \uC544\uC774\uC2A4\uD06C\uB9BC \uBAA8\uB098\uCE74\uC5D0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694",id:"Bubuk matcha bisa masuk ke mizu yokan (setelah agar) atau monaka es krim"},\u586B\u9921:{"zh-Hans":"\u586B\u9985",en:"Fill",ja:"\u9921\u3092\u8A70\u3081\u308B",ko:"\uC18C \uCC44\uC6B0\uAE30",id:"Isi"},"\u5148\u653E\u5BD2\u5929\uFF08\u6C34\u7F8A\u7FB9\uFF09\u3001\u958B\u73BB\u7483\u76C5\uFF08\u9921\u871C\uFF09\u6216\u6700\u4E2D\u76AE":{"zh-Hans":"\u5148\u653E\u5BD2\u5929\uFF08\u6C34\u7F8A\u7FB9\uFF09\u3001\u5F00\u73BB\u7483\u76C5\uFF08\u9985\u871C\uFF09\u6216\u6700\u4E2D\u76AE",en:"Start with agar (yokan), the glass bowl (anmitsu) or a monaka wafer",ja:"\u307E\u305A\u5BD2\u5929\uFF08\u6C34\u3088\u3046\u304B\u3093\uFF09\u3001\u30AC\u30E9\u30B9\u306E\u5668\uFF08\u3042\u3093\u307F\u3064\uFF09\u3001\u6700\u4E2D\u306E\u76AE\u306E\u3069\u308C\u304B\u3092",ko:"\uBA3C\uC800 \uC6B0\uBB34(\uC694\uCE78), \uC720\uB9AC \uADF8\uB987(\uC548\uBBF8\uC4F0), \uBAA8\uB098\uCE74 \uAECD\uC9C8 \uC911 \uD558\uB098\uB97C \uB193\uC544\uC694",id:"Mulai dengan agar (yokan), mangkuk kaca (anmitsu) atau kulit monaka"},\u5148\u653E\u5BD2\u5929\u548C\u7D05\u8C46\u9921:{"zh-Hans":"\u5148\u653E\u5BD2\u5929\u548C\u7EA2\u8C46\u9985",en:"Add agar and red bean first",ja:"\u5148\u306B\u5BD2\u5929\u3068\u3042\u3093\u3053\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uC6B0\uBB34\uC640 \uD325\uC18C\uB97C \uB123\uC5B4\uC694",id:"Tambahkan agar dan pasta kacang merah dulu"},\u7F8A\u7FB9\u6A21\u662F\u505A\u6C34\u7F8A\u7FB9\u7528\u7684:{"zh-Hans":"\u7F8A\u7FB9\u6A21\u662F\u505A\u6C34\u7F8A\u7FB9\u7528\u7684",en:"The yokan mold is for mizu yokan",ja:"\u3088\u3046\u304B\u3093\u578B\u306F\u6C34\u3088\u3046\u304B\u3093\u7528\u3067\u3059",ko:"\uC694\uCE78 \uD2C0\uC740 \uBBF8\uC988\uC694\uCE78\uC6A9\uC774\uC5D0\uC694",id:"Cetakan yokan untuk mizu yokan"},\u6A21\u5177\u88E1\u9084\u6709\u7F8A\u7FB9\u5728\u51DD\u56FA:{"zh-Hans":"\u6A21\u5177\u91CC\u8FD8\u6709\u7F8A\u7FB9\u5728\u51DD\u56FA",en:"A yokan is still setting in the mold",ja:"\u578B\u306E\u4E2D\u3067\u3088\u3046\u304B\u3093\u304C\u307E\u3060\u56FA\u307E\u3063\u3066\u3044\u307E\u3059",ko:"\uD2C0 \uC548\uC5D0\uC11C \uC694\uCE78\uC774 \uC544\uC9C1 \uAD73\uB294 \uC911\uC774\uC5D0\uC694",id:"Yokan masih mengeras di cetakan"},"\u9084\u6C92\u51DD\u56FA\uFF0C\u592A\u65E9\u53D6\u51FA\u6703\u6563\u6389":{"zh-Hans":"\u8FD8\u6CA1\u51DD\u56FA\uFF0C\u592A\u65E9\u53D6\u51FA\u4F1A\u6563\u6389",en:"Not set yet. Taking it out too early will make it fall apart",ja:"\u307E\u3060\u56FA\u307E\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u65E9\u304F\u51FA\u3059\u3068\u5D29\u308C\u307E\u3059",ko:"\uC544\uC9C1 \uC548 \uAD73\uC5C8\uC5B4\uC694. \uB108\uBB34 \uC77C\uCC0D \uAEBC\uB0B4\uBA74 \uBD80\uC11C\uC838\uC694",id:"Belum mengeras. Kalau diangkat terlalu cepat akan hancur"},"\u653E\u592A\u4E45\uFF0C\u7F8A\u7FB9\u8B8A\u5F97\u592A\u786C\u4E86":{"zh-Hans":"\u653E\u592A\u4E45\uFF0C\u7F8A\u7FB9\u53D8\u5F97\u592A\u786C\u4E86",en:"Left too long. The yokan got too hard",ja:"\u7F6E\u304D\u3059\u304E\u3066\u3001\u3088\u3046\u304B\u3093\u304C\u56FA\u304F\u306A\u308A\u3059\u304E\u305F",ko:"\uB108\uBB34 \uC624\uB798 \uB46C\uC11C \uC694\uCE78\uC774 \uB108\uBB34 \uB531\uB531\uD574\uC84C\uC5B4\uC694",id:"Terlalu lama, yokan jadi terlalu keras"},"\u51DD\u56FA\u4E86\uFF01":{"zh-Hans":"\u51DD\u56FA\u4E86\uFF01",en:"Set!",ja:"\u56FA\u307E\u3063\u305F\uFF01",ko:"\uAD73\uC5C8\uC5B4\uC694!",id:"Sudah mengeras!"},"\u{1F52A} \u5207\u6210 4 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D":{"zh-Hans":"\u{1F52A} \u5207\u6210 4 \u5757\uFF1A\u5200\u5B50\u626B\u5230\u7B49\u5206\u7EBF\u65F6\u6309\u300C\u5207\uFF01\u300D",en:'\u{1F52A} Cut into 4: press "Cut!" when the knife crosses a division line',ja:"\u{1F52A} 4\u3064\u306B\u5207\u308B\uFF1A\u30CA\u30A4\u30D5\u304C\u7B49\u5206\u7DDA\u306B\u6765\u305F\u3089\u300C\u5207\u308B\uFF01\u300D\u3092\u62BC\u305D\u3046",ko:"\u{1F52A} 4\uC870\uAC01\uC73C\uB85C \uC790\uB974\uAE30: \uCE7C\uC774 \uB4F1\uBD84\uC120\uC5D0 \uC624\uBA74 \u300C\uC790\uB974\uAE30!\u300D\uB97C \uB20C\uB7EC\uC694",id:'\u{1F52A} Potong jadi 4: tekan "Potong!" saat pisau melewati garis pembagi'},\u62B9\u8336\u7F8A\u7FB9:{"zh-Hans":"\u62B9\u8336\u7F8A\u7FB9",en:"Matcha Yokan",ja:"\u62B9\u8336\u3088\u3046\u304B\u3093",ko:"\uB9D0\uCC28 \uC694\uCE78",id:"Yokan Matcha"},\u653E\u9032\u934B\u88E1:{"zh-Hans":"\u653E\u8FDB\u9505\u91CC",en:"Put in the pot",ja:"\u934B\u306B\u5165\u308C\u305F",ko:"\uB0C4\uBE44\uC5D0 \uB123\uC5C8\uC5B4\uC694",id:"Dimasukkan ke panci"},\u5DF2\u7D93\u716E\u597D\u4E86:{"zh-Hans":"\u5DF2\u7ECF\u716E\u597D\u4E86",en:"Already cooked",ja:"\u3082\u3046\u716E\u3048\u307E\u3057\u305F",ko:"\uC774\uBBF8 \uB2E4 \uB053\uC600\uC5B4\uC694",id:"Sudah matang"},\u5148\u653E\u8568\u7C89:{"zh-Hans":"\u5148\u653E\u8568\u7C89",en:"Add the warabi starch first",ja:"\u5148\u306B\u308F\u3089\u3073\u7C89\u3092\u5165\u308C\u3088\u3046",ko:"\uBA3C\uC800 \uACE0\uC0AC\uB9AC \uC804\uBD84\uC744 \uB123\uC5B4\uC694",id:"Masukkan tepung warabi dulu"},"\u{1F944} \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\uFF1A\u6309\u4F4F\uFF1D\u652A\u62CC\uFF08\u964D\u6EAB\uFF09\uFF0C\u653E\u958B\uFF1D\u5347\u6EAB\uFF0C\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D":{"zh-Hans":"\u{1F944} \u4E00\u8FB9\u716E\u4E00\u8FB9\u6405\u62CC\uFF1A\u6309\u4F4F\uFF1D\u6405\u62CC\uFF08\u964D\u6E29\uFF09\uFF0C\u653E\u5F00\uFF1D\u5347\u6E29\uFF0C\u7EF4\u6301\u5728\u7EFF\u8272\u8303\u56F4",en:"\u{1F944} Stir as it cooks: hold = stir (cools down), release = heats up. Stay in the green zone",ja:"\u{1F944} \u716E\u306A\u304C\u3089\u6DF7\u305C\u308B\uFF1A\u62BC\u3059\uFF1D\u6DF7\u305C\u308B\uFF08\u6E29\u5EA6\u304C\u4E0B\u304C\u308B\uFF09\u3001\u96E2\u3059\uFF1D\u6E29\u5EA6\u304C\u4E0A\u304C\u308B\u3002\u7DD1\u306E\u7BC4\u56F2\u3092\u4FDD\u3068\u3046",ko:"\u{1F944} \uB053\uC774\uBA74\uC11C \uC813\uAE30: \uB204\uB974\uBA74 \uC813\uAE30(\uC628\uB3C4 \uB0B4\uB824\uAC10), \uB193\uC73C\uBA74 \uC628\uB3C4 \uC62C\uB77C\uAC10. \uCD08\uB85D \uBC94\uC704\uB97C \uC720\uC9C0\uD574\uC694",id:"\u{1F944} Aduk sambil memasak: tahan = mengaduk (suhu turun), lepas = suhu naik. Tetap di zona hijau"},"\u{1F944} \u6309\u4F4F\u652A\u62CC":{"zh-Hans":"\u{1F944} \u6309\u4F4F\u6405\u62CC",en:"\u{1F944} Hold to stir",ja:"\u{1F944} \u62BC\u3057\u3066\u6DF7\u305C\u308B",ko:"\u{1F944} \uB20C\uB7EC\uC11C \uC813\uAE30",id:"\u{1F944} Tahan untuk mengaduk"},"\u716E\u597D\u4E86\uFF01\u9EDE\u5200\u5B50\u5207\u584A":{"zh-Hans":"\u716E\u597D\u4E86\uFF01\u70B9\u5200\u5B50\u5207\u5757",en:"Cooked! Tap the knife to cut it",ja:"\u716E\u3048\u305F\uFF01\u30CA\u30A4\u30D5\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5207\u308D\u3046",ko:"\uB2E4 \uB053\uC600\uC5B4\uC694! \uCE7C\uC744 \uB20C\uB7EC \uC798\uB77C\uC694",id:"Matang! Ketuk pisau untuk memotong"},\u5148\u716E\u597D\u8568\u9905:{"zh-Hans":"\u5148\u716E\u597D\u8568\u997C",en:"Cook the warabimochi first",ja:"\u5148\u306B\u308F\u3089\u3073\u9905\u3092\u716E\u3088\u3046",ko:"\uBA3C\uC800 \uC640\uB77C\uBE44\uBAA8\uCE58\uB97C \uB053\uC5EC\uC694",id:"Masak warabimochi dulu"},\u5200\u5B50\u662F\u5207\u8568\u9905\u7528\u7684:{"zh-Hans":"\u5200\u5B50\u662F\u5207\u8568\u997C\u7528\u7684",en:"The knife is for cutting warabimochi",ja:"\u30CA\u30A4\u30D5\u306F\u308F\u3089\u3073\u9905\u3092\u5207\u308B\u7528\u3067\u3059",ko:"\uCE7C\uC740 \uC640\uB77C\uBE44\uBAA8\uCE58\uB97C \uC790\uB97C \uB54C \uC368\uC694",id:"Pisau untuk memotong warabimochi"},"\u{1F52A} \u5207\u6210 3 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D":{"zh-Hans":"\u{1F52A} \u5207\u6210 3 \u5757\uFF1A\u5200\u5B50\u626B\u5230\u7B49\u5206\u7EBF\u65F6\u6309\u300C\u5207\uFF01\u300D",en:'\u{1F52A} Cut into 3: press "Cut!" when the knife crosses a division line',ja:"\u{1F52A} 3\u3064\u306B\u5207\u308B\uFF1A\u30CA\u30A4\u30D5\u304C\u7B49\u5206\u7DDA\u306B\u6765\u305F\u3089\u300C\u5207\u308B\uFF01\u300D\u3092\u62BC\u305D\u3046",ko:"\u{1F52A} 3\uC870\uAC01\uC73C\uB85C \uC790\uB974\uAE30: \uCE7C\uC774 \uB4F1\uBD84\uC120\uC5D0 \uC624\uBA74 \u300C\uC790\uB974\uAE30!\u300D\uB97C \uB20C\uB7EC\uC694",id:'\u{1F52A} Potong jadi 3: tekan "Potong!" saat pisau melewati garis pembagi'},\u63A5\u8457\u6CBE\u9EC3\u8C46\u7C89:{"zh-Hans":"\u63A5\u7740\u6CBE\u9EC4\u8C46\u7C89",en:"Next, coat in kinako",ja:"\u6B21\u306B\u304D\u306A\u7C89\u3092\u307E\u3076\u305D\u3046",ko:"\uC774\uC5B4\uC11C \uCF69\uAC00\uB8E8\uB97C \uBB3B\uD600\uC694",id:"Lalu lumuri tepung kedelai"},"\u5148\u716E\u597D\u3001\u5207\u584A":{"zh-Hans":"\u5148\u716E\u597D\u3001\u5207\u5757",en:"Cook and cut it first",ja:"\u5148\u306B\u716E\u3066\u5207\u308A\u5206\u3051\u3088\u3046",ko:"\uBA3C\uC800 \uB053\uC774\uACE0 \uC798\uB77C\uC694",id:"Masak dan potong dulu"},\u9EC3\u8C46\u7C89\u662F\u8568\u9905\u7528\u7684:{"zh-Hans":"\u9EC4\u8C46\u7C89\u662F\u8568\u997C\u7528\u7684",en:"Kinako is for warabimochi",ja:"\u304D\u306A\u7C89\u306F\u308F\u3089\u3073\u9905\u7528\u3067\u3059",ko:"\uCF69\uAC00\uB8E8\uB294 \uC640\uB77C\uBE44\uBAA8\uCE58\uC6A9\uC774\uC5D0\uC694",id:"Tepung kedelai untuk warabimochi"},"\u{1F963} \u9023\u9EDE\uFF01\u8B93\u6BCF\u4E00\u584A\u90FD\u6CBE\u6EFF\u9EC3\u8C46\u7C89":{"zh-Hans":"\u{1F963} \u8FDE\u70B9\uFF01\u8BA9\u6BCF\u4E00\u5757\u90FD\u6CBE\u6EE1\u9EC4\u8C46\u7C89",en:"\u{1F963} Tap fast! Coat every piece in kinako",ja:"\u{1F963} \u9023\u6253\uFF01\u5168\u90E8\u306E\u30D4\u30FC\u30B9\u306B\u304D\u306A\u7C89\u3092\u307E\u3076\u305D\u3046",ko:"\u{1F963} \uC5F0\uD0C0! \uBAA8\uB4E0 \uC870\uAC01\uC5D0 \uCF69\uAC00\uB8E8\uB97C \uBB3B\uD600\uC694",id:"\u{1F963} Ketuk cepat! Lumuri setiap potongan dengan tepung kedelai"},"\u73BB\u7483\u76C5\u6E96\u5099\u597D\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\u96A8\u4F60\u64FA":{"zh-Hans":"\u73BB\u7483\u76C5\u51C6\u5907\u597D\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u9985\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\u968F\u4F60\u6446",en:"The glass bowl is ready: arrange agar, beans, fruit, red bean, ice cream and kuromitsu as you like",ja:"\u30AC\u30E9\u30B9\u306E\u5668\u306E\u6E96\u5099OK\uFF1A\u5BD2\u5929\u3001\u8C46\u3001\u30D5\u30EB\u30FC\u30C4\u3001\u3042\u3093\u3053\u3001\u30A2\u30A4\u30B9\u3001\u9ED2\u871C\u3092\u597D\u304D\u306B\u76DB\u308D\u3046",ko:"\uC720\uB9AC \uADF8\uB987\uC774 \uC900\uBE44\uB410\uC5B4\uC694: \uC6B0\uBB34, \uCF69, \uACFC\uC77C, \uD325\uC18C, \uC544\uC774\uC2A4\uD06C\uB9BC, \uD751\uB2F9 \uC2DC\uB7FD\uC744 \uB9C8\uC74C\uB300\uB85C \uB2F4\uC544\uC694",id:"Mangkuk kaca siap: tata agar, kacang, buah, pasta kacang merah, es krim, dan sirup hitam sesukamu"},\u51B0\u6DC7\u6DCB\u653E\u4E86:{"zh-Hans":"\u51B0\u6DC7\u6DCB\u653E\u4E86",en:"Ice cream added",ja:"\u30A2\u30A4\u30B9\u3092\u306E\u305B\u305F",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uC62C\uB838\uC5B4\uC694",id:"Es krim ditambahkan"},\u593E\u4E0A\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u5939\u4E0A\u51B0\u6DC7\u6DCB",en:"Ice cream sandwiched in",ja:"\u30A2\u30A4\u30B9\u3092\u631F\u3093\u3060",ko:"\uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uB07C\uC6E0\uC5B4\uC694",id:"Es krim diapit"},\u8349\u8393\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u8349\u8393\u51B0\u6DC7\u6DCB",en:"Strawberry ice cream",ja:"\u3044\u3061\u3054\u30A2\u30A4\u30B9",ko:"\uB538\uAE30 \uC544\uC774\uC2A4\uD06C\uB9BC",id:"Es krim stroberi"},"\u5148\u9EDE\u300C\u73BB\u7483\u76C5\u300D\u958B\u59CB\u64FA\u9921\u871C":{"zh-Hans":"\u5148\u70B9\u300C\u73BB\u7483\u76C5\u300D\u5F00\u59CB\u6446\u9985\u871C",en:'Tap the "Glass Bowl" first to start an anmitsu',ja:"\u5148\u306B\u300C\u30AC\u30E9\u30B9\u306E\u5668\u300D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3042\u3093\u307F\u3064\u3092\u59CB\u3081\u3088\u3046",ko:"\uBA3C\uC800 \u300C\uC720\uB9AC \uADF8\uB987\u300D\uC744 \uB20C\uB7EC \uC548\uBBF8\uC4F0\uB97C \uC2DC\uC791\uD574\uC694",id:'Ketuk "Mangkuk Kaca" dulu untuk memulai anmitsu'},\u9019\u500B\u5DF2\u7D93\u653E\u4E86:{"zh-Hans":"\u8FD9\u4E2A\u5DF2\u7ECF\u653E\u4E86",en:"That's already in",ja:"\u3053\u308C\u306F\u3082\u3046\u5165\u308C\u307E\u3057\u305F",ko:"\uC774\uAC74 \uC774\uBBF8 \uB123\uC5C8\uC5B4\uC694",id:"Itu sudah dimasukkan"},\u5148\u593E\u51B0\u6DC7\u6DCB:{"zh-Hans":"\u5148\u5939\u51B0\u6DC7\u6DCB",en:"Add the ice cream first",ja:"\u5148\u306B\u30A2\u30A4\u30B9\u3092\u631F\u3082\u3046",ko:"\uBA3C\uC800 \uC544\uC774\uC2A4\uD06C\uB9BC\uC744 \uB07C\uC6CC\uC694",id:"Apit es krim dulu"},\u4F5C\u696D\u53F0\u662F\u7A7A\u7684\u6216\u9084\u6C92\u505A\u5B8C:{"zh-Hans":"\u4F5C\u4E1A\u53F0\u662F\u7A7A\u7684\u6216\u8FD8\u6CA1\u505A\u5B8C",en:"The table is empty or not finished yet",ja:"\u4F5C\u696D\u53F0\u304C\u7A7A\u304B\u3001\u307E\u3060\u4ED5\u4E0A\u304C\u3063\u3066\u3044\u307E\u305B\u3093",ko:"\uC791\uC5C5\uB300\uAC00 \uBE44\uC5C8\uAC70\uB098 \uC544\uC9C1 \uB35C \uB410\uC5B4\uC694",id:"Meja kosong atau belum selesai"},"\u81F3\u5C11\u8981\u6709\u5BD2\u5929\u3001\u871C\u8C46\uFF0C\u518D\u52A0\u4E00\u7A2E\u5225\u7684":{"zh-Hans":"\u81F3\u5C11\u8981\u6709\u5BD2\u5929\u3001\u871C\u8C46\uFF0C\u518D\u52A0\u4E00\u79CD\u522B\u7684",en:"You need at least agar and sweet beans, plus one more thing",ja:"\u5BD2\u5929\u3068\u871C\u8C46\u306B\u3001\u3082\u30461\u7A2E\u985E\u4EE5\u4E0A\u5FC5\u8981\u3067\u3059",ko:"\uC6B0\uBB34\uC640 \uBBF8\uC4F0\uB9C8\uBA54 \uCF69, \uADF8\uB9AC\uACE0 \uD55C \uAC00\uC9C0 \uB354 \uD544\uC694\uD574\uC694",id:"Minimal harus ada agar dan kacang manis, ditambah satu lagi"},\u9999\u8549:{"zh-Hans":"\u9999\u8549",en:"Banana",ja:"\u30D0\u30CA\u30CA",ko:"\uBC14\uB098\uB098",id:"Pisang"},\u860B\u679C:{"zh-Hans":"\u82F9\u679C",en:"Apple",ja:"\u308A\u3093\u3054",ko:"\uC0AC\uACFC",id:"Apel"},\u5DE7\u514B\u529B:{"zh-Hans":"\u5DE7\u514B\u529B",en:"Chocolate",ja:"\u30C1\u30E7\u30B3\u30EC\u30FC\u30C8",ko:"\uCD08\uCF5C\uB9BF",id:"Cokelat"},\u7CD6\u6F3F:{"zh-Hans":"\u7CD6\u6D46",en:"Syrup",ja:"\u98F4\u30B7\u30ED\u30C3\u30D7",ko:"\uC2DC\uB7FD",id:"Sirup"},\u5F69\u7CD6:{"zh-Hans":"\u5F69\u7CD6",en:"Sprinkles",ja:"\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC",ko:"\uC0C9\uC0C9 \uC124\uD0D5",id:"Taburan Gula"},\u51B7\u537B\u67B6:{"zh-Hans":"\u51B7\u5374\u67B6",en:"Cooling Rack",ja:"\u51B7\u5374\u30E9\u30C3\u30AF",ko:"\uC2DD\uD798\uB300",id:"Rak Pendingin"},\u6C34\u679C\u5DF2\u7D93\u4E32\u597D\u4E86:{"zh-Hans":"\u6C34\u679C\u5DF2\u7ECF\u4E32\u597D\u4E86",en:"The fruit is already skewered",ja:"\u30D5\u30EB\u30FC\u30C4\u306F\u3082\u3046\u523A\u3057\u307E\u3057\u305F",ko:"\uACFC\uC77C\uC740 \uC774\uBBF8 \uAFF0\uC5C8\uC5B4\uC694",id:"Buah sudah ditusuk"},\u5148\u62FF\u7AF9\u7C64:{"zh-Hans":"\u5148\u62FF\u7AF9\u7B7E",en:"Grab a skewer first",ja:"\u5148\u306B\u7AF9\u4E32\u3092\u53D6\u308D\u3046",ko:"\uBA3C\uC800 \uAF2C\uCE58\uB97C \uC9D1\uC5B4\uC694",id:"Ambil tusuk dulu"},\u5DF2\u7D93\u88F9\u597D\u4E86:{"zh-Hans":"\u5DF2\u7ECF\u88F9\u597D\u4E86",en:"Already coated",ja:"\u3082\u3046\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u6E08\u307F\u3067\u3059",ko:"\uC774\uBBF8 \uC785\uD614\uC5B4\uC694",id:"Sudah dilapisi"},\u5148\u628A\u6C34\u679C\u4E32\u5230\u7AF9\u7C64\u4E0A:{"zh-Hans":"\u5148\u628A\u6C34\u679C\u4E32\u5230\u7AF9\u7B7E\u4E0A",en:"Skewer the fruit first",ja:"\u5148\u306B\u30D5\u30EB\u30FC\u30C4\u3092\u4E32\u306B\u523A\u305D\u3046",ko:"\uBA3C\uC800 \uACFC\uC77C\uC744 \uAF2C\uCE58\uC5D0 \uAFF0\uC5B4\uC694",id:"Tusuk buahnya dulu"},"\u{1F36B} \u6309\u4F4F\u628A\u6C34\u679C\u6D78\u9032\u53BB\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u592A\u539A\u6703\u57AE\uFF09":{"zh-Hans":"\u{1F36B} \u6309\u4F4F\u628A\u6C34\u679C\u6D78\u8FDB\u53BB\uFF0C\u5728\u7EFF\u8272\u8303\u56F4\u653E\u5F00\uFF08\u592A\u539A\u4F1A\u57AE\uFF09",en:"\u{1F36B} Hold to dip the fruit and release in the green zone (too thick and it collapses)",ja:"\u{1F36B} \u62BC\u3057\u7D9A\u3051\u3066\u30D5\u30EB\u30FC\u30C4\u3092\u6D78\u3057\u3001\u7DD1\u306E\u7BC4\u56F2\u3067\u96E2\u305D\u3046\uFF08\u539A\u3059\u304E\u308B\u3068\u5D29\u308C\u308B\u3088\uFF09",ko:"\u{1F36B} \uB20C\uB7EC\uC11C \uACFC\uC77C\uC744 \uB2F4\uAC14\uB2E4\uAC00 \uCD08\uB85D \uBC94\uC704\uC5D0\uC11C \uB193\uC544\uC694 (\uB108\uBB34 \uB450\uAEBC\uC6B0\uBA74 \uBB34\uB108\uC838\uC694)",id:"\u{1F36B} Tahan untuk mencelup buah dan lepas di zona hijau (terlalu tebal akan ambruk)"},"\u2B07\uFE0F \u6309\u4F4F\u6D78\u5165":{"zh-Hans":"\u2B07\uFE0F \u6309\u4F4F\u6D78\u5165",en:"\u2B07\uFE0F Hold to dip",ja:"\u2B07\uFE0F \u62BC\u3057\u3066\u6D78\u3059",ko:"\u2B07\uFE0F \uB20C\uB7EC\uC11C \uB2F4\uADF8\uAE30",id:"\u2B07\uFE0F Tahan untuk mencelup"},\u88F9\u597D\u5DE7\u514B\u529B:{"zh-Hans":"\u88F9\u597D\u5DE7\u514B\u529B",en:"Chocolate coated",ja:"\u30C1\u30E7\u30B3\u3092\u304B\u3051\u305F",ko:"\uCD08\uCF5C\uB9BF\uC744 \uC785\uD614\uC5B4\uC694",id:"Dilapisi cokelat"},\u88F9\u597D\u7CD6\u8863:{"zh-Hans":"\u88F9\u597D\u7CD6\u8863",en:"Candy coated",ja:"\u98F4\u3092\u304B\u3051\u305F",ko:"\uC2DC\uB7FD\uC744 \uC785\uD614\uC5B4\uC694",id:"Dilapisi gula"},\u5F69\u7CD6\u6492\u904E\u4E86:{"zh-Hans":"\u5F69\u7CD6\u6492\u8FC7\u4E86",en:"Sprinkles already added",ja:"\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\u306F\u3082\u3046\u304B\u3051\u307E\u3057\u305F",ko:"\uC0C9\uC0C9 \uC124\uD0D5\uC740 \uC774\uBBF8 \uBFCC\uB838\uC5B4\uC694",id:"Taburan sudah ditambahkan"},\u5148\u88F9\u7CD6:{"zh-Hans":"\u5148\u88F9\u7CD6",en:"Coat it first",ja:"\u5148\u306B\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u3057\u3088\u3046",ko:"\uBA3C\uC800 \uCF54\uD305\uD574\uC694",id:"Lapisi dulu"},\u6492\u4E0A\u5F69\u7CD6:{"zh-Hans":"\u6492\u4E0A\u5F69\u7CD6",en:"Sprinkled",ja:"\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\u3092\u304B\u3051\u305F",ko:"\uC0C9\uC0C9 \uC124\uD0D5\uC744 \uBFCC\uB838\uC5B4\uC694",id:"Ditaburi gula warna"},\u5148\u88F9\u7CD6\u518D\u653E\u51B7\u537B\u67B6:{"zh-Hans":"\u5148\u88F9\u7CD6\u518D\u653E\u51B7\u5374\u67B6",en:"Coat it first, then put it on the rack",ja:"\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u3057\u3066\u304B\u3089\u51B7\u5374\u30E9\u30C3\u30AF\u3078",ko:"\uCF54\uD305\uD55C \uB4A4 \uC2DD\uD798\uB300\uC5D0 \uC62C\uB824\uC694",id:"Lapisi dulu, lalu taruh di rak"},"\u51B7\u537B\u67B6\uFF1A\u628A\u88F9\u597D\u7CD6\u7684\u6C34\u679C\u653E\u4E0A\u4F86":{"zh-Hans":"\u51B7\u5374\u67B6\uFF1A\u628A\u88F9\u597D\u7CD6\u7684\u6C34\u679C\u653E\u4E0A\u6765",en:"Cooling rack: place coated fruit here",ja:"\u51B7\u5374\u30E9\u30C3\u30AF\uFF1A\u30B3\u30FC\u30C6\u30A3\u30F3\u30B0\u3057\u305F\u30D5\u30EB\u30FC\u30C4\u3092\u306E\u305B\u3088\u3046",ko:"\uC2DD\uD798\uB300: \uCF54\uD305\uD55C \uACFC\uC77C\uC744 \uC62C\uB824\uC694",id:"Rak pendingin: taruh buah yang sudah dilapisi di sini"},\u51B7\u537B\u67B6\u6EFF\u4E86:{"zh-Hans":"\u51B7\u5374\u67B6\u6EE1\u4E86",en:"The rack is full",ja:"\u51B7\u5374\u30E9\u30C3\u30AF\u304C\u3044\u3063\u3071\u3044\u3067\u3059",ko:"\uC2DD\uD798\uB300\uAC00 \uAC00\uB4DD \uCC3C\uC5B4\uC694",id:"Rak penuh"},"\u7CD6\u8863\u9084\u9ECF\u624B\uFF0C\u518D\u653E\u4E00\u4E0B":{"zh-Hans":"\u7CD6\u8863\u8FD8\u9ECF\u624B\uFF0C\u518D\u653E\u4E00\u4E0B",en:"The coating is still sticky. Give it a bit longer",ja:"\u307E\u3060\u3079\u305F\u3079\u305F\u3057\u3066\u3044\u307E\u3059\u3002\u3082\u3046\u5C11\u3057\u7F6E\u3053\u3046",ko:"\uC544\uC9C1 \uB048\uC801\uD574\uC694. \uC870\uAE08 \uB354 \uB46C\uC694",id:"Lapisan masih lengket, tunggu sebentar lagi"},\u860B\u679C\u7CD6:{"zh-Hans":"\u82F9\u679C\u7CD6",en:"Candy Apple",ja:"\u308A\u3093\u3054\u98F4",ko:"\uC0AC\uACFC \uC0AC\uD0D5",id:"Apel Karamel"},\u5DE7\u514B\u529B\u860B\u679C:{"zh-Hans":"\u5DE7\u514B\u529B\u82F9\u679C",en:"Chocolate Apple",ja:"\u30C1\u30E7\u30B3\u308A\u3093\u3054",ko:"\uCD08\uCF54 \uC0AC\uACFC",id:"Apel Cokelat"},\u5DE7\u514B\u529B\u9999\u8549:{"zh-Hans":"\u5DE7\u514B\u529B\u9999\u8549",en:"Chocolate Banana",ja:"\u30C1\u30E7\u30B3\u30D0\u30CA\u30CA",ko:"\uCD08\uCF54\uBC14\uB098\uB098",id:"Pisang Cokelat"},\u7CD6\u8863\u9999\u8549:{"zh-Hans":"\u7CD6\u8863\u9999\u8549",en:"Candied Banana",ja:"\u98F4\u304C\u3051\u30D0\u30CA\u30CA",ko:"\uC0AC\uD0D5 \uBC14\uB098\uB098",id:"Pisang Karamel"},\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52D5\u4F5C:{"zh-Hans":"\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52A8\u4F5C",en:"Finish what you're doing first",ja:"\u4ECA\u306E\u64CD\u4F5C\u3092\u5148\u306B\u7D42\u308F\u3089\u305B\u3088\u3046",ko:"\uD558\uB358 \uB3D9\uC791\uC744 \uBA3C\uC800 \uB05D\uB0B4\uC694",id:"Selesaikan dulu yang sedang dikerjakan"},"\u{1F343} \u7C73\u7C89\u7CF0\u2192\u7D05\u8C46\u9921\u2192\u4F5C\u696D\u53F0\u6298\u2192\u67CF\u8449\u2192\u84B8\u7C60\uFF08\u84B8\u5230\u900F\u4EAE\u6642\u9EDE\u5B83\uFF09":{"zh-Hans":"\u{1F343} \u7C73\u7C89\u56E2\u2192\u7EA2\u8C46\u9985\u2192\u4F5C\u4E1A\u53F0\u6298\u2192\u67CF\u53F6\u2192\u84B8\u7B3C\uFF08\u84B8\u5230\u900F\u4EAE\u65F6\u70B9\u5B83\uFF09",en:"\u{1F343} Rice dough \u2192 red bean \u2192 fold on table \u2192 oak leaf \u2192 steamer (tap when translucent)",ja:"\u{1F343} \u7C73\u7C89\u306E\u751F\u5730\u2192\u3042\u3093\u3053\u2192\u4F5C\u696D\u53F0\u3067\u6298\u308B\u2192\u67CF\u306E\u8449\u2192\u84B8\u7C60\uFF08\u900F\u304D\u901A\u3063\u305F\u3089\u30BF\u30C3\u30D7\uFF09",ko:"\u{1F343} \uC300\uAC00\uB8E8 \uBC18\uC8FD\u2192\uD325\uC18C\u2192\uC791\uC5C5\uB300\uC5D0\uC11C \uC811\uAE30\u2192\uB5A1\uAC08\uB098\uBB34 \uC78E\u2192\uCC1C\uD1B5 (\uD22C\uBA85\uD574\uC9C0\uBA74 \uB204\uB974\uAE30)",id:"\u{1F343} Adonan tepung beras \u2192 pasta kacang merah \u2192 lipat di meja \u2192 daun ek \u2192 kukusan (ketuk saat tembus pandang)"},"\u{1F330} \u9EB5\u5718\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u4F5C\u696D\u53F0\u63C9 3 \u4E0B\u2192\u7D05\u8C46\u9921\u2192\uFF08\u6817\u5B50\uFF09\u2192\u84B8\u7C60\u63A7\u6EAB":{"zh-Hans":"\u{1F330} \u9762\u56E2\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u4F5C\u4E1A\u53F0\u63C9 3 \u4E0B\u2192\u7EA2\u8C46\u9985\u2192\uFF08\u6817\u5B50\uFF09\u2192\u84B8\u7B3C\u63A7\u6E29",en:"\u{1F330} Dough \u2192 (matcha) \u2192 knead 3 times \u2192 red bean \u2192 (chestnut) \u2192 steamer heat control",ja:"\u{1F330} \u751F\u5730\u2192\uFF08\u62B9\u8336\uFF09\u2192\u4F5C\u696D\u53F0\u30673\u56DE\u3053\u306D\u308B\u2192\u3042\u3093\u3053\u2192\uFF08\u6817\uFF09\u2192\u84B8\u7C60\u306E\u6E29\u5EA6\u7BA1\u7406",ko:"\u{1F330} \uBC18\uC8FD\u2192(\uB9D0\uCC28 \uAC00\uB8E8)\u2192\uC791\uC5C5\uB300\uC5D0\uC11C 3\uBC88 \uCE58\uB300\uAE30\u2192\uD325\uC18C\u2192(\uBC24)\u2192\uCC1C\uD1B5 \uC628\uB3C4 \uC870\uC808",id:"\u{1F330} Adonan \u2192 (matcha) \u2192 uleni 3 kali \u2192 pasta kacang merah \u2192 (kastanye) \u2192 kontrol suhu kukusan"},"\u{1F9C8} \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 4 \u7247":{"zh-Hans":"\u{1F9C8} \u70E4\u7BB1\u63A7\u6E29 \u2192 \u5200\u5B50\u5207 4 \u7247",en:"\u{1F9C8} Oven control \u2192 knife cuts 4 slices",ja:"\u{1F9C8} \u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u7BA1\u7406 \u2192 \u30CA\u30A4\u30D5\u30674\u7B49\u5206",ko:"\u{1F9C8} \uC624\uBE10 \uC628\uB3C4 \uC870\uC808 \u2192 \uCE7C\uB85C 4\uC870\uAC01",id:"\u{1F9C8} Kontrol oven \u2192 pisau potong 4 irisan"},"\u{1F36E} \u70E4\u7BB1 \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2":{"zh-Hans":"\u{1F36E} \u70E4\u7BB1 \u2192 \u7126\u7CD6 \u2192\uFF08\u6A31\u6843\uFF09\u2192 \u55B7\u67AA\u7099\u70E7",en:"\u{1F36E} Oven \u2192 caramel \u2192 (cherry) \u2192 torch",ja:"\u{1F36E} \u30AA\u30FC\u30D6\u30F3 \u2192 \u30AB\u30E9\u30E1\u30EB \u2192\uFF08\u3055\u304F\u3089\u3093\u307C\uFF09\u2192 \u30D0\u30FC\u30CA\u30FC\u3067\u7099\u308B",ko:"\u{1F36E} \uC624\uBE10 \u2192 \uCE90\uB7EC\uBA5C \u2192 (\uCCB4\uB9AC) \u2192 \uD1A0\uCE58\uB85C \uADF8\uC744\uB9AC\uAE30",id:"\u{1F36E} Oven \u2192 karamel \u2192 (ceri) \u2192 bakar dengan torch"},"\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u7D05\u8C46\u9921\u2192\u7F8A\u7FB9\u6A21\uFF0C\u7B49\u51DD\u56FA\u518D\u53D6\u51FA\u5207\u584A":{"zh-Hans":"\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u7EA2\u8C46\u9985\u2192\u7F8A\u7FB9\u6A21\uFF0C\u7B49\u51DD\u56FA\u518D\u53D6\u51FA\u5207\u5757",en:"\u{1F7EB} Agar \u2192 (matcha) \u2192 red bean \u2192 yokan mold, take out when set and cut",ja:"\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\uFF09\u2192\u3042\u3093\u3053\u2192\u3088\u3046\u304B\u3093\u578B\u3001\u56FA\u307E\u3063\u305F\u3089\u51FA\u3057\u3066\u5207\u308B",ko:"\u{1F7EB} \uC6B0\uBB34\u2192(\uB9D0\uCC28 \uAC00\uB8E8)\u2192\uD325\uC18C\u2192\uC694\uCE78 \uD2C0, \uAD73\uC73C\uBA74 \uAEBC\uB0B4 \uC790\uB974\uAE30",id:"\u{1F7EB} Agar \u2192 (matcha) \u2192 pasta kacang merah \u2192 cetakan yokan, angkat saat mengeras lalu potong"},"\u{1FAE7} \u8568\u9905\u934B\u652A\u62CC \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9EC3\u8C46\u7C89":{"zh-Hans":"\u{1FAE7} \u8568\u997C\u9505\u6405\u62CC \u2192 \u5200\u5B50\u5207 3 \u5757 \u2192 \u9EC4\u8C46\u7C89",en:"\u{1FAE7} Stir in the warabi pot \u2192 knife cuts 3 pieces \u2192 kinako",ja:"\u{1FAE7} \u308F\u3089\u3073\u9905\u934B\u3067\u6DF7\u305C\u308B \u2192 \u30CA\u30A4\u30D5\u30673\u3064\u306B\u5207\u308B \u2192 \u304D\u306A\u7C89",ko:"\u{1FAE7} \uC640\uB77C\uBE44\uBAA8\uCE58 \uB0C4\uBE44\uB85C \uC813\uAE30 \u2192 \uCE7C\uB85C 3\uC870\uAC01 \u2192 \uCF69\uAC00\uB8E8",id:"\u{1FAE7} Aduk di panci warabi \u2192 pisau potong 3 \u2192 tepung kedelai"},"\u{1F368} \u73BB\u7483\u76C5\u81EA\u7531\u64FA\uFF1A\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206\uFF0C\u9EDE\u73BB\u7483\u76C5\u5B8C\u6210":{"zh-Hans":"\u{1F368} \u73BB\u7483\u76C5\u81EA\u7531\u6446\uFF1A\u79CD\u7C7B\u8D8A\u591A\u8D8A\u9AD8\u5206\uFF0C\u70B9\u73BB\u7483\u76C5\u5B8C\u6210",en:"\u{1F368} Arrange freely in the glass bowl: more variety, higher score. Tap the bowl to finish",ja:"\u{1F368} \u30AC\u30E9\u30B9\u306E\u5668\u306B\u81EA\u7531\u306B\u76DB\u308B\uFF1A\u7A2E\u985E\u304C\u591A\u3044\u307B\u3069\u9AD8\u5F97\u70B9\u3001\u5668\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5B8C\u6210",ko:"\u{1F368} \uC720\uB9AC \uADF8\uB987\uC5D0 \uC790\uC720\uB86D\uAC8C \uB2F4\uAE30: \uC885\uB958\uAC00 \uB9CE\uC744\uC218\uB85D \uACE0\uB4DD\uC810, \uADF8\uB987\uC744 \uB20C\uB7EC \uC644\uC131",id:"\u{1F368} Tata bebas di mangkuk kaca: makin beragam makin tinggi nilainya. Ketuk mangkuk untuk selesai"},"\u{1F366} \u6700\u4E2D\u76AE\u2192\u51B0\u6DC7\u6DCB\u2192\uFF08\u9921\uFF09\u2192\u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF0C\u8D95\u5FEB\u4EA4\u7D66\u5BA2\u4EBA":{"zh-Hans":"\u{1F366} \u6700\u4E2D\u76AE\u2192\u51B0\u6DC7\u6DCB\u2192\uFF08\u9985\uFF09\u2192\u70B9\u300C\u5B8C\u6210\u300D\u76D8\uFF0C\u8D76\u5FEB\u4EA4\u7ED9\u5BA2\u4EBA",en:'\u{1F366} Monaka wafer \u2192 ice cream \u2192 (red bean) \u2192 tap the "Finish" plate, then serve quickly',ja:"\u{1F366} \u6700\u4E2D\u306E\u76AE\u2192\u30A2\u30A4\u30B9\u2192\uFF08\u3042\u3093\u3053\uFF09\u2192\u300C\u5B8C\u6210\u300D\u306E\u76BF\u3092\u30BF\u30C3\u30D7\u3001\u6025\u3044\u3067\u304A\u5BA2\u3055\u3093\u3078",ko:"\u{1F366} \uBAA8\uB098\uCE74 \uAECD\uC9C8\u2192\uC544\uC774\uC2A4\uD06C\uB9BC\u2192(\uD325\uC18C)\u2192\u300C\uC644\uC131\u300D \uC811\uC2DC\uB97C \uB204\uB974\uACE0 \uC11C\uB458\uB7EC \uC190\uB2D8\uC5D0\uAC8C",id:'\u{1F366} Kulit monaka \u2192 es krim \u2192 (pasta kacang merah) \u2192 ketuk piring "Selesai", segera sajikan'},"\u{1F34C} \u7AF9\u7C64\u2192\u9999\u8549\u6216\u860B\u679C\u2192\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\u2192\uFF08\u5F69\u7CD6\uFF09\u2192\u51B7\u537B\u67B6":{"zh-Hans":"\u{1F34C} \u7AF9\u7B7E\u2192\u9999\u8549\u6216\u82F9\u679C\u2192\u5DE7\u514B\u529B\u6216\u7CD6\u6D46\u2192\uFF08\u5F69\u7CD6\uFF09\u2192\u51B7\u5374\u67B6",en:"\u{1F34C} Skewer \u2192 banana or apple \u2192 chocolate or syrup \u2192 (sprinkles) \u2192 cooling rack",ja:"\u{1F34C} \u7AF9\u4E32\u2192\u30D0\u30CA\u30CA\u304B\u308A\u3093\u3054\u2192\u30C1\u30E7\u30B3\u304B\u98F4\u2192\uFF08\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\uFF09\u2192\u51B7\u5374\u30E9\u30C3\u30AF",ko:"\u{1F34C} \uAF2C\uCE58\u2192\uBC14\uB098\uB098\uB098 \uC0AC\uACFC\u2192\uCD08\uCF5C\uB9BF\uC774\uB098 \uC2DC\uB7FD\u2192(\uC0C9\uC0C9 \uC124\uD0D5)\u2192\uC2DD\uD798\uB300",id:"\u{1F34C} Tusuk \u2192 pisang atau apel \u2192 cokelat atau sirup \u2192 (taburan gula) \u2192 rak pendingin"},\u4E0A\u67B6\u4E2D:{"zh-Hans":"\u4E0A\u67B6\u4E2D",en:"On the menu",ja:"\u8CA9\u58F2\u4E2D",ko:"\uD310\uB9E4 \uC911",id:"Di menu"},"\u4E0B\u67B6\u4E2D\uFF0C\u5BA2\u4EBA\u4E0D\u6703\u9EDE":{"zh-Hans":"\u4E0B\u67B6\u4E2D\uFF0C\u5BA2\u4EBA\u4E0D\u4F1A\u70B9",en:"Off the menu, customers won't order it",ja:"\u8CA9\u58F2\u505C\u6B62\u4E2D\u3001\u304A\u5BA2\u3055\u3093\u306F\u6CE8\u6587\u3057\u307E\u305B\u3093",ko:"\uB0B4\uB824\uB454 \uC0C1\uD0DC, \uC190\uB2D8\uC774 \uC8FC\uBB38\uD558\uC9C0 \uC54A\uC544\uC694",id:"Diturunkan, pelanggan tidak akan memesan"},"\u505C\uFF01":{"zh-Hans":"\u505C\uFF01",en:"Stop!",ja:"\u30B9\u30C8\u30C3\u30D7\uFF01",ko:"\uBA48\uCDB0!",id:"Berhenti!"},"\u5207\uFF01":{"zh-Hans":"\u5207\uFF01",en:"Cut!",ja:"\u5207\u308B\uFF01",ko:"\uC790\uB974\uAE30!",id:"Potong!"},"\u5546\u5E97\u53EF\u4EE5\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\uFF0C\u6BCF\u7A2E\u65B0\u5546\u54C1\u90FD\u6703\u591A\u51FA\u4E00\u9593\u65B0\u5EDA\u623F\uFF08\u5DE6\u908A\u6309\u9215\u5207\u63DB\uFF09\uFF0C\u4E5F\u80FD\u81EA\u5DF1\u6C7A\u5B9A\u4E0A\u67B6\u6216\u4E0B\u67B6\uFF5E":{"zh-Hans":"\u5546\u5E97\u53EF\u4EE5\u4E70\u65B0\u7684\u548C\u83D3\u5B50\uFF0C\u6BCF\u79CD\u65B0\u5546\u54C1\u90FD\u4F1A\u591A\u51FA\u4E00\u95F4\u65B0\u53A8\u623F\uFF08\u5DE6\u8FB9\u6309\u94AE\u5207\u6362\uFF09\uFF0C\u4E5F\u80FD\u81EA\u5DF1\u51B3\u5B9A\u4E0A\u67B6\u6216\u4E0B\u67B6\uFF5E",en:"You can buy new wagashi in the shop. Each new product opens a new kitchen (switch with the buttons at the top left), and you can put dishes on or take them off the menu~",ja:"\u30B7\u30E7\u30C3\u30D7\u3067\u65B0\u3057\u3044\u548C\u83D3\u5B50\u304C\u8CB7\u3048\u307E\u3059\u3002\u65B0\u5546\u54C1\u3054\u3068\u306B\u65B0\u3057\u3044\u30AD\u30C3\u30C1\u30F3\u304C\u5897\u3048\uFF08\u5DE6\u4E0A\u306E\u30DC\u30BF\u30F3\u3067\u5207\u308A\u66FF\u3048\uFF09\u3001\u8CA9\u58F2\u306E\u958B\u59CB\u30FB\u505C\u6B62\u3082\u81EA\u7531\u3067\u3059\uFF5E",ko:"\uC0C1\uC810\uC5D0\uC11C \uC0C8 \uD654\uACFC\uC790\uB97C \uC0B4 \uC218 \uC788\uC5B4\uC694. \uC0C8 \uC0C1\uD488\uB9C8\uB2E4 \uC0C8 \uC8FC\uBC29\uC774 \uC0DD\uAE30\uACE0(\uC67C\uCABD \uC704 \uBC84\uD2BC\uC73C\uB85C \uC804\uD658) \uBA54\uB274\uC5D0 \uC62C\uB9AC\uAC70\uB098 \uB0B4\uB9AC\uB294 \uAC83\uB3C4 \uC790\uC720\uC608\uC694~",id:"Kamu bisa membeli wagashi baru di toko. Setiap produk baru membuka dapur baru (ganti lewat tombol kiri atas), dan menu bisa dinaikkan atau diturunkan sesukamu~"},\u5C0F\u591C:{"zh-Hans":"\u5C0F\u591C",en:"Sayo",ja:"\u5C0F\u591C",ko:"\uC0AC\uC694",id:"Sayo"},\u65B0\u624B\u6559\u5B78:{"zh-Hans":"\u65B0\u624B\u6559\u5B66",en:"Tutorial",ja:"\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB",ko:"\uD29C\uD1A0\uB9AC\uC5BC",id:"Tutorial"},\u66AB\u6642\u4E0B\u67B6:{"zh-Hans":"\u6682\u65F6\u4E0B\u67B6",en:"Take off menu",ja:"\u8CA9\u58F2\u505C\u6B62",ko:"\uC7A0\uC2DC \uB0B4\uB9AC\uAE30",id:"Turunkan"},\u83DC\u55AE:{"zh-Hans":"\u83DC\u5355",en:"Menu",ja:"\u30E1\u30CB\u30E5\u30FC",ko:"\uBA54\uB274",id:"Menu"},\u8DF3\u904E\u6559\u5B78:{"zh-Hans":"\u8DF3\u8FC7\u6559\u5B66",en:"Skip tutorial",ja:"\u30B9\u30AD\u30C3\u30D7",ko:"\uD29C\uD1A0\uB9AC\uC5BC \uAC74\uB108\uB6F0\uAE30",id:"Lewati tutorial"},"\u9023\u9EDE\uFF01":{"zh-Hans":"\u8FDE\u70B9\uFF01",en:"Tap fast!",ja:"\u9023\u6253\uFF01",ko:"\uC5F0\uD0C0!",id:"Ketuk cepat!"},\u91CD\u65B0\u4E0A\u67B6:{"zh-Hans":"\u91CD\u65B0\u4E0A\u67B6",en:"Put back on menu",ja:"\u8CA9\u58F2\u518D\u958B",ko:"\uB2E4\uC2DC \uC62C\uB9AC\uAE30",id:"Naikkan lagi"},"\u{1F525} \u6309\u4F4F\u52A0\u71B1":{"zh-Hans":"\u{1F525} \u6309\u4F4F\u52A0\u70ED",en:"\u{1F525} Hold to heat",ja:"\u{1F525} \u62BC\u3057\u3066\u52A0\u71B1",ko:"\u{1F525} \uB20C\uB7EC\uC11C \uAC00\uC5F4",id:"\u{1F525} Tahan untuk memanaskan"},"<b>\u67CF\u9905</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u7C73\u7C89\u7CF0 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86 \u2192 \u67CF\u8449\u5305\u8D77\u4F86 \u2192 \u653E\u9032\u84B8\u7C60\uFF0C\u84B8\u5230\u4EAE\u5149\u6642\u9EDE\u5B83\uFF08\u84B8\u592A\u4E45\u6703\u8B8A\u7CCA\uFF09":{"zh-Hans":"<b>\u67CF\u997C</b>\uFF08\u84B8\u7B3C\u53A8\u623F\uFF09\uFF1A\u7C73\u7C89\u56E2 \u2192 \u7EA2\u8C46\u9985 \u2192 \u70B9\u4F5C\u4E1A\u53F0\u6298\u8D77\u6765 \u2192 \u67CF\u53F6\u5305\u8D77\u6765 \u2192 \u653E\u8FDB\u84B8\u7B3C\uFF0C\u84B8\u5230\u4EAE\u5149\u65F6\u70B9\u5B83\uFF08\u84B8\u592A\u4E45\u4F1A\u53D8\u7CCA\uFF09",en:"<b>Kashiwa Mochi</b> (Steamer Kitchen): rice dough \u2192 red bean \u2192 tap the prep table to fold \u2192 wrap in oak leaf \u2192 put in the steamer and tap it when it turns glossy (too long and it turns mushy)",ja:"<b>\u67CF\u9905</b>\uFF08\u84B8\u7C60\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u7C73\u7C89\u306E\u751F\u5730 \u2192 \u3042\u3093\u3053 \u2192 \u4F5C\u696D\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6298\u308B \u2192 \u67CF\u306E\u8449\u3067\u5305\u3080 \u2192 \u84B8\u7C60\u3078\u3002\u3064\u3084\u304C\u51FA\u305F\u3089\u30BF\u30C3\u30D7\uFF08\u84B8\u3057\u3059\u304E\u308B\u3068\u3079\u3061\u3083\u3063\u3068\u306A\u308B\u3088\uFF09",ko:"<b>\uAC00\uC2DC\uC640\uBAA8\uCE58</b>(\uCC1C\uD1B5 \uC8FC\uBC29): \uC300\uAC00\uB8E8 \uBC18\uC8FD \u2192 \uD325\uC18C \u2192 \uC791\uC5C5\uB300\uB97C \uB20C\uB7EC \uC811\uAE30 \u2192 \uB5A1\uAC08\uB098\uBB34 \uC78E\uC73C\uB85C \uC2F8\uAE30 \u2192 \uCC1C\uD1B5\uC5D0 \uB123\uACE0 \uC724\uAE30\uAC00 \uB098\uBA74 \uB204\uB974\uAE30 (\uB108\uBB34 \uC624\uB798 \uCC0C\uBA74 \uD750\uBB3C\uD574\uC838\uC694)",id:"<b>Kashiwa Mochi</b> (Dapur Kukusan): adonan tepung beras \u2192 pasta kacang merah \u2192 ketuk meja untuk melipat \u2192 bungkus daun ek \u2192 masukkan ke kukusan, ketuk saat mengilap (terlalu lama jadi lembek)"},"<b>\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u5C0F\u9EA5\u9EB5\u5718\uFF08\u60F3\u505A\u8336\u9945\u982D\u5C31\u5148\u52A0\u62B9\u8336\u7C89\uFF09\u2192 \u4F5C\u696D\u53F0\u63C9 3 \u4E0B \u2192 \u7D05\u8C46\u9921 \u2192\uFF08\u6817\u5B50\uFF09\u2192 \u84B8\u7C60\uFF1A\u6309\u4F4F\u52A0\u71B1\uFF0C\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u5E36":{"zh-Hans":"<b>\u6817\u5B50\u9992\u5934\uFF0F\u8336\u9992\u5934</b>\uFF08\u84B8\u7B3C\u53A8\u623F\uFF09\uFF1A\u5C0F\u9EA6\u9762\u56E2\uFF08\u60F3\u505A\u8336\u9992\u5934\u5C31\u5148\u52A0\u62B9\u8336\u7C89\uFF09\u2192 \u4F5C\u4E1A\u53F0\u63C9 3 \u4E0B \u2192 \u7EA2\u8C46\u9985 \u2192\uFF08\u6817\u5B50\uFF09\u2192 \u84B8\u7B3C\uFF1A\u6309\u4F4F\u52A0\u70ED\uFF0C\u6E29\u5EA6\u7EF4\u6301\u5728\u7EFF\u5E26",en:"<b>Chestnut Manju / Tea Manju</b> (Steamer Kitchen): wheat dough (add matcha first for tea manju) \u2192 knead 3 times on the prep table \u2192 red bean \u2192 (chestnut) \u2192 steamer: hold to heat and keep the temperature in the green band",ja:"<b>\u6817\u9945\u982D\uFF0F\u8336\u9945\u982D</b>\uFF08\u84B8\u7C60\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u5C0F\u9EA6\u7C89\u306E\u751F\u5730\uFF08\u8336\u9945\u982D\u306F\u5148\u306B\u62B9\u8336\u3092\u5165\u308C\u308B\uFF09\u2192 \u4F5C\u696D\u53F0\u30673\u56DE\u3053\u306D\u308B \u2192 \u3042\u3093\u3053 \u2192\uFF08\u6817\uFF09\u2192 \u84B8\u7C60\uFF1A\u62BC\u3057\u3066\u52A0\u71B1\u3057\u3001\u6E29\u5EA6\u3092\u7DD1\u306E\u5E2F\u306B\u4FDD\u3064",ko:"<b>\uBC24\uB9CC\uC8FC\uFF0F\uCC28\uB9CC\uC8FC</b>(\uCC1C\uD1B5 \uC8FC\uBC29): \uBC00\uAC00\uB8E8 \uBC18\uC8FD(\uCC28\uB9CC\uC8FC\uB294 \uBA3C\uC800 \uB9D0\uCC28 \uAC00\uB8E8 \uCD94\uAC00) \u2192 \uC791\uC5C5\uB300\uC5D0\uC11C 3\uBC88 \uCE58\uB300\uAE30 \u2192 \uD325\uC18C \u2192 (\uBC24) \u2192 \uCC1C\uD1B5: \uB20C\uB7EC\uC11C \uAC00\uC5F4\uD558\uBA70 \uC628\uB3C4\uB97C \uCD08\uB85D \uB760\uC5D0 \uC720\uC9C0",id:"<b>Manju Kastanye / Manju Teh</b> (Dapur Kukusan): adonan terigu (untuk manju teh tambah matcha dulu) \u2192 uleni 3 kali di meja \u2192 pasta kacang merah \u2192 (kastanye) \u2192 kukusan: tahan untuk memanaskan dan jaga suhu di pita hijau"},"<b>\u6700\u4E2D</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE\u653E\u70E4\u76AE\u53F0\uFF0C\u70E4\u5230\u9165\u8106\u6642\u9EDE\u5B83 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u76DB\u76E4\u5B8C\u6210":{"zh-Hans":"<b>\u6700\u4E2D</b>\uFF08\u70E7\u70E4\u53A8\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE\u653E\u70E4\u76AE\u53F0\uFF0C\u70E4\u5230\u9165\u8106\u65F6\u70B9\u5B83 \u2192 \u7EA2\u8C46\u9985 \u2192 \u70B9\u76DB\u76D8\u5B8C\u6210",en:"<b>Monaka</b> (Griddle Kitchen): put a wafer on the toaster and tap it when crisp \u2192 red bean \u2192 tap the plate to finish",ja:"<b>\u6700\u4E2D</b>\uFF08\u713C\u304D\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u6700\u4E2D\u306E\u76AE\u3092\u76AE\u713C\u304D\u53F0\u306B\u7F6E\u304D\u3001\u30B5\u30AF\u30B5\u30AF\u306B\u306A\u3063\u305F\u3089\u30BF\u30C3\u30D7 \u2192 \u3042\u3093\u3053 \u2192 \u76BF\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5B8C\u6210",ko:"<b>\uBAA8\uB098\uCE74</b>(\uAD7D\uAE30 \uC8FC\uBC29): \uBAA8\uB098\uCE74 \uAECD\uC9C8\uC744 \uAD7D\uB294 \uB300\uC5D0 \uB193\uACE0 \uBC14\uC0AD\uD574\uC9C0\uBA74 \uB204\uB974\uAE30 \u2192 \uD325\uC18C \u2192 \uC811\uC2DC\uB97C \uB20C\uB7EC \uC644\uC131",id:"<b>Monaka</b> (Dapur Panggang): taruh kulit monaka di pemanggang, ketuk saat renyah \u2192 pasta kacang merah \u2192 ketuk piring untuk selesai"},"<b>\u9285\u947C\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u9EB5\u7CCA\u5012\u9285\u677F\uFF0C\u5192\u6CE1\u6642\u9EDE\u4E00\u4E0B\u7FFB\u9762\uFF0C\u70E4\u597D\u518D\u9EDE\u62FF\u8D77\uFF1B\u505A\u5169\u7247 \u2192 \u7D05\u8C46\u9921 \u2192 \u76DB\u76E4":{"zh-Hans":"<b>\u94DC\u9523\u70E7</b>\uFF08\u70E7\u70E4\u53A8\u623F\uFF09\uFF1A\u9762\u7CCA\u5012\u94DC\u677F\uFF0C\u5192\u6CE1\u65F6\u70B9\u4E00\u4E0B\u7FFB\u9762\uFF0C\u70E4\u597D\u518D\u70B9\u62FF\u8D77\uFF1B\u505A\u4E24\u7247 \u2192 \u7EA2\u8C46\u9985 \u2192 \u76DB\u76D8",en:"<b>Dorayaki</b> (Griddle Kitchen): pour batter on the griddle, tap once to flip when bubbles appear, tap again when done; make two \u2192 red bean \u2192 plate",ja:"<b>\u3069\u3089\u713C\u304D</b>\uFF08\u713C\u304D\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u751F\u5730\u3092\u9285\u677F\u306B\u6D41\u3057\u3001\u6CE1\u304C\u51FA\u305F\u30891\u56DE\u30BF\u30C3\u30D7\u3057\u3066\u8FD4\u3057\u3001\u713C\u3051\u305F\u3089\u3082\u3046\u4E00\u5EA6\u30BF\u30C3\u30D7\u30022\u679A\u4F5C\u308B \u2192 \u3042\u3093\u3053 \u2192 \u76BF",ko:"<b>\uB3C4\uB77C\uC57C\uD0A4</b>(\uAD7D\uAE30 \uC8FC\uBC29): \uBC18\uC8FD\uC744 \uCCA0\uD310\uC5D0 \uBD93\uACE0 \uAC70\uD488\uC774 \uB098\uBA74 \uD55C \uBC88 \uB20C\uB7EC \uB4A4\uC9D1\uACE0, \uB2E4 \uAD6C\uC6CC\uC9C0\uBA74 \uB2E4\uC2DC \uB20C\uB7EC \uAEBC\uB0B4\uC694. \uB450 \uC7A5 \uB9CC\uB4E4\uAE30 \u2192 \uD325\uC18C \u2192 \uC811\uC2DC",id:"<b>Dorayaki</b> (Dapur Panggang): tuang adonan ke plat, ketuk sekali untuk membalik saat ada gelembung, ketuk lagi saat matang; buat dua \u2192 pasta kacang merah \u2192 piring"},"<b>\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u5148\u9EDE\u70E4\u6A21\u9078\u5F62\u72C0 \u2192 \u9EB5\u7CCA \u2192 \u9921 \u2192 \u9EB5\u7CCA\u84CB\u4E0A\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\u3001\u70E4\u597D\u518D\u9EDE\u5B83":{"zh-Hans":"<b>\u9CB7\u9C7C\u70E7\uFF0F\u4ECA\u5DDD\u70E7</b>\uFF08\u70E7\u70E4\u53A8\u623F\uFF09\uFF1A\u5148\u70B9\u70E4\u6A21\u9009\u5F62\u72B6 \u2192 \u9762\u7CCA \u2192 \u9985 \u2192 \u9762\u7CCA\u76D6\u4E0A\uFF0C\u6293\u65F6\u673A\u7FFB\u9762\u3001\u70E4\u597D\u518D\u70B9\u5B83",en:"<b>Taiyaki / Imagawayaki</b> (Griddle Kitchen): tap a mold to choose the shape \u2192 batter \u2192 filling \u2192 batter to close; flip at the right moment and tap it when done",ja:"<b>\u305F\u3044\u713C\u304D\uFF0F\u4ECA\u5DDD\u713C</b>\uFF08\u713C\u304D\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u578B\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5F62\u3092\u9078\u3076 \u2192 \u751F\u5730 \u2192 \u9921 \u2192 \u751F\u5730\u3067\u3075\u305F\u3092\u3059\u308B\u3002\u30BF\u30A4\u30DF\u30F3\u30B0\u3088\u304F\u8FD4\u3057\u3001\u713C\u3051\u305F\u3089\u30BF\u30C3\u30D7",ko:"<b>\uBD95\uC5B4\uBE75\uFF0F\uC774\uB9C8\uAC00\uC640\uC57C\uD0A4</b>(\uAD7D\uAE30 \uC8FC\uBC29): \uD2C0\uC744 \uB20C\uB7EC \uBAA8\uC591 \uACE0\uB974\uAE30 \u2192 \uBC18\uC8FD \u2192 \uC18C \u2192 \uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30. \uD0C0\uC774\uBC0D \uB9DE\uCDB0 \uB4A4\uC9D1\uACE0 \uB2E4 \uAD6C\uC6CC\uC9C0\uBA74 \uB204\uB974\uAE30",id:"<b>Taiyaki / Imagawayaki</b> (Dapur Panggang): ketuk cetakan untuk memilih bentuk \u2192 adonan \u2192 isian \u2192 tutup dengan adonan; balik di waktu yang tepat dan ketuk saat matang"},"<b>\u5361\u65AF\u7279\u62C9</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u86CB\u7CD5\u9EB5\u7CCA \u2192 \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 3 \u5200\uFF0C\u8D8A\u5E73\u5747\u8D8A\u9AD8\u5206":{"zh-Hans":"<b>\u5361\u65AF\u7279\u62C9</b>\uFF08\u70E4\u7BB1\u53A8\u623F\uFF09\uFF1A\u86CB\u7CD5\u9762\u7CCA \u2192 \u70E4\u7BB1\u63A7\u6E29 \u2192 \u5200\u5B50\u5207 3 \u5200\uFF0C\u8D8A\u5E73\u5747\u8D8A\u9AD8\u5206",en:"<b>Castella</b> (Oven Kitchen): cake batter \u2192 oven heat control \u2192 knife cuts 3 times; the more even, the higher the score",ja:"<b>\u30AB\u30B9\u30C6\u30E9</b>\uFF08\u30AA\u30FC\u30D6\u30F3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u30AB\u30B9\u30C6\u30E9\u306E\u751F\u5730 \u2192 \u30AA\u30FC\u30D6\u30F3\u306E\u6E29\u5EA6\u7BA1\u7406 \u2192 \u30CA\u30A4\u30D5\u30673\u56DE\u5207\u308B\u3002\u5747\u7B49\u306A\u307B\u3069\u9AD8\u5F97\u70B9",ko:"<b>\uCE74\uC2A4\uD154\uB77C</b>(\uC624\uBE10 \uC8FC\uBC29): \uCF00\uC774\uD06C \uBC18\uC8FD \u2192 \uC624\uBE10 \uC628\uB3C4 \uC870\uC808 \u2192 \uCE7C\uB85C 3\uBC88 \uC790\uB974\uAE30. \uACE0\uB97C\uC218\uB85D \uC810\uC218\uAC00 \uB192\uC544\uC694",id:"<b>Castella</b> (Dapur Oven): adonan kue \u2192 kontrol suhu oven \u2192 potong 3 kali dengan pisau; makin rata makin tinggi nilainya"},"<b>\u5FA9\u53E4\u786C\u5E03\u4E01</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u5E03\u4E01\u6DB2 \u2192 \u70E4\u7BB1\u9694\u6C34\u63A7\u6EAB \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2\uFF0C\u5728\u7DA0\u5340\u653E\u958B":{"zh-Hans":"<b>\u590D\u53E4\u786C\u5E03\u4E01</b>\uFF08\u70E4\u7BB1\u53A8\u623F\uFF09\uFF1A\u5E03\u4E01\u6DB2 \u2192 \u70E4\u7BB1\u9694\u6C34\u63A7\u6E29 \u2192 \u7126\u7CD6 \u2192\uFF08\u6A31\u6843\uFF09\u2192 \u55B7\u67AA\u7099\u70E7\uFF0C\u5728\u7EFF\u533A\u653E\u5F00",en:"<b>Retro Hard Pudding</b> (Oven Kitchen): pudding mix \u2192 oven water-bath heat control \u2192 caramel \u2192 (cherry) \u2192 torch; release in the green zone",ja:"<b>\u6614\u306A\u304C\u3089\u306E\u56FA\u3081\u30D7\u30EA\u30F3</b>\uFF08\u30AA\u30FC\u30D6\u30F3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u30D7\u30EA\u30F3\u6DB2 \u2192 \u30AA\u30FC\u30D6\u30F3\u306E\u6E6F\u305B\u3093\u6E29\u5EA6\u7BA1\u7406 \u2192 \u30AB\u30E9\u30E1\u30EB \u2192\uFF08\u3055\u304F\u3089\u3093\u307C\uFF09\u2192 \u30D0\u30FC\u30CA\u30FC\u3067\u7099\u308B\u3002\u7DD1\u306E\u7BC4\u56F2\u3067\u96E2\u3059",ko:"<b>\uBCF5\uACE0\uD48D \uB531\uB531 \uD478\uB529</b>(\uC624\uBE10 \uC8FC\uBC29): \uD478\uB529 \uC561 \u2192 \uC624\uBE10 \uC911\uD0D5 \uC628\uB3C4 \uC870\uC808 \u2192 \uCE90\uB7EC\uBA5C \u2192 (\uCCB4\uB9AC) \u2192 \uD1A0\uCE58\uB85C \uADF8\uC744\uB9AC\uAE30. \uCD08\uB85D \uBC94\uC704\uC5D0\uC11C \uB193\uAE30",id:"<b>Puding Padat Retro</b> (Dapur Oven): cairan puding \u2192 kontrol suhu au bain-marie \u2192 karamel \u2192 (ceri) \u2192 bakar dengan torch; lepas di zona hijau"},"<b>\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192 \u7D05\u8C46\u9921 \u2192 \u5012\u9032\u7F8A\u7FB9\u6A21\uFF0C\u51DD\u56FA\u525B\u597D\u6642\u53D6\u51FA\uFF0C\u518D\u5207\u6210 4 \u584A":{"zh-Hans":"<b>\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192 \u7EA2\u8C46\u9985 \u2192 \u5012\u8FDB\u7F8A\u7FB9\u6A21\uFF0C\u51DD\u56FA\u521A\u597D\u65F6\u53D6\u51FA\uFF0C\u518D\u5207\u6210 4 \u5757",en:"<b>Mizu Yokan / Matcha Yokan</b> (Chilled Kitchen): agar \u2192 (matcha) \u2192 red bean \u2192 pour into the yokan mold, take it out when it has just set, then cut into 4",ja:"<b>\u6C34\u3088\u3046\u304B\u3093\uFF0F\u62B9\u8336\u3088\u3046\u304B\u3093</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\uFF09\u2192 \u3042\u3093\u3053 \u2192 \u3088\u3046\u304B\u3093\u578B\u306B\u6D41\u3057\u3001\u3061\u3087\u3046\u3069\u56FA\u307E\u3063\u305F\u3089\u53D6\u308A\u51FA\u3057\u30664\u3064\u306B\u5207\u308B",ko:"<b>\uBBF8\uC988\uC694\uCE78\uFF0F\uB9D0\uCC28 \uC694\uCE78</b>(\uB0C9\uACFC \uC8FC\uBC29): \uC6B0\uBB34 \u2192 (\uB9D0\uCC28 \uAC00\uB8E8) \u2192 \uD325\uC18C \u2192 \uC694\uCE78 \uD2C0\uC5D0 \uBD93\uACE0 \uC54C\uB9DE\uAC8C \uAD73\uC73C\uBA74 \uAEBC\uB0B4 4\uC870\uAC01\uC73C\uB85C \uC790\uB974\uAE30",id:"<b>Mizu Yokan / Yokan Matcha</b> (Dapur Dingin): agar \u2192 (matcha) \u2192 pasta kacang merah \u2192 tuang ke cetakan yokan, angkat saat baru mengeras, lalu potong jadi 4"},"<b>\u8568\u9905</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u8568\u7C89\u9032\u934B \u2192 \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\u9867\u706B\u5019 \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9023\u9EDE\u9EC3\u8C46\u7C89":{"zh-Hans":"<b>\u8568\u997C</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u8568\u7C89\u8FDB\u9505 \u2192 \u4E00\u8FB9\u716E\u4E00\u8FB9\u6405\u62CC\u987E\u706B\u5019 \u2192 \u5200\u5B50\u5207 3 \u5757 \u2192 \u8FDE\u70B9\u9EC4\u8C46\u7C89",en:"<b>Warabimochi</b> (Chilled Kitchen): starch into the pot \u2192 stir while cooking and watch the heat \u2192 knife cuts 3 pieces \u2192 tap kinako rapidly",ja:"<b>\u308F\u3089\u3073\u9905</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u308F\u3089\u3073\u7C89\u3092\u934B\u3078 \u2192 \u716E\u306A\u304C\u3089\u6DF7\u305C\u3066\u706B\u52A0\u6E1B\u3092\u898B\u308B \u2192 \u30CA\u30A4\u30D5\u30673\u3064\u306B\u5207\u308B \u2192 \u304D\u306A\u7C89\u3092\u9023\u6253",ko:"<b>\uC640\uB77C\uBE44\uBAA8\uCE58</b>(\uB0C9\uACFC \uC8FC\uBC29): \uC804\uBD84\uC744 \uB0C4\uBE44\uC5D0 \u2192 \uB053\uC774\uBA74\uC11C \uC800\uC73C\uBA70 \uBD88 \uC870\uC808 \u2192 \uCE7C\uB85C 3\uC870\uAC01 \u2192 \uCF69\uAC00\uB8E8 \uC5F0\uD0C0",id:"<b>Warabimochi</b> (Dapur Dingin): tepung ke panci \u2192 aduk sambil memasak dan jaga api \u2192 pisau potong 3 \u2192 ketuk cepat tepung kedelai"},"<b>\u9921\u871C\uFF0F\u871C\u8C46</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u9EDE\u73BB\u7483\u76C5\uFF0C\u518D\u81EA\u7531\u64FA\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF1B\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206":{"zh-Hans":"<b>\u9985\u871C\uFF0F\u871C\u8C46</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u70B9\u73BB\u7483\u76C5\uFF0C\u518D\u81EA\u7531\u6446\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7EA2\u8C46\u9985\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF1B\u79CD\u7C7B\u8D8A\u591A\u8D8A\u9AD8\u5206",en:"<b>Anmitsu / Mamemitsu</b> (Chilled Kitchen): tap the glass bowl, then arrange agar, sweet beans, fruit, red bean, ice cream and kuromitsu freely; more variety scores higher",ja:"<b>\u3042\u3093\u307F\u3064\uFF0F\u8C46\u304B\u3093</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u30AC\u30E9\u30B9\u306E\u5668\u3092\u30BF\u30C3\u30D7\u3057\u3001\u5BD2\u5929\u3001\u871C\u8C46\u3001\u30D5\u30EB\u30FC\u30C4\u3001\u3042\u3093\u3053\u3001\u30A2\u30A4\u30B9\u3001\u9ED2\u871C\u3092\u81EA\u7531\u306B\u76DB\u308B\u3002\u7A2E\u985E\u304C\u591A\u3044\u307B\u3069\u9AD8\u5F97\u70B9",ko:"<b>\uC548\uBBF8\uC4F0\uFF0F\uBBF8\uC4F0\uB9C8\uBA54</b>(\uB0C9\uACFC \uC8FC\uBC29): \uC720\uB9AC \uADF8\uB987\uC744 \uB204\uB978 \uB4A4 \uC6B0\uBB34, \uBBF8\uC4F0\uB9C8\uBA54 \uCF69, \uACFC\uC77C, \uD325\uC18C, \uC544\uC774\uC2A4\uD06C\uB9BC, \uD751\uB2F9 \uC2DC\uB7FD\uC744 \uC790\uC720\uB86D\uAC8C \uB2F4\uAE30. \uC885\uB958\uAC00 \uB9CE\uC744\uC218\uB85D \uACE0\uB4DD\uC810",id:"<b>Anmitsu / Mamemitsu</b> (Dapur Dingin): ketuk mangkuk kaca, lalu tata agar, kacang manis, buah, pasta kacang merah, es krim, dan sirup hitam sesukamu; makin beragam makin tinggi"},"<b>\u51B0\u6DC7\u6DCB\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE \u2192 \u51B0\u6DC7\u6DCB\uFF08\u62B9\u8336\u7C89\uFF1D\u62B9\u8336\u53E3\u5473\u3001\u6C34\u679C\uFF1D\u8349\u8393\u53E3\u5473\uFF09\u2192\uFF08\u7D05\u8C46\u9921\uFF09\u2192 \u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF1B\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316":{"zh-Hans":"<b>\u51B0\u6DC7\u6DCB\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u53A8\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE \u2192 \u51B0\u6DC7\u6DCB\uFF08\u62B9\u8336\u7C89\uFF1D\u62B9\u8336\u53E3\u5473\u3001\u6C34\u679C\uFF1D\u8349\u8393\u53E3\u5473\uFF09\u2192\uFF08\u7EA2\u8C46\u9985\uFF09\u2192 \u70B9\u300C\u5B8C\u6210\u300D\u76D8\uFF1B\u9A6C\u4E0A\u4EA4\u7ED9\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u4F1A\u878D\u5316",en:'<b>Ice Cream Monaka</b> (Chilled Kitchen): monaka wafer \u2192 ice cream (matcha = matcha flavor, fruit = strawberry flavor) \u2192 (red bean) \u2192 tap the "Finish" plate; serve right away or it melts',ja:"<b>\u30A2\u30A4\u30B9\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u6700\u4E2D\u306E\u76AE \u2192 \u30A2\u30A4\u30B9\uFF08\u62B9\u8336\uFF1D\u62B9\u8336\u5473\u3001\u30D5\u30EB\u30FC\u30C4\uFF1D\u3044\u3061\u3054\u5473\uFF09\u2192\uFF08\u3042\u3093\u3053\uFF09\u2192\u300C\u5B8C\u6210\u300D\u306E\u76BF\u3092\u30BF\u30C3\u30D7\u3002\u3059\u3050\u6E21\u3055\u306A\u3044\u3068\u6EB6\u3051\u307E\u3059",ko:"<b>\uC544\uC774\uC2A4\uD06C\uB9BC \uBAA8\uB098\uCE74</b>(\uB0C9\uACFC \uC8FC\uBC29): \uBAA8\uB098\uCE74 \uAECD\uC9C8 \u2192 \uC544\uC774\uC2A4\uD06C\uB9BC(\uB9D0\uCC28 \uAC00\uB8E8=\uB9D0\uCC28 \uB9DB, \uACFC\uC77C=\uB538\uAE30 \uB9DB) \u2192 (\uD325\uC18C) \u2192 \u300C\uC644\uC131\u300D \uC811\uC2DC \uB204\uB974\uAE30. \uBC14\uB85C \uC8FC\uC9C0 \uC54A\uC73C\uBA74 \uB179\uC544\uC694",id:'<b>Monaka Es Krim</b> (Dapur Dingin): kulit monaka \u2192 es krim (matcha = rasa matcha, buah = rasa stroberi) \u2192 (pasta kacang merah) \u2192 ketuk piring "Selesai"; segera sajikan atau akan meleleh'},"<b>\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6</b>\uFF08\u7CD6\u98F4\u5EDA\u623F\uFF09\uFF1A\u7AF9\u7C64 \u2192 \u9999\u8549\u6216\u860B\u679C \u2192 \u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF08\u6309\u4F4F\u6D78\u5165\uFF09\u2192\uFF08\u5F69\u7CD6\uFF09\u2192 \u653E\u51B7\u537B\u67B6\uFF0C\u4E0D\u9ECF\u624B\u6642\u9EDE\u5B83":{"zh-Hans":"<b>\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u82F9\u679C\u7CD6</b>\uFF08\u7CD6\u9974\u53A8\u623F\uFF09\uFF1A\u7AF9\u7B7E \u2192 \u9999\u8549\u6216\u82F9\u679C \u2192 \u5DE7\u514B\u529B\u6216\u7CD6\u6D46\uFF08\u6309\u4F4F\u6D78\u5165\uFF09\u2192\uFF08\u5F69\u7CD6\uFF09\u2192 \u653E\u51B7\u5374\u67B6\uFF0C\u4E0D\u9ECF\u624B\u65F6\u70B9\u5B83",en:"<b>Chocolate Banana / Candy Apple</b> (Candy Kitchen): skewer \u2192 banana or apple \u2192 chocolate or syrup (hold to dip) \u2192 (sprinkles) \u2192 cooling rack; tap it when it's no longer sticky",ja:"<b>\u30C1\u30E7\u30B3\u30D0\u30CA\u30CA\uFF0F\u308A\u3093\u3054\u98F4</b>\uFF08\u98F4\u30AD\u30C3\u30C1\u30F3\uFF09\uFF1A\u7AF9\u4E32 \u2192 \u30D0\u30CA\u30CA\u304B\u308A\u3093\u3054 \u2192 \u30C1\u30E7\u30B3\u304B\u98F4\uFF08\u62BC\u3057\u3066\u6D78\u3059\uFF09\u2192\uFF08\u30AB\u30E9\u30FC\u30B9\u30D7\u30EC\u30FC\uFF09\u2192 \u51B7\u5374\u30E9\u30C3\u30AF\u3002\u3079\u305F\u3064\u304B\u306A\u304F\u306A\u3063\u305F\u3089\u30BF\u30C3\u30D7",ko:"<b>\uCD08\uCF54\uBC14\uB098\uB098\uFF0F\uC0AC\uACFC \uC0AC\uD0D5</b>(\uC0AC\uD0D5 \uC8FC\uBC29): \uAF2C\uCE58 \u2192 \uBC14\uB098\uB098\uB098 \uC0AC\uACFC \u2192 \uCD08\uCF5C\uB9BF\uC774\uB098 \uC2DC\uB7FD(\uB20C\uB7EC\uC11C \uB2F4\uADF8\uAE30) \u2192 (\uC0C9\uC0C9 \uC124\uD0D5) \u2192 \uC2DD\uD798\uB300. \uB048\uC801\uC784\uC774 \uC5C6\uC5B4\uC9C0\uBA74 \uB204\uB974\uAE30",id:"<b>Pisang Cokelat / Apel Karamel</b> (Dapur Permen): tusuk \u2192 pisang atau apel \u2192 cokelat atau sirup (tahan untuk mencelup) \u2192 (taburan gula) \u2192 rak pendingin; ketuk saat tidak lengket lagi"}};var Pa=[{id:"steam",e:"\u{1F9FA}",n:"\u84B8\u7C60\u5EDA\u623F",s:"\u84B8\u7C60"},{id:"yaki",e:"\u{1F525}",n:"\u71D2\u70E4\u5EDA\u623F",s:"\u71D2\u70E4"},{id:"oven",e:"\u{1F382}",n:"\u70E4\u7BB1\u5EDA\u623F",s:"\u70E4\u7BB1"},{id:"cold",e:"\u{1F9CA}",n:"\u51B7\u83D3\u5EDA\u623F",s:"\u51B7\u83D3"},{id:"candy",e:"\u{1F36C}",n:"\u7CD6\u98F4\u5EDA\u623F",s:"\u7CD6\u98F4"}],Vn=[{k:"kashiwa",e:"\u{1F343}",n:"\u67CF\u9905",kit:"steam",price:2200,sell:210,shelf:75,sc:1.1,d:"\u7C73\u7C89\u7CF0\u5305\u7D05\u8C46\u3001\u6298\u8D77\u4F86\u3001\u5305\u4E0A\u67CF\u8449\uFF0C\u653E\u9032\u84B8\u7C60\u84B8\u5230\u525B\u597D\uFF08\u7AEF\u5348\u7684\u5473\u9053\uFF09",stale:"\u84B8\u592A\u4E45\u8B8A\u786C\u4E86"},{k:"kurimanju",e:"\u{1F330}",n:"\u9945\u982D",full:"\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D",kit:"steam",price:3e3,sell:260,shelf:80,sc:1.15,d:"\u63C9\u9EB5\u3001\u5305\u7D05\u8C46\uFF0C\u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF1B\u52A0\u6817\u5B50\u662F\u6817\u5B50\u9945\u982D\uFF0C\u63C9\u9EB5\u524D\u52A0\u62B9\u8336\u7C89\u662F\u8336\u9945\u982D",stale:"\u8B8A\u4E7E\u4E86"},{k:"monaka",e:"\u{1F960}",n:"\u6700\u4E2D",kit:"yaki",price:2800,sell:240,shelf:90,sc:1.1,d:"\u70E4\u51FA\u9165\u8106\u7684\u6700\u4E2D\u76AE\uFF0C\u586B\u4E0A\u7D05\u8C46\u9921\u593E\u8D77\u4F86",stale:"\u76AE\u53D7\u6F6E\u4E86"},{k:"dorayaki",e:"\u{1F95E}",n:"\u9285\u947C\u71D2",kit:"yaki",price:2600,sell:230,shelf:80,sc:1.1,d:"\u9285\u677F\u4E0A\u70E4\u5169\u7247\u9B06\u9905\uFF0C\u5192\u6CE1\u6642\u7FFB\u9762\uFF0C\u593E\u4E0A\u7D05\u8C46\u9921",stale:"\u8B8A\u4E7E\u4E86"},{k:"taiyaki",e:"\u{1F41F}",n:"\u9BDB\u9B5A\u71D2",full:"\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2",kit:"yaki",price:2400,sell:200,shelf:70,sc:1.15,d:"\u9EB5\u7CCA\u3001\u7D05\u8C46\u9921\u3001\u9EB5\u7CCA\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\uFF1B\u7528\u5713\u6A21\u5C31\u662F\u4ECA\u5DDD\u71D2",stale:"\u76AE\u8B8A\u8EDF\u4E86"},{k:"castella",e:"\u{1F9C8}",n:"\u5361\u65AF\u7279\u62C9",kit:"oven",price:4800,sell:360,shelf:110,sc:.8,d:"\u70E4\u7BB1\u63A7\u6EAB\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5\uFF0C\u518D\u7528\u5200\u5207\u6210\u6F02\u4EAE\u7684\u7B49\u5206",stale:"\u8B8A\u4E7E\u4E86"},{k:"pudding",e:"\u{1F36E}",n:"\u786C\u5E03\u4E01",full:"\u5FA9\u53E4\u786C\u5E03\u4E01",kit:"oven",price:5e3,sell:420,shelf:100,sc:1.1,d:"\u9694\u6C34\u63A7\u6EAB\u70E4\u5E03\u4E01\uFF0C\u6DCB\u4E0A\u7126\u7CD6\u7528\u5674\u69CD\u7099\u71D2",stale:"\u7126\u7CD6\u5316\u6389\u4E86"},{k:"yokan",e:"\u{1F7EB}",n:"\u6C34\u7F8A\u7FB9",full:"\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9",kit:"cold",price:3200,sell:280,shelf:90,sc:.85,d:"\u5012\u9032\u6A21\u5177\u7B49\u5B83\u51DD\u56FA\uFF08\u5225\u592A\u65E9\u4E5F\u5225\u592A\u665A\uFF09\uFF0C\u518D\u7CBE\u6E96\u5207\u584A\uFF1B\u52A0\u62B9\u8336\u7C89\u662F\u62B9\u8336\u7F8A\u7FB9",stale:"\u51FA\u6C34\u4E86"},{k:"warabi",e:"\u{1FAE7}",n:"\u8568\u9905",kit:"cold",price:3500,sell:300,shelf:70,sc:1.05,d:"\u908A\u716E\u908A\u652A\u62CC\u9867\u706B\u5019\uFF0C\u5207\u584A\u5F8C\u6CBE\u6EFF\u9EC3\u8C46\u7C89",stale:"\u8B8A\u786C\u4E86"},{k:"anmitsu",e:"\u{1F368}",n:"\u9921\u871C",full:"\u9921\u871C\uFF0F\u871C\u8C46",kit:"cold",price:4200,sell:380,shelf:80,sc:1,d:"\u73BB\u7483\u76C5\u88E1\u81EA\u7531\u64FA\u76E4\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF0C\u7A2E\u985E\u8D8A\u8C50\u5BCC\u8D8A\u9AD8\u5206",stale:"\u51B0\u6DC7\u6DCB\u878D\u4E86"},{k:"icemonaka",e:"\u{1F366}",n:"\u51B0\u6DC7\u6DCB\u6700\u4E2D",kit:"cold",price:4500,sell:340,shelf:14,sc:1.1,d:"\u6700\u4E2D\u76AE\u593E\u51B0\u6DC7\u6DCB\uFF0C\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316",stale:"\u878D\u5316\u4E86"},{k:"chocobanana",e:"\u{1F34C}",n:"\u7CD6\u8863\u6C34\u679C",full:"\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6",kit:"candy",price:3800,sell:320,shelf:90,sc:.8,d:"\u6C34\u679C\u4E32\u7AF9\u7C64\uFF0C\u88F9\u4E0A\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF0C\u653E\u4E0A\u51B7\u537B\u67B6\u5224\u65B7\u51DD\u56FA\u6642\u6A5F",stale:"\u7CD6\u8863\u51FA\u6C57\u4E86"}],Di=Object.fromEntries(Vn.map(i=>[i.k,i]));function f0(i,e,t){let n=document.createElement(i);return n.className=e,t.appendChild(n),n}function p0(i,e,t,n,s,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}var Bs=(i,e,t)=>Math.max(e,Math.min(t,i)),m0=new et(16050116),g0=new et(2759186);function fu(i){let{scene:e,BY:t,L:n,toast:s,floatText:a,tween:r,pop:o,flyTo:l,shake:c,toon:f,ol:p,mesh:d,canvasTex:m,bowl:w,root:R,olMat:g}=i,u=j,b=1.32,D=2.64,k=.94,A={},L=[],_=[],E="main",W=null,G=0,q=(P,y)=>f(P,y),z=(P,y,C,v,de)=>{let ce=p(d(new Kt(P,18,12),q(y)),1.07);return ce.scale.set(C||1,v||1,de||1),ce},$=(P,y,C,v,de)=>p(d(new Pt(P,y,C,de||22),q(v)),1.06),F=(P,y,C,v)=>p(d(new rn(P,y,C),q(v)),1.04),V=(P,y,C,v)=>(P.position.set(y||0,C||0,v||0),P);function he(P){return P.traverse(y=>{y.isMesh&&y.material&&y.material!==g&&y.material.color&&(y.material=y.material.clone(),y.userData.c0=y.material.color.clone())}),P}function ne(P,y){P.traverse(C=>{let v=C.userData.c0;if(!v)return;let de=C.material.color;de.copy(v),y<1?de.lerp(m0,(1-y)*.7):y>1&&de.lerp(g0,Math.min(1,y-1)*.85)})}let be=(P,y,C,v,de,ce,re)=>{let oe=z(y,C,1,re||1,1);return V(oe,v,de,ce),P.add(oe),oe};function te(P,y){y=y||{};let C=new Ct,v=(ce,re,oe,_e)=>(V(ce,re,oe,_e),C.add(ce),ce),de=(ce,re)=>{let oe=new Ct;oe.add(z(.3,15123852,1.12,.5,.82));for(let _e=0;_e<5;_e++){let Pe=_e/5*6.28;oe.add(V(z(.034,15981736,1,.5,1),Math.cos(Pe)*.1,.14,Math.sin(Pe)*.08))}return oe.position.y=ce,oe.rotation.z=re||0,C.add(oe),oe};switch(P){case"kashiwa":{v(z(.34,5212730,1.35,.1,.92),0,.04,0).rotation.y=.15,v(z(.27,y.pink?16173524:16643818,1,.62,.8),0,.17,0);let ce=v(z(.31,6265414,1.3,.11,.55),0,.31,.1);ce.rotation.x=-.35;break}case"kurimanju":{v($(.3,.3,.05,15254666),0,.03,0);let ce=p(d(new Kt(.3,24,14,0,Math.PI*2,0,Math.PI/2),q(y.v==="tea"?9675610:11892282,{side:Xt})),1.06);if(ce.scale.y=.85,v(ce,0,.05,0),y.v==="tea")v(z(.06,6257208,1,.5,1),0,.3,0);else{v(z(.1,14460994,1,.8,1),0,.29,0);for(let re=0;re<3;re++)v(z(.02,16111482),(re-1)*.05,.37,.03)}break}case"monaka":de(.07),v($(.27,.27,.1,5908002),0,.17,0),de(.3,.1);break;case"icemonaka":{de(.07);let ce=y.v==="matcha"?11130250:y.v==="berry"?16165309:16773324;v(z(.2,ce),-.03,.27,0),y.two&&v(z(.17,y.v2||16773324),.12,.38,.02),de(.34,.35).position.x=.18;break}case"dorayaki":v(z(.3,12614198,1,.42,1),0,.09),v($(.27,.27,.1,5908002),0,.22),v(z(.3,13206847,1,.42,1),0,.34),v(z(.08,14459738,1,.3,1),0,.46);break;case"taiyaki":{if(y.v==="imagawa"){v($(.3,.3,.16,14195260),0,.1),v($(.2,.2,.03,15118938),0,.2);for(let re=0;re<6;re++){let oe=F(.28,.01,.015,12089896);oe.position.set(0,.22,0),oe.rotation.y=re/6*3.14,C.add(oe)}break}v(z(.28,14195003,1.4,.75,.4),0,.17);let ce=v(p(d(new Vi(.15,.26,3),q(14195003)),1.06),.47,.17,0);ce.rotation.z=-Math.PI/2,ce.scale.set(1,1,.35),v(z(.034,2759186),-.3,.26,.12);for(let re=0;re<3;re++)v(F(.015,.22,.08,12089896),-.05+re*.13,.16,.1);break}case"castella":{let ce=y.w||[.25,.25,.25,.25],re=.92,oe=-re/2;ce.forEach((_e,Pe)=>{let x=Math.max(.02,re*_e-.03),B=new Ct;B.add(V(F(x,.03,.36,12159562),0,.02)),B.add(V(F(x,.17,.36,15911778),0,.12)),B.add(V(F(x,.03,.36,11038510),0,.22)),B.position.set(oe+re*_e/2,0,Pe%2?.02:-.02),B.rotation.z=(Pe-(ce.length-1)/2)*.05,C.add(B),oe+=re*_e});break}case"pudding":{v($(.38,.38,.03,16644851),0,.02),v($(.26,.2,.28,15912814),0,.17),v(z(.27,8206868,1,.22,1),0,.32);for(let ce=0;ce<4;ce++){let re=ce*1.6+.4;v(z(.045,8206868,1,2.2,1),Math.cos(re)*.25,.26,Math.sin(re)*.25)}y.torch&&v(z(.2,3807240,1,.12,1),0,.36),y.cherry&&v(z(.07,14164778),0,.42);break}case"yokan":{v(F(.95,.03,.46,2038296),0,.015);let ce=y.w||[.25,.25,.25,.25],re=.86,oe=-re/2,_e=y.v==="matcha"?7311162:5909028;ce.forEach(Pe=>{let x=Math.max(.02,re*Pe-.03),B=v(F(x,.14,.34,_e),oe+re*Pe/2,.1);v(F(x*.9,.012,.3,y.v==="matcha"?9680214:9062970),oe+re*Pe/2,.172),oe+=re*Pe});break}case"warabi":{v(F(.82,.03,.44,2038296),0,.015);let ce=Bs(y.coat==null?1:y.coat,0,1),re=new et(15327171).lerp(new et(13739355),.25+ce*.75);for(let oe=0;oe<3;oe++){let _e=v(F(.2,.15,.2,re.getHex()),-.24+oe*.24,.1,oe%2?.04:-.03);_e.rotation.y=oe*.3}for(let oe=0;oe<6;oe++)v(z(.02,13739355,1,.4,1),(oe-2.5)*.12,.04,oe%2?.15:-.15);break}case"anmitsu":{let ce=[];for(let Pe=0;Pe<=10;Pe++){let x=Pe/10*Math.PI/2;ce.push(new st(Math.sin(x)*.38+.02,-Math.cos(x)*.3))}let re=new Bt(new Ai(ce,28),f(14676469,{side:Xt,transparent:!0,opacity:.5}));re.position.y=.34,re.castShadow=!0,C.add(re),v($(.13,.15,.05,14676469),0,.03);let oe=y.parts||["agar","beans","fruit","an","ice","syrup"],_e=Pe=>oe.indexOf(Pe)>=0;if(_e("agar"))for(let Pe=0;Pe<4;Pe++)v(F(.1,.1,.1,14543312),Math.cos(Pe*1.6)*.17,.22+Pe%2*.03,Math.sin(Pe*1.6)*.17).rotation.y=Pe;if(_e("beans"))for(let Pe=0;Pe<7;Pe++)v(z(.04,9058874),Math.cos(Pe*.9+1)*.22,.17,Math.sin(Pe*.9+1)*.22);_e("an")&&v(z(.1,5908002,1,.8,1),-.2,.34,.05),_e("fruit")&&(v(z(.07,16751162),.2,.33,.1),v(z(.06,16740250),.1,.35,-.18),v(z(.055,10475610),.22,.3,-.12)),_e("ice")&&v(z(.14,16773848),0,.4,0),_e("syrup")&&v(z(.3,3809296,1,.1,1),0,.36),(_e("ice")||_e("an"))&&v(z(.05,14164778),.02,.56,.02);break}case"chocobanana":{let ce=y.fruit==="apple",re=y.coat==="syrup"?14164778:4860442;if(v($(.2,.22,.04,15983560),0,.02),v($(.015,.015,.8,15257498,6),0,.42),ce)v(z(.2,re,1,.95,1),0,.58),v(z(.04,16777215,1,1.4,1),-.08,.66,.14);else{v(z(.12,15913802,1,2.2,1),0,.52);let oe=v(z(.135,re,1,2.3,1),0,.52);oe.scale.y=y.coatQ===0?1.4:2.3;for(let _e=0;_e<3;_e++)v(z(.03,re,1,1.8,1),(_e-1)*.07,.3,.07)}if(y.sprinkle)for(let oe=0;oe<8;oe++){let _e=F(.03,.012,.012,[16740250,16773226,8377599,16777215][oe%4]);V(_e,Math.cos(oe*2.1)*.12,.45+oe%4*.09,.12),_e.rotation.z=oe,C.add(_e)}break}}return C}let fe=(P,y,C,v)=>{let de=w(y,v||.33);V(de,0,.24),P.add(de),C!=null&&P.add(V(z(.25,C,1,.45,1),0,.2))},xe=(P,y,C)=>{P.add(V($(.2,.2,.44,y),0,.22)),C&&P.add(V($(.21,.21,.07,C),0,.47))},ze=P=>{let y=d(new rn(1.5,.1,.95),f(15783848));P.add(V(p(y,1.02),0,.05))},tt=P=>P.add(V(p(d(new Pt(.3,.25,.5,16,1,!0),f(9075306,{side:Xt})),1.05),0,.25)),ue=P=>{P.add(V($(.5,.5,.2,7303023,26),0,.1)),P.add(V($(.5,.5,.26,14268536,26),0,.33)),P.add(V($(.2,.5,.18,13147226,26),.78,.09)).rotation.z=0},De=P=>{P.add(V(F(1.3,.9,.7,4867394),0,.45)),P.add(V(F(.9,.5,.04,2762276),0,.5,.36)),P.add(V(F(.88,.48,.02,16751178),0,.5,.375));for(let y=0;y<3;y++)P.add(V($(.05,.05,.06,14205066,10),-.45+y*.45,.82,.37)).rotation.x=Math.PI/2},He=P=>{P.add(V($(.34,.34,.07,3814706,24),0,.035)),P.add(V($(.24,.24,.02,5196101,24),0,.075))},Je=(P,y)=>{P.add(V(F(.86,.14,.52,3814706),0,.07)),P.add(V(y?$(.2,.2,.02,1841174):z(.3,1841174,1.2,.08,.55),0,.15))},Ne=P=>{P.add(V(F(.9,.12,.62,4867394),0,.06)),P.add(V(F(.7,.02,.44,16742970),0,.13))},Ye=P=>{P.add(V(F(.9,.04,.5,15783848),0,.02));let y=V(F(.5,.03,.09,13620956),.05,.1,0);y.rotation.y=.3,P.add(y),P.add(V(F(.18,.04,.07,5978658),-.28,.1,.05))},It=(P,y,C)=>{P.add(V($(.3,.26,.3,y),0,.15)),C!=null&&P.add(V($(.26,.26,.02,C),0,.3))},Qe=P=>{P.add(V(F(1.5,.05,.5,8015662),0,.2));for(let y of[-.65,.65])P.add(V(F(.05,.2,.4,5978658),y,.1))},yt=P=>{let y=[];for(let v=0;v<=10;v++){let de=v/10*Math.PI/2;y.push(new st(Math.sin(de)*.36+.02,-Math.cos(de)*.28))}let C=new Bt(new Ai(y,24),f(14676469,{side:Xt,transparent:!0,opacity:.55}));C.position.y=.3,P.add(C)},wt=P=>{P.add(V($(.07,.07,.4,13214543,10),0,.2)),P.add(V($(.1,.07,.1,3814706,10),0,.45))},ht=P=>{P.add(V(F(.9,.12,.55,13620956),0,.06))},jt=P=>{for(let y=0;y<4;y++)P.add(V(z(.22,15123852,1.1,.25,.8),0,.08+y*.07))},Mt=(P,y,C)=>{P.add(V(p(d(new Pt(.34,.28,.2,8),f(13214823)),1.05),0,.1));for(let v=0;v<(C||5);v++)P.add(V(z(.11,y),Math.cos(v*1.3)*.14*(v?1:0),.28,Math.sin(v*1.3)*.12*(v?1:0)))};function Ft(P){let y=new Ct;return y.visible=!1,e.add(y),A[P]={g:y,pick:[],S:{},tr:null,tg:null,trayPos:new u(0,t+.1,D),cooks:[]},A[P]}function Tt(P,y,C,v,de){let ce=m(256,64,(oe,_e,Pe)=>{oe.fillStyle="#fff8ea",p0(oe,4,4,_e-8,Pe-8,18),oe.fill(),oe.lineWidth=5,oe.strokeStyle="#3a2416",oe.stroke(),oe.fillStyle="#3a2416";let x=n(P);oe.font="bold "+Math.min(44,Math.floor(44*(_e-30)/Math.max(1,(oe.font='bold 44px "Noto Sans TC",sans-serif',oe.measureText(x).width))))+'px "Noto Sans TC",sans-serif',oe.textAlign="center",oe.textBaseline="middle",oe.fillText(x,_e/2,Pe/2+2)}),re=new Bt(new cn(v,v/4),new _n({map:ce,transparent:!0}));return de?(re.rotation.x=-.35,re.position.set(y,t+.62,C)):(re.rotation.x=-1.05,re.position.set(y,t+.14,C)),re.raycast=()=>{},re}function Ie(P,y,C,v,de,ce,re){v===D&&(C*=k);let oe=A[P],_e=new Ct;if(_e.position.set(C,t,v),de(_e),oe.g.add(_e),_e.userData.act="k:"+P+"."+y,_e.userData.i=re,oe.pick.push(_e),ce){let Pe=Tt(ce,C,v>1.5?v+.56:v-.47,v>1.5?.86:.74,v<=1.5);oe.g.add(Pe),_e.userData.lbl=Pe}return _e.userData.base=_e.position.clone(),oe.S[y+(re==null?"":re)]=_e,_e}let Re=(P,y,C)=>{let v=A[P]&&A[P].S[y+(C==null?"":C)];return v?v.position.clone():null};function lt(P){let y=A[P];return y.tg||(y.tg=new Ct,y.tg.position.copy(y.trayPos),y.g.add(y.tg)),y.tg}function zt(P,y,C){let v=lt(P),de=v.children.length,ce=p(d(new Kt(C||.13,16,12),q(y)),1.08);return ce.position.set((de%3-1)*.24,.12+(de/3|0)*.2,0),ce.scale.y=.85,v.add(ce),o(ce),ce}function Nt(P){let y=A[P].tg;y&&y.children.slice().forEach(C=>y.remove(C)),A[P].tr=null}let X=()=>({dish:null,parts:[],stage:0,n:0}),qt=P=>A[P].tr||(A[P].tr=X()),Ue=(P,y)=>{P&&c(P),s(y)},pt=f0("div","wg-game",R);pt.style.display="none";let N=P=>{pt.innerHTML=P,pt.style.display="flex"},Lt=()=>{pt.style.display="none",pt.innerHTML="",W=null},je=P=>P===2?"\u2728 \u5B8C\u7F8E\uFF01":P===1?"\u{1F44D} \u4E0D\u932F\uFF01":"\u{1F605} \u6709\u9EDE\u5931\u6557\u2026";function Ke(P){W={type:"gauge",o:P,v:0,dir:1,hold:!1,mode:P.mode||"pingpong",speed:P.speed||.9,zone:P.zone};let y=P.zone;N(`<div class="gt">${n(P.title)}</div><div class="gbar"><i class="gz" style="left:${y[0]*100}%;width:${(y[1]-y[0])*100}%"></i><i class="gm"></i></div><button class="gbtn" data-g="btn">${n(P.btn||"\u505C\uFF01")}</button>`)}function I(){let P=W,y=P.zone,C=(y[0]+y[1])/2,v=(y[1]-y[0])/2,de=Math.abs(P.v-C),ce=P.v>.995&&P.mode!=="pingpong"?0:P.v>=y[0]&&P.v<=y[1]?de<=v*.5?2:1:0,re=P.o.onDone;Lt(),a(je(ce),pe(),ce?"ok":"bad"),re(ce)}function M(P){W={type:"heat",o:P,t:P.t0==null?.25:P.t0,p:0,out:0,tot:0,hold:!1,warn:0};let y=P.band;N(`<div class="gt">${n(P.title)}</div><div class="gbar"><i class="gz" style="left:${y[0]*100}%;width:${(y[1]-y[0])*100}%"></i><i class="gm"></i></div><div class="gbar gprog"><i class="gp"></i></div><button class="gbtn hold" data-g="hold">${n(P.btn||"\u{1F525} \u6309\u4F4F\u52A0\u71B1")}</button>`)}function Z(P){W={type:"cut",o:P,v:0,dir:1,cuts:[]};let y="";for(let C=1;C<P.n;C++)y+=`<i class="gtick" style="left:${C/P.n*100}%"></i>`;N(`<div class="gt">${n(P.title)}</div><div class="gbar gcut">${y}<i class="gm blade"></i></div><button class="gbtn" data-g="btn">${n("\u5207\uFF01")}</button>`)}function ye(P){W={type:"rush",o:P,n:0,t:0},N(`<div class="gt">${n(P.title)}</div><div class="gbar gprog"><i class="gp"></i></div><button class="gbtn" data-g="btn">${n(P.btn||"\u9023\u9EDE\uFF01")}</button>`)}function pe(){return new u(0,3.3,2)}function Te(P){let y=W;if(!y)return;let C=pt.querySelector(".gm");if(y.type==="gauge")y.mode==="pingpong"?(y.v+=y.dir*y.speed*P,y.v>=1&&(y.v=1,y.dir=-1),y.v<=0&&(y.v=0,y.dir=1)):(y.mode==="fill"||y.hold)&&(y.v+=y.speed*P),C&&(C.style.left=Bs(y.v,0,1)*100+"%"),y.mode!=="pingpong"&&y.v>=1&&(y.v=1,I());else if(y.type==="heat"){let v=y.o,de=(v.invert?-1:1)*(y.hold?v.rise||.5:-(v.fall||.26));y.t=Bs(y.t+de*P,0,1);let ce=v.band,re=y.t>=ce[0]&&y.t<=ce[1];y.tot+=P,re?y.p+=P/v.need:(y.out+=P,y.p=Math.max(0,y.p-P/v.need*.25)),y.t>.97&&(y.p=Math.max(0,y.p-P/v.need*.6),y.warn-=P,y.warn<=0&&(s(v.invert?"\u934B\u5E95\u90FD\u8981\u7126\u4E86\uFF01\u5FEB\u652A\u62CC":"\u592A\u71D9\u4E86\uFF01\u5FEB\u653E\u958B"),y.warn=1.6)),C&&(C.style.left=y.t*100+"%");let oe=pt.querySelector(".gp");if(oe&&(oe.style.width=Bs(y.p,0,1)*100+"%"),y.p>=1){let _e=y.out/Math.max(.1,y.tot),Pe=_e<.2?2:_e<.5?1:0,x=v.onDone;Lt(),a(je(Pe),pe(),Pe?"ok":"bad"),x(Pe)}}else if(y.type==="cut")y.v+=y.dir*.75*P,y.v>=1&&(y.v=1,y.dir=-1),y.v<=0&&(y.v=0,y.dir=1),C&&(C.style.left=y.v*100+"%");else if(y.type==="rush"){y.t+=P;let v=pt.querySelector(".gp");if(v&&(v.style.width=Bs(y.n/y.o.need,0,1)*100+"%"),y.n>=y.o.need||y.t>=y.o.secs){let de=Bs(y.n/y.o.need,0,1),ce=de>=1?y.t<y.o.secs*.65?2:1:de>=.6?1:0,re=y.o.onDone;Lt(),a(je(ce),pe(),ce?"ok":"bad"),re(ce,de)}}}pt.addEventListener("pointerdown",P=>{let y=P.target.closest("[data-g]");if(!y||!W)return;P.stopPropagation();let C=W;if(y.dataset.g==="hold"){C.hold=!0,y.classList.add("on");try{y.setPointerCapture(P.pointerId)}catch{}return}if(C.type==="gauge"&&C.mode==="hold"){C.hold=!0,y.classList.add("on");try{y.setPointerCapture(P.pointerId)}catch{}return}if(C.type==="gauge")return I();if(C.type==="rush"){C.n++;return}if(C.type==="cut"){C.cuts.push(C.v);let v=pt.querySelector(".gcut"),de=document.createElement("i");if(de.className="gtick done",de.style.left=C.v*100+"%",v.appendChild(de),C.cuts.length>=C.o.n-1){let ce=C.cuts.slice().sort((Q,Y)=>Q-Y),re=[0].concat(ce,[1]),oe=[],_e=C.o.n,Pe=0;for(let Q=1;Q<re.length;Q++)oe.push(re[Q]-re[Q-1]);ce.forEach((Q,Y)=>{Pe+=Math.abs(Q-(Y+1)/_e)}),Pe/=ce.length;let x=Pe<.045?2:Pe<.1?1:0,B=C.o.onDone;Lt(),a(je(x),pe(),x?"ok":"bad"),B(x,oe)}}});let Ee=()=>{let P=W;!P||!P.hold||(P.hold=!1,pt.querySelectorAll(".on").forEach(y=>y.classList.remove("on")),P.type==="gauge"&&P.mode==="hold"&&I())};pt.addEventListener("pointerup",Ee),pt.addEventListener("pointercancel",Ee);function se(P,y,C,v,de,ce,re){let oe={kit:P,o:y,t:0,cfg:v,done:de,flipped:!1,flag:0,burnt:!1,key:ce,i:re};return y.userData.act="k:"+P+".cook",y.userData.ck=oe,he(y),y.position.copy(C),A[P].g.add(y),A[P].pick.push(y),L.push(oe),o(y),ne(y,0),oe}function ae(P){let y=A[P.kit],C=L.indexOf(P);C>=0&&L.splice(C,1);let v=y.pick.indexOf(P.o);v>=0&&y.pick.splice(v,1)}function we(P){let y=P.cfg,C=P.t;if(P.burnt){P.mold&&(P.mold.stage=0,P.mold.cook=!1),ae(P),l(P.o,A[P.kit].S.trash?A[P.kit].S.trash.position.clone().add(new u(0,.6,0)):P.o.position,.35,()=>P.o.parent&&P.o.parent.remove(P.o)),s(y.burnMsg||"\u71D2\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(y.flip&&!P.flipped&&C>=y.flip[0]&&C<y.ready[0]){P.flipped=!0,r(.3,de=>{P.o.rotation.x=de*Math.PI}),a("\u7FFB\u9762\uFF01",P.o.position.clone().add(new u(0,.6,0)),"ok");return}if(C<y.ready[0])return c(P.o),s(y.rawMsg||"\u9084\u6C92\u597D\uFF0C\u518D\u7B49\u4E00\u4E0B");if(y.guard&&!y.guard())return c(P.o),s("\u76DB\u76E4\u4E0A\u5DF2\u7D93\u6709\u5225\u7684\u6771\u897F\u4E86\uFF0C\u5148\u8655\u7406\u5B83");let v=y.perfect?C>=y.perfect[0]&&C<=y.perfect[1]?2:1:C>=y.ready[0]+(y.ready[1]-y.ready[0])*.1&&C<=y.ready[0]+(y.ready[1]-y.ready[0])*.65?2:1;y.flip&&!P.flipped&&(v=Math.max(0,v-1)),ae(P),P.o.rotation.x=0,P.done(P,v)}function O(P){L.slice().forEach(y=>{y.t+=P;let C=y.cfg,v=y.t;if(y.burnt)return;let de=C.ready[0],ce=C.ready[1];ne(y.o,C.noTint?1:v<de?v/de:v<=ce?1:1+Math.min(1,(v-ce)/3)),C.flip&&!y.flipped&&v>=C.flip[0]&&y.flag<1&&(y.flag=1,a("\u7FFB\u9762\uFF01",y.o.position.clone().add(new u(0,.7,0)),"ok")),v>=de&&y.flag<2&&(y.flag=2,a(C.readyMsg||"\u597D\u4E86\uFF01",y.o.position.clone().add(new u(0,.7,0)),"ok")),y.flag>=2&&y.o.scale.setScalar(1+Math.sin(v*6)*.025),v>ce&&ce<900&&(y.burnt=!0,ne(y.o,2),y.o.scale.setScalar(1),s(C.burnMsg||"\u71D2\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389"))})}function le(P,y,C,v){let de=C.q==null?1:C.q;C.q=de,y.userData={},A[v].g.add(y);let ce=Di[P].sc||1;C.sc=ce;let re=new u;y.getWorldPosition(re),i.toCase(y,P,C)||_.push({o:y,kind:P,extra:C,kit:v}),ie(P)}function ie(){i.G.kmade=(i.G.kmade||0)+1}function Se(P){if(!_.length||(G-=P,G>0))return;G=1.2;let y=_[0];i.freeCase()<0||(_.shift(),i.toCase(y.o,y.kind,y.extra))}let ve=(...P)=>Math.max(0,Math.min(2,Math.round(P.reduce((y,C)=>y+C,0)/P.length))),Me=P=>A[P].trayPos.clone();function $e(){let P=Ft("steam"),y="steam";P.trayPos=new u(-2.3*k,t+.1,D);let C=[-3.8,-2.85,-1.9,-.95,0,.95];Ie(y,"rice",C[0],b,v=>fe(v,14273461,16512748),"\u7C73\u7C89\u7CF0"),Ie(y,"flour",C[1],b,v=>fe(v,14273461,15785136),"\u5C0F\u9EA5\u9EB5\u5718"),Ie(y,"anko",C[2],b,v=>fe(v,3090986,5908002),"\u7D05\u8C46\u9921"),Ie(y,"leaf",C[3],b,v=>{for(let de=0;de<4;de++){let ce=z(.3,5212730,1.3,.1,.8);V(ce,0,.06+de*.05),ce.rotation.y=de*.5,v.add(ce)}},"\u67CF\u8449"),Ie(y,"chestnut",C[4],b,v=>Mt(v,14460994),"\u6817\u5B50"),Ie(y,"teapow",C[5],b,v=>xe(v,4025146,13149007),"\u62B9\u8336\u7C89"),Ie(y,"prep",-2.3,D,ze,"\u4F5C\u696D\u53F0");for(let v=0;v<2;v++)Ie(y,"steamer",.9+v*1.7,D,ue,v?"":"\u84B8\u7C60",v);Ie(y,"trash",3.9,D,tt,"\u4E1F\u6389")}function ct(P,y){let C="steam",v=qt(C),de=ce=>v.parts.indexOf(ce)>=0;switch(P){case"rice":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E1F\u6389");v.dish="kashiwa",v.parts=["rice"],zt(C,16512748);break;case"flour":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86\uFF0C\u5148\u505A\u5B8C\u6216\u4E1F\u6389");v.dish="kurimanju",v.parts=["flour"],zt(C,15785136);break;case"teapow":if(v.dish!=="kurimanju"||v.n>0||v.tea)return Ue(y,"\u62B9\u8336\u7C89\u8981\u5728\u63C9\u9EB5\u4E4B\u524D\uFF0C\u52A0\u9032\u5C0F\u9EA5\u9EB5\u5718");v.tea=!0,lt(C).children.forEach(ce=>ce.material.color.set(9675610)),a("\u62B9\u8336\u7C89\u62CC\u9032\u9EB5\u5718",me(C),"ok");break;case"anko":if(v.dish==="kashiwa"&&v.parts.length===1)v.parts.push("anko"),zt(C,5908002,.1);else if(v.dish==="kurimanju"&&v.n>=3&&!de("anko"))v.parts.push("anko"),zt(C,5908002,.1);else return Ue(y,v.dish==="kurimanju"?"\u9EB5\u5718\u5148\u63C9\u597D\uFF08\u9EDE\u4F5C\u696D\u53F0 3 \u4E0B\uFF09":v.dish?"\u7D05\u8C46\u9921\u5DF2\u7D93\u653E\u4E86":"\u5148\u653E\u7C73\u7C89\u7CF0\u6216\u5C0F\u9EA5\u9EB5\u5718");break;case"prep":if(v.dish==="kashiwa"&&v.parts.length===2&&v.stage===0)v.stage=1,a("\u6298\u8D77\u4F86\uFF01",me(C),"ok"),o(lt(C));else if(v.dish==="kurimanju"&&v.parts.length&&v.n<3)v.n++,a(["\u63C9\uFF01","\u518D\u63C9\uFF01","\u63C9\u597D\u4E86\uFF01"][v.n-1],me(C),"ok"),o(lt(C));else return s(v.dish==="kashiwa"?v.parts.length<2?"\u5148\u653E\u7D05\u8C46\u9921":v.stage?"\u63A5\u8457\u9EDE\u67CF\u8449\u5305\u8D77\u4F86":"":v.dish==="kurimanju"?"\u9EB5\u5718\u63C9\u597D\u4E86\uFF0C\u653E\u7D05\u8C46\u9921\uFF08\u9084\u53EF\u4EE5\u52A0\u6817\u5B50\uFF09":"\u5148\u653E\u7C73\u7C89\u7CF0\u6216\u5C0F\u9EA5\u9EB5\u5718");break;case"leaf":if(v.dish==="kashiwa"&&v.stage===1)v.stage=2,zt(C,5212730,.16),a("\u5305\u4E0A\u67CF\u8449",me(C),"ok");else return Ue(y,v.dish==="kashiwa"?"\u5148\u653E\u7D05\u8C46\u9921\u3001\u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86":"\u67CF\u8449\u662F\u5305\u67CF\u9905\u7528\u7684");break;case"chestnut":if(v.dish==="kurimanju"&&de("anko")&&!v.tea&&!de("chestnut"))v.parts.push("chestnut"),zt(C,14460994,.08);else return Ue(y,v.tea?"\u8336\u9945\u982D\u4E0D\u52A0\u6817\u5B50":"\u5148\u628A\u9EB5\u5718\u63C9\u597D\u3001\u5305\u7D05\u8C46\u9921");break;case"steamer":{if(v.dish==="kashiwa"&&v.stage===2){let ce=[0,1].find(oe=>!L.some(_e=>_e.key==="steamer"&&_e.i===oe));if(ce==null)return Ue(y,"\u84B8\u7C60\u6EFF\u4E86");Nt(C);let re=te("kashiwa");re.scale.setScalar(.9),se(C,re,Re(C,"steamer",ce).add(new u(0,.52,0)),{ready:[6,13],rawMsg:"\u9084\u5728\u84B8\uFF0C\u7B49\u5B83\u8B8A\u5F97\u900F\u4EAE",burnMsg:"\u84B8\u904E\u982D\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u84B8\u597D\u4E86\uFF01",noTint:!0},(oe,_e)=>{le("kashiwa",oe.o,{q:_e},C)},"steamer",ce)}else if(v.dish==="kurimanju"&&de("anko")){let ce=v.tea?"tea":de("chestnut")?"chestnut":"plain";Nt(C),M({title:"\u{1F321}\uFE0F \u63A7\u5236\u84B8\u7C60\u7684\u706B\u5019\uFF0C\u628A\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D",band:[.4,.62],need:6,rise:.5,fall:.25,onDone:re=>{let oe=te("kurimanju",{v:ce==="tea"?"tea":"c"});oe.position.copy(Me(C)),le("kurimanju",oe,{q:re,title:ce==="tea"?"\u8336\u9945\u982D":ce==="chestnut"?"\u6817\u5B50\u9945\u982D":"\u9945\u982D"},C)}})}else return Ue(y,"\u5148\u628A\u6771\u897F\u6E96\u5099\u597D\u518D\u653E\u84B8\u7C60");break}case"trash":return Ze(C,y)}}let me=P=>A[P].trayPos.clone().add(new u(0,.6,0));function Ze(P,y){let C=A[P].tr;if(!C||!C.dish)return s("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");Nt(P),s("\u4E1F\u6389\u4E86")}function qe(){let P=Ft("yaki"),y="yaki";P.trayPos=new u(.7,t+.1,b),Ie(y,"batter",-4.25,b,C=>fe(C,9067066,14131290),"\u9285\u947C\u71D2\u9EB5\u7CCA"),Ie(y,"anko",-3.3,b,C=>fe(C,3090986,5908002),"\u7D05\u8C46\u9921"),Ie(y,"shell",-2.35,b,jt,"\u6700\u4E2D\u76AE"),Ie(y,"tbatter",-1.4,b,C=>fe(C,9067066,15251560),"\u9BDB\u9B5A\u71D2\u9EB5\u7CCA"),Ie(y,"tanko",-.45,b,C=>fe(C,3090986,8010282),"\u9BDB\u9B5A\u71D2\u9921"),Ie(y,"plate",.7,b,C=>{C.add(V($(.5,.5,.04,16644851,28),0,.02))},"\u76DB\u76E4");for(let C=0;C<3;C++)Ie(y,"pan",-3.9+C*.85,D,He,C?"":"\u9285\u677F",C);for(let C=0;C<2;C++)Ie(y,"toaster",-1.05+C*1,D,Ne,C?"":"\u70E4\u76AE\u53F0",C);Ie(y,"fmold",1.25,D,C=>Je(C,!1),"\u9BDB\u9B5A\u6A21",0),Ie(y,"fmold",2.15,D,C=>Je(C,!1),"",1),Ie(y,"rmold",3.05,D,C=>Je(C,!0),"\u4ECA\u5DDD\u6A21",0),Ie(y,"trash",3.98,D,tt,"\u4E1F\u6389"),P.molds=[{key:"fmold",i:0,stage:0,v:"fish"},{key:"fmold",i:1,stage:0,v:"fish"},{key:"rmold",i:0,stage:0,v:"imagawa"}],P.pl={kind:null,q:[],anko:!1},P.sel=null}let ke=()=>Re("yaki","plate").add(new u(0,.45,0));function dt(){let P=A.yaki,y=lt("yaki");y.position.copy(Re("yaki","plate")).add(new u(0,.05,0)),y.children.slice().forEach(v=>y.remove(v));let C=P.pl.q.length;for(let v=0;v<C;v++){let de=P.pl.kind==="monaka"?z(.26,15123852,1.1,.35,.8):z(.28,13206847,1,.4,1);V(de,0,.1+v*.15+(P.pl.anko&&v?.06:0),0),y.add(de)}if(P.pl.anko){let v=z(.22,5908002,1,.3,1);V(v,0,.17+(C>1?0:.12),0),y.add(v)}}function Et(P,y){let C="yaki",v=A[C],de=v.pl,ce=y&&y.userData.i;switch(P){case"batter":{let re=[0,1,2].find(Pe=>!L.some(x=>x.key==="pan"&&x.i===Pe));if(re==null)return Ue(y,"\u9285\u677F\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");let oe=new Ct,_e=z(.3,12614198,1,.3,1);oe.add(_e),oe.scale.setScalar(.95),se(C,oe,Re(C,"pan",re).add(new u(0,.12,0)),{guard:()=>!de.kind||de.kind==="dorayaki"&&de.q.length<2,ready:[6.5,10.5],flip:[3,5.5],rawMsg:"\u9084\u5728\u70E4\uFF0C\u770B\u5230\u5192\u6CE1\u5C31\u7FFB\u9762",burnMsg:"\u9B06\u9905\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u70E4\u597D\u4E86\uFF01"},(Pe,x)=>{if(Pe.o.parent.remove(Pe.o),de.kind&&de.kind!=="dorayaki"){s("\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u9B06\u9905\u5148\u653E\u4E00\u65C1");return}de.kind="dorayaki",de.q.push(x),dt(),a("\u653E\u4E0A\u76DB\u76E4",ke(),"ok")},"pan",re);break}case"shell":{let re=[0,1].find(_e=>!L.some(Pe=>Pe.key==="toaster"&&Pe.i===_e));if(re==null)return Ue(y,"\u70E4\u76AE\u53F0\u6EFF\u4E86");let oe=new Ct;oe.add(V(z(.26,15123852,1.1,.35,.8),0,.08)),oe.add(V(z(.26,15123852,1.1,.35,.8),0,.2)),se(C,oe,Re(C,"toaster",re).add(new u(0,.2,0)),{guard:()=>!de.kind,ready:[3,7.5],rawMsg:"\u76AE\u9084\u6C92\u70E4\u8106",burnMsg:"\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u70E4\u597D\u4E86\uFF01"},(_e,Pe)=>{if(_e.o.parent.remove(_e.o),de.kind&&de.kind!=="monaka"){s("\u76DB\u76E4\u4E0A\u6709\u5225\u7684\u6771\u897F\uFF0C\u5148\u653E\u4E00\u65C1");return}de.kind="monaka",de.q=[Pe],dt(),a("\u653E\u4E0A\u76DB\u76E4",ke(),"ok")},"toaster",re);break}case"anko":{if(!de.kind||de.anko)return Ue(y,de.anko?"\u9921\u5DF2\u7D93\u653E\u4E86":"\u5148\u70E4\u597D\u9B06\u9905\u6216\u6700\u4E2D\u76AE\u653E\u4E0A\u76DB\u76E4");de.anko=!0,dt(),a("\u586B\u4E0A\u7D05\u8C46\u9921",ke(),"ok");break}case"plate":{if(!de.kind)return s("\u76DB\u76E4\u662F\u7A7A\u7684\uFF1A\u5148\u70E4\u9B06\u9905\u6216\u6700\u4E2D\u76AE");if(!de.anko)return Ue(y,"\u9084\u6C92\u586B\u9921\uFF0C\u9EDE\u7D05\u8C46\u9921");if(de.kind==="dorayaki"&&de.q.length<2)return Ue(y,"\u9285\u947C\u71D2\u8981\u5169\u7247\u9B06\u9905\uFF0C\u518D\u70E4\u4E00\u7247");let re=de.kind,oe=ve(...de.q);de.kind=null,de.q=[],de.anko=!1;let _e=lt(C);_e.children.slice().forEach(x=>_e.remove(x));let Pe=te(re);Pe.position.copy(Re(C,"plate")).add(new u(0,.05,0)),le(re,Pe,{q:oe},C);break}case"tbatter":case"tanko":{let re=P==="tbatter"?[0,2]:[1],oe=v.molds.filter(x=>re.indexOf(x.stage)>=0);if(!oe.length)return Ue(y,P==="tbatter"?"\u70E4\u6A21\u90FD\u6EFF\u4E86\uFF0C\u6216\u5148\u586B\u9921":"\u5148\u5728\u70E4\u6A21\u88E1\u5012\u4E00\u5C64\u9EB5\u7CCA");let _e=v.sel&&oe.indexOf(v.sel)>=0?v.sel:null;_e||(_e=P==="tbatter"&&oe.find(x=>x.stage===2)||oe[0]),_e.stage++,_e.blob&&_e.blob.parent&&_e.blob.parent.remove(_e.blob);let Pe=Re(C,_e.key,_e.i);if(_e.stage===1||_e.stage===2){let x=_e.v==="imagawa"?z(.2,_e.stage===1?15251560:8010282,1,.2,1):z(.26,_e.stage===1?15251560:8010282,1.2,.2,.5);V(x,Pe.x,Pe.y+.17,Pe.z),v.g.add(x),_e.blob=x,o(x)}else{let x=te("taiyaki",{v:_e.v});x.scale.setScalar(.8),_e.cook=!0,v.sel=null,se(C,x,Pe.clone().add(new u(0,.2,0)),{ready:[8.5,13.5],flip:[4.5,7.5],rawMsg:"\u9084\u6C92\u70E4\u719F\uFF0C\u7B49\u7FFB\u9762\u7684\u6642\u6A5F",burnMsg:"\u70E4\u7126\u4E86\uFF01\u9EDE\u5B83\u4E1F\u6389",readyMsg:"\u70E4\u597D\u4E86\uFF01"},(B,Q)=>{_e.stage=0,_e.cook=!1,le("taiyaki",B.o,{q:Q,title:_e.v==="imagawa"?"\u4ECA\u5DDD\u71D2":"\u9BDB\u9B5A\u71D2",v:_e.v},C)},_e.key,_e.i),L[L.length-1].mold=_e}break}case"fmold":case"rmold":{let re=v.molds.find(oe=>oe.key===P&&oe.i===(ce||0));re&&!re.cook&&(v.sel=re,s(re.v==="imagawa"?"\u9078\u4E86\u4ECA\u5DDD\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA":"\u9078\u4E86\u9BDB\u9B5A\u6A21\uFF0C\u63A5\u8457\u9EDE\u9EB5\u7CCA"));break}case"trash":{if(de.kind)return de.kind=null,de.q=[],de.anko=!1,lt(C).children.slice().forEach(oe=>lt(C).remove(oe)),s("\u4E1F\u6389\u4E86");let re=v.molds.find(oe=>oe.stage>0&&!oe.cook);if(re)return re.stage=0,re.blob&&re.blob.parent&&re.blob.parent.remove(re.blob),s("\u5012\u6389\u4E86");s("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break}}}function on(){let P=Ft("oven"),y="oven";P.trayPos=new u(-1.2*k,t+.1,D),Ie(y,"egg",-3.6,b,C=>fe(C,14273461,16178298),"\u86CB\u7CD5\u9EB5\u7CCA"),Ie(y,"pmix",-2.45,b,C=>fe(C,14273461,16245664),"\u5E03\u4E01\u6DB2"),Ie(y,"caramel",-1.3,b,C=>It(C,4209206,9062932),"\u7126\u7CD6"),Ie(y,"cherry",-.15,b,C=>Mt(C,14164778,4),"\u6AFB\u6843"),Ie(y,"oven",1.9,b,De,"\u70E4\u7BB1"),Ie(y,"prep",-1.2,D,ze,"\u4F5C\u696D\u53F0"),Ie(y,"knife",.7,D,Ye,"\u5200\u5B50"),Ie(y,"torch",2.1,D,wt,"\u5674\u69CD"),Ie(y,"trash",3.6,D,tt,"\u4E1F\u6389")}function $i(P,y){let C="oven",v=qt(C);switch(P){case"egg":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");v.dish="castella",v.parts=["egg"],lt(C).add(V(F(.9,.16,.5,16178298),0,.08)),o(lt(C)),a("\u5012\u9032\u6728\u6846",me(C),"ok");break;case"pmix":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");v.dish="pudding",v.parts=["mix"],lt(C).add(V($(.26,.2,.28,16245664),0,.14)),o(lt(C)),a("\u5012\u9032\u5E03\u4E01\u676F",me(C),"ok");break;case"oven":{if(!v.dish)return Ue(y,"\u5148\u5012\u9EB5\u7CCA\u6216\u5E03\u4E01\u6DB2");if(v.stage>0)return Ue(y,"\u5DF2\u7D93\u70E4\u904E\u4E86");let de=v.dish==="castella";M({title:de?"\u{1F321}\uFE0F \u70E4\u7BB1\u63A7\u6EAB\uFF1A\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D\uFF0C\u70E4\u51FA\u84EC\u9B06\u86CB\u7CD5":"\u{1F321}\uFE0F \u9694\u6C34\u52A0\u71B1\uFF1A\u6EAB\u5EA6\u8981\u7A69\uFF0C\u5E03\u4E01\u624D\u4E0D\u6703\u6709\u8702\u7AA9",band:de?[.5,.7]:[.32,.5],need:de?7:6,rise:.45,fall:.22,onDone:ce=>{v.stage=1,v.q1=ce,lt(C).children.forEach(re=>re.material&&re.material.color&&re.material.color.lerp(new et(de?14262842:15912814),.5)),a(de?"\u70E4\u597D\u4E86\uFF01\u63A5\u8457\u7528\u5200\u5B50\u5207":"\u70E4\u597D\u4E86\uFF01\u6DCB\u7126\u7CD6\u518D\u7099\u71D2",me(C),"ok")}});break}case"knife":if(v.dish!=="castella"||v.stage!==1)return Ue(y,v.dish==="castella"?"\u9084\u6C92\u70E4\uFF0C\u5148\u9032\u70E4\u7BB1":"\u5200\u5B50\u662F\u5207\u5361\u65AF\u7279\u62C9\u7684");Z({title:"\u{1F52A} \u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D\uFF08\u5207 3 \u5200\uFF0C\u5206\u6210 4 \u7247\uFF09",n:4,onDone:(de,ce)=>{let re=ve(v.q1,de);Nt(C);let oe=te("castella",{w:ce});oe.position.copy(Me(C)),le("castella",oe,{q:re},C)}});break;case"caramel":if(v.dish!=="pudding"||v.stage!==1||v.car)return Ue(y,v.car?"\u7126\u7CD6\u5DF2\u7D93\u6DCB\u4E86":v.dish==="pudding"?"\u5E03\u4E01\u5148\u70E4\u597D":"\u7126\u7CD6\u662F\u6DCB\u5E03\u4E01\u7528\u7684");v.car=!0,lt(C).add(V(z(.27,8206868,1,.22,1),0,.3)),o(lt(C)),a("\u6DCB\u4E0A\u7126\u7CD6",me(C),"ok");break;case"cherry":if(v.dish!=="pudding"||v.stage!==1||v.cherry)return Ue(y,v.cherry?"\u6AFB\u6843\u653E\u4E86":"\u6AFB\u6843\u662F\u88DD\u98FE\u5E03\u4E01\u7528\u7684");v.cherry=!0,lt(C).add(V(z(.07,14164778),0,.42)),a("\u{1F352}",me(C),"ok");break;case"torch":if(v.dish!=="pudding"||!v.car)return Ue(y,v.dish==="pudding"?"\u5148\u6DCB\u7126\u7CD6":"\u5674\u69CD\u662F\u7099\u71D2\u5E03\u4E01\u7126\u7CD6\u7528\u7684");Ke({title:"\u{1F525} \u6309\u4F4F\u5674\u69CD\u7099\u71D2\u7126\u7CD6\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u71D2\u904E\u982D\u6703\u82E6\uFF09",mode:"hold",zone:[.55,.82],speed:.4,btn:"\u{1F525} \u6309\u4F4F\u7099\u71D2",onDone:de=>{let ce=ve(v.q1,de,de),re=v.cherry;Nt(C);let oe=te("pudding",{torch:!0,cherry:re});oe.position.copy(Me(C)),le("pudding",oe,{q:ce},C)}});break;case"trash":return Ze(C,y)}}function Wn(){let P=Ft("cold"),y="cold";P.trayPos=new u(-2.7*k,t+.1,D);let C=[-4.4,-3.52,-2.64,-1.76,-.88,0,.88,1.76,2.64,3.52];Ie(y,"agar",C[0],b,v=>Mt(v,14543312,5),"\u5BD2\u5929"),Ie(y,"an",C[1],b,v=>fe(v,3090986,5908002),"\u7D05\u8C46\u9921"),Ie(y,"matcha",C[2],b,v=>xe(v,4025146,13149007),"\u62B9\u8336\u7C89"),Ie(y,"warabip",C[3],b,v=>fe(v,14273461,15327171),"\u8568\u7C89"),Ie(y,"kinako",C[4],b,v=>fe(v,14273461,13739355),"\u9EC3\u8C46\u7C89"),Ie(y,"beans",C[5],b,v=>fe(v,14273461,9058874),"\u871C\u8C46"),Ie(y,"fruit",C[6],b,v=>Mt(v,16751162,5),"\u6C34\u679C"),Ie(y,"ice",C[7],b,v=>{v.add(V($(.3,.26,.3,13625070),0,.15)),v.add(V(z(.24,16773848,1,.6,1),0,.33))},"\u51B0\u6DC7\u6DCB"),Ie(y,"syrup",C[8],b,v=>It(v,4209206,3809296),"\u9ED1\u871C"),Ie(y,"shells",C[9],b,jt,"\u6700\u4E2D\u76AE"),Ie(y,"mould",-3.9,D,ht,"\u7F8A\u7FB9\u6A21"),Ie(y,"prep",-2.7,D,ze,"\u4F5C\u696D\u53F0"),Ie(y,"pot",-1.3,D,v=>It(v,4209206,15327171),"\u8568\u9905\u934B"),Ie(y,"glass",0,D,yt,"\u73BB\u7483\u76C5"),Ie(y,"knife",1.3,D,Ye,"\u5200\u5B50"),Ie(y,"plate",2.6,D,v=>v.add(V($(.45,.45,.04,16644851,28),0,.02)),"\u5B8C\u6210"),Ie(y,"trash",3.9,D,tt,"\u4E1F\u6389")}function Hs(P,y){let C="cold",v=qt(C),de=re=>v.parts.indexOf(re)>=0,ce=(re,oe,_e)=>{v.parts.push(re),zt(C,oe,_e)};switch(P){case"agar":if(v.dish==="anmitsu"){if(de("agar"))return Ue(y,"\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86");v.parts.push("agar"),lt(C).add(V(F(.12,.12,.12,14543312),.1*v.parts.length-.3,.12)),o(lt(C));break}if(!v.dish){v.dish="yokan",v.parts=["agar"],zt(C,14543312);break}return Ue(y,"\u5BD2\u5929\u5DF2\u7D93\u653E\u4E86\u6216\u4F5C\u696D\u53F0\u6709\u5225\u7684\u6771\u897F");case"matcha":if(v.dish==="yokan"&&v.parts.length===1&&!v.tea){v.tea=!0,lt(C).children.forEach(re=>re.material.color.set(9416278)),a("\u62B9\u8336\u7F8A\u7FB9\uFF01",me(C),"ok");break}if(v.dish==="icemonaka"){v.flavor="matcha",a("\u62B9\u8336\u51B0\u6DC7\u6DCB",me(C),"ok");break}return Ue(y,"\u62B9\u8336\u7C89\u53EF\u4EE5\u52A0\u9032\u6C34\u7F8A\u7FB9\uFF08\u5BD2\u5929\u4E4B\u5F8C\uFF09\u6216\u51B0\u6DC7\u6DCB\u6700\u4E2D");case"an":if(v.dish==="yokan"&&v.parts.length===1){ce("an",5908002,.1);break}if(v.dish==="anmitsu"){if(de("an"))return Ue(y,"\u9921\u5DF2\u7D93\u653E\u4E86");v.parts.push("an"),lt(C).add(V(z(.1,5908002,1,.8,1),.1,.2)),o(lt(C));break}if(v.dish==="icemonaka"){if(de("an"))return Ue(y,"\u9921\u5DF2\u7D93\u653E\u4E86");v.parts.push("an"),a("\u586B\u9921",me(C),"ok");break}return Ue(y,"\u5148\u653E\u5BD2\u5929\uFF08\u6C34\u7F8A\u7FB9\uFF09\u3001\u958B\u73BB\u7483\u76C5\uFF08\u9921\u871C\uFF09\u6216\u6700\u4E2D\u76AE");case"mould":if(v.dish!=="yokan"||v.parts.length<2||v.stage)return Ue(y,v.dish==="yokan"?"\u5148\u653E\u5BD2\u5929\u548C\u7D05\u8C46\u9921":"\u7F8A\u7FB9\u6A21\u662F\u505A\u6C34\u7F8A\u7FB9\u7528\u7684");if(L.some(re=>re.key==="mould"))return Ue(y,"\u6A21\u5177\u88E1\u9084\u6709\u7F8A\u7FB9\u5728\u51DD\u56FA");{let re=v.tea?"matcha":"plain";Nt(C);let oe=te("yokan",{v:re==="matcha"?"matcha":"p",w:[1]});oe.scale.setScalar(.9),se(C,oe,Re(C,"mould").add(new u(0,.12,0)),{ready:[7,12],perfect:[8,10],rawMsg:"\u9084\u6C92\u51DD\u56FA\uFF0C\u592A\u65E9\u53D6\u51FA\u6703\u6563\u6389",burnMsg:"\u653E\u592A\u4E45\uFF0C\u7F8A\u7FB9\u8B8A\u5F97\u592A\u786C\u4E86",readyMsg:"\u51DD\u56FA\u4E86\uFF01",noTint:!0},(_e,Pe)=>{_e.o.parent.remove(_e.o),Z({title:"\u{1F52A} \u5207\u6210 4 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D",n:4,onDone:(x,B)=>{let Q=te("yokan",{v:re==="matcha"?"matcha":"p",w:B});Q.position.copy(Me(C)),le("yokan",Q,{q:ve(Pe,x),title:re==="matcha"?"\u62B9\u8336\u7F8A\u7FB9":"\u6C34\u7F8A\u7FB9"},C)}})},"mould",0)}break;case"warabip":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");v.dish="warabi",v.parts=["warabip"],zt(C,15327171,.15),a("\u653E\u9032\u934B\u88E1",me(C),"ok");break;case"pot":if(v.dish!=="warabi"||v.stage)return Ue(y,v.dish==="warabi"?"\u5DF2\u7D93\u716E\u597D\u4E86":"\u5148\u653E\u8568\u7C89");M({title:"\u{1F944} \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\uFF1A\u6309\u4F4F\uFF1D\u652A\u62CC\uFF08\u964D\u6EAB\uFF09\uFF0C\u653E\u958B\uFF1D\u5347\u6EAB\uFF0C\u7DAD\u6301\u5728\u7DA0\u8272\u7BC4\u570D",band:[.4,.62],need:6,invert:!0,rise:.5,fall:.3,t0:.5,btn:"\u{1F944} \u6309\u4F4F\u652A\u62CC",onDone:re=>{v.stage=1,v.q1=re,a("\u716E\u597D\u4E86\uFF01\u9EDE\u5200\u5B50\u5207\u584A",me(C),"ok")}});break;case"knife":if(v.dish!=="warabi"||v.stage!==1)return Ue(y,v.dish==="warabi"?"\u5148\u716E\u597D\u8568\u9905":"\u5200\u5B50\u662F\u5207\u8568\u9905\u7528\u7684");Z({title:"\u{1F52A} \u5207\u6210 3 \u584A\uFF1A\u5200\u5B50\u6383\u5230\u7B49\u5206\u7DDA\u6642\u6309\u300C\u5207\uFF01\u300D",n:3,onDone:re=>{v.stage=2,v.q2=re,a("\u63A5\u8457\u6CBE\u9EC3\u8C46\u7C89",me(C),"ok")}});break;case"kinako":if(v.dish!=="warabi"||v.stage!==2)return Ue(y,v.dish==="warabi"?"\u5148\u716E\u597D\u3001\u5207\u584A":"\u9EC3\u8C46\u7C89\u662F\u8568\u9905\u7528\u7684");ye({title:"\u{1F963} \u9023\u9EDE\uFF01\u8B93\u6BCF\u4E00\u584A\u90FD\u6CBE\u6EFF\u9EC3\u8C46\u7C89",need:12,secs:4,onDone:(re,oe)=>{let _e=ve(v.q1,v.q2,re,re);Nt(C);let Pe=te("warabi",{coat:oe});Pe.position.copy(Me(C)),le("warabi",Pe,{q:_e},C)}});break;case"glass":if(!v.dish){v.dish="anmitsu",v.parts=[],a("\u73BB\u7483\u76C5\u6E96\u5099\u597D\uFF1A\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\u96A8\u4F60\u64FA",me(C),"ok");break}return v.dish==="anmitsu"?Pn(y):Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");case"beans":case"fruit":case"ice":case"syrup":if(v.dish!=="anmitsu"){if(v.dish==="icemonaka"&&P==="ice"){if(de("ice"))return Ue(y,"\u51B0\u6DC7\u6DCB\u653E\u4E86");v.parts.push("ice"),a("\u593E\u4E0A\u51B0\u6DC7\u6DCB",me(C),"ok");break}if(v.dish==="icemonaka"&&P==="fruit"){v.flavor="berry",a("\u8349\u8393\u51B0\u6DC7\u6DCB",me(C),"ok");break}return Ue(y,"\u5148\u9EDE\u300C\u73BB\u7483\u76C5\u300D\u958B\u59CB\u64FA\u9921\u871C")}if(de(P))return Ue(y,"\u9019\u500B\u5DF2\u7D93\u653E\u4E86");v.parts.push(P);{let re={beans:9058874,fruit:16751162,ice:16773848,syrup:3809296}[P],oe=lt(C),_e=oe.children.length,Pe=z(P==="ice"?.14:.09,re,1,P==="syrup"?.15:1,1);V(Pe,(_e%4-1.5)*.14,.2+(_e/4|0)*.14,.04),oe.add(Pe),o(Pe)}break;case"shells":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");v.dish="icemonaka",v.parts=["shell"],lt(C).add(V(z(.26,15123852,1.1,.35,.8),0,.08)),o(lt(C)),a("\u6700\u4E2D\u76AE",me(C),"ok");break;case"plate":if(v.dish==="icemonaka"){if(!de("ice"))return Ue(y,"\u5148\u593E\u51B0\u6DC7\u6DCB");let re=v.flavor||"vanilla";Nt(C);let oe=te("icemonaka",{v:re});oe.position.copy(Re(C,"plate")).add(new u(0,.05,0)),le("icemonaka",oe,{q:de("an")?2:1,title:"\u51B0\u6DC7\u6DCB\u6700\u4E2D"},C);return}return v.dish==="anmitsu"?Pn(y):Ue(y,"\u4F5C\u696D\u53F0\u662F\u7A7A\u7684\u6216\u9084\u6C92\u505A\u5B8C");case"trash":return Ze(C,y)}}function Pn(P){let y="cold",C=qt(y),v=C.parts.slice(),de=Pe=>v.indexOf(Pe)>=0;if(!de("agar")||!de("beans")||v.length<3)return Ue(P,"\u81F3\u5C11\u8981\u6709\u5BD2\u5929\u3001\u871C\u8C46\uFF0C\u518D\u52A0\u4E00\u7A2E\u5225\u7684");let ce=de("an")&&de("fruit"),re=v.length,oe=re>=6?2:re>=4?1:0;Nt(y);let _e=te("anmitsu",{parts:v});_e.position.copy(Re(y,"glass")).add(new u(0,.05,0)),le("anmitsu",_e,{q:oe,title:ce?"\u9921\u871C":"\u871C\u8C46",n:re},y)}function Zi(){let P=Ft("candy"),y="candy";P.trayPos=new u(-1*k,t+.1,D),Ie(y,"stick",-3.7,b,C=>{for(let v=0;v<6;v++)C.add(V($(.012,.012,.5,15257498,5),(v-2.5)*.06,.25));C.add(V(new Bt(new Pt(.3,.3,.5,8),new _n({visible:!1})),0,.25))},"\u7AF9\u7C64"),Ie(y,"banana",-2.6,b,C=>{for(let v=0;v<3;v++)C.add(V(z(.1,15913802,1,2.2,1),(v-1)*.14,.2+v%2*.04)).rotation.z=(v-1)*.5},"\u9999\u8549"),Ie(y,"apple",-1.5,b,C=>Mt(C,14164778,4),"\u860B\u679C"),Ie(y,"choco",-.4,b,C=>It(C,4209206,4860442),"\u5DE7\u514B\u529B"),Ie(y,"syrup",.7,b,C=>It(C,4209206,14164778),"\u7CD6\u6F3F"),Ie(y,"sprinkle",1.8,b,C=>fe(C,14273461,16740250,.3),"\u5F69\u7CD6"),Ie(y,"prep",-1,D,ze,"\u4F5C\u696D\u53F0"),Ie(y,"rackbase",2.3,D,Qe,"\u51B7\u537B\u67B6"),Ie(y,"trash",4,D,tt,"\u4E1F\u6389")}let In=[-.5,0,.5];function ai(P,y){let C="candy",v=qt(C),de=ce=>v.parts.indexOf(ce)>=0;switch(P){case"stick":if(v.dish)return Ue(y,"\u4F5C\u696D\u53F0\u4E0A\u5DF2\u7D93\u6709\u6771\u897F\u4E86");v.dish="candy",v.parts=["stick"],lt(C).add(V($(.015,.015,.8,15257498,6),0,.4)),o(lt(C));break;case"banana":case"apple":if(v.dish!=="candy"||v.fruit)return Ue(y,v.fruit?"\u6C34\u679C\u5DF2\u7D93\u4E32\u597D\u4E86":"\u5148\u62FF\u7AF9\u7C64");v.fruit=P,v.parts.push(P);{let ce=P==="apple"?z(.2,14164778,1,.95,1):z(.12,15913802,1,2.2,1);V(ce,0,P==="apple"?.55:.52),lt(C).add(ce),o(ce),v.fm=ce}break;case"choco":case"syrup":if(v.dish!=="candy"||!v.fruit||v.coat)return Ue(y,v.coat?"\u5DF2\u7D93\u88F9\u597D\u4E86":"\u5148\u628A\u6C34\u679C\u4E32\u5230\u7AF9\u7C64\u4E0A");Ke({title:"\u{1F36B} \u6309\u4F4F\u628A\u6C34\u679C\u6D78\u9032\u53BB\uFF0C\u5728\u7DA0\u8272\u7BC4\u570D\u653E\u958B\uFF08\u592A\u539A\u6703\u57AE\uFF09",mode:"hold",zone:[.5,.8],speed:.45,btn:"\u2B07\uFE0F \u6309\u4F4F\u6D78\u5165",onDone:ce=>{v.coat=P,v.cq=ce,v.parts.push(P),v.fm&&v.fm.material.color.set(P==="choco"?4860442:14164778),a(P==="choco"?"\u88F9\u597D\u5DE7\u514B\u529B":"\u88F9\u597D\u7CD6\u8863",me(C),"ok")}});break;case"sprinkle":if(v.dish!=="candy"||!v.coat||v.sp)return Ue(y,v.sp?"\u5F69\u7CD6\u6492\u904E\u4E86":"\u5148\u88F9\u7CD6");v.sp=!0,a("\u6492\u4E0A\u5F69\u7CD6",me(C),"ok");break;case"rackbase":{if(!v.dish||!v.coat)return Ue(y,v.dish?"\u5148\u88F9\u7CD6\u518D\u653E\u51B7\u537B\u67B6":"\u51B7\u537B\u67B6\uFF1A\u628A\u88F9\u597D\u7CD6\u7684\u6C34\u679C\u653E\u4E0A\u4F86");let ce=[0,1,2].find(Q=>!L.some(Y=>Y.key==="rack"&&Y.i===Q));if(ce==null)return Ue(y,"\u51B7\u537B\u67B6\u6EFF\u4E86");let re=v.fruit==="apple"?"apple":"banana",oe=v.coat==="syrup"?"syrup":"choco",_e=v.sp,Pe=v.cq;Nt(C);let x=te("chocobanana",{fruit:re,coat:oe,sprinkle:_e,coatQ:Pe});x.scale.setScalar(.55);let B=Re(C,"rackbase").add(new u(In[ce]*1.2,.27,0));se(C,x,B,{ready:[5,9999],perfect:[5,10],rawMsg:"\u7CD6\u8863\u9084\u9ECF\u624B\uFF0C\u518D\u653E\u4E00\u4E0B",readyMsg:"\u51DD\u56FA\u4E86\uFF01",noTint:!0},(Q,Y)=>{Q.o.scale.setScalar(1);let J=re==="apple"?oe==="syrup"?"\u860B\u679C\u7CD6":"\u5DE7\u514B\u529B\u860B\u679C":oe==="choco"?"\u5DE7\u514B\u529B\u9999\u8549":"\u7CD6\u8863\u9999\u8549";le("chocobanana",Q.o,{q:ve(Y,Pe===0?0:Pe,Y),title:J},C)},"rack",ce);break}case"trash":return Ze(C,y)}}let Sn={steam:$e,yaki:qe,oven:on,cold:Wn,candy:Zi},Ni={steam:ct,yaki:Et,oven:$i,cold:Hs,candy:ai};return{mk:te,products:Vn,cur:()=>E,busy:()=>!!W,init(P){Pa.forEach(y=>{Vn.some(C=>C.kit===y.id&&P[C.k])&&Sn[y.id]()})},kits:()=>Pa.filter(P=>A[P.id]),set(P){if(W)return s("\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52D5\u4F5C"),!1;if(P!=="main"&&!A[P])return!1;E=P;for(let y in A)A[y].g.visible=y===P;return i.mainVis(P==="main"),!0},pickObjs(){return E==="main"?[]:A[E].pick.slice()},tap(P,y){let C=P.match(/^([a-z]+)\.(.+)$/);if(!C)return;let v=C[1],de=C[2];if(v===E){if(W)return s("\u5148\u5B8C\u6210\u624B\u4E0A\u7684\u52D5\u4F5C");if(de==="cook"){let ce=y;for(;ce&&!ce.userData.ck;)ce=ce.parent;return ce&&we(ce.userData.ck)}{let ce=y&&y.userData.i,re=L.find(oe=>oe.kit===v&&oe.key===de&&(oe.i==null?ce==null:oe.i===ce));if(re)return we(re)}Ni[v](de,y)}},step(P){Te(P),O(P),Se(P)},shelf:P=>Di[P]?Di[P].shelf:0,stale:P=>Di[P]?Di[P].stale:"",pos(P,y,C){return Re(P,y,C)},hint(){if(W||E==="main"||!A[E])return null;let P=A[E].tr;return!P||!P.dish?null:{kashiwa:["\u{1F343} \u7C73\u7C89\u7CF0\u2192\u7D05\u8C46\u9921\u2192\u4F5C\u696D\u53F0\u6298\u2192\u67CF\u8449\u2192\u84B8\u7C60\uFF08\u84B8\u5230\u900F\u4EAE\u6642\u9EDE\u5B83\uFF09"],kurimanju:["\u{1F330} \u9EB5\u5718\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u4F5C\u696D\u53F0\u63C9 3 \u4E0B\u2192\u7D05\u8C46\u9921\u2192\uFF08\u6817\u5B50\uFF09\u2192\u84B8\u7C60\u63A7\u6EAB"],castella:["\u{1F9C8} \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 4 \u7247"],pudding:["\u{1F36E} \u70E4\u7BB1 \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2"],yokan:["\u{1F7EB} \u5BD2\u5929\u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192\u7D05\u8C46\u9921\u2192\u7F8A\u7FB9\u6A21\uFF0C\u7B49\u51DD\u56FA\u518D\u53D6\u51FA\u5207\u584A"],warabi:["\u{1FAE7} \u8568\u9905\u934B\u652A\u62CC \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9EC3\u8C46\u7C89"],anmitsu:["\u{1F368} \u73BB\u7483\u76C5\u81EA\u7531\u64FA\uFF1A\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206\uFF0C\u9EDE\u73BB\u7483\u76C5\u5B8C\u6210"],icemonaka:["\u{1F366} \u6700\u4E2D\u76AE\u2192\u51B0\u6DC7\u6DCB\u2192\uFF08\u9921\uFF09\u2192\u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF0C\u8D95\u5FEB\u4EA4\u7D66\u5BA2\u4EBA"],candy:["\u{1F34C} \u7AF9\u7C64\u2192\u9999\u8549\u6216\u860B\u679C\u2192\u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\u2192\uFF08\u5F69\u7CD6\uFF09\u2192\u51B7\u537B\u67B6"]}[P.dish]||null},bookHTML(P,y){let C={kashiwa:"<b>\u67CF\u9905</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u7C73\u7C89\u7CF0 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u4F5C\u696D\u53F0\u6298\u8D77\u4F86 \u2192 \u67CF\u8449\u5305\u8D77\u4F86 \u2192 \u653E\u9032\u84B8\u7C60\uFF0C\u84B8\u5230\u4EAE\u5149\u6642\u9EDE\u5B83\uFF08\u84B8\u592A\u4E45\u6703\u8B8A\u7CCA\uFF09",kurimanju:"<b>\u6817\u5B50\u9945\u982D\uFF0F\u8336\u9945\u982D</b>\uFF08\u84B8\u7C60\u5EDA\u623F\uFF09\uFF1A\u5C0F\u9EA5\u9EB5\u5718\uFF08\u60F3\u505A\u8336\u9945\u982D\u5C31\u5148\u52A0\u62B9\u8336\u7C89\uFF09\u2192 \u4F5C\u696D\u53F0\u63C9 3 \u4E0B \u2192 \u7D05\u8C46\u9921 \u2192\uFF08\u6817\u5B50\uFF09\u2192 \u84B8\u7C60\uFF1A\u6309\u4F4F\u52A0\u71B1\uFF0C\u6EAB\u5EA6\u7DAD\u6301\u5728\u7DA0\u5E36",monaka:"<b>\u6700\u4E2D</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE\u653E\u70E4\u76AE\u53F0\uFF0C\u70E4\u5230\u9165\u8106\u6642\u9EDE\u5B83 \u2192 \u7D05\u8C46\u9921 \u2192 \u9EDE\u76DB\u76E4\u5B8C\u6210",dorayaki:"<b>\u9285\u947C\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u9EB5\u7CCA\u5012\u9285\u677F\uFF0C\u5192\u6CE1\u6642\u9EDE\u4E00\u4E0B\u7FFB\u9762\uFF0C\u70E4\u597D\u518D\u9EDE\u62FF\u8D77\uFF1B\u505A\u5169\u7247 \u2192 \u7D05\u8C46\u9921 \u2192 \u76DB\u76E4",taiyaki:"<b>\u9BDB\u9B5A\u71D2\uFF0F\u4ECA\u5DDD\u71D2</b>\uFF08\u71D2\u70E4\u5EDA\u623F\uFF09\uFF1A\u5148\u9EDE\u70E4\u6A21\u9078\u5F62\u72C0 \u2192 \u9EB5\u7CCA \u2192 \u9921 \u2192 \u9EB5\u7CCA\u84CB\u4E0A\uFF0C\u6293\u6642\u6A5F\u7FFB\u9762\u3001\u70E4\u597D\u518D\u9EDE\u5B83",castella:"<b>\u5361\u65AF\u7279\u62C9</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u86CB\u7CD5\u9EB5\u7CCA \u2192 \u70E4\u7BB1\u63A7\u6EAB \u2192 \u5200\u5B50\u5207 3 \u5200\uFF0C\u8D8A\u5E73\u5747\u8D8A\u9AD8\u5206",pudding:"<b>\u5FA9\u53E4\u786C\u5E03\u4E01</b>\uFF08\u70E4\u7BB1\u5EDA\u623F\uFF09\uFF1A\u5E03\u4E01\u6DB2 \u2192 \u70E4\u7BB1\u9694\u6C34\u63A7\u6EAB \u2192 \u7126\u7CD6 \u2192\uFF08\u6AFB\u6843\uFF09\u2192 \u5674\u69CD\u7099\u71D2\uFF0C\u5728\u7DA0\u5340\u653E\u958B",yokan:"<b>\u6C34\u7F8A\u7FB9\uFF0F\u62B9\u8336\u7F8A\u7FB9</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u5BD2\u5929 \u2192\uFF08\u62B9\u8336\u7C89\uFF09\u2192 \u7D05\u8C46\u9921 \u2192 \u5012\u9032\u7F8A\u7FB9\u6A21\uFF0C\u51DD\u56FA\u525B\u597D\u6642\u53D6\u51FA\uFF0C\u518D\u5207\u6210 4 \u584A",warabi:"<b>\u8568\u9905</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u8568\u7C89\u9032\u934B \u2192 \u4E00\u908A\u716E\u4E00\u908A\u652A\u62CC\u9867\u706B\u5019 \u2192 \u5200\u5B50\u5207 3 \u584A \u2192 \u9023\u9EDE\u9EC3\u8C46\u7C89",anmitsu:"<b>\u9921\u871C\uFF0F\u871C\u8C46</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u9EDE\u73BB\u7483\u76C5\uFF0C\u518D\u81EA\u7531\u64FA\u5BD2\u5929\u3001\u871C\u8C46\u3001\u6C34\u679C\u3001\u7D05\u8C46\u9921\u3001\u51B0\u6DC7\u6DCB\u3001\u9ED1\u871C\uFF1B\u7A2E\u985E\u8D8A\u591A\u8D8A\u9AD8\u5206",icemonaka:"<b>\u51B0\u6DC7\u6DCB\u6700\u4E2D</b>\uFF08\u51B7\u83D3\u5EDA\u623F\uFF09\uFF1A\u6700\u4E2D\u76AE \u2192 \u51B0\u6DC7\u6DCB\uFF08\u62B9\u8336\u7C89\uFF1D\u62B9\u8336\u53E3\u5473\u3001\u6C34\u679C\uFF1D\u8349\u8393\u53E3\u5473\uFF09\u2192\uFF08\u7D05\u8C46\u9921\uFF09\u2192 \u9EDE\u300C\u5B8C\u6210\u300D\u76E4\uFF1B\u99AC\u4E0A\u4EA4\u7D66\u5BA2\u4EBA\uFF0C\u4E0D\u7136\u6703\u878D\u5316",chocobanana:"<b>\u5DE7\u514B\u529B\u9999\u8549\uFF0F\u860B\u679C\u7CD6</b>\uFF08\u7CD6\u98F4\u5EDA\u623F\uFF09\uFF1A\u7AF9\u7C64 \u2192 \u9999\u8549\u6216\u860B\u679C \u2192 \u5DE7\u514B\u529B\u6216\u7CD6\u6F3F\uFF08\u6309\u4F4F\u6D78\u5165\uFF09\u2192\uFF08\u5F69\u7CD6\uFF09\u2192 \u653E\u51B7\u537B\u67B6\uFF0C\u4E0D\u9ECF\u624B\u6642\u9EDE\u5B83"};return Vn.filter(v=>P[v.k]).map(v=>y(C[v.k])).join("")},dbg:{K:A,cooks:L,pending:_,getBusy:()=>W,ui:{startGauge:Ke,startHeat:M,startCut:Z,startRush:ye}}}}var ic=["zh-Hant","zh-Hans","en","ja","ko","id"],Da="zh-Hant";function pu(i){if(i&&ic.indexOf(i)>=0)return i;try{let t=localStorage.getItem("izakaya-lang");if(t&&ic.indexOf(t)>=0)return t}catch{}let e=(navigator.language||"").toLowerCase();return/^zh-(tw|hk|mo|hant)/.test(e)?"zh-Hant":e.startsWith("zh")?"zh-Hans":e.startsWith("ja")?"ja":e.startsWith("ko")?"ko":e.startsWith("id")||e.startsWith("ms")?"id":e.startsWith("en")?"en":"zh-Hant"}function Ve(i,...e){let t=i;if(Da!=="zh-Hant"){let n=du[i];n&&n[Da]&&(t=n[Da])}return e.length?t.replace(/\{(\d)\}/g,(n,s)=>e[s]):t}var sc={sanshoku:120,mitarashi:140,daifuku:220,matcha:180},zs={sanshoku:"\u4E09\u8272\u7CF0\u5B50",mitarashi:"\u91AC\u6CB9\u7CF0\u5B50",daifuku:"\u8349\u8393\u5927\u798F",matcha:"\u62B9\u8336",omakase:"\u96A8\u4FBF\u505A\uFF01",sozo:"\u5275\u4F5C\u548C\u83D3\u5B50",nazo:"\u795E\u79D8\u5927\u798F"};Vn.forEach(i=>{sc[i.k]=i.sell,zs[i.k]=i.n});var ko=["sanshoku","mitarashi","daifuku","matcha"],Ia=150,mu="izakaya-wagashi3d-v1";function _0(){let i=null;try{i=JSON.parse(localStorage.getItem(mu))}catch{}return i=i&&typeof i=="object"?i:{},i.v=1,i.day=Math.max(1,i.day|0),i.wallet=Math.max(0,+i.wallet||0),i.up=Object.assign({case:0,grill:0,fresh:0,seat:0,sign:0,maneki:0},i.up||{}),i.own=i.own&&typeof i.own=="object"?i.own:{},i.off=i.off&&typeof i.off=="object"?i.off:{},i.tut=i.tut|0,i.mrf=i.mrf|0,i.staff=Object.assign({girl:0,boy:0},i.staff||{}),i.best=Object.assign({tower:0,money:0},i.best||{}),i.tot=Object.assign({served:0,made:0,falls:0},i.tot||{}),i}var ac=[{k:"case",e:"\u{1F5C4}\uFE0F",n:"\u5C55\u793A\u6AC3\u52A0\u5927",d:["\u5C55\u793A\u6AC3\u5F9E 6 \u683C\u8B8A 8 \u683C"],p:[2500]},{k:"grill",e:"\u{1F525}",n:"\u9577\u70AD\u706B",d:["\u70AD\u706B\u53EF\u4EE5\u540C\u6642\u70E4 3 \u4E32"],p:[1800]},{k:"fresh",e:"\u2744\uFE0F",n:"\u4FDD\u9BAE\u73BB\u7483\u6AC3",d:["\u9EBB\u7CEC\u66F4\u665A\u8B8A\u786C\u3001\u62B9\u8336\u66F4\u665A\u8B8A\u6DBC","\u4FDD\u9BAE\u6642\u9593\u518D\u52A0\u9577"],p:[1500,4e3]},{k:"seat",e:"\u{1FA91}",n:"\u7B49\u5019\u9577\u6905",d:["\u5BA2\u4EBA\u8010\u5FC3 +20%","\u5BA2\u4EBA\u8010\u5FC3 +40%"],p:[1200,3500]},{k:"sign",e:"\u{1F3EE}",n:"\u624B\u5BEB\u62DB\u724C",d:["\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +15%","\u548C\u83D3\u5B50\u8CE3\u5F97\u66F4\u8CB4 +30%"],p:[3e3,7e3]}],Po=[{k:"girl",img:"staff-girl-2",n:"\u5C0F\u6625",role:"\u770B\u5E97",d:["\u628A\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA","\u624B\u8173\u66F4\u5FEB"],p:[3e3,6e3]},{k:"boy",img:"staff-boy-2",n:"\u963F\u8AA0",role:"\u8077\u4EBA",d:["\u5BA2\u4EBA\u9EDE\u7684\u4E09\u8272\u7CF0\u5B50\u3001\u91AC\u6CB9\u7CF0\u5B50\u3001\u8349\u8393\u5927\u798F\u6AC3\u5B50\u88E1\u6C92\u6709\u6642\uFF0C\u5E6B\u5FD9\u505A\u4E00\u500B","\u505A\u5F97\u66F4\u5FEB"],p:[5e3,9e3]}],x0=3810326,La={pink:16165309,white:16512748,green:10471290};function y0(i,e){e=e||{},Da=pu(e.lang),document.documentElement.lang=Da;{let h=document.querySelector(".cback");h&&(h.textContent=Ve("\u2190 \u56DE\u904A\u6232"));let S=document.getElementById("rot");S&&(S.textContent=Ve("\u{1F4F1} \u8ACB\u628A\u624B\u6A5F\u8F49\u6210\u6A6B\u5411")),document.title=Ve("\u548C\u679C\u5B50\u5C4B")+"\uFF5C"+Ve("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B")}let t=e.root||document.body;{let h=document.querySelector(".cback");h&&(h.style.display="none")}let n=e.chars||{},s=Object.keys(n).filter(h=>n[h].ok&&n[h].walk),a=e.test?b0(7):Math.random,r=_0(),o=()=>{try{localStorage.setItem(mu,JSON.stringify(r))}catch{}},l=r.up,c={host(){try{return e.ingame&&parent!==window&&parent.wgWallet?parent.wgWallet:null}catch{return null}},get(){let h=this.host();return h?h.get():r.wallet},add(h){let S=this.host();S?S.add(h):(r.wallet=Math.max(0,r.wallet+h),o())}},f=[1,80/55,110/55][l.fresh],p=l.case?8:6,d=48*[1,1.2,1.4][l.seat],m=[55,80,110][l.fresh],w=[28,42,60][l.fresh],R=[1,1.15,1.3][l.sign],g=l.grill?3:2,u=new Ao({canvas:i,antialias:!0});u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.outputColorSpace=ln,u.shadowMap.enabled=!0,u.shadowMap.type=Fr;let b=new ws;b.background=new et(15983560);let D=new pn(32,2,.1,60),k=(()=>{let h=new Uint8Array([90,170,255]),S=new Es(h,3,1,va);return S.needsUpdate=!0,S.minFilter=S.magFilter=Jt,S})(),A=(h,S)=>new Ri(Object.assign({color:h,gradientMap:k},S||{})),L=new _n({color:x0,side:hn});function _(h,S){let T=new Bt(h.geometry,L);return T.scale.setScalar(S||1.07),T.raycast=()=>{},h.add(T),h}function E(h,S,T){let U=new Bt(h,S);return T!==!1&&(U.castShadow=!0,U.receiveShadow=!0),U}function W(h,S,T){let U=document.createElement("canvas");U.width=h,U.height=S,T(U.getContext("2d"),h,S);let K=new ra(U);return K.colorSpace=ln,K.anisotropy=4,K}let G=(h,S,T)=>W(512,128,(U,K,ee)=>{U.fillStyle=h,U.fillRect(0,0,K,ee);for(let H=0;H<(T||40);H++){U.strokeStyle=S,U.globalAlpha=.15+Math.random()*.25,U.lineWidth=1+Math.random()*3,U.beginPath();let ge=Math.random()*ee;U.moveTo(0,ge);for(let Le=0;Le<=8;Le++)U.lineTo(Le*K/8,ge+Math.sin(Le+H)*4);U.stroke()}U.globalAlpha=1}),q=new Rs(16774112,10122328,1.25);b.add(q);let z=new Cs(16771012,1.6);z.position.set(-4,9,6),z.castShadow=!0,z.shadow.mapSize.set(1024,1024),Object.assign(z.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:1,far:25}),z.shadow.bias=-.0015,b.add(z);let $=E(new cn(30,12),new Wi({map:G("#b98a5e","#6b4429",70)}));$.rotation.x=-Math.PI/2,$.position.set(0,0,-1),b.add($);let F=W(1024,512,(h,S,T)=>{h.fillStyle="#efe2c8",h.fillRect(0,0,S,T),h.fillStyle="#fbf4e6";for(let U=0;U<8;U++)for(let K=0;K<4;K++)h.fillRect(U*S/8+6,K*T/4+6,S/8-12,T/4-12);h.fillStyle="#7a4f2e",h.fillRect(0,T-70,S,70),h.fillRect(0,0,S,16)}),V=E(new cn(16,6),new Wi({map:F}),!1);V.position.set(0,3,-2.8),b.add(V);let he=V.clone();he.position.y=9,b.add(he);let ne=W(512,256,(h,S,T)=>{h.fillStyle="#3f4f86",h.fillRect(0,0,S,T),h.fillStyle="#2f3c6b";for(let U=1;U<4;U++)h.fillRect(U*S/4-3,40,6,T);h.fillStyle="#fff6e6",h.font='bold 96px "Hiragino Mincho ProN","Noto Serif TC",serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u548C \u83D3 \u5B50",S/2,T/2+6),h.beginPath(),h.arc(S/2,34,18,0,7),h.fill()}),be=E(new cn(3.6,.95),new Wi({map:ne,side:Xt}),!1);be.position.set(0,3.42,-2.7),b.add(be);let te=E(new Pt(.05,.05,4,8),A(5978658));te.rotation.z=Math.PI/2,te.position.set(0,3.93,-2.68),b.add(te);function fe(h){let S=new Ct,T=_(E(new Kt(.36,20,14),A(15223356,{emissive:8002058,emissiveIntensity:.6})),1.05);T.scale.y=1.25,S.add(T);let U=E(new Pt(.2,.2,.08,14),A(2758672));U.position.y=.46,S.add(U);let K=U.clone();return K.position.y=-.46,S.add(K),S.position.set(h,3.4,-2.4),b.add(S),S}let xe=[fe(-4.9),fe(4.9)],ze=E(new rn(3,.12,.5),A(8015662));ze.position.set(-4.6,2.5,-2.55),b.add(ze);for(let h=0;h<3;h++){let S=_(E(new Pt(.18,.22,.42,16),A([6258511,13216110,9062970][h])),1.06);S.position.set(-5.4+h*.6,2.77,-2.5),b.add(S)}let tt=[-2.6,0,2.6],ue=new Ct;b.add(ue);let De=E(new rn(8.6,1,1.2),new Ri({map:G("#9b6a42","#5a3820"),gradientMap:k}));De.position.set(0,.5,-.45),ue.add(De);let He=E(new rn(8.4,.06,1.05),A(16248801));He.position.set(0,1.03,-.45),ue.add(He);let Je=new Bt(new rn(8.4,.75,1.05),new ha({color:13625842,transparent:!0,opacity:.1,shininess:120,depthWrite:!1}));Je.position.set(0,1.43,-.45),Je.raycast=()=>{},ue.add(Je);let Ye=(p===8?[-3.6,-2.57,-1.54,-.51,.51,1.54,2.57,3.6]:[-3.45,-2.1,-.75,.75,2.1,3.45]).map((h,S)=>{let T=_(E(new Pt(p===8?.38:.42,p===8?.34:.38,.05,24),A(16644851)),1.04);return T.position.set(h,1.09,-.35),T.userData.act="case",T.userData.i=S,ue.add(T),{plate:T,item:null}}),It=E(new rn(10.2,.3,3.1),new Ri({map:G("#d9b07c","#9a6a3e",50),gradientMap:k}));It.position.set(0,.85,2.1),b.add(It);let Qe=1,yt=[];function wt(h,S,T){return h.userData.act=S,Object.assign(h.userData,T||{}),yt.push(h),h}Ye.forEach(h=>yt.push(h.plate));let ht=[];function jt(h,S,T,U,K){let ee=W(256,64,(ge,Le,ft)=>{ge.fillStyle="#fff8ea",v0(ge,4,4,Le-8,ft-8,18),ge.fill(),ge.lineWidth=5,ge.strokeStyle="#3a2416",ge.stroke(),ge.fillStyle="#3a2416",ge.font='bold 44px "Noto Sans TC",sans-serif',ge.textAlign="center",ge.textBaseline="middle";let Rt=Ve(h);ge.font="bold "+Math.min(44,Math.floor(44*(Le-30)/Math.max(1,ge.measureText(Rt).width)))+'px "Noto Sans TC",sans-serif',ge.fillText(Rt,Le/2,ft/2+2)}),H=new Bt(new cn(U||.8,(U||.8)/4),new _n({map:ee,transparent:!0}));return K?(H.rotation.x=-.35,H.position.set(S,Qe+.2,T),H.material.depthTest=!1,H.renderOrder=5):(ht.push(H),H.rotation.x=-1.05,H.position.set(S,Qe+.14,T)),H.raycast=()=>{},b.add(H),H}let Mt=1.32,Ft=2.64;function Tt(h,S){let T=[];for(let K=0;K<=10;K++){let ee=K/10*Math.PI/2;T.push(new st(Math.sin(ee)*(S||.34)+.02,-Math.cos(ee)*(S||.34)*.7))}let U=E(new Ai(T,28),A(h,{side:Xt}));return _(U,1.05)}function Ie(h,S,T,U,K){let ee=new Ct;return ee.position.set(S,Qe,T),U(ee),b.add(ee),wt(ee,h),K&&(ee.userData.lbl=T>1.5?jt(K,S,T+.56,.86):jt(K,S,T+.42,.66,!0)),ee.userData.base=ee.position.clone(),ee}let Re={};Re.skewer=Ie("skewer",-4.35,Mt,h=>{let S=_(E(new Pt(.2,.17,.4,16),A(7311194)),1.06);S.position.y=.2,h.add(S);for(let T=0;T<6;T++){let U=E(new Pt(.012,.012,.3,5),A(15257498));U.position.set((T%3-1)*.06,.4,(T/3|0)*.06-.03),U.rotation.z=(T-2.5)*.06,h.add(U)}},"\u7AF9\u7C64");for(let[h,S,T]of[["pink",-3.62,"\u7C89"],["white",-2.92,"\u767D"],["green",-2.22,"\u7DA0"]])Re[h]=Ie("dough",S,Mt,U=>{let K=Tt(14273461,.33);K.position.y=.24,U.add(K);for(let ee=0;ee<5;ee++){let H=_(E(new Kt(.11,16,12),A(La[h])),1.08),ge=ee*1.3;H.position.set(Math.cos(ge)*.14*(ee?1:0),.2+(ee?0:.06),Math.sin(ge)*.12*(ee?1:0)),H.scale.y=.85,U.add(H)}},T+"\u767D\u7389"),Re[h].userData.c=h;Re.skin=Ie("skin",.3,Mt,h=>{for(let S=0;S<4;S++){let T=_(E(new Pt(.3,.3,.035,26),A(16645110)),1.05);T.position.y=.03+S*.045,T.rotation.y=S,h.add(T)}},"\u9905\u76AE"),Re.anko=Ie("anko",1.08,Mt,h=>{let S=Tt(3090986,.32);S.position.y=.23,h.add(S);let T=E(new Kt(.27,20,12,0,Math.PI*2,0,Math.PI/2),A(5908002));T.scale.y=.4,T.position.y=.2,h.add(T)},"\u7D05\u8C46\u9921"),Re.berry=Ie("berry",1.86,Mt,h=>{let S=_(E(new Pt(.34,.28,.2,8),A(13214823)),1.05);S.position.y=.1,h.add(S);for(let T=0;T<5;T++){let U=lt();U.position.set(Math.cos(T*1.3)*.15*(T?1:0),.28,Math.sin(T*1.3)*.12*(T?1:0)),U.rotation.z=(T-2)*.4,h.add(U)}},"\u8349\u8393"),Re.tin=Ie("tin",3.05,Mt,h=>{let S=_(E(new Pt(.2,.2,.44,18),A(4025146)),1.06);S.position.y=.22,h.add(S);let T=E(new Pt(.21,.21,.07,18),A(13149007));T.position.y=.47,h.add(T)},"\u62B9\u8336\u7C89"),Re.kettle=Ie("kettle",3.85,Mt,h=>{let S=_(E(new Kt(.3,20,14),A(4209206)),1.05);S.scale.y=.8,S.position.y=.26,h.add(S);let T=E(new Pt(.035,.06,.32,8),A(4209206));T.position.set(.32,.36,0),T.rotation.z=-.9,h.add(T);let U=E(new ca(.18,.025,6,16,Math.PI),A(9071162));U.position.y=.5,h.add(U)},"\u71B1\u6C34"),Re.grill=Ie("grill",-3.25,Ft,h=>{let S=_(E(new rn(1.55,.32,.7),A(4867394)),1.03);S.position.y=.16,h.add(S);let T=E(new rn(1.35,.04,.5),A(16742970,{emissive:16730640,emissiveIntensity:.9}),!1);T.position.y=.31,h.add(T),h.userData.coal=T;for(let U=0;U<7;U++){let K=E(new Pt(.012,.012,.62,4),A(2762278),!1);K.rotation.x=Math.PI/2,K.position.set(-.6+U*.2,.36,0),h.add(K)}},"\u70AD\u706B"),Re.board=Ie("board",-.95,Ft,h=>{let S=E(new rn(1.9,.1,.95),new Ri({map:G("#f0d7a8","#c39b62",30),gradientMap:k}));S.position.y=.05,h.add(S),_(S,1.02)},"\u4F5C\u696D\u677F"),Re.sauce=Ie("sauce",.75,Ft,h=>{let S=Tt(7027234,.3);S.position.y=.21,h.add(S);let T=E(new Gi(.28,24),A(12088366));T.rotation.x=-Math.PI/2,T.position.y=.17,h.add(T)},"\u91AC\u6C41"),Re.tea=Ie("tea",2.2,Ft,h=>{let S=E(new Pt(.55,.55,.02,30),A(9058874));S.position.y=.01,h.add(S)},"\u8336\u5E2D"),Re.trash=Ie("trash",3.5,Ft,h=>{let S=_(E(new Pt(.3,.25,.5,16,1,!0),A(9075306,{side:Xt})),1.05);S.position.y=.25,h.add(S)},"\u4E1F\u6389");function lt(){let h=new Ct,S=_(E(new Kt(.1,14,10),A(14823997)),1.08);S.scale.set(1,1.25,1),h.add(S);let T=S.geometry,U=T.attributes.position;for(let ee=0;ee<U.count;ee++){let H=U.getY(ee);H<0&&(U.setX(ee,U.getX(ee)*(1+H*4)),U.setZ(ee,U.getZ(ee)*(1+H*4)))}U.needsUpdate=!0,T.computeVertexNormals();let K=E(new Vi(.09,.06,6),A(5216828));return K.position.y=.13,K.rotation.x=Math.PI,h.add(K),h}function zt(h){let S=_(E(new Kt(.15,20,14),A(La[h])),1.07);return S.scale.set(1,.92,1),S}function Nt(h){let S=new Ct,T=E(new Pt(.018,.018,1.25,6),A(15257498));return T.rotation.z=Math.PI/2,T.position.x=.1,S.add(T),S.userData.balls=[],(h||[]).forEach((U,K)=>X(S,U,K)),S}function X(h,S,T){let U=zt(S);return U.position.set(-.32+T*.3,0,0),h.add(U),h.userData.balls.push(U),Ke(U),U}function qt(){let h=new Ct,S=_(E(new Kt(.33,28,18),A(16644852)),1.05);S.scale.set(1,.72,1),S.position.y=.2,h.add(S);let T=lt();T.position.set(.02,.43,.02),T.scale.setScalar(1.15),h.add(T);for(let U=0;U<9;U++){let K=E(new Kt(.018,5,4),A(16777215),!1),ee=U*.7;K.position.set(Math.cos(ee)*.22,.34+U%3*.02,Math.sin(ee)*.2),h.add(K)}return h}function Ue(){let h=new Ct,S=Tt(3099194,.36);S.position.y=.26,h.add(S);let T=E(new Pt(.15,.16,.06,18),A(3099194));T.position.y=.03,h.add(T);let U=E(new Gi(.33,28),A(10189392));U.rotation.x=-Math.PI/2,U.position.y=.2,U.visible=!1,h.add(U),h.userData.surf=U;let K=new Ct;h.add(K),h.userData.foam=K;for(let ee=0;ee<26;ee++){let H=E(new Kt(.03+ee%3*.008,6,5),A(14281384),!1),ge=ee*2.4,Le=Math.sqrt(ee/26)*.28;H.position.set(Math.cos(ge)*Le,.21,Math.sin(ge)*Le),H.scale.y=.5,H.visible=!1,K.add(H)}return h}function pt(){let h=new Ct,S=_(E(new Pt(.045,.05,.45,10),A(14205066)),1.08);S.position.y=.42,h.add(S);let T=E(new Pt(.13,.05,.22,14,1,!0),A(15654064,{side:Xt}));return T.position.y=.1,h.add(T),h}let N={t:0,money:0,served:0,angry:0,over:!1,paused:!1,started:!1,board:null,grill:g===3?[null,null,null]:[null,null],tea:null,cust:[null,null,null],nextCust:2,combo:0,maxTower:0,falls:0,made:0,treats:0,kmade:0};window.__wg3=N,N._resize=()=>Ua(),N._lblMinY=()=>Math.min(...ht.map(h=>new On().setFromObject(h).min.y)),N._lblN=()=>ht.length,N._sv=r,N._nslots=()=>Ye.length,N._end=()=>{N.t=Ia,N.cust.forEach(h=>{h&&(h.st="done")})},N._case=()=>Ye.filter(h=>h.item).map(h=>h.item.kind),N._clearCase=()=>Ye.forEach(h=>{h.item&&(b.remove(h.item.o),h.item=null)});let Lt=[];function je(h,S,T){Lt.push({t:0,dur:h,fn:S,done:T})}function Ke(h){let S=h.scale.clone();je(.22,T=>{let U=1+Math.sin(T*Math.PI)*.35;h.scale.set(S.x*U,S.y*(2-U)*1,S.z*U)},()=>h.scale.copy(S))}function I(h,S,T,U,K){let ee=h.position.clone(),H=K==null?.8:K;je(T||.35,ge=>{h.position.lerpVectors(ee,S,ge),h.position.y+=Math.sin(ge*Math.PI)*H},U)}function M(h){let S=h.position.clone();je(.3,T=>{h.position.x=S.x+Math.sin(T*30)*.06*(1-T)},()=>h.position.copy(S))}let Z=un("div","wg-hud",t);Z.innerHTML='<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';let ye=un("div","wg-bubs",t),pe=un("div","wg-fx",t),Te=un("div","wg-hint",t),Ee=un("div","wg-toast",t),se=un("div","wg-book",t);se.style.display="none";let ae=(h,...S)=>"<p>"+Ve(h,...S)+"</p>";se.innerHTML=`<div class="card"><h3>\u{1F4D6} ${Ve("\u505A\u6CD5")}</h3>
    ${ae("<b>\u4E09\u8272\u7CF0\u5B50</b>\uFF1A\u9EDE\u7AF9\u7C64 \u2192 \u4F9D\u5E8F\u9EDE\u7C89\u30FB\u767D\u30FB\u7DA0 \u2192 \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210")}
    ${ae("<b>\u91AC\u6CB9\u7CF0\u5B50</b>\uFF1A\u7AF9\u7C64 \u2192 \u767D\u767D\u767D \u2192 \u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u70AD\u706B \u2192 \u70E4\u5230\u91D1\u9EC3\uFF08\u9583\u5149\uFF09\u6642\u9EDE\u5B83\uFF0C\u6CBE\u91AC\u5B8C\u6210")}
    ${ae("<b>\u8349\u8393\u5927\u798F</b>\uFF1A\u9EDE\u9905\u76AE \u2192 \u7D05\u8C46\u9921 \u2192 \u8349\u8393 \u2192 \u9023\u9EDE\u4F5C\u696D\u677F 3 \u4E0B\u5305\u8D77\u4F86")}
    ${ae("<b>\u62B9\u8336</b>\uFF1A\u9EDE\u8336\u5E2D\u653E\u7897 \u2192 \u62B9\u8336\u7C89 \u2192 \u71B1\u6C34 \u2192 \u624B\u6307\u5728\u7897\u4E0A<b>\u5DE6\u53F3\u4F86\u56DE\u5237</b>\u5230\u8D77\u6CE1")}
    ${ae("\u505A\u597D\u7684\u6703\u9032\u5C55\u793A\u6AC3\uFF1B<b>\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u548C\u83D3\u5B50</b>\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA\u3002\u653E\u592A\u4E45\u9EBB\u7CEC\u6703\u8B8A\u786C\u3001\u62B9\u8336\u6703\u8B8A\u6DBC\uFF08\u53EA\u8CE3\u534A\u50F9\uFF09\u3002")}
    ${ae("<b>\u81EA\u7531\u5275\u4F5C</b>\uFF1A\u4EFB\u4F55\u98DF\u6750\u90FD\u80FD\u5F80\u4F5C\u696D\u677F\u4E0A\u758A\uFF08\u8D8A\u9AD8\u8D8A\u6643\uFF0C\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u7AF9\u7C64\u60F3\u4E32\u591A\u9577\u5C31\u591A\u9577\uFF1B\u9905\u76AE\u958B\u982D\u5305\u5225\u7684\u6771\u897F\uFF1D\u795E\u79D8\u5927\u798F\u3002\u5275\u4F5C\u54C1\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF08\u8D8A\u8A87\u5F35\u8D8A\u503C\u9322\uFF09\uFF0C\u6C92\u4EBA\u9EDE\u5C31\u7576\u62DB\u5F85\u9001\u7D66\u7B49\u6700\u4E45\u7684\u5BA2\u4EBA\uFF0C\u53EF\u4EE5\u8B93\u4ED6\u591A\u7B49\u4E00\u4E0B\u3002")}
    <div id="wgBookNew"></div>
    <button data-x="book">${Ve("\u77E5\u9053\u4E86")}</button></div>`;let we=un("div","wg-end",t);we.style.display="none";let O=un("div","wg-end",t);function le(){return`<div class="card"><h2>\u{1F361} ${Ve("\u548C\u679C\u5B50\u5C4B")}\u3000<small>${Ve("\u7B2C {0} \u5929",r.day)}</small></h2>
      ${ae("\u5BA2\u4EBA\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u9EDE\u55AE\uFF0C\u4F60\u5728\u5DE5\u4F5C\u53F0\u89AA\u624B\u505A\uFF1A\u4E32\u7CF0\u5B50\u3001\u70E4\u91AC\u6CB9\u7CF0\u5B50\u3001\u5305\u5927\u798F\u3001\u5237\u62B9\u8336\u3002")}
      ${ae("\u4F5C\u696D\u677F\u662F<b>\u81EA\u7531</b>\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\u3002\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\uFF0C\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF0C\u6216\u7576\u62DB\u5F85\u9001\u4EBA\uFF5E")}
      ${ae("\u5546\u5E97\u53EF\u4EE5\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\uFF0C\u6BCF\u7A2E\u65B0\u5546\u54C1\u90FD\u6703\u591A\u51FA\u4E00\u9593\u65B0\u5EDA\u623F\uFF08\u5DE6\u908A\u6309\u9215\u5207\u63DB\uFF09\uFF0C\u4E5F\u80FD\u81EA\u5DF1\u6C7A\u5B9A\u4E0A\u67B6\u6216\u4E0B\u67B6\uFF5E")}
      <button data-x="go">${Ve("\u958B\u5E97")}</button> <button data-x="shop" class="sub">\u{1F3EA} ${Ve("\u5546\u5E97")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Ve("\u505A\u6CD5")}</button> <button data-x="tut" class="sub">\u{1F393} ${Ve("\u65B0\u624B\u6559\u5B78")}</button> <a class="sub" href="../../index.html">${Ve("\u56DE\u904A\u6232")}</a></div>`}O.innerHTML=le();let ie=un("div","wg-end",t);ie.style.display="none",ie.style.zIndex=7,ie.innerHTML=`<div class="card"><h2>\u23F8 ${Ve("\u66AB\u505C\u4E2D")}</h2><button data-x="resume">${Ve("\u7E7C\u7E8C")}</button> <button data-x="book2" class="sub">\u{1F4D6} ${Ve("\u505A\u6CD5")}</button> <a class="sub" data-home href="../../index.html">${Ve("\u56DE\u5230\u4E3B\u9801")}</a></div>`;let Se=un("div","wg-end",t);Se.style.display="none";let ve="menu",Me=!1;function $e(){return ko.concat(Vn.map(h=>h.k)).map(h=>{let S=Di[h],T=!S,U=T||r.own[h],K=!!r.off[h],ee=S?Pa.find(Rt=>Rt.id===S.kit):null,H=Ve("\u552E\u50F9 \xA5{0}",sc[h]),ge=T?Ve("\u4E3B\u5EDA\u623F")+"\u30FB"+H:ee.e+" "+Ve(ee.n)+"\u30FB"+H+"<br>"+Ve(S.d),Le=U?K?`<span class="offt">${Ve("\u4E0B\u67B6\u4E2D\uFF0C\u5BA2\u4EBA\u4E0D\u6703\u9EDE")}</span>`:`<span class="ont">${Ve("\u4E0A\u67B6\u4E2D")}</span>`:"",ft=U?`<button data-x="offt" data-k="${h}" class="${K?"":"sub"}">${Ve(K?"\u91CD\u65B0\u4E0A\u67B6":"\u66AB\u6642\u4E0B\u67B6")}</button>`:`<button data-x="buyp" data-k="${h}" ${c.get()<S.price?"disabled":""}>\xA5${S.price.toLocaleString()}</button>`;return`<div class="row"><div class="ic">${on[h]?`<img src="${on[h]}" alt="">`:"\u{1F361}"}</div><div class="tx"><b>${Ve(T?zs[h]:S.full||S.n)}</b> ${Le}<br><small>${ge}</small></div>${ft}</div>`}).join("")}function ct(){let h;return ve==="menu"?h=$e():h=(ve==="up"?ac.map(T=>({k:T.k,e:T.e,n:Ve(T.n),d:T.d,p:T.p,lv:l[T.k],t:"up"})):Po.map(T=>({k:T.k,img:T.img,n:Ve("{0}\uFF08{1}\uFF09",Ve(T.n),Ve(T.role)),d:T.d,p:T.p,lv:r.staff[T.k],t:"st"}))).map(T=>{let U=T.lv>=T.p.length,K=U?0:T.p[T.lv];return`<div class="row"><div class="ic">${T.img?`<img src="../../img/${T.img}.webp" alt="">`:T.e}</div>
          <div class="tx"><b>${T.n}</b> <span class="lv">${"\u25CF".repeat(T.lv)}${"\u25CB".repeat(T.p.length-T.lv)}</span><br><small>${U?Ve("\u5DF2\u7D93\u662F\u6700\u9AD8\u7B49\u7D1A"):(T.t==="st"&&T.lv?"\u2B06\uFE0F ":"")+Ve(T.d[T.lv])}</small></div>
          ${U?'<span class="max">MAX</span>':`<button data-x="buy" data-t="${T.t}" data-k="${T.k}" ${c.get()<K?"disabled":""}>\xA5${K.toLocaleString()}</button>`}</div>`}).join(""),`<div class="card shop"><h3>\u{1F3EA} ${Ve("\u5546\u5E97")} <span class="wal">\u{1F4B0} \xA5${c.get().toLocaleString()}</span></h3>
      <div class="tabs"><button data-x="stab" data-t="menu" class="${ve==="menu"?"on":""}">\u{1F361} ${Ve("\u83DC\u55AE")}</button><button data-x="stab" data-t="up" class="${ve==="up"?"on":""}">\u2B06\uFE0F ${Ve("\u5347\u7D1A")}</button><button data-x="stab" data-t="st" class="${ve==="st"?"on":""}">\u{1F64B} ${Ve("\u5E97\u54E1")}</button></div>
      <div class="list">${h}</div>
      <p class="note">${Ve("\u8CB7\u4E86\u7684\u6771\u897F\u4E0B\u4E00\u6B21\u958B\u5E97\u751F\u6548")}</p><button data-x="shopx">${Ve("\u95DC\u9589")}</button></div>`}function me(){let h=Se.querySelector(".card"),S=h?h.scrollTop:0;Se.innerHTML=ct(),Se.style.display="flex";let T=Se.querySelector(".card");T&&S&&(T.scrollTop=S)}let Ze=un("div","wg-ctl",t);Ze.innerHTML='<button data-x="book">\u{1F4D6}</button><button data-x="pause">\u23F8</button>',t.addEventListener("click",h=>{let S=h.target.closest("[data-x]");if(!S)return;let T=S.dataset.x;if(T==="go"&&(O.style.display="none",N.started=!0,!r.tut&&(!e.test||e.tutauto)&&oc(!1)),T==="tut"&&(O.style.display="none",N.started=!0,oc(!0)),T==="tutnext"&&hc(),T==="tutskip"&&uc(!0),T==="kit"){if(!N.started||N.paused||N.over||N.tut)return;At.set(S.dataset.k)&&Io()}if(T==="buyp"){let U=S.dataset.k,K=Di[U];if(!K||r.own[U]||c.get()<K.price)return;let ee=Vn.some(H=>H.kit===K.kit&&r.own[H.k]);c.add(-K.price),r.own[U]=1,o(),Me=!0,me(),qe(ee?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u80FD\u505A":"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u6703\u591A\u4E00\u9593\u300C{0}\u300D",Ve(Pa.find(H=>H.id===K.kit).n))}if(T==="offt"){let U=S.dataset.k;if(r.off[U])delete r.off[U];else{if(!ko.concat(Vn.filter(ee=>r.own[ee.k]).map(ee=>ee.k)).filter(ee=>ee!==U&&!r.off[ee]).length)return qe("\u81F3\u5C11\u8981\u7559\u4E00\u9053\u83DC\u5728\u83DC\u55AE\u4E0A");r.off[U]=1}o(),Me=!0,me()}if(T==="book2"&&(se.style.display="flex"),T==="book"){let U=se.style.display==="none";se.style.display=U?"flex":"none",N.paused=U?N.started:ie.style.display!=="none"}if(T==="pause"){if(!N.started||N.over||N.tut)return;N.paused=!0,ie.style.display="flex"}if(T==="resume"&&(N.paused=!1,ie.style.display="none"),T==="again"&&location.reload(),T==="shop"&&me(),T==="stab"&&(ve=S.dataset.t,me()),T==="buy"){let U=S.dataset.t==="up",K=S.dataset.k,ee=(U?ac:Po).find(ge=>ge.k===K),H=U?l[K]:r.staff[K];if(!ee||H>=ee.p.length||c.get()<ee.p[H])return;c.add(-ee.p[H]),U?l[K]=H+1:r.staff[K]=H+1,o(),Me=!0,me(),qe(U?"\u8CB7\u597D\u4E86\uFF01\u4E0B\u6B21\u958B\u5E97\u751F\u6548":"\u96C7\u7528\u6210\u529F\uFF01\u4E0B\u6B21\u958B\u5E97\u5C31\u6703\u4F86\u4E0A\u73ED")}if(T==="shopx"){if(Se.style.display="none",Me&&!N.started){location.reload();return}N.over&&(we.innerHTML=_c())}});function qe(h,...S){Ee.textContent=Ve(h,...S),Ee.classList.remove("on"),Ee.offsetWidth,Ee.classList.add("on")}let ke=new j;function dt(h){ke.copy(h).project(D);let S=i.getBoundingClientRect();return[(ke.x+1)/2*S.width,(1-ke.y)/2*S.height]}function Et(h,S,T,...U){let[K,ee]=dt(S),H=un("div","ft "+(T||""),pe);H.textContent=Ve(h,...U),H.style.left=K+"px",H.style.top=ee+"px",setTimeout(()=>H.remove(),1100)}let on={};function $i(){let h=new vn(128,128),S=new ws;S.add(new Rs(16777215,10122328,1.6));let T=new Cs(16777215,1.2);T.position.set(-2,4,3),S.add(T);let U=new pn(30,1,.1,20),K={sanshoku:()=>{let Le=Nt(["pink","white","green"]);return Le.rotation.z=.5,Le},mitarashi:()=>{let Le=Nt(["white","white","white"]);return Ae(Le,1,!0),Le.rotation.z=.5,Le},daifuku:()=>qt(),matcha:()=>{let Le=Ue();return Xe(Le,3,1),Le}};Vn.forEach(Le=>{K[Le.k]=()=>At.mk(Le.k,Le.k==="chocobanana"?{fruit:"banana",coat:"choco",sprinkle:!0}:{v:Le.k==="kurimanju"?"c":void 0})});let ee=new Uint8Array(16384*4);for(let Le in K){let ft=K[Le]();S.add(ft);let Rt=new On().setFromObject(ft),vt=Rt.getCenter(new j),Xn=Rt.getSize(new j).length();U.position.set(vt.x,vt.y+Xn*.9,vt.z+Xn*1.5),U.lookAt(vt),u.setRenderTarget(h),u.setClearColor(0,0),u.clear(),u.render(S,U),u.setRenderTarget(null),u.readRenderTargetPixels(h,0,0,128,128,ee);let qn=document.createElement("canvas");qn.width=qn.height=128;let Fi=qn.getContext("2d"),Ws=Fi.createImageData(128,128);for(let yi=0;yi<128;yi++)Ws.data.set(ee.subarray((127-yi)*512,(128-yi)*512),yi*512);Fi.putImageData(Ws,0,0),on[Le]=qn.toDataURL(),S.remove(ft)}h.dispose(),u.setClearColor(15983560,1);let H=document.createElement("canvas");H.width=H.height=128;let ge=H.getContext("2d");ge.lineWidth=6,ge.strokeStyle="#3a2416",[["#9fc77a",64,100,34],["#fbf6ec",64,70,28],["#f6a9bd",64,44,22]].forEach(([Le,ft,Rt,vt])=>{ge.beginPath(),ge.ellipse(ft,Rt,vt,vt*.8,0,0,7),ge.fillStyle=Le,ge.fill(),ge.stroke()}),ge.font="bold 56px sans-serif",ge.textAlign="center",ge.textBaseline="middle",ge.lineWidth=8,ge.strokeText("?",100,34),ge.fillStyle="#ffd54a",ge.fillText("?",100,34),on.omakase=H.toDataURL()}let Wn={},Hs=new da;function Pn(h){return Wn[h]||(Wn[h]=Hs.load(h),Wn[h].colorSpace=ln),Wn[h]}s.forEach(h=>["ok","walk","happy","worry","angry"].forEach(S=>n[h][S]&&Pn(n[h][S])));function Zi(){let h=ko.filter(U=>!r.off[U]),S=Vn.filter(U=>r.own[U.k]&&!r.off[U.k]).map(U=>U.k),T=h.slice(0,Math.max(1,Math.min(h.length,2+Math.floor(N.t/25)))).concat(S);return T.length?T:["sanshoku"]}function In(){let h=[0,1,2].filter(vt=>!N.cust[vt]);if(!h.length||!s.length)return;let S=N.cust.filter(Boolean).map(vt=>vt.name),T=s.filter(vt=>S.indexOf(vt)<0),U=T[Math.floor(a()*T.length)],K=h[Math.floor(a()*h.length)],ee=a()<.35?2:1,H=[],ge=Zi();for(let vt=0;vt<ee;vt++)H.push(N.t>10&&a()<.2?"omakase":ge[Math.floor(a()*ge.length)]);let Le=new Bt(new cn(2.24,2.8),new _n({map:Pn(n[U].walk),transparent:!0,alphaTest:.4}));Le.position.set(-7,1.4,-1.65),Le.rotation.x=-.12,b.add(Le);let ft=un("div","bub",ye),Rt={name:U,i:K,m:Le,b:ft,want:H,got:[],pat:d,st:"walk",face:"walk",anim:0};N.cust[K]=Rt,ai(Rt)}function ai(h){let S=h.b.querySelector(".pat i"),T=S?S.style.width:"100%",U=S?S.style.background:"";h.b.innerHTML=`<div class="ord"><div class="row">${h.want.map((K,ee)=>`<span class="${h.got[ee]?"done":""}"><img src="${on[K]}" alt="${Ve(zs[K])}"><em>${Ve(zs[K])}</em></span>`).join("")}</div><div class="pat"><i style="width:${T};background:${U}"></i></div></div>`}function Sn(h,S){h.face===S||!n[h.name][S]||(h.face=S,h.m.material.map=Pn(n[h.name][S]),h.m.material.needsUpdate=!0)}function Ni(h,S){h.st="leave",Sn(h,S?"happy":"angry"),h.b.classList.add("bye"),setTimeout(()=>{Sn(h,"walk"),h.m.scale.x=1},900),setTimeout(()=>{b.remove(h.m),h.b.remove(),h.sy&&h.sy.remove(),N.cust[h.i]===h&&(N.cust[h.i]=null)},2600)}let ri=()=>Re.board.position.clone().add(new j(0,.11,0)),P=h=>Re.grill.position.clone().add(new j(g===3?-.5+h*.5:-.38+h*.76,.48,0)),y={pink:.27,white:.27,green:.27,anko:.3,berry:.3,skin:.05,skewer:.55},C={pink:"\u7C89\u767D\u7389",white:"\u767D\u767D\u7389",green:"\u7DA0\u767D\u7389",anko:"\u7D05\u8C46\u9921",berry:"\u8349\u8393",skin:"\u9905\u76AE",skewer:"\u7AF9\u7C64"};function v(h){if(La[h])return zt(h);if(h==="anko"){let S=_(E(new Kt(.19,18,12),A(5908002)),1.06);return S.scale.y=.82,S}if(h==="berry"){let S=lt();return S.scale.setScalar(1.3),S}if(h==="skin")return _(E(new Pt(.42,.42,.04,30),A(16645110)),1.04);if(h==="skewer"){let S=new Ct,T=E(new Pt(.016,.016,.62,6),A(15257498));T.position.y=.2,S.add(T);let U=new Bt(new cn(.22,.14),new _n({color:16777215,side:Xt}));U.position.set(.12,.44,0),S.add(U);let K=new Bt(new Gi(.035,16),new _n({color:14169146,side:Xt}));return K.position.set(.12,.44,.002),S.add(K),S}}function de(){return Ye.findIndex(h=>!h.item)}function ce(h,S,T){let U=de();if(U<0)return qe("\u5C55\u793A\u6AC3\u6EFF\u4E86\uFF01\u5148\u8CE3\u6389\u4E00\u4E9B"),!1;let K=Ye[U];K.item=Object.assign({o:h,kind:S,age:0,stale:!1},T||{}),b.attach(h);let ee=K.plate.getWorldPosition(new j).add(new j(0,S==="matcha"?.03:.12,0)),H=T&&T.sc?T.sc:T&&T.h?Math.max(.55,Math.min(1.18,1.25/T.h)):1.18,ge=h.scale.x;return I(h,ee,.45,()=>{Ke(h)},1.1),je(.45,Le=>h.scale.setScalar(ge+(H-ge)*Le)),Et("\u5B8C\u6210\uFF01{0}",ee.clone().add(new j(0,.6,0)),"ok",T&&T.title?Ve(...[].concat(T.title)):Ve(zs[S])),!0}function re(h){let S=new Ct;S.position.copy(ri()),b.add(S);let T={mode:h,o:S,parts:[],h:0,wrap:0};if(h==="skewer"){let U=Nt([]);U.position.y=.15,S.add(U),T.d=U,T.stick=U.children[0]}return N.board=T,T}function oe(h,S){let T=N.board;if(T||(T=re(h==="skewer"?"skewer":"tower")),T.wrap)return x(S,"\u6B63\u5728\u5305\u5927\u798F\uFF0C\u5148\u5305\u5B8C\uFF08\u9EDE\u4F5C\u696D\u677F\uFF09");if(T.mode==="skewer"){if(h==="skewer")return x(S,"\u5DF2\u7D93\u6709\u7AF9\u7C64\u4E86\uFF0C\u518D\u9EDE\u767D\u7389\u3001\u7D05\u8C46\u6216\u8349\u8393\u4E32\u4E0A\u53BB");if(h==="skin")return x(S,"\u9905\u76AE\u4E32\u4E0D\u4E0A\u53BB\u5566\uFF08\xB4\u30FB\u03C9\u30FB`\uFF09");let Le=T.parts.length;T.parts.push(h);let ft=v(h);h==="berry"&&(ft.rotation.z=Math.PI/2,ft.scale.setScalar(1.15)),h==="anko"&&ft.scale.set(.8,.75,.8),ft.position.set(-.32+Le*.3,0,0),T.d.add(ft),T.d.userData.balls.push(ft),Ke(ft);let Rt=Math.max(1.25,Le*.3+.75);T.stick.scale.y=Rt/1.25,T.stick.position.x=-.47+Rt/2,T.d.position.x=-Math.max(0,Le-2)*.15,T.d.userData.balls.forEach((vt,Xn)=>{vt.position.y=-Math.pow(Math.max(0,Xn-4),2)*.006*Math.max(0,Le-4)/3}),Le+1===6&&_e("\u4E32\u597D\u9577\uFF01"),Le+1===10&&qe("\u9019\u4E32\u5DF2\u7D93\u6BD4\u4F5C\u696D\u677F\u9577\u4E86\uFF08\u7B11\uFF09"),Le+1===15&&qe("\u2026\u53EF\u4EE5\u62FF\u53BB\u91E3\u9B5A\u4E86\u5427");return}let U=v(h),K=y[h],ee=new Ct;ee.position.y=T.h+(h==="skewer"?0:K/2),ee.add(U),T.o.add(ee),ee.userData.k=h,T.parts.push(h),T.h+=K,ee.position.y+=.7;let H=ee.position.y-.7;je(.18,Le=>{ee.position.y=H+.7*(1-Le)*(1-Le)},()=>{ee.position.y=H,Ke(ee)}),N.maxTower=Math.max(N.maxTower,T.parts.length);let ge=T.parts.length;if(ge===6&&_e("\u758A\u597D\u9AD8\uFF01"),ge>=9&&a()<(ge-8)*.14){setTimeout(Pe,220);return}ge===8&&qe("\u518D\u758A\u4E0B\u53BB\u6703\u5012\u5594\u2026\uFF08\u8981\u8A66\u8A66\u770B\u55CE\uFF09")}function _e(h){Et(h,ri().add(new j(0,1.1+(N.board?N.board.h:0)*.6,0)))}function Pe(){let h=N.board;if(!h)return;N.board=null,N.falls++,qe("\u8F5F\u9686\u2014\u2014\u5854\u5012\u4E86\uFF08\xB4\uFF1B\u03C9\uFF1B`\uFF09"),h.o.children.slice().forEach((T,U)=>{b.attach(T);let K=T.position.clone(),ee=new j(K.x+(a()-.5)*3.2,Qe+.12,K.z+.2+a()*.9),H=T.rotation.z,ge=(a()-.5)*6;je(.55+U*.03,Le=>{T.position.lerpVectors(K,ee,Le),T.position.y=K.y+(ee.y-K.y)*Le*Le+Math.sin(Le*Math.PI)*.4,T.rotation.z=H+ge*Le},()=>je(.8,Le=>T.scale.setScalar(1-Le),()=>b.remove(T)))}),b.remove(h.o),N.cust.forEach(T=>{T&&T.st==="wait"&&(Sn(T,"happy"),T.laugh=1.4)});let S=N.cust.find(T=>T&&T.st==="wait");S&&Ge(S,J(["\u54C8\u54C8\u54C8\u54C8\u54C8","\u6211\u6709\u9304\u5230\uFF01","\u8001\u95C6\u4F60\u9084\u597D\u55CE\uFF08\u7B11\uFF09","\u9019\u662F\u8868\u6F14\u55CE\uFF1F"]))}function x(h,S,...T){M(h),qe(S,...T)}function B(){let h=N.board;if(!h)return x(Re.board,"\u4F5C\u696D\u677F\u662F\u7A7A\u7684\uFF1A\u9EDE\u4EFB\u4F55\u98DF\u6750\u653E\u4E0A\u4F86");if(h.mode==="skewer"){if(!h.parts.length)return x(Re.board,"\u7AF9\u7C64\u4E0A\u9084\u6C92\u6709\u6771\u897F");let S=h.parts.join();if(S==="pink,white,green"){N.board=null,ce(h.o,"sanshoku");return}if(S==="white,white,white"){let T=N.grill.findIndex(K=>!K);if(T<0)return x(Re.grill,"\u70AD\u706B\u4E0A\u6EFF\u4E86\uFF0C\u5148\u628A\u70E4\u597D\u7684\u62FF\u8D77\u4F86");N.board=null;let U=h.d;b.attach(U),b.remove(h.o),I(U,P(T),.4,null,.6),N.grill[T]={o:U,t:0,burnt:!1};return}N.board=null,N.made++,ce(h.o,"sozo",{parts:h.parts.slice(),mode:"skewer",h:.5,title:h.parts.length>=6?"\u8D85\u9577\u4E32\uFF01":"\u5275\u4F5C\u4E32"});return}if(h.parts[0]==="skin"&&h.parts.length>1&&h.parts.indexOf("skewer")<0)return Q(h);if(h.parts[0]==="skin"&&h.parts.length===1)return x(Re.board,"\u9905\u76AE\u4E0A\u653E\u9EDE\u6771\u897F\u518D\u5305\uFF08\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF09");N.board=null,N.made++,ce(h.o,"sozo",{parts:h.parts.slice(),mode:"tower",h:h.h,title:h.parts.length>=6?["{0} \u5C64\u9AD8\u5854\uFF01",h.parts.length]:"\u5275\u4F5C\u548C\u83D3\u5B50"})}function Q(h){h.wrap++;let S=h.wrap/3,T=h.parts.slice(1),U=Math.max(.3,h.h-.05),K=.3+Math.min(.25,T.length*.03);if(h.wrapM||(h.wrapM=_(E(new Kt(1,28,18,0,Math.PI*2,Math.PI/2,Math.PI/2),A(16644852,{side:Xt})),1.04),h.o.add(h.wrapM)),h.wrapM.geometry.dispose(),h.wrapM.geometry=new Kt(1,28,18,0,Math.PI*2,Math.PI/2-S*Math.PI/2*.98,Math.PI/2+S*Math.PI/2*.98),h.wrapM.children[0].geometry=h.wrapM.geometry,h.wrapM.scale.set(K+.05,U/2+.05,K+.05),h.wrapM.position.y=U/2,Ke(h.o),Et(["\u634F\uFF01","\u5305\uFF01","\u63C9\u5713\uFF01"][h.wrap-1],ri().add(new j(0,.6+U,0))),h.wrap<3)return;N.board=null;let ee=h.o.position.clone();if(b.remove(h.o),T.join()==="anko,berry"){let ge=qt();ge.position.copy(ee),b.add(ge),Ke(ge),setTimeout(()=>ce(ge,"daifuku"),300);return}N.made++;let H=Y(T.length);H.position.copy(ee),b.add(H),Ke(H),setTimeout(()=>ce(H,"nazo",{parts:T,h:.35+T.length*.08,title:T.length>=5?"\u5DE8\u7121\u9738\u795E\u79D8\u5927\u798F\uFF01":"\u795E\u79D8\u5927\u798F"}),300)}function Y(h){let S=new Ct,T=1+Math.min(.9,h*.09),U=_(E(new Kt(.33,28,18),A(16644852)),1.05);U.scale.set(T,.72*T,T),U.position.y=.2*T,S.add(U);let K=W(64,64,H=>{H.fillStyle="#e46b8a",H.font="bold 52px sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText("?",32,36)}),ee=new Bt(new cn(.26,.26),new _n({map:K,transparent:!0}));return ee.position.set(0,.2*T+.12,.33*T+.01),ee.raycast=()=>{},S.add(ee),S}let J=h=>h[Math.floor(a()*h.length)];function Ce(h,S){let T=h.parts||[],U=T.length,K=ee=>T.filter(H=>H===ee).length;return h.kind==="nazo"?U?U>=5?"\u54AC\u4E86\u4E09\u53E3\u9084\u6C92\u54AC\u5230\u5E95\uFF01":K("berry")>=2?"\u54AC\u4E0B\u53BB\u2026\u8349\u8393\u5927\u7206\u767C\uFF01":T.some(ee=>La[ee])?"\u5927\u798F\u88E1\u9762\u5305\u7CF0\u5B50\uFF1F\uFF01\u5957\u5A03\u55CE\uFF08\u7B11\uFF09":K("anko")>=2?"\u7D05\u8C46\u591A\u5230\u6EFF\u51FA\u4F86\u4E86\uFF5E":K("skin")>=1?"\u54AC\u958B\u9084\u6709\u4E00\u5C64\u76AE\u2026\u5343\u5C64\u5927\u798F\uFF1F":T.join()==="berry"?"\u53EA\u6709\u8349\u8393\uFF1F\u6E05\u723D\u6D3E\u7684\uFF01":["\u54AC\u4E0B\u53BB\u2026\u662F{0}\uFF01\u597D\u610F\u5916",Ve(C[T[0]])]:"\u2026\u88E1\u9762\u4EC0\u9EBC\u90FD\u6C92\u6709":h.mode==="skewer"?U>=10?J(["\u9019\u53EF\u4EE5\u7576\u91E3\u7AFF\u4E86\u5427","\u9019\u4E32\u6BD4\u6211\u7684\u624B\u9084\u9577\uFF01"]):U>=6?"\u597D\u9577\u4E00\u4E32\uFF0C\u5403\u5F97\u5B8C\u55CE\uFF08\u7B11\uFF09":K("berry")===U?"\u8349\u8393\u4E32\uFF1F\uFF01\u597D\u50CF\u4E0D\u932F\u8036":K("anko")?"\u7D05\u8C46\u4E5F\u80FD\u4E32\uFF1F\u6709\u5275\u610F\uFF5E":new Set(T).size===1&&U>=3?"\u6E05\u4E00\u8272\uFF01\u80E1\u4E86\uFF01":T.join()==="green,white,pink"?"\u4E09\u8272\u7CF0\u5B50\u2026\u5012\u904E\u4F86\uFF1F":J(["\u9019\u914D\u8272\u5F88\u6709\u500B\u6027","\u8001\u95C6\u4ECA\u5929\u5FC3\u60C5\u5F88\u597D\u5594"]):U>=10?"\u9019\u662F\u548C\u83D3\u5B50\u9084\u662F\u5EFA\u7BC9\u7269\uFF1F":U>=6?J(["\u9019\u8981\u5F9E\u54EA\u88E1\u4E0B\u53E3\u2026\uFF08\u5148\u62CD\u7167\uFF09","\u597D\u9AD8\uFF01\u6211\u8981\u4E0A\u50B3\u9650\u52D5"]):T[U-1]==="skewer"?"\u4E0A\u9762\u9084\u63D2\u4E86\u65D7\u5B50\uFF08\u7B11\uFF09":K("berry")>=3?"\u8349\u8393\u6D3E\u5C0D\uFF5E\uFF01":U===1?["\u5C31\u2026\u4E00\u9846{0}\uFF1F",Ve(C[T[0]])]:J(["\u770B\u8D77\u4F86\u2026\u5F88\u6709\u500B\u6027","\u9019\u662F\u85DD\u8853\uFF0C\u6211\u6536\u4E0B\u4E86",S?"\u6B38\uFF1F\u9001\u6211\u7684\u55CE\uFF01":"\u9A5A\u559C\uFF01\u5C31\u662F\u9019\u7A2E\u611F\u89BA"])}function Ge(h,S){h.sy||(h.sy=un("div","say",ye)),h.sy.textContent=Ve(...[].concat(S)),h.sy.classList.remove("on"),h.sy.offsetWidth,h.sy.classList.add("on"),clearTimeout(h.syT),h.syT=setTimeout(()=>h.sy&&h.sy.classList.remove("on"),2800)}function Ae(h,S,T){h.userData.balls.forEach(U=>{let K=new et(La.white).lerp(new et(14721104),Math.min(1,S)).lerp(new et(2759186),Math.max(0,S-1.4));T&&K.set(12614190),U.material=U.material.clone(),U.material.color.copy(K),T&&(U.material.emissive=new et(3807744),U.material.emissiveIntensity=.3)})}function Fe(h){let S=N.grill.findIndex(K=>K&&St(K.o,h));if(S<0&&(S=N.grill.findIndex(K=>K&&K.t>=4&&!K.burnt)),S<0){N.grill.some(Boolean)?qe("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"):x(Re.grill,"\u8981\u5148\u4E32\u4E09\u9846\u767D\u7CF0\u5B50\uFF0C\u518D\u9EDE\u4F5C\u696D\u677F\u653E\u4E0A\u4F86");return}let T=N.grill[S];if(T.burnt){N.grill[S]=null,I(T.o,Re.trash.position.clone().add(new j(0,.6,0)),.4,()=>b.remove(T.o)),qe("\u70E4\u7126\u4E86\uFF0C\u4E1F\u6389\uFF5E");return}if(T.t<4){qe("\u9084\u6C92\u70E4\u597D\uFF0C\u7B49\u5B83\u8B8A\u91D1\u9EC3"),M(T.o);return}N.grill[S]=null;let U=T.o;I(U,Re.sauce.position.clone().add(new j(0,.35,0)),.3,()=>{Ae(U,1,!0),Ke(U);let K=()=>{ce(U,"mitarashi")||setTimeout(K,1500)};setTimeout(K,250)},.5)}function Xe(h,S,T){let U=h.userData.surf;U.visible=S>=1,U.material=U.material.clone(),U.material.color.set(S===1?8037194:S>=2?new et(6261299).lerp(new et(12179322),T||0):10189392),U.position.y=S===1?.09:.2,U.scale.setScalar(S===1?.74:1),h.userData.foam.children.forEach((K,ee)=>K.visible=S>=2&&ee<(T||0)*26)}function rt(h){let S=N.tea;if(h==="tea"){if(!S){let T=Ue();T.position.copy(Re.tea.position),T.position.y+=.02,b.add(T),Ke(T),N.tea={o:T,stage:0,foam:0};return}return S.stage<2?qe(S.stage===0?"\u9EDE\u300C\u62B9\u8336\u7C89\u300D":"\u9EDE\u300C\u71B1\u6C34\u300D"):S.foam<1?qe("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01"):void 0}if(h==="tin"){if(!S)return x(Re.tin,"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(S.stage>0)return x(Re.tin,"\u7C89\u5DF2\u7D93\u653E\u4E86");S.stage=1,Xe(S.o,1),Ke(S.o);return}if(h==="kettle"){if(!S||S.stage<1)return x(Re.kettle,S?"\u5148\u653E\u300C\u62B9\u8336\u7C89\u300D":"\u5148\u9EDE\u300C\u8336\u5E2D\u300D\u653E\u7897");if(S.stage>1)return x(Re.kettle,"\u6C34\u5DF2\u7D93\u5012\u4E86");S.stage=2,Xe(S.o,2,0),Ke(S.o),qe("\u624B\u6307\u5728\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF01");return}}let it=null,Be=null,mt=0,Ot=0;function Dt(h){let S=N.tea;if(!S||S.stage<2||S.foam>=1)return;it||(it=pt(),b.add(it)),it.visible=!0;let T=i.getBoundingClientRect(),U=Be==null?0:(h-Be)/T.width;Be=h;let K=Math.sign(U);if(Math.abs(U)>.002&&(Ot+=Math.abs(U),K&&K!==mt&&(Ot>.02&&(S.foam=Math.min(1,S.foam+.09),Xe(S.o,2,S.foam)),mt=K,Ot=0)),it.position.copy(S.o.position).add(new j(Math.sin(performance.now()/60)*.12*(Ot>0?1:.3),.18,0)),S.foam>=1){it.visible=!1,Et("\u8D77\u6CE1\u4E86\uFF01",S.o.position.clone().add(new j(0,.8,0)),"ok");let ee=S.o;S.done=!0;let H=()=>{ce(ee,"matcha")?N.tea&&N.tea.o===ee&&(N.tea=null):setTimeout(H,1500)};setTimeout(H,350)}}function St(h,S){for(;S;){if(S===h)return!0;S=S.parent}return!1}function nn(h){return We(h,!1)}function We(h,S){let T=Ye[h];if(!T.item)return S?!1:x(T.plate,"\u9019\u683C\u662F\u7A7A\u7684");let U=T.item,K=U.kind,ee=K==="sozo"||K==="nazo";if(S&&ee)return!1;let H=null,ge=-1;N.cust.forEach(vt=>{if(!vt||vt.st!=="wait")return;let Xn=vt.want.findIndex((qn,Fi)=>(qn===K||ee&&qn==="omakase")&&!vt.got[Fi]);Xn>=0&&(!H||vt.pat<H.pat)&&(H=vt,ge=Xn)});let Le=!1;if(!H&&ee&&(N.cust.forEach(vt=>{vt&&vt.st==="wait"&&(!H||vt.pat<H.pat)&&(H=vt)}),Le=!!H),!H)return S?!1:ee?x(U.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u53EF\u4EE5\u9001"):x(U.o,"\u73FE\u5728\u6C92\u6709\u5BA2\u4EBA\u9EDE{0}",Ve(zs[K]));T.item=null,I(U.o,H.m.position.clone().add(new j(0,-.1,.4)),.4,()=>b.remove(U.o),.9);let ft=H.m.position.clone().add(new j(0,.6,.6));if(Le)return H.pat=Math.min(d,H.pat+16),N.treats++,Sn(H,"happy"),H.laugh=1.6,Ge(H,Ce(U,!0)),Et("\u62DB\u5F85\uFF01\u8010\u5FC3\u56DE\u5FA9",ft,"ok"),!0;H.got[ge]=1;let Rt;if(ee){let vt=(U.parts||[]).length;Rt=Math.min(700,90+vt*35+(vt>=6?120:0))*R,Ge(H,Ce(U)),Sn(H,"happy"),H.laugh=1.4}else Rt=sc[K]*R*(U.q==null?1:[.6,1,1.35][U.q])*(U.stale?.5:1)*(1+Math.max(0,H.pat/d-.5)*.4);return ee&&U.stale&&(Rt*=.5),Rt=Math.round(Rt),N.money+=Rt,Et(U.stale?K==="matcha"?"\uFF08\u6DBC\u4E86\uFF09+\xA5{0}":ko.indexOf(K)>=0?"\uFF08\u8B8A\u786C\uFF09+\xA5{0}":"\uFF08\u653E\u592A\u4E45\uFF09+\xA5{0}":U.q===2?"\u2728 \u6975\u54C1 +\xA5{0}":"+\xA5{0}",ft,U.stale?"meh":"money",Rt),ai(H),H.got.filter(Boolean).length===H.want.length&&(N.served++,N.combo++,H.st="done",setTimeout(()=>Ni(H,!0),ee?1600:0)),!0}let Yt={};Po.forEach((h,S)=>{if(!r.staff[h.k])return;let T=new Bt(new cn(.92,2.55),new _n({map:Pn("../../img/"+h.img+".webp"),transparent:!0,alphaTest:.4}));T.position.set(S?5:-4.85,1.28,-1.75),T.rotation.x=-.12,b.add(T),Yt[h.k]={m:T,cd:2+S*3,lv:r.staff[h.k],hop:0,name:h.n}});function bt(h){h.hop=.35}function oi(h,S){Et(S,h.m.position.clone().add(new j(h===Yt.girl?.9:-.9,1,.5)),"ok")}function sn(h){let S=Yt.girl;if(S&&(S.cd-=h,S.cd<=0)){S.cd=S.lv>=2?2:3.6;for(let U=0;U<Ye.length;U++)if(We(U,!0)){bt(S);break}}let T=Yt.boy;if(T&&(T.cd-=h,T.cd<=0)){T.cd=T.lv>=2?6.5:11;let U=[];N.cust.forEach(H=>{H&&H.st==="wait"&&H.want.forEach((ge,Le)=>{!H.got[Le]&&(ge==="sanshoku"||ge==="mitarashi"||ge==="daifuku")&&U.push(ge)})});let K=Ye.filter(H=>H.item).map(H=>H.item.kind),ee=U.find(H=>{let ge=K.indexOf(H);return ge>=0?(K.splice(ge,1),!1):!0});if(ee&&de()>=0){let H;ee==="daifuku"?H=qt():(H=Nt(ee==="sanshoku"?["pink","white","green"]:["white","white","white"]),ee==="mitarashi"&&Ae(H,1,!0)),H.position.copy(T.m.position).add(new j(-.5,.1,.7)),b.add(H),ce(H,ee),oi(T,"\u963F\u8AA0\uFF1A\u505A\u597D\u4E86\uFF01"),bt(T)}else T.cd=2}for(let U in Yt){let K=Yt[U];K.hop>0&&(K.hop=Math.max(0,K.hop-h),K.m.position.y=1.28+Math.sin((.35-K.hop)/.35*Math.PI)*.14)}}let Ui=new ga,Ln=new st;function jn(h){let S=i.getBoundingClientRect();Ln.set((h.clientX-S.left)/S.width*2-1,-(h.clientY-S.top)/S.height*2+1),Ui.setFromCamera(Ln,D);let T=At.cur()!=="main",U=T?At.pickObjs().concat(Ye.map(H=>H.plate)):yt.slice();Ye.forEach(H=>H.item&&U.push(H.item.o)),T||(N.grill.forEach(H=>H&&U.push(H.o)),N.board&&U.push(N.board.o),N.tea&&U.push(N.tea.o));let K=Ui.intersectObjects(U,!0)[0];if(!K)return null;let ee=K.object;for(let[H,ge]of Ye.entries())if(ge.item&&St(ge.item.o,ee))return{act:"case",i:H};if(T){for(;ee&&!ee.userData.act;)ee=ee.parent;return ee?{act:ee.userData.act,o:ee,i:ee.userData.i}:null}for(let H of N.grill)if(H&&St(H.o,ee))return{act:"grill",o:ee};if(N.board&&St(N.board.o,ee))return{act:"board"};if(N.tea&&St(N.tea.o,ee))return{act:"tea"};for(;ee&&!ee.userData.act;)ee=ee.parent;return ee?{act:ee.userData.act,o:ee,i:ee.userData.i}:null}let ut=null;i.addEventListener("pointerdown",h=>{if(!N.started||N.paused||N.over)return;let S=jn(h);if(ut={p:S,x:h.clientX,moved:0},S&&S.act==="tea"&&N.tea&&N.tea.stage>=2&&N.tea.foam<1){Be=h.clientX,mt=0,Ot=0,ut.whisk=!0;try{i.setPointerCapture(h.pointerId)}catch{}}}),i.addEventListener("pointermove",h=>{ut&&ut.whisk&&Dt(h.clientX)});let Qt=h=>{if(!ut)return;let S=ut;if(ut=null,it&&(it.visible=!1),S.whisk){Be=null;return}let T=S.p;T&&bn(T)};i.addEventListener("pointerup",Qt),i.addEventListener("pointercancel",()=>{ut=null,it&&(it.visible=!1)});function bn(h){if(typeof h.act=="string"&&h.act.slice(0,2)==="k:")return At.tap(h.act.slice(2),h.o);switch(h.act){case"skewer":case"skin":case"anko":case"berry":oe(h.act,h.o);break;case"dough":oe(h.o.userData.c,h.o);break;case"board":B();break;case"grill":Fe(h.o);break;case"sauce":qe("\u70E4\u597D\u7684\u91AC\u6CB9\u7CF0\u5B50\u9EDE\u4E00\u4E0B\uFF0C\u6703\u81EA\u5DF1\u6CBE\u91AC");break;case"tea":case"tin":case"kettle":rt(h.act);break;case"trash":if(N.board){let S=N.board.o,T=N.board.parts.length>=6;N.board=null,T&&qe("\u597D\u4E0D\u5BB9\u6613\u758A\u7684\u2026\u597D\u53EF\u60DC\uFF5E"),I(S,Re.trash.position.clone().add(new j(0,.5,0)),.35,()=>b.remove(S))}else if(N.tea&&!N.tea.done){let S=N.tea.o;N.tea=null,I(S,Re.trash.position.clone().add(new j(0,.5,0)),.35,()=>b.remove(S))}else qe("\u6C92\u6709\u8981\u4E1F\u7684\u6771\u897F");break;case"case":nn(h.i);break}}window.__wg3act=(h,S)=>bn(Object.assign({act:h,o:Re[h]||(h==="dough"?Re[S]:null)},h==="dough"?{o:Re[S]}:{},h==="case"?{i:S}:{})),window.__wg3whisk=h=>Dt(h),window.__wg3cpos=h=>{let S=N._KT.dbg.cooks[h],T=new j;S.o.getWorldPosition(T),T.y+=.03;let U=i.getBoundingClientRect(),[K,ee]=dt(T);return[K+U.left,ee+U.top]},window.__wg3pk=(h,S)=>{let T=jn({clientX:h,clientY:S});return T&&{act:T.act,i:T.i}},N._icons=()=>on,window.__wg3kpos=(h,S,T)=>{let U=N._KT.pos(h,S,T);U.y+=.08;let K=i.getBoundingClientRect(),[ee,H]=dt(U);return[ee+K.left,H+K.top]},window.__wg3pos=(h,S)=>{let T;h==="case"?T=Ye[S].plate.getWorldPosition(new j).add(new j(0,.15,0)):h==="grillitem"?T=N.grill[S].o.position.clone():h==="teabowl"?T=N.tea.o.position.clone().add(new j(0,.2,0)):T=Re[h].position.clone().add(new j(0,h==="board"||h==="tea"?.08:.25,0));let U=i.getBoundingClientRect(),[K,ee]=dt(T);return[K+U.left,ee+U.top]};function Vt(){let h=N.board,S=[];if(h&&h.mode==="skewer"&&(h.parts.length<3?S.push(Re.pink,Re.white,Re.green):S.push(Re.board)),h&&h.mode==="tower"){let T=h.parts.join();T==="skin"?S.push(Re.anko):T==="skin,anko"?S.push(Re.berry):S.push(Re.board)}return N.tea&&(N.tea.stage===0?S.push(Re.tin):N.tea.stage===1&&S.push(Re.kettle)),N.grill.forEach(T=>T&&T.t>=4&&!T.burnt&&S.push(T.o)),S}function $t(){let h=N.board;return N.tea&&N.tea.stage>=2&&N.tea.foam<1?["\u{1F375} \u624B\u6307\u5728\u8336\u7897\u4E0A\u5DE6\u53F3\u4F86\u56DE\u5237\uFF0C\u5237\u5230\u8D77\u6CE1"]:h&&h.wrap?["\u{1F353} \u9023\u9EDE\u4F5C\u696D\u677F\uFF0C\u628A\u5927\u798F\u5305\u8D77\u4F86\uFF08{0}/3\uFF09",h.wrap]:h&&h.mode==="skewer"?[h.parts.length<3?"\u{1F361} \u4E09\u8272\u662F \u7C89\u2192\u767D\u2192\u7DA0\u3001\u91AC\u6CB9\u7CF0\u5B50\u662F \u767D\u767D\u767D\uFF1B\u60F3\u4E32\u591A\u9577\u90FD\u53EF\u4EE5":"\u{1F361} \u9EDE\u4F5C\u696D\u677F\u5B8C\u6210\uFF0C\u6216\u7E7C\u7E8C\u4E32\u6210\u8D85\u9577\u4E32"]:h&&h.mode==="tower"?[h.parts[0]==="skin"?"\u{1F353} \u9905\u76AE\u2192\u7D05\u8C46\u2192\u8349\u8393\uFF1D\u8349\u8393\u5927\u798F\uFF1B\u5305\u5225\u7684\u5C31\u662F\u795E\u79D8\u5927\u798F\uFF08\u9EDE\u4F5C\u696D\u677F\u5305\uFF09":"\u{1F5FC} \u60F3\u758A\u591A\u9AD8\u90FD\u53EF\u4EE5\uFF08\u592A\u9AD8\u6703\u5012\uFF09\uFF1B\u9EDE\u4F5C\u696D\u677F\u5B8C\u6210"]:null}let At=fu({scene:b,BY:Qe,L:Ve,toast:qe,floatText:Et,tween:je,pop:Ke,flyTo:I,shake:M,toon:A,ol:_,mesh:E,canvasTex:W,bowl:Tt,root:t,olMat:L,G:N,toCase:ce,freeCase:de,mainVis(h){for(let S in Re)Re[S].visible=h,Re[S].userData.lbl&&(Re[S].userData.lbl.visible=h);N.board&&(N.board.o.visible=h),N.grill.forEach(S=>S&&(S.o.visible=h)),N.tea&&(N.tea.o.visible=h),it&&!h&&(it.visible=!1)}});At.init(r.own),N._KT=At;let Ji=un("div","wg-kits",t);function Io(){let h=At.kits();if(!h.length){Ji.style.display="none";return}Ji.style.display="flex",Ji.innerHTML=[{id:"main",e:"\u{1F361}",s:"\u4E3B\u5EDA\u623F"}].concat(h).map(S=>`<button data-x="kit" data-k="${S.id}" class="${At.cur()===S.id?"on":""}"><span>${S.e}</span><small>${Ve(S.s)}</small></button>`).join("")}Io();{let h=se.querySelector("#wgBookNew");h&&(h.innerHTML=At.bookHTML(r.own,ae))}l.maneki&&!r.mrf&&(r.mrf=1,l.maneki=0,c.add(2e3),o());let gu={open:"guide-open-c1582a82",point:"guide-point-df2622f9",wink:"guide-wink-69d79d10",yay:"guide-yay-8145dadf"},Gs=un("div","wg-tut",t);Gs.style.display="none";let Na="",Qi=(h,S)=>h.position.clone().add(new j(0,S==null?.3:S,0));function _u(){let h=N.board,S=["pink","white","green"];if(!h)return{t:Qi(Re.skewer),x:"\u5148\u9EDE\u300C\u7AF9\u7C64\u300D\u653E\u5230\u4F5C\u696D\u677F\u4E0A"};if(h.mode!=="skewer")return{t:Qi(Re.trash),x:"\u9019\u4E0D\u662F\u4E32\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86"};let T=h.parts;return T.every((U,K)=>U===S[K])?T.length<3?{t:Qi(Re[S[T.length]]),x:["\u4F9D\u5E8F\u9EDE\u300C\u7C89\u767D\u7389\u300D","\u63A5\u8457\u9EDE\u300C\u767D\u767D\u7389\u300D","\u6700\u5F8C\u9EDE\u300C\u7DA0\u767D\u7389\u300D"][T.length]}:{t:Qi(Re.board,.1),x:"\u4E09\u9846\u90FD\u4E32\u597D\u4E86\uFF0C\u9EDE\u300C\u4F5C\u696D\u677F\u300D\u5B8C\u6210"}:{t:Qi(Re.trash),x:"\u9806\u5E8F\u4E0D\u5C0D\u56C9\uFF0C\u9EDE\u300C\u4E1F\u6389\u300D\u91CD\u4F86\uFF08\u8981\u7167 \u7C89\u2192\u767D\u2192\u7DA0\uFF09"}}let rc=()=>Ye.findIndex(h=>h.item&&h.item.kind==="sanshoku"),Lo=[{pose:"open",say:1,x:"\u6B61\u8FCE\u4F86\u5230\u548C\u679C\u5B50\u5C4B\uFF01\u6211\u662F\u5C0F\u591C\uFF0C\u4F86\u6559\u4F60\u600E\u9EBC\u505A\u548C\u83D3\u5B50\uFF5E"},{pose:"point",say:1,x:"\u5BA2\u4EBA\u6703\u7AD9\u5728\u5C55\u793A\u6AC3\u5F8C\u9762\u3002\u982D\u4E0A\u7684\u6CE1\u6CE1\u662F\u4ED6\u60F3\u5403\u7684\u548C\u83D3\u5B50\uFF0C\u4E0B\u9762\u7684\u9577\u689D\u662F\u8010\u5FC3\uFF0C\u6B78\u96F6\u4ED6\u5C31\u6C23\u8D70\u56C9",t:()=>N.cust[1]?N.cust[1].m.position.clone().add(new j(.5,.7,.3)):null},{pose:"point",dyn:_u,done:()=>rc()>=0},{pose:"point",x:"\u505A\u597D\u7684\u548C\u83D3\u5B50\u6703\u9032\u5C55\u793A\u6AC3\u3002\u9EDE\u5C55\u793A\u6AC3\u88E1\u7684\u7CF0\u5B50\uFF0C\u4EA4\u7D66\u9EDE\u5B83\u7684\u5BA2\u4EBA",t:()=>{let h=rc();return h<0?null:Qi(Ye[h].plate,.3)},done:()=>N.served>0||N.money>0},{pose:"wink",say:1,x:"\u8CFA\u5230\u9322\u4E86\uFF01\u4F5C\u696D\u677F\u5176\u5BE6\u662F\u81EA\u7531\u7684\uFF1A\u4EC0\u9EBC\u90FD\u80FD\u758A\u3001\u4EC0\u9EBC\u90FD\u80FD\u4E32\u3001\u4EC0\u9EBC\u90FD\u80FD\u5305\uFF0C\u505A\u51FA\u4F86\u7684\u602A\u6771\u897F\u53EF\u4EE5\u7D66\u9EDE\u300C\u96A8\u4FBF\u505A\uFF01\u300D\u7684\u5BA2\u4EBA\uFF5E"},{pose:"point",say:1,x:"\u300C\u5546\u5E97\u300D\u53EF\u4EE5\u8CB7\u5347\u7D1A\u3001\u5E97\u54E1\uFF0C\u9084\u80FD\u8CB7\u65B0\u7684\u548C\u83D3\u5B50\u3002\u8CB7\u4E86\u65B0\u5546\u54C1\u6703\u591A\u4E00\u9593\u65B0\u5EDA\u623F\uFF0C\u7528\u5DE6\u908A\u7684\u6309\u9215\u5207\u63DB\uFF1B\u6BCF\u9053\u83DC\u4E5F\u80FD\u66AB\u6642\u4E0B\u67B6"},{pose:"yay",say:1,x:"\u6E96\u5099\u597D\u4E86\u55CE\uFF1F\u63A5\u4E0B\u4F86\u5C31\u662F\u771F\u6B63\u7684\u71DF\u696D\u56C9\uFF0C\u52A0\u6CB9\uFF01",last:1}],Rn=null;function xu(){let h=s[0];if(!h)return;let S=1,T=new Bt(new cn(2.24,2.8),new _n({map:Pn(n[h].ok),transparent:!0,alphaTest:.4}));T.position.set(tt[S],1.4,-1.65),T.rotation.x=-.12,b.add(T);let U=un("div","bub on",ye),K={name:h,i:S,m:T,b:U,want:["sanshoku"],got:[],pat:d,st:"wait",face:"ok",anim:0,tutor:1};N.cust[S]=K,ai(K)}function oc(h){At.set("main"),Io(),Rn={i:0,replay:h},N.tut=!0,xu(),Gs.style.display="block",lc()}function lc(){Na="",cc()}function cc(){if(!Rn)return;let h=Lo[Rn.i];if(h.done&&h.done())return hc();let S,T=h.x;if(h.dyn){let es=h.dyn();S=es.t,T=es.x}else h.t&&(S=h.t());let U=t.getBoundingClientRect(),K=U.width,ee=U.height,H=null;if(S){let es=i.getBoundingClientRect(),[Su,wu]=dt(S),Fa=Math.max(46,es.height*.12);H={l:Math.round(Su+es.left-U.left-Fa),t:Math.round(wu+es.top-U.top-Fa),w:Math.round(Fa*2),h:Math.round(Fa*2)}}let ge=!!H&&H.t+H.h>ee*.64&&H.t>ee*.22,Le=H&&!ge&&H.l<K*.02+ee*.66?"right":"left",ft=[Rn.i,T,K,ee,ge,Le,H&&H.l,H&&H.t].join("|");if(ft===Na)return;Na=ft;let Rt=Math.max(14,Math.min(26,ee*.043)),vt=Math.max(17,Math.min(34,ee*.056)),Xn="../../img/"+gu[h.pose]+".webp",qn=!!h.last,Fi=`<div class="vn-nm"><b>${Ve("\u5C0F\u591C")}</b><i>${Ve("\u65B0\u624B\u6559\u5B78")}\u3000${Rn.i+1} / ${Lo.length}</i><span class="sp"></span>${qn?"":`<button data-x="tutskip">${Ve("\u8DF3\u904E\u6559\u5B78")} \u25B6\u25B6</button>`}</div>`,Ws=`<div class="vn-tx">${Ve(T)}</div>`,yi=h.say?`<div class="vn-go">${qn?Ve("\u958B\u59CB\u71DF\u696D")+" \u25B6":"\u25BC"}</div>`:"",bu=H?`<div class="tut-hole" style="left:${H.l}px;top:${H.t}px;width:${H.w}px;height:${H.h}px"></div>`:'<div class="tut-dim"></div>',Mu=ge?`<div class="vn-box top"><div class="vn-face"><img src="${Xn}" alt="" draggable="false"></div><div class="vn-main">${Fi}${Ws}${yi}</div></div>`:`<img class="vn-por${Le==="right"?" r":""}" src="${Xn}" alt="" draggable="false" style="${Le}:1.5%"><div class="vn-box bot">${Fi}${Ws}${yi}</div>`;Gs.innerHTML=`<div class="vn${h.say?" vsay":""}" ${h.say?'data-x="tutnext"':""} style="width:${K}px;height:${ee}px;--vh:${ee}px;--ft:${Rt.toFixed(1)}px;--fn:${vt.toFixed(1)}px">${bu}${Mu}</div>`}function hc(){if(Rn){if(Lo[Rn.i].last)return uc(!1);Rn.i++,lc()}}function uc(h){if(!Rn)return;let S=Rn.replay;Rn=null,N.tut=!1,Gs.style.display="none",Gs.innerHTML="",Na="";let T=N.cust[1];if(T&&T.tutor&&(b.remove(T.m),T.b.remove(),T.sy&&T.sy.remove(),N.cust[1]=null),N.cust.forEach((U,K)=>{U&&(b.remove(U.m),U.b.remove(),U.sy&&U.sy.remove(),N.cust[K]=null)}),N.board&&(b.remove(N.board.o),N.board=null),N._clearCase(),N.money=0,N.served=0,N.angry=0,N.combo=0,N.made=0,N.t=0,N.nextCust=2,!S){r.tut=1,o();return}if(N.started=!1,O.style.display="flex",e.ingame)try{parent.postMessage({type:"wg3x"},location.origin)}catch{}}N._tut=()=>Rn,$i();let dc=performance.now(),Vs=0,fc=[];function Ua(){{let Rt=document.querySelector(".cback");Rt&&(Z.style.left=Rt.getBoundingClientRect().right+8+"px")}let h=t.clientWidth||innerWidth,S=t.clientHeight||innerHeight;u.setSize(h,S,!1),D.aspect=h/S;let T=window.__wgcam||{need:11.55,min:8,h:.47,z:.85,ly:2.48,lz:1.1},U=!window.__wgcam&&At.cur()==="main"&&D.aspect>=2?1.92:T.ly,K=T.need/2/Math.tan(Fl.degToRad(D.fov)/2)/D.aspect,ee=Math.max(T.min,K),H=U+Math.min(1.1,Math.max(0,2.16-D.aspect)),ge=()=>{D.position.set(0,T.h*ee,T.z*ee+T.lz),D.lookAt(0,H,T.lz),D.updateProjectionMatrix(),D.updateMatrixWorld()};ge();let Le=new j(0,Qe,3.3),ft=new j;for(let Rt=0;Rt<40&&(ft.copy(Le).project(D),!(ft.y>-.985));Rt++)ee*=1.03,ge()}addEventListener("resize",Ua),Ua();function pc(h){let S=Math.min(.05,(h-dc)/1e3);dc=h,document.hidden||yu(N.started&&!N.paused&&!N.over&&!N.tut?S:0,S),u.render(b,D),requestAnimationFrame(pc)}let mc="main";function yu(h,S){At.cur()!==mc&&(mc=At.cur(),Ua()),N.tut&&cc();for(let H=Lt.length-1;H>=0;H--){let ge=Lt[H];ge.t+=S;let Le=Math.min(1,ge.t/ge.dur);ge.fn(Le),Le>=1&&(Lt.splice(H,1),ge.done&&ge.done())}if(Vs+=S,xe.forEach((H,ge)=>H.rotation.z=Math.sin(Vs*1.3+ge)*.04),Re.grill.userData.coal.material.emissiveIntensity=.7+Math.sin(Vs*5)*.2,fc.forEach(H=>{H.userData.base&&(H.position.y=H.userData.base.y)}),fc=[],Te.textContent=(H=>H?Ve(...H):"")(At.cur()==="main"?$t():At.hint()),Te.style.display=Te.textContent&&!At.busy()&&!N.tut?"block":"none",!h){gc();return}N.t+=h,At.step(h),N.nextCust-=h,N.nextCust<=0&&N.t<Ia-10&&(In(),N.nextCust=Math.max(4.5,9-N.t/30)+a()*3),N.cust.forEach(H=>{if(!H)return;H.anim+=h;let ge=tt[H.i];if(H.st==="walk")H.m.position.x+=Math.min(4*h,ge-H.m.position.x),H.m.position.y=1.4+Math.abs(Math.sin(H.anim*9))*.06,Sn(H,"walk"),Math.abs(ge-H.m.position.x)<.02&&(H.st="wait",H.m.position.y=1.4,Sn(H,"ok"),H.b.classList.add("on"));else if(H.st==="wait"){H.pat-=h;let Le=H.pat/d;H.laugh>0?H.laugh-=h:Sn(H,Le<.35?"worry":"ok");let ft=H.b.querySelector(".pat i");ft&&(ft.style.width=Math.max(0,Le*100)+"%",ft.style.background=Le<.35?"#e85a4a":Le<.6?"#f0b43a":"#7cc06a"),H.pat<=0&&(N.angry++,N.combo=0,Ni(H,!1),Et("\u6C23\u8D70\u4E86\u2026",H.m.position.clone().add(new j(0,.8,.5)),"bad"))}else H.st==="leave"&&H.face==="walk"&&(H.m.position.x+=4*h,H.m.position.y=1.4+Math.abs(Math.sin(H.anim*9))*.06)}),N.board&&N.board.mode==="tower"&&N.board.o.children.forEach((H,ge)=>{H!==N.board.wrapM&&(H.position.x=Math.sin(Vs*2.3)*.0035*Math.pow(ge,1.7),H.rotation.z=Math.sin(Vs*2.3+.4)*.004*Math.pow(ge,1.2))}),sn(h),N.grill.forEach(H=>{if(!H)return;H.t+=h;let ge=H.t/4;Ae(H.o,ge),H.t>=11&&!H.burnt&&(H.burnt=!0,qe("\u91AC\u6CB9\u7CF0\u5B50\u70E4\u7126\u4E86\uFF01")),H.o.position.y=P(0).y}),Ye.forEach(H=>{let ge=H.item;if(!ge)return;ge.age+=h;let Le=At.shelf(ge.kind)?At.shelf(ge.kind)*f:ge.kind==="matcha"?w:m;!ge.stale&&ge.age>Le&&(ge.stale=!0,ge.o.traverse(ft=>{ft.isMesh&&ft.material&&ft.material.color&&ft.material!==L&&(ft.material=ft.material.clone(),ft.material.color.lerp(new et(10130054),.35))}),Et(At.stale(ge.kind)||(ge.kind==="matcha"?"\u6DBC\u6389\u4E86":"\u8B8A\u786C\u4E86"),ge.o.position.clone().add(new j(0,.5,0)),"meh"))}),N.t>=Ia&&!N.over&&!N.cust.some(H=>H&&H.st==="wait")&&vu(),gc();let T=Math.max(0,Ia-N.t),U=16+Math.min(1,N.t/Ia)*8.5,K=Math.floor(U)%24,ee=Math.floor((U-Math.floor(U))*60/5)*5;document.getElementById("wgT").textContent=T>0?Ve("\u7B2C {0} \u5929",r.day)+" \u{1F552} "+String(K).padStart(2,"0")+":"+String(ee).padStart(2,"0"):Ve("\u{1F3EE} \u6253\u70CA\u4E2D"),document.getElementById("wgM").textContent="\u{1F4B0} \xA5"+N.money.toLocaleString(),document.getElementById("wgS").textContent="\u{1F60A} "+N.served+(N.angry?"\u3000\u{1F620} "+N.angry:"")}function gc(){let h=i.getBoundingClientRect();N.cust.forEach(S=>{if(!S)return;let[T,U]=dt(S.m.position.clone().add(new j(.78,.55,0)));if(S.b.style.transform=`translate(${T}px,${U}px)`,S.sy){let[K,ee]=dt(S.m.position.clone().add(new j(0,1.5,0)));S.sy.style.transform=`translate(${K}px,${ee}px)`}S.b.style.setProperty("--s",Math.min(1.25,Math.max(.7,h.height/420)))})}function _c(){let h=[N.falls?Ve("\u5012\u584C {0} \u6B21",N.falls):"",N.kmade?Ve("\u65B0\u5EDA\u623F\u505A\u51FA {0} \u9053",N.kmade):""].filter(Boolean).join("\u30FB");return`<div class="card"><h2>\u{1F3EE} ${Ve("\u6253\u70CA\u56C9")}</h2>
      ${ae("\u4ECA\u5929\u6536\u5165 <b>\xA5{0}</b>\u3000\u9322\u5305 <b>\xA5{1}</b>",N.money.toLocaleString(),c.get().toLocaleString())}
      ${ae("\u958B\u5FC3\u7684\u5BA2\u4EBA {0} \u4F4D\u30FB\u6C23\u8D70 {1} \u4F4D",N.served,N.angry)}
      ${ae("\u5275\u4F5C {0} \u4EF6\u30FB\u6700\u9AD8\u758A\u4E86 {1} \u5C64",N.made,N.maxTower)}${h?"<p>"+h+"</p>":""}
      <button data-x="shop" class="sub">\u{1F3EA} ${Ve("\u5546\u5E97")}</button> <button data-x="again">${Ve("\u958B\u4E0B\u4E00\u5929")}</button> <a class="sub" href="../../index.html">${Ve("\u56DE\u904A\u6232")}</a></div>`}function vu(){N.over=!0,c.add(N.money),r.day+=1,r.best.tower=Math.max(r.best.tower,N.maxTower),r.best.money=Math.max(r.best.money,N.money),r.tot.served+=N.served,r.tot.made+=N.made,r.tot.falls+=N.falls,o(),we.innerHTML=_c(),we.style.display="flex"}return requestAnimationFrame(pc),N}function un(i,e,t){let n=document.createElement(i);return n.className=e,t.appendChild(n),n}function v0(i,e,t,n,s,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function b0(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}return ku(M0);})();
