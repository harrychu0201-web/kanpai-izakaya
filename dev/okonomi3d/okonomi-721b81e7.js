(()=>{var mg=Object.defineProperty;var gg=(i,e)=>{for(var t in e)mg(i,t,{get:e[t],enumerable:!0})};var Fp=0,ed=1,Op=2;var il=1,Yc=2,ba=3,Fs=0,Xn=1,Jt=2,hr=0,Sa=1,td=2,nd=3,id=4,zp=5;var ur=100,Bp=101,Hp=102,Gp=103,Vp=104,Wp=200,Xp=201,qp=202,jp=203,sd=204,rd=205,Yp=206,$p=207,Zp=208,Jp=209,Kp=210,Qp=211,em=212,tm=213,nm=214,pc=0,mc=1,gc=2,sa=3,xc=4,_c=5,yc=6,vc=7,ad=0,im=1,sm=2,Fi=0,od=1,ld=2,cd=3,sl=4,hd=5,ud=6,dd=7;var fd=300,dr=301,Ea=302,$c=303,Zc=304,Is=1e3,ki=1001,Mc=1002,gn=1003,rm=1004;var rl=1005;var Vn=1006,Jc=1007;var ls=1008;var Jn=1009,pd=1010,md=1011,Ta=1012,Kc=1013,wi=1014,mi=1015,Ai=1016,Qc=1017,eh=1018,fr=1020,gd=35902,xd=35899,_d=1021,yd=1022,Ri=1023,is=1026,cs=1027,th=1028,nh=1029,Os=1030,ih=1031;var sh=1033,al=33776,ol=33777,ll=33778,cl=33779,rh=35840,ah=35841,oh=35842,lh=35843,ch=36196,hh=37492,uh=37496,dh=37488,fh=37489,hl=37490,ph=37491,mh=37808,gh=37809,xh=37810,_h=37811,yh=37812,vh=37813,Mh=37814,bh=37815,Sh=37816,Eh=37817,Th=37818,wh=37819,Ah=37820,Rh=37821,Ch=36492,Ih=36494,Ph=36495,Lh=36283,Dh=36284,ul=36285,kh=36286;var vo=2300,bc=2301,dc=2302,Gu=2303,Vu=2400,Wu=2401,Xu=2402;var am=3200;var Nh=0,om=1,hs="",mn="srgb",Mo="srgb-linear",bo="linear",At="srgb";var fc=7680;var lm=519,cm=512,hm=513,um=514,vd=515,dm=516,fm=517,Md=518,bd=519,Sd=35044;var Ed="300 es",pi=2e3,ra=2001;function xg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pm(){let i=So("canvas");return i.style.display="block",i}var tp={},aa=null;function Eo(...i){let e="THREE."+i.shift();aa?aa("log",e,...i):console.log(e,...i)}function mm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=mm(i);let e="THREE."+i.shift();if(aa)aa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=mm(i);let e="THREE."+i.shift();if(aa)aa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xo(...i){let e=i.join(" ");e in tp||(tp[e]=!0,Xe(...i))}function gm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xm={[pc]:pc,[gc]:yc,[xc]:xc,[sa]:_c,[mc]:mc,[yc]:gc,[vc]:vc,[_c]:sa},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gu=Math.PI/180,To=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function yg(i,e){return(i%e+e)%e}function xu(i,e,t){return(1-t)*i+t*e}function _m(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ym(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vm(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Id=class Id{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Id.prototype.isVector2=!0;var ie=Id,ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*_;p<0&&(f=-f,d=-d,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pd=class Pd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(np.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(np.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _u.copy(this).projectOnVector(e),this.sub(_u)}reflect(e){return this.sub(_u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pd.prototype.isVector3=!0;var A=Pd,_u=new A,np=new ai,Ld=class Ld{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],E=s[4],v=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*p+o*E+l*w,r[6]=a*m+o*v+l*x,r[1]=c*_+h*y+u*R,r[4]=c*p+h*E+u*w,r[7]=c*m+h*v+u*x,r[2]=f*_+d*y+g*R,r[5]=f*p+d*E+g*w,r[8]=f*m+d*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yu.makeScale(e,t)),this}rotate(e){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yu.makeRotation(-e)),this}translate(e,t){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var $e=Ld,yu=new $e,ip=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let i={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mo]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var mt=vg();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,Sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=So("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mg=0,oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vu(s[a].image)):r.push(vu(s[a]))}else r=vu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var bg=0,Mu=new A,Wn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=Vn,a=ls,o=Ri,l=Jn,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=zs(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=fd;Wn.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(d+1)/2,R=(m+1)/2,w=(h+f)/4,x=(u+_)/4,S=(g+p)/4;return E>v&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=x/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var Ht=Dd,Ec=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends Wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends Wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jc=class jc{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),a=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sg,e,Eg)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ts.crossVectors(n,ii),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ts.crossVectors(n,ii)),Ts.normalize(),Bl.crossVectors(ii,Ts),s[0]=Ts.x,s[4]=Bl.x,s[8]=ii.x,s[1]=Ts.y,s[5]=Bl.y,s[9]=ii.y,s[2]=Ts.z,s[6]=Bl.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],E=n[7],v=n[11],R=n[15],w=s[0],x=s[4],S=s[8],L=s[12],I=s[1],N=s[5],z=s[9],q=s[13],D=s[2],V=s[6],Z=s[10],W=s[14],re=s[3],$=s[7],F=s[11],X=s[15];return r[0]=a*w+o*I+l*D+c*re,r[4]=a*x+o*N+l*V+c*$,r[8]=a*S+o*z+l*Z+c*F,r[12]=a*L+o*q+l*W+c*X,r[1]=h*w+u*I+f*D+d*re,r[5]=h*x+u*N+f*V+d*$,r[9]=h*S+u*z+f*Z+d*F,r[13]=h*L+u*q+f*W+d*X,r[2]=g*w+_*I+p*D+m*re,r[6]=g*x+_*N+p*V+m*$,r[10]=g*S+_*z+p*Z+m*F,r[14]=g*L+_*q+p*W+m*X,r[3]=y*w+E*I+v*D+R*re,r[7]=y*x+E*N+v*V+R*$,r[11]=y*S+E*z+v*Z+R*F,r[15]=y*L+E*q+v*W+R*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15],y=l*d-c*f,E=o*d-c*u,v=o*f-l*u,R=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return t*(_*y-p*E+m*v)-n*(g*y-p*R+m*w)+s*(g*E-_*R+m*x)-r*(g*v-_*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=t*o-n*a,E=t*l-s*a,v=t*c-r*a,R=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=h*_-u*g,L=h*p-f*g,I=h*m-d*g,N=u*p-f*_,z=u*m-d*_,q=f*m-d*p,D=y*q-E*z+v*N+R*I-w*L+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return e[0]=(o*q-l*z+c*N)*V,e[1]=(s*z-n*q-r*N)*V,e[2]=(_*x-p*w+m*R)*V,e[3]=(f*w-u*x-d*R)*V,e[4]=(l*I-a*q-c*L)*V,e[5]=(t*q-s*I+r*L)*V,e[6]=(p*v-g*x-m*E)*V,e[7]=(h*x-f*v+d*E)*V,e[8]=(a*z-o*I+c*S)*V,e[9]=(n*I-t*z-r*S)*V,e[10]=(g*w-_*v+m*y)*V,e[11]=(u*v-h*w-d*y)*V,e[12]=(o*L-a*N-l*S)*V,e[13]=(t*N-n*L+s*S)*V,e[14]=(_*E-g*R-p*y)*V,e[15]=(h*R-u*E+f*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,p=a*u,m=o*u,y=l*c,E=l*h,v=l*u,R=n.x,w=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+v)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+E)*x,s[9]=(p-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===pi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ra)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===pi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ra)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jc.prototype.isMatrix4=!0;var Rt=jc,Br=new A,bi=new Rt,Sg=new A(0,0,0),Eg=new A(1,1,1),Ts=new A,Bl=new A,ii=new A,rp=new Rt,ap=new ai,Zt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ap.setFromEuler(this),this.setFromQuaternion(ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tg=0,op=new A,Hr=new ai,Zi=new Rt,Hl=new A,ao=new A,wg=new A,Ag=new ai,lp=new A(1,0,0),cp=new A(0,1,0),hp=new A(0,0,1),up={type:"added"},Rg={type:"removed"},Gr={type:"childadded",child:null},bu={type:"childremoved",child:null},zt=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Zt,n=new ai,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new $e}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return op.copy(e).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hl.copy(e):Hl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ao,Hl,this.up):Zi.lookAt(Hl,ao,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rg),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new A(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function Su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=yg(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Su(a,r,e+1/3),this.g=Su(a,r,e),this.b=Su(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return mt.workingToColorSpace(Nn.copy(this),e),Math.round(at(Nn.r*255,0,255))*65536+Math.round(at(Nn.g*255,0,255))*256+Math.round(at(Nn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=mn){mt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(Gl);let n=xu(ws.h,Gl.h,t),s=xu(ws.s,Gl.s,t),r=xu(ws.l,Gl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new qe;qe.NAMES=Mm;var ha=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new A,Ji=new A,Eu=new A,Ki=new A,Vr=new A,Wr=new A,dp=new A,Tu=new A,wu=new A,Au=new A,Ru=new Ht,Cu=new Ht,Iu=new Ht,ts=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),Ji.subVectors(n,t),Eu.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ji),l=Si.dot(Eu),c=Ji.dot(Ji),h=Ji.dot(Eu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ru.setScalar(0),Cu.setScalar(0),Iu.setScalar(0),Ru.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,n),Iu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ru,r.x),a.addScaledVector(Cu,r.y),a.addScaledVector(Iu,r.z),a}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),Ji.subVectors(e,t),Si.cross(Ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Si.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,n),Wr.subVectors(r,n),Tu.subVectors(e,n);let l=Vr.dot(Tu),c=Wr.dot(Tu);if(l<=0&&c<=0)return t.copy(n);wu.subVectors(e,s);let h=Vr.dot(wu),u=Wr.dot(wu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Vr,a);Au.subVectors(e,r);let d=Vr.dot(Au),g=Wr.dot(Au);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return dp.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(dp,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(Vr,a).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vl.copy(n.boundingBox)),Vl.applyMatrix4(e.matrixWorld),this.union(Vl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),Wl.subVectors(this.max,oo),Xr.subVectors(e.a,oo),qr.subVectors(e.b,oo),jr.subVectors(e.c,oo),As.subVectors(qr,Xr),Rs.subVectors(jr,qr),nr.subVectors(Xr,jr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-nr.z,nr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,nr.z,0,-nr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-nr.y,nr.x,0];return!Pu(t,Xr,qr,jr,Wl)||(t=[1,0,0,0,1,0,0,0,1],!Pu(t,Xr,qr,jr,Wl))?!1:(Xl.crossVectors(As,Rs),t=[Xl.x,Xl.y,Xl.z],Pu(t,Xr,qr,jr,Wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new A,new A,new A,new A,new A,new A,new A,new A],Ei=new A,Vl=new $n,Xr=new A,qr=new A,jr=new A,As=new A,Rs=new A,nr=new A,oo=new A,Wl=new A,Xl=new A,ir=new A;function Pu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ir.fromArray(i,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),h=n.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rn=new A,ql=new ie,Ig=0,on=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ql.fromBufferAttribute(this,t),ql.applyMatrix3(e),this.setXY(t,ql.x,ql.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ym(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vm(e,this.array)}};var Ao=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pg=new $n,lo=new A,Lu=new A,Ps=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Lu)),this.expandByPoint(lo.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lg=0,fi=new Rt,Du=new zt,Yr=new A,si=new $n,co=new $n,pn=new A,jt=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xg(e)?Ro:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Du.lookAt(e),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(si.min,co.min),si.expandByPoint(pn),pn.addVectors(si.max,co.max),si.expandByPoint(pn)):(si.expandByPoint(co.min),si.expandByPoint(co.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Yr.fromBufferAttribute(e,c),pn.add(Yr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new A,l[L]=new A;let h=new A,u=new A,f=new A,d=new ie,g=new ie,_=new ie,p=new A,m=new A;function y(L,I,N){c[L]=c[I]=c[N]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,N),u.sub(h),f.sub(h),g.sub(d),_.sub(d);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(z),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(z),o[L].add(p),o[I].add(p),o[N].add(p),l[L].add(m),l[I].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,I=E.length;L<I;++L){let N=E[L],z=N.start,q=N.count;for(let D=z,V=z+q;D<V;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new A,R=new A,w=new A,x=new A;function S(L){w.fromBufferAttribute(s,L),x.copy(w);let I=o[L];v.copy(I),v.sub(w.multiplyScalar(w.dot(I))).normalize(),R.crossVectors(x,I);let z=R.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,z)}for(let L=0,I=n.count;L<I;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new on(f,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sd,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new A,Co=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ym(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vm(e,this.data.array)}},ku=new A,Dg=new A,kg=new $e,ri=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ku.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ku),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kg.getNormalMatrix(e),s=this.coplanarPoint(ku).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ng=0,ss=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Sa,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=rd,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fc,this.stencilZFail=fc,this.stencilZPass=fc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ua=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,ho=new A,Zr=new A,Jr=new A,Kr=new ie,uo=new ie,bm=new Rt,jl=new A,fo=new A,Yl=new A,pp=new ie,Nu=new ie,mp=new ie,Io=class extends zt{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wc(t,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new Co(n,3,0,!1)),$r.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=$r,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;$l(jl.set(-.5,-.5,0),Jr,a,Zr,s,r),$l(fo.set(.5,-.5,0),Jr,a,Zr,s,r),$l(Yl.set(.5,.5,0),Jr,a,Zr,s,r),pp.set(0,0),Nu.set(1,0),mp.set(1,1);let o=e.ray.intersectTriangle(jl,fo,Yl,!1,ho);if(o===null&&($l(fo.set(-.5,.5,0),Jr,a,Zr,s,r),Nu.set(0,1),o=e.ray.intersectTriangle(jl,Yl,fo,!1,ho),o===null))return;let l=e.ray.origin.distanceTo(ho);l<e.near||l>e.far||t.push({distance:l,point:ho.clone(),uv:ts.getInterpolation(ho,jl,fo,Yl,pp,Nu,mp,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function $l(i,e,t,n,s,r){Kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(uo.x=r*Kr.x-s*Kr.y,uo.y=s*Kr.x+r*Kr.y):uo.copy(Kr),i.copy(e),i.x+=uo.x,i.y+=uo.y,i.applyMatrix4(bm)}var es=new A,Uu=new A,Zl=new A,Jl=new A,Po=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uu.copy(e).add(t).multiplyScalar(.5),Zl.copy(t).sub(e).normalize(),Jl.copy(this.origin).sub(Uu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zl),o=Jl.dot(this.direction),l=-Jl.dot(Zl),c=Jl.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uu).addScaledVector(Zl,f),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,E=n.z-a.z,v=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,S,L,I,N,z,q,D,V,Z,W,re;if(v>=R&&v>=w?(L=l,z=u,V=g,re=m,l>=0?(x=c,S=h,I=f,N=d,q=_,D=p,Z=y,W=E):(x=h,S=c,I=d,N=f,q=p,D=_,Z=E,W=y)):R>=w?(L=c,z=f,V=_,re=y,c>=0?(x=h,S=l,I=d,N=u,q=p,D=g,Z=E,W=m):(x=l,S=h,I=u,N=d,q=g,D=p,Z=m,W=E)):(L=h,z=d,V=p,re=E,h>=0?(x=l,S=c,I=u,N=f,q=g,D=_,Z=m,W=y):(x=c,S=l,I=f,N=u,q=_,D=g,Z=y,W=m)),L===0)return null;let $=x/L,F=S/L,X=1/L,se=I-$*z,Ie=N-F*z,Y=q-$*V,ae=D-F*V,oe=Z-$*re,Le=W-F*re,pe=oe*ae-Le*Y,Re=se*Le-Ie*oe,ut=Y*Ie-ae*se;if(s){if(pe<0||Re<0||ut<0)return null}else if((pe<0||Re<0||ut<0)&&(pe>0||Re>0||ut>0))return null;let Be=pe+Re+ut;if(Be===0)return null;let Ke=X*(pe*z+Re*V+ut*re);return(Be>0?Ke<0:Ke>0)?null:this.at(Ke/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gp=new Rt,sr=new Po,Kl=new Ps,xp=new A,Ql=new A,ec=new A,tc=new A,Fu=new A,nc=new A,_p=new A,ic=new A,xn=class extends zt{constructor(e=new jt,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){nc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Fu.fromBufferAttribute(u,e),a?nc.addScaledVector(Fu,h):nc.addScaledVector(Fu.sub(t),h))}t.add(nc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Kl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Kl,xp)===null||sr.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(gp.copy(r).invert(),sr.copy(e.ray).applyMatrix4(gp),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,R=E;v<R;v+=3){let w=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=sc(this,m,e,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);s=sc(this,a,e,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,R=E;v<R;v+=3){let w=v,x=v+1,S=v+2;s=sc(this,m,e,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,E=p+1,v=p+2;s=sc(this,a,e,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ug(i,e,t,n,s,r,a,o){let l;if(e.side===Xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Fs,o),l===null)return null;ic.copy(o),ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ic);return c<t.near||c>t.far?null:{distance:c,point:ic.clone(),object:i}}function sc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ql),i.getVertexPosition(l,ec),i.getVertexPosition(c,tc);let h=Ug(i,e,t,n,Ql,ec,tc,_p);if(h){let u=new A;ts.getBarycoord(_p,Ql,ec,tc,u),s&&(h.uv=ts.getInterpolatedAttribute(s,o,l,c,u,new ie)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,l,c,u,new ie)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};ts.getNormal(Ql,ec,tc,f.normal),h.face=f,h.barycoord=u}return h}var Lo=class extends Wn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gn,h=gn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Do=class extends on{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Rt,yp=new Rt,rc=[],vp=new $n,Fg=new Rt,po=new xn,mo=new Ps,Fn=class extends xn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Do(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),vp.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),mo.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),yp.multiplyMatrices(n,Qr),po.matrixWorld=yp,po.raycast(e,rc);for(let a=0,o=rc.length;a<o;a++){let l=rc[a];l.instanceId=r,l.object=this,t.push(l)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Do(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,th,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rr=new Ps,Og=new ie(.5,.5),ac=new A,Ls=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],E=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-g,R-y).normalize(),s[1].setComponents(c+a,d+h,m+g,R+y).normalize(),s[2].setComponents(c+o,d+u,m+_,R+E).normalize(),s[3].setComponents(c-o,d-u,m-_,R-E).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,R-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,R-v).normalize(),t===pi)s[5].setComponents(c+l,d+f,m+p,R+v).normalize();else if(t===ra)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=Og.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ac.x=s.normal.x>0?e.max.x:e.min.x,ac.y=s.normal.y>0?e.max.y:e.min.y,ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mp=new Rt,Ac=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(Mp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ko=class extends Wn{constructor(e=[],t=dr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Wn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends Wn{constructor(e,t,n=wi,s,r,a,o=gn,l=gn,c,h=is,u=1){if(h!==is&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},No=class extends as{constructor(e,t=wi,n=dr,s,r,a=gn,o=gn,l,c=is){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(_,p,m,y,E,v,R,w,x,S,L){let I=v/x,N=R/S,z=v/2,q=R/2,D=w/2,V=x+1,Z=S+1,W=0,re=0,$=new A;for(let F=0;F<Z;F++){let X=F*N-q;for(let se=0;se<V;se++){let Ie=se*I-z;$[_]=Ie*y,$[p]=X*E,$[m]=D,c.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(se/x),u.push(1-F/S),W+=1}}for(let F=0;F<S;F++)for(let X=0;X<x;X++){let se=f+X+V*F,Ie=f+X+V*(F+1),Y=f+(X+1)+V*(F+1),ae=f+(X+1)+V*F;l.push(se,Ie,ae),l.push(Ie,Y,ae),re+=6}o.addGroup(d,re,L),d+=re,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},da=class i extends jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,_=s+1,p=new A,m=new A;for(let y=0;y<=g;y++){let E=0,v=0,R=0,w=0;if(y<=n){let L=y/n,I=L*Math.PI/2;v=-h-e*Math.cos(I),R=e*Math.sin(I),w=-e*Math.cos(I),E=L*u}else if(y<=n+r){let L=(y-n)/r;v=-h+L*t,R=e,w=0,E=u+L*f}else{let L=(y-n-r)/n,I=L*Math.PI/2;v=h+e*Math.sin(I),R=e*Math.cos(I),w=e*Math.sin(I),E=u+f+L*u}let x=Math.max(0,Math.min(1,E/d)),S=0;y===0?S=.5/s:y===g&&(S=-.5/s);for(let L=0;L<=s;L++){let I=L/s,N=I*Math.PI*2,z=Math.sin(N),q=Math.cos(N);m.x=-R*q,m.y=v,m.z=R*z,o.push(m.x,m.y,m.z),p.set(-R*q,w,R*z),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+S,x)}if(y>0){let L=(y-1)*_;for(let I=0;I<s;I++){let N=L+I,z=L+I+1,q=y*_+I,D=y*_+I+1;a.push(N,z,q),a.push(z,D,q)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},os=class i extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},an=class i extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],p=n/2,m=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function y(){let v=new A,R=new A,w=0,x=(t-e)/n;for(let S=0;S<=r;S++){let L=[],I=S/r,N=I*(t-e)+e;for(let z=0;z<=s;z++){let q=z/s,D=q*l+o,V=Math.sin(D),Z=Math.cos(D);R.x=N*V,R.y=-I*n+p,R.z=N*Z,u.push(R.x,R.y,R.z),v.set(V,x,Z).normalize(),f.push(v.x,v.y,v.z),d.push(q,1-I),L.push(g++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let I=_[L][S],N=_[L+1][S],z=_[L+1][S+1],q=_[L][S+1];(e>0||L!==0)&&(h.push(I,N,q),w+=3),(t>0||L!==r-1)&&(h.push(N,z,q),w+=3)}c.addGroup(m,w,0),m+=w}function E(v){let R=g,w=new ie,x=new A,S=0,L=v===!0?e:t,I=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),g++;let N=g;for(let z=0;z<=s;z++){let D=z/s*l+o,V=Math.cos(D),Z=Math.sin(D);x.x=L*Z,x.y=p*I,x.z=L*V,u.push(x.x,x.y,x.z),f.push(0,I,0),w.x=V*.5+.5,w.y=Z*.5*I+.5,d.push(w.x,w.y),g++}for(let z=0;z<s;z++){let q=R+z,D=N+z;v===!0?h.push(D,D+1,q):h.push(D+1,D,q),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},or=class i extends an{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class i extends jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new A,v=new A,R=new A;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],v),d(t[w+2],R),l(E,v,R,y)}function l(y,E,v,R){let w=R+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let L=y.clone().lerp(v,S/w),I=E.clone().lerp(v,S/w),N=w-S;for(let z=0;z<=N;z++)z===0&&S===w?x[S][z]=L:x[S][z]=L.clone().lerp(I,z/N)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let I=Math.floor(L/2);L%2===0?(f(x[S][I+1]),f(x[S+1][I]),f(x[S][I])):(f(x[S][I+1]),f(x[S+1][I+1]),f(x[S+1][I]))}}function c(y){let E=new A;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let y=new A;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let v=p(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;a.push(v,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let E=a[y+0],v=a[y+2],R=a[y+4],w=Math.max(E,v,R),x=Math.min(E,v,R);w>.9&&x<.1&&(E<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){let v=y*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){let y=new A,E=new A,v=new A,R=new A,w=new ie,x=new ie,S=new ie;for(let L=0,I=0;L<r.length;L+=9,I+=6){y.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),w.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),S.set(a[I+4],a[I+5]),R.copy(y).add(E).add(v).divideScalar(3);let N=p(R);_(w,I+0,y,N),_(x,I+2,E,N),_(S,I+4,v,N)}}function _(y,E,v,R){R<0&&y.x===1&&(a[E]=y.x-1),v.x===0&&v.z===0&&(a[E]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Oo=class i extends Fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,s=[],r=[],a=[],o=new A,l=new Rt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rc=class extends fa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var bp=new A,Sp=new A,Ou=new Td,zu=new Td,Bu=new Td,pa=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sp.subVectors(s[0],s[1]).add(s[0]),c=Sp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ou.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,p),zu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,p),Bu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Ou.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ou.calc(l),zu.calc(l),Bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ep(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function zg(i,e){let t=1-i;return t*t*e}function Bg(i,e){return 2*(1-i)*i*e}function Hg(i,e){return i*i*e}function _o(i,e,t,n){return zg(i,e)+Bg(i,t)+Hg(i,n)}function Gg(i,e){let t=1-i;return t*t*t*e}function Vg(i,e){let t=1-i;return 3*t*t*i*e}function Wg(i,e){return 3*(1-i)*i*i*e}function Xg(i,e){return i*i*i*e}function yo(i,e,t,n,s){return Gg(i,e)+Vg(i,t)+Wg(i,n)+Xg(i,s)}var zo=class extends li{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yo(e,s.x,r.x,a.x,o.x),yo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends li{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yo(e,s.x,r.x,a.x,o.x),yo(e,s.y,r.y,a.y,o.y),yo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends li{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends li{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends li{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_o(e,s.x,r.x,a.x),_o(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends li{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_o(e,s.x,r.x,a.x),_o(e,s.y,r.y,a.y),_o(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ep(o,l.x,c.x,h.x,u.x),Ep(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Pc=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:pa,CubicBezierCurve:zo,CubicBezierCurve3:Cc,EllipseCurve:fa,LineCurve:Bo,LineCurve3:Ic,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Go,SplineCurve:Vo}),Lc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wo=class extends Lc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ho(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new zo(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new fa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ma=class extends Wo{constructor(e){super(e),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Wo().fromJSON(s))}return this}};function qg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xo(r,a,t,o,l,c,0),a}function Sm(i,e,t,n,s){let r;if(s===lx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Tp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Tp(a/n|0,i[a],i[a+1],r);return r&&ga(r,r.next)&&(jo(r),r=r.next),r}function lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ga(t,t.next)||qt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&nx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Yg(i,n,s,r):jg(i)){e.push(l.i,i.i,c.i),jo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$g(lr(i),e),Xo(i,e,t,n,s,r,2)):a===2&&Zg(i,e,t,n,s,r):Xo(lr(i),e,t,n,s,r,1);break}}}function jg(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&go(s,o,r,l,a,c,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),_=Math.max(o,l,c),p=Math.max(h,u,f),m=qu(d,g,e,t,n),y=qu(_,p,e,t,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=y;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&go(o,h,l,u,c,f,E.x,E.y)&&qt(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&go(o,h,l,u,c,f,v.x,v.y)&&qt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&go(o,h,l,u,c,f,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&go(o,h,l,u,c,f,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $g(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ga(n,s)&&Tm(n,t,t.next,s)&&qo(n,s)&&qo(s,n)&&(e.push(n.i,t.i,s.i),jo(t),jo(t.next),t=i=s),t=t.next}while(t!==i);return lr(t)}function Zg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let l=wm(a,o);a=lr(a,a.next),l=lr(l,l.next),Xo(a,e,t,n,s,r,0),Xo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Sm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sx(c))}s.sort(Kg);for(let r=0;r<s.length;r++)t=Qg(s[r],t);return t}function Kg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qg(i,e){let t=ex(i,e);if(!t)return e;let n=wm(t,i);return lr(n,n.next),lr(t,t.next)}function ex(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ga(i,t))return t;do{if(ga(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Em(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);qo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&tx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function tx(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function nx(i,e,t,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ix(s)}function ix(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Em(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function go(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Em(i,e,t,n,s,r,a,o)}function rx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ax(i,e)&&(qo(i,e)&&qo(e,i)&&ox(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||ga(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ga(i,e){return i.x===e.x&&i.y===e.y}function Tm(i,e,t,n){let s=lc(qt(i,e,t)),r=lc(qt(i,e,n)),a=lc(qt(t,n,i)),o=lc(qt(t,n,e));return!!(s!==r&&a!==o||s===0&&oc(i,t,e)||r===0&&oc(i,n,e)||a===0&&oc(t,i,n)||o===0&&oc(t,e,n))}function oc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lc(i){return i>0?1:i<0?-1:0}function ax(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qo(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function ox(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wm(i,e){let t=ju(i.i,i.x,i.y),n=ju(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tp(i,e,t,n){let s=ju(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ju(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yu=class{static triangulate(e,t,n=2){return qg(e,t,n)}},ar=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wp(e),Ap(n,e);let a=e.length;t.forEach(wp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ap(n,t[l]);let o=Yu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ap(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yo=class i extends jt{constructor(e=new ma([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:cx,E,v=!1,R,w,x,S;if(m){E=m.getSpacedPoints(h),v=!0,f=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,ne),w=new A,x=new A,S=new A}f||(p=0,d=0,g=0,_=0);let L=o.extractPoints(c),I=L.shape,N=L.holes;if(!ar.isClockWise(I)){I=I.reverse();for(let ne=0,fe=N.length;ne<fe;ne++){let ce=N[ne];ar.isClockWise(ce)&&(N[ne]=ce.reverse())}}function q(ne){let ce=10000000000000001e-36,Pe=ne[0];for(let Ee=1;Ee<=ne.length;Ee++){let Qe=Ee%ne.length,Oe=ne[Qe],ct=Oe.x-Pe.x,dt=Oe.y-Pe.y,bt=ct*ct+dt*dt,U=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Pe.x),Math.abs(Pe.y)),nn=ce*U*U;if(bt<=nn){ne.splice(Qe,1),Ee--;continue}Pe=Oe}}q(I),N.forEach(q);let D=N.length,V=I;for(let ne=0;ne<D;ne++){let fe=N[ne];I=I.concat(fe)}function Z(ne,fe,ce){return fe||We("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,ce)}let W=I.length;function re(ne,fe,ce){let Pe,Ee,Qe,Oe=ne.x-fe.x,ct=ne.y-fe.y,dt=ce.x-ne.x,bt=ce.y-ne.y,U=Oe*Oe+ct*ct,nn=Oe*bt-ct*dt;if(Math.abs(nn)>Number.EPSILON){let rt=Math.sqrt(U),kt=Math.sqrt(dt*dt+bt*bt),Me=fe.x-ct/rt,$t=fe.y+Oe/rt,Ge=ce.x-bt/kt,Ye=ce.y+dt/kt,C=((Ge-Me)*bt-(Ye-$t)*dt)/(Oe*bt-ct*dt);Pe=Me+Oe*C-ne.x,Ee=$t+ct*C-ne.y;let M=Pe*Pe+Ee*Ee;if(M<=2)return new ie(Pe,Ee);Qe=Math.sqrt(M/2)}else{let rt=!1;Oe>Number.EPSILON?dt>Number.EPSILON&&(rt=!0):Oe<-Number.EPSILON?dt<-Number.EPSILON&&(rt=!0):Math.sign(ct)===Math.sign(bt)&&(rt=!0),rt?(Pe=-ct,Ee=Oe,Qe=Math.sqrt(U)):(Pe=Oe,Ee=ct,Qe=Math.sqrt(U/2))}return new ie(Pe/Qe,Ee/Qe)}let $=[];for(let ne=0,fe=V.length,ce=fe-1,Pe=ne+1;ne<fe;ne++,ce++,Pe++)ce===fe&&(ce=0),Pe===fe&&(Pe=0),$[ne]=re(V[ne],V[ce],V[Pe]);let F=[],X,se=$.concat();for(let ne=0,fe=D;ne<fe;ne++){let ce=N[ne];X=[];for(let Pe=0,Ee=ce.length,Qe=Ee-1,Oe=Pe+1;Pe<Ee;Pe++,Qe++,Oe++)Qe===Ee&&(Qe=0),Oe===Ee&&(Oe=0),X[Pe]=re(ce[Pe],ce[Qe],ce[Oe]);F.push(X),se=se.concat(X)}let Ie;if(p===0)Ie=ar.triangulateShape(V,N);else{let ne=[],fe=[];for(let ce=0;ce<p;ce++){let Pe=ce/p,Ee=d*Math.cos(Pe*Math.PI/2),Qe=g*Math.sin(Pe*Math.PI/2)+_;for(let Oe=0,ct=V.length;Oe<ct;Oe++){let dt=Z(V[Oe],$[Oe],Qe);Re(dt.x,dt.y,-Ee),Pe===0&&ne.push(dt)}for(let Oe=0,ct=D;Oe<ct;Oe++){let dt=N[Oe];X=F[Oe];let bt=[];for(let U=0,nn=dt.length;U<nn;U++){let rt=Z(dt[U],X[U],Qe);Re(rt.x,rt.y,-Ee),Pe===0&&bt.push(rt)}Pe===0&&fe.push(bt)}}Ie=ar.triangulateShape(ne,fe)}let Y=Ie.length,ae=g+_;for(let ne=0;ne<W;ne++){let fe=f?Z(I[ne],se[ne],ae):I[ne];v?(x.copy(R.normals[0]).multiplyScalar(fe.x),w.copy(R.binormals[0]).multiplyScalar(fe.y),S.copy(E[0]).add(x).add(w),Re(S.x,S.y,S.z)):Re(fe.x,fe.y,0)}for(let ne=1;ne<=h;ne++)for(let fe=0;fe<W;fe++){let ce=f?Z(I[fe],se[fe],ae):I[fe];v?(x.copy(R.normals[ne]).multiplyScalar(ce.x),w.copy(R.binormals[ne]).multiplyScalar(ce.y),S.copy(E[ne]).add(x).add(w),Re(S.x,S.y,S.z)):Re(ce.x,ce.y,u/h*ne)}for(let ne=p-1;ne>=0;ne--){let fe=ne/p,ce=d*Math.cos(fe*Math.PI/2),Pe=g*Math.sin(fe*Math.PI/2)+_;for(let Ee=0,Qe=V.length;Ee<Qe;Ee++){let Oe=Z(V[Ee],$[Ee],Pe);Re(Oe.x,Oe.y,u+ce)}for(let Ee=0,Qe=N.length;Ee<Qe;Ee++){let Oe=N[Ee];X=F[Ee];for(let ct=0,dt=Oe.length;ct<dt;ct++){let bt=Z(Oe[ct],X[ct],Pe);v?Re(bt.x,bt.y+E[h-1].y,E[h-1].x+ce):Re(bt.x,bt.y,u+ce)}}}oe(),Le();function oe(){let ne=s.length/3;if(f){let fe=0,ce=W*fe;for(let Pe=0;Pe<Y;Pe++){let Ee=Ie[Pe];ut(Ee[2]+ce,Ee[1]+ce,Ee[0]+ce)}fe=h+p*2,ce=W*fe;for(let Pe=0;Pe<Y;Pe++){let Ee=Ie[Pe];ut(Ee[0]+ce,Ee[1]+ce,Ee[2]+ce)}}else{for(let fe=0;fe<Y;fe++){let ce=Ie[fe];ut(ce[2],ce[1],ce[0])}for(let fe=0;fe<Y;fe++){let ce=Ie[fe];ut(ce[0]+W*h,ce[1]+W*h,ce[2]+W*h)}}n.addGroup(ne,s.length/3-ne,0)}function Le(){let ne=s.length/3,fe=0;pe(V,fe),fe+=V.length;for(let ce=0,Pe=N.length;ce<Pe;ce++){let Ee=N[ce];pe(Ee,fe),fe+=Ee.length}n.addGroup(ne,s.length/3-ne,1)}function pe(ne,fe){let ce=ne.length;for(;--ce>=0;){let Pe=ce,Ee=ce-1;Ee<0&&(Ee=ne.length-1);for(let Qe=0,Oe=h+p*2;Qe<Oe;Qe++){let ct=W*Qe,dt=W*(Qe+1),bt=fe+Pe+ct,U=fe+Ee+ct,nn=fe+Ee+dt,rt=fe+Pe+dt;Be(bt,U,nn,rt)}}}function Re(ne,fe,ce){l.push(ne),l.push(fe),l.push(ce)}function ut(ne,fe,ce){Ke(ne),Ke(fe),Ke(ce);let Pe=s.length/3,Ee=y.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);nt(Ee[0]),nt(Ee[1]),nt(Ee[2])}function Be(ne,fe,ce,Pe){Ke(ne),Ke(fe),Ke(Pe),Ke(fe),Ke(ce),Ke(Pe);let Ee=s.length/3,Qe=y.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);nt(Qe[0]),nt(Qe[1]),nt(Qe[3]),nt(Qe[1]),nt(Qe[2]),nt(Qe[3])}function Ke(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function nt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pc[s.type]().fromJSON(s)),new i(n,e.options)}},cx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-u),new ie(f,1-g),new ie(_,1-m)]:[new ie(o,1-l),new ie(h,1-u),new ie(d,1-g),new ie(p,1-m)]}};function hx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $o=class i extends Fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ci=class i extends jt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,f=new ie,d=new A,g=new A,_=new A,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=t;y++){let E=n+y*h*s,v=Math.sin(E),R=Math.cos(E);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*R,a.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),o.push(f.x,f.y);let x=l[3*w+0]*v,S=l[3*w+1],L=l[3*w+0]*R;c.push(x,S,L)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let v=E+y*e.length,R=v,w=v+e.length,x=v+e.length+1,S=v+1;r.push(R,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zn=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*f-a;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let E=y+c*m,v=y+c*(m+1),R=y+1+c*(m+1),w=y+1+c*m;d.push(E,v,w),d.push(v,R,w)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xa=class i extends jt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new A,g=new ie;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let y=m+p,E=y,v=y+n+1,R=y+n+2,w=y+1;o.push(E,v,w),o.push(v,R,w)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _n=class i extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],E=m/n,v=a+E*o,R=e*Math.cos(v),w=Math.sqrt(e*e-R*R),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let L=S/t,I=s+L*r;u.x=-w*Math.cos(I),u.y=R,u.z=w*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(L+x,1-E),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let E=h[m][y+1],v=h[m][y],R=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&d.push(E,v,w),(m!==n-1||l<Math.PI)&&d.push(v,R,w)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ti=class i extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new A,d=new A,g=new A;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,E=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(m,y,v),l.push(y,E,v)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Zo=class i extends jt{constructor(e=new Go(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ie,h=new A,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function _(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),y(),m()}function p(E){h=e.getPointAt(E/t,h);let v=a.normals[E],R=a.binormals[E];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),L=-Math.cos(x);l.x=L*v.x+S*R.x,l.y=L*v.y+S*R.y,l.z=L*v.z+S*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let v=1;v<=s;v++){let R=(s+1)*(E-1)+(v-1),w=(s+1)*E+(v-1),x=(s+1)*E+v,S=(s+1)*(E-1)+v;g.push(R,w,S),g.push(w,x,S)}}function y(){for(let E=0;E<=t;E++)for(let v=0;v<=s;v++)c.x=E/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rp(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function Rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ux(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Am={clone:pr,merge:On},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cr=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var kc=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wu:r=e,o=2*t-n;break;case Xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:a=e,l=2*n-t;break;case Xu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,E=(-1-d)*p+(1.5+d)*_+.5*g,v=d*p-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+E*a[l+R]+v*a[u+R];return r}},Fc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Oc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends ks{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=d*f+g*2,y=u[m],E=u[m+1],v=e*f+g*2,R=h[v],w=h[v+1],x=mx(n,t,y,R,s);r[g]=Rm(x,_,E,w,p)}return r}};function Rm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function px(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Rm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=px(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cc(e.settings)&&(n.settings={inTangents:ea(e.settings.inTangents,Array),outTangents:ea(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case bc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break;case Gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cc(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cc(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ip(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=bc;var Ns=class extends hi{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=vo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="color";var Hc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};Hc.prototype.ValueTypeName="number";var Gc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jo=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends hi{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=vo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};Vc.prototype.ValueTypeName="vector";var Wc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cm=new Wc,Xc=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ko=class extends _a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hu=new Rt,Pp=new A,Lp=new A,Qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pp),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ra||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=new A,uc=new ai,Di=new A,el=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,uc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,uc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hc,uc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,uc,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new A,Dp=new ie,kp=new ie,Un=class extends el{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,kp),t.subVectors(kp,Dp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$u=class extends Qo{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=To*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ya=class extends _a{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var tl=class extends el{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends Qo{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ta=-90,na=1,Ma=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(ta,na,e,t);s.layers=this.layers,this.add(s);let r=new Un(ta,na,e,t);r.layers=this.layers,this.add(r);let a=new Un(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new Un(ta,na,e,t);o.layers=this.layers,this.add(o);let l=new Un(ta,na,e,t);l.layers=this.layers,this.add(l);let c=new Un(ta,na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qc=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ad="\\[\\]\\.:\\/",gx=new RegExp("["+Ad+"]","g"),Rd="[^"+Ad+"]",xx="[^"+Ad.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Rd),yx=/(WCOD+)?/.source.replace("WCOD",xx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),bx=new RegExp("^"+_x+yx+vx+Mx+"$"),Sx=["material","materials","bones","map"],Ju=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=bx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Ju;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eS=new Float32Array(1);var Np=new Rt,nl=class{constructor(e,t,n=0,s=1/0){this.ray=new Po(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Np),this}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort(Up),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,n,t);return n.sort(Up),n}};function Up(i,e){return i.distance-e.distance}function Ku(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ku(r[a],e,t,!0)}}var kd=class kd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kd.prototype.isMatrix2=!0;var Qu=kd;function Cd(i,e,t,n){let s=Ex(n);switch(t){case _d:return i*e;case th:return i*e/s.components*s.byteLength;case nh:return i*e/s.components*s.byteLength;case Os:return i*e*2/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case yd:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case sh:return i*e*4/s.components*s.byteLength;case al:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(i,16)*Math.max(e,8)/4;case rh:case oh:return Math.max(i,8)*Math.max(e,8)/2;case ch:case hh:case dh:case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uh:case hl:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Ih:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(i){switch(i){case Jn:case pd:return{byteLength:1,components:1};case Ta:case md:case Ai:return{byteLength:2,components:1};case Qc:case eh:return{byteLength:2,components:4};case wi:case Kc:case mi:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Hx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,Jx=`vec3 transformedNormal = objectNormal;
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
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,__=`#ifdef USE_ENVMAP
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
#endif`,y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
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
#endif`,E_=`uniform sampler2D dfgLUT;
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
}`,T_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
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
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ay=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform float backgroundBlurriness;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,ky=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Vy=`#define LAMBERT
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Yy=`#define PHONG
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
}`,$y=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,Qy=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Ax,alphahash_pars_fragment:Rx,alphamap_fragment:Cx,alphamap_pars_fragment:Ix,alphatest_fragment:Px,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:kx,batching_pars_vertex:Nx,batching_vertex:Ux,begin_vertex:Fx,beginnormal_vertex:Ox,bsdfs:zx,iridescence_fragment:Bx,bumpmap_pars_fragment:Hx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:Xx,color_fragment:qx,color_pars_fragment:jx,color_pars_vertex:Yx,color_vertex:$x,common:Zx,defaultnormal_vertex:Jx,displacementmap_pars_vertex:Kx,displacementmap_vertex:Qx,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:a_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:__,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:d_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:x_,lights_toon_fragment:y_,lights_toon_pars_fragment:v_,lights_phong_fragment:M_,lights_phong_pars_fragment:b_,lights_physical_fragment:S_,lights_physical_pars_fragment:E_,lights_fragment_begin:T_,lights_fragment_maps:w_,lights_fragment_end:A_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:k_,map_particle_fragment:N_,map_particle_pars_fragment:U_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:O_,morphinstance_vertex:z_,morphcolor_vertex:B_,morphnormal_vertex:H_,morphtarget_pars_vertex:G_,morphtarget_vertex:V_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:j_,normal_vertex:Y_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:Q_,opaque_fragment:ey,packing:ty,premultiplied_alpha_fragment:ny,project_vertex:iy,dithering_fragment:sy,dithering_pars_fragment:ry,roughnessmap_fragment:ay,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:cy,shadowmap_vertex:hy,shadowmask_pars_fragment:uy,skinbase_vertex:dy,skinning_pars_vertex:fy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:xy,tonemapping_fragment:_y,tonemapping_pars_fragment:yy,transmission_fragment:vy,transmission_pars_fragment:My,uv_pars_fragment:by,uv_pars_vertex:Sy,uv_vertex:Ey,worldpos_vertex:Ty,background_vert:wy,background_frag:Ay,backgroundCube_vert:Ry,backgroundCube_frag:Cy,cube_vert:Iy,cube_frag:Py,depth_vert:Ly,depth_frag:Dy,distance_vert:ky,distance_frag:Ny,equirect_vert:Uy,equirect_frag:Fy,linedashed_vert:Oy,linedashed_frag:zy,meshbasic_vert:By,meshbasic_frag:Hy,meshlambert_vert:Gy,meshlambert_frag:Vy,meshmatcap_vert:Wy,meshmatcap_frag:Xy,meshnormal_vert:qy,meshnormal_frag:jy,meshphong_vert:Yy,meshphong_frag:$y,meshphysical_vert:Zy,meshphysical_frag:Jy,meshtoon_vert:Ky,meshtoon_frag:Qy,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},we={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},zi={basic:{uniforms:On([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:On([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:On([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:On([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:On([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:On([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:On([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:On([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:On([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:On([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:On([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:On([we.common,we.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:On([we.lights,we.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};zi.physical={uniforms:On([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Fh={r:0,b:0,g:0},av=new Rt,Km=new $e;Km.set(-1,0,0,0,1,0,0,0,1);function ov(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let v=y.backgroundBlurriness>0;E=e.get(E,v)}return E}function g(y){let E=!1,v=d(y);v===null?p(a,o):v&&v.isColor&&(p(v,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,E){let v=d(E);v&&v.isCubeTexture?(c===void 0&&(c=new xn(new Gt(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:pr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Km),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==At,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xn(new Zn(2,2),new Ui({name:"BackgroundMaterial",uniforms:pr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(Fh,wd(i)),t.buffers.color.setClear(Fh.r,Fh.g,Fh.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:_,dispose:m}}function lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,z,q,D,V){let Z=!1,W=u(N,D,q,z);r!==W&&(r=W,c(r.object)),Z=d(N,D,q,V),Z&&g(N,D,q,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(N,z,q,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,z,q,D){let V=D.wireframe===!0,Z=n[z.id];Z===void 0&&(Z={},n[z.id]=Z);let W=N.isInstancedMesh===!0?N.id:0,re=Z[W];re===void 0&&(re={},Z[W]=re);let $=re[q.id];$===void 0&&($={},re[q.id]=$);let F=$[V];return F===void 0&&(F=f(l()),$[V]=F),F}function f(N){let z=[],q=[],D=[];for(let V=0;V<t;V++)z[V]=0,q[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,z,q,D){let V=r.attributes,Z=z.attributes,W=0,re=q.getAttributes();for(let $ in re)if(re[$].location>=0){let X=V[$],se=Z[$];if(se===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),X===void 0||X.attribute!==se||se&&X.data!==se.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(N,z,q,D){let V={},Z=z.attributes,W=0,re=q.getAttributes();for(let $ in re)if(re[$].location>=0){let X=Z[$];X===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(X=N.instanceColor));let se={};se.attribute=X,X&&X.data&&(se.data=X.data),V[$]=se,W++}r.attributes=V,r.attributesNum=W,r.index=D}function _(){let N=r.newAttributes;for(let z=0,q=N.length;z<q;z++)N[z]=0}function p(N){m(N,0)}function m(N,z){let q=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;q[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),V[N]!==z&&(i.vertexAttribDivisor(N,z),V[N]=z)}function y(){let N=r.newAttributes,z=r.enabledAttributes;for(let q=0,D=z.length;q<D;q++)z[q]!==N[q]&&(i.disableVertexAttribArray(q),z[q]=0)}function E(N,z,q,D,V,Z,W){W===!0?i.vertexAttribIPointer(N,z,q,V,Z):i.vertexAttribPointer(N,z,q,D,V,Z)}function v(N,z,q,D){_();let V=D.attributes,Z=q.getAttributes(),W=z.defaultAttributeValues;for(let re in Z){let $=Z[re];if($.location>=0){let F=V[re];if(F===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){let X=F.normalized,se=F.itemSize,Ie=e.get(F);if(Ie===void 0)continue;let Y=Ie.buffer,ae=Ie.type,oe=Ie.bytesPerElement,Le=ae===i.INT||ae===i.UNSIGNED_INT||F.gpuType===Kc;if(F.isInterleavedBufferAttribute){let pe=F.data,Re=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ut=F.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)m($.location+Be,pe.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Be=0;Be<$.locationSize;Be++)p($.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Be=0;Be<$.locationSize;Be++)E($.location+Be,se/$.locationSize,ae,X,Re*oe,(ut+se/$.locationSize*Be)*oe,Le)}else{if(F.isInstancedBufferAttribute){for(let pe=0;pe<$.locationSize;pe++)m($.location+pe,F.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let pe=0;pe<$.locationSize;pe++)p($.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pe=0;pe<$.locationSize;pe++)E($.location+pe,se/$.locationSize,ae,X,se*oe,se/$.locationSize*pe*oe,Le)}}else if(W!==void 0){let X=W[re];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv($.location,X);break;case 3:i.vertexAttrib3fv($.location,X);break;case 4:i.vertexAttrib4fv($.location,X);break;default:i.vertexAttrib1fv($.location,X)}}}}y()}function R(){L();for(let N in n){let z=n[N];for(let q in z){let D=z[q];for(let V in D){let Z=D[V];for(let W in Z)h(Z[W].object),delete Z[W];delete D[V]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let q in z){let D=z[q];for(let V in D){let Z=D[V];for(let W in Z)h(Z[W].object),delete Z[W];delete D[V]}}delete n[N.id]}function x(N){for(let z in n){let q=n[z];for(let D in q){let V=q[D];if(V[N.id]===void 0)continue;let Z=V[N.id];for(let W in Z)h(Z[W].object),delete Z[W];delete V[N.id]}}}function S(N){for(let z in n){let q=n[z],D=N.isInstancedMesh===!0?N.id:0,V=q[D];if(V!==void 0){for(let Z in V){let W=V[Z];for(let re in W)h(W[re].object),delete W[re];delete V[Z]}delete q[D],Object.keys(q).length===0&&delete n[z]}}}function L(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function cv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==mi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:R,samples:w}}function uv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,v=m.clippingState||null;l.value=v,v=h(g,f,E,d);for(let R=0;R!==E;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=d;E!==_;++E,v+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var pl=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:hr});r.uniforms.tEquirect.value=t;let a=new xn(s,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=Vn),new Ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Im=256,dv=3,fv=20,Qm=256,e0=16,pv=3,mv=new A,gv=new qe,Aa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ma(1,10,null),this._boxMesh=new xn(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=mv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(gv));let p=new Ma(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Im,_m(e))}_fromTexture(e,t){e.mapping===dr||e.mapping===Ea?this._setSize(e.image.length===0?Im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pm(e,!1,!1),n=Math.log2(e)-dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===dr||e.mapping===Ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=_v());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/e0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Pm(i,e,t){return new pl(i,{minFilter:ls,generateMipmaps:e,type:Ai,colorSpace:Mo,depthBuffer:t})}function ml(i,e,t){return new Ui({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Xn,blending:hr,depthTest:!1,depthWrite:!1})}function xv(){return ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qm}u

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
	`)}function _v(){return ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function yv(){return ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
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
	`)}function Lm(){return ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dm(){return ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===$c||d===Zc)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new pl(g.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===$c||d===Zc,_=d===dr||d===Ea;if(g||_){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Aa(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Aa(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===$c?f.mapping=dr:d===Zc&&(f.mapping=Ea),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xo("WebGLRenderer: "+n+" extension not supported."),s}}}function bv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,E=p.count>=65535?Ro:Ao,v=new E(Math.ceil(y/3)*6,1),R=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,L=0;S<y;S+=3){let I=x[S+0],N=x[S+1],z=x[S+2];R[L++]=I,R[L++]=N,R[L++]=N,R[L++]=z,R[L++]=z,R[L++]=I}}else{m=p.version;for(let x=0,S=0;x<y;x+=3){let L=x+0,I=x+1,N=x+2;R[S++]=L,R[S++]=I,R[S++]=I,R[S++]=N,R[S++]=N,R[S++]=L}}v.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,v)}function f(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Sv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,e,t){let n=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*R*4*u),x=new wo(w,v,R,u);x.type=mi,x.needsUpdate=!0;let S=E*4;for(let I=0;I<u;I++){let N=p[I],z=m[I],q=y[I],D=v*R*4*I;for(let V=0;V<N.count;V++){let Z=V*S;d===!0&&(s.fromBufferAttribute(N,V),w[D+Z+0]=s.x,w[D+Z+1]=s.y,w[D+Z+2]=s.z,w[D+Z+3]=0),g===!0&&(s.fromBufferAttribute(z,V),w[D+Z+4]=s.x,w[D+Z+5]=s.y,w[D+Z+6]=s.z,w[D+Z+7]=0),_===!0&&(s.fromBufferAttribute(q,V),w[D+Z+8]=s.x,w[D+Z+9]=s.y,w[D+Z+10]=s.z,w[D+Z+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ie(v,R)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Av={[od]:"LINEAR_TONE_MAPPING",[ld]:"REINHARD_TONE_MAPPING",[cd]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function Rv(i,e,t,n,s,r){let a=new oi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new jt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xn(h,u),d=new tl(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,E=[],v=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),l!==null&&l.setSize(R,w);for(let x=0;x<E.length;x++){let S=E[x];S.setSize&&S.setSize(R,w)}},this.setEffects=function(R){E=R,v=E.length>0&&E[0].isRenderPass===!0;let w=a.width,x=a.height;E.length>0&&o===null&&(o=new oi(w,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new oi(w,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new as(w,x),r===!0&&(c.format=cs,c.type=fr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<E.length;L++){let I=E[L];I.setSize&&I.setSize(w,x),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,w){if(p||R.toneMapping===Fi&&E.length===0)return!1;if(y=w,w!==null){let x=w.width,S=w.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return v===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=Fi,!0},this.hasRenderPass=function(){return v},this.end=function(R,w){R.toneMapping=m,p=!0;let x=a,S=o;for(let L=0;L<E.length;L++){let I=E[L];I.enabled!==!1&&(I.render(R,S,x,w),I.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,u.defines={},mt.getTransfer(g)===At&&(u.defines.SRGB_TRANSFER="");let L=Av[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var t0=new Wn,n0=new as(1,1),i0=new No(1),s0=new wo,r0=new Tc,a0=new ko,km=[],Nm=[],Um=new Float32Array(16),Fm=new Float32Array(9),Om=new Float32Array(4);function Ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=km[s];if(r===void 0&&(r=new Float32Array(s),km[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bh(i,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Om.set(n),i.uniformMatrix2fv(this.addr,!1,Om),cn(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Fm.set(n),i.uniformMatrix3fv(this.addr,!1,Fm),cn(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Um.set(n),i.uniformMatrix4fv(this.addr,!1,Um),cn(t,n)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Hh(i){return i.version===0&&(i.compareFunction=bd,i.needsUpdate=!0),i}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hh(n0):r=t0,t.setTexture2D(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||r0,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hh(i0):r=a0,t.setTextureCube(e||r,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||s0,s)}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return kv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return zv;case 5125:return Bv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return jv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=Ra(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=Ra(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){let t=Ra(e,this.size,4);i.uniform4fv(this.addr,t)}function Qv(i,e){let t=Ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eM(i,e){let t=Ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tM(i,e){let t=Ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nM(i,e){i.uniform1iv(this.addr,e)}function iM(i,e){i.uniform2iv(this.addr,e)}function sM(i,e){i.uniform3iv(this.addr,e)}function rM(i,e){i.uniform4iv(this.addr,e)}function aM(i,e){i.uniform1uiv(this.addr,e)}function oM(i,e){i.uniform2uiv(this.addr,e)}function lM(i,e){i.uniform3uiv(this.addr,e)}function cM(i,e){i.uniform4uiv(this.addr,e)}function hM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hh(n0):a=t0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function uM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||r0,r[a])}function dM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hh(i0):a=a0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||s0,r[a])}function pM(i){switch(i){case 5126:return $v;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return Qv;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return aM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return fM}}var Fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pM(t.type)}},zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nd=/(\w+)(\])?(\[|\.)?/g;function zm(i,e){i.seq.push(e),i.map[e.id]=e}function mM(i,e,t){let n=i.name,s=n.length;for(Nd.lastIndex=0;;){let r=Nd.exec(n),a=Nd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zm(t,c===void 0?new Fd(o,i,e):new Od(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new zd(o),zm(t,u)),t=u}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gM=37297,xM=0;function _M(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hm=new $e;function yM(i){mt._getMatrix(Hm,mt.workingColorSpace,i);let e=`mat3( ${Hm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case bo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_M(i.getShaderSource(e),o)}else return r}function vM(i,e){let t=yM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var MM={[od]:"Linear",[ld]:"Reinhard",[cd]:"Cineon",[sl]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[hd]:"Custom"};function bM(i,e){let t=MM[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oh=new A;function SM(){mt.getLuminanceCoefficients(Oh);let i=Oh.x.toFixed(4),e=Oh.y.toFixed(4),t=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function TM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fl(i){return i!==""}function Vm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(i){return i.replace(AM,RM)}function RM(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bd(t)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xm(i){return i.replace(CM,IM)}function IM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var PM={[il]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function LM(i){return PM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DM={[Ea]:"ENVMAP_MODE_REFRACTION"};function kM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":DM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NM={[ad]:"ENVMAP_BLENDING_MULTIPLY",[im]:"ENVMAP_BLENDING_MIX",[sm]:"ENVMAP_BLENDING_ADD"};function UM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":NM[i.combine]||"ENVMAP_BLENDING_NONE"}function FM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=LM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kM(t),u=UM(t),f=EM(t),d=TM(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fl).join(`
`),p.length>0&&(p+=`
`)):(_=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),p=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?st.tonemapping_pars_fragment:"",t.toneMapping!==Fi?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,vM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fl).join(`
`)),a=Bd(a),a=Vm(a,t),a=Wm(a,t),o=Bd(o),o=Vm(o,t),o=Wm(o,t),a=Xm(a),o=Xm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,E=m+p+o,v=Bm(s,s.VERTEX_SHADER,y),R=Bm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(v)||"",q=s.getShaderInfoLog(R)||"",D=N.trim(),V=z.trim(),Z=q.trim(),W=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,R);else{let $=Gm(s,v,"vertex"),F=Gm(s,R,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+$+`
`+F)}else D!==""?Xe("WebGLProgram: Program Info Log:",D):(V===""||Z==="")&&(re=!1);re&&(I.diagnostics={runnable:W,programLog:D,vertexShader:{log:V,prefix:_},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(v),s.deleteShader(R),x=new wa(s,g),S=wM(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,gM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=R,this}var OM=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gd(e),t.set(e,n)),n}},Gd=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function zM(i){return i===Os||i===hl||i===ul}function BM(i,e,t,n,s,r){let a=new la,o=new Hd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,L,I,N,z){let q=I.fog,D=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||V,Z),re=f[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=F!==void 0?F.length:0,se=0;D.morphAttributes.position!==void 0&&(se=1),D.morphAttributes.normal!==void 0&&(se=2),D.morphAttributes.color!==void 0&&(se=3);let Ie,Y,ae,oe;if(re){let Te=zi[re];Ie=Te.vertexShader,Y=Te.fragmentShader}else{Ie=x.vertexShader,Y=x.fragmentShader;let Te=o.getVertexShaderStage(x),It=o.getFragmentShaderStage(x);o.update(x,Te,It),ae=Te.id,oe=It.id}let Le=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Re=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,Be=!!x.map,Ke=!!x.matcap,nt=!!W,ne=nt&&W.isPMREMTexture===!0,fe=!!x.aoMap,ce=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Qe=!!x.displacementMap,Oe=!!x.emissiveMap,ct=!!x.metalnessMap,dt=!!x.roughnessMap,bt=x.anisotropy>0,U=x.clearcoat>0,nn=x.diffuseRoughness>0,rt=x.dispersion>0,kt=x.retroreflectivity>0,Me=x.iridescence>0,$t=x.sheen>0,Ge=x.transmission>0,Ye=bt&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,le=nn&&!!x.diffuseRoughnessMap,te=Me&&!!x.iridescenceMap,ge=Me&&!!x.iridescenceThicknessMap,be=$t&&!!x.sheenColorMap,K=$t&&!!x.sheenRoughnessMap,Q=!!x.specularMap,_e=!!x.specularColorMap,P=!!x.specularIntensityMap,ee=Ge&&!!x.transmissionMap,J=Ge&&!!x.thicknessMap,ye=!!x.gradientMap,de=!!x.alphaMap,xe=x.alphaTest>0,ze=!!x.alphaHash,it=!!x.extensions,he=Fi;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(he=i.toneMapping);let He=ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,et={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:Y,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:Re,instancingColor:Re&&N.instanceColor!==null,instancingMorph:Re&&N.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Ke,envMap:nt,envMapMode:nt&&W.mapping,envMapPMREM:ne,envMapMaxLod:ne?He.length-1:null,envMapSize:ne?He[0].width:null,aoMap:fe,lightMap:ce,bumpMap:Pe,normalMap:Ee,displacementMap:Qe,emissiveMap:Oe,normalMapObjectSpace:Ee&&x.normalMapType===om,normalMapTangentSpace:Ee&&x.normalMapType===Nh,packedNormalMap:Ee&&x.normalMapType===Nh&&zM(x.normalMap.format),metalnessMap:ct,roughnessMap:dt,anisotropy:bt,anisotropyMap:Ye,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:nn,diffuseRoughnessMap:le,dispersion:rt,retroreflection:kt,iridescence:Me,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:$t,sheenColorMap:be,sheenRoughnessMap:K,specularMap:Q,specularColorMap:_e,specularIntensityMap:P,transmission:Ge,transmissionMap:ee,thicknessMap:J,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Sa&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:ze,combine:x.combine,mapUv:Be&&d(x.map.channel),aoMapUv:fe&&d(x.aoMap.channel),lightMapUv:ce&&d(x.lightMap.channel),bumpMapUv:Pe&&d(x.bumpMap.channel),normalMapUv:Ee&&d(x.normalMap.channel),displacementMapUv:Qe&&d(x.displacementMap.channel),emissiveMapUv:Oe&&d(x.emissiveMap.channel),metalnessMapUv:ct&&d(x.metalnessMap.channel),roughnessMapUv:dt&&d(x.roughnessMap.channel),anisotropyMapUv:Ye&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:_e&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:ee&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:de&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ee||bt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Be||de),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=f[x.type],L;if(S){let I=zi[S];L=Am.clone(I.uniforms)}else L=x.uniforms;return L}function E(x,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new FM(i,S,x,s),c.push(L),h.set(S,L)),L}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:w}}function HM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function GM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ym(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,_,p,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=m),e++,y}function l(f,d,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let E=o(f,d,g,_,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(f,d,g,_,p,m){let y=o(f,d,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||GM),n.length>1&&n.sort(d||jm),s.length>1&&s.sort(d||jm)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function VM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ym,i.set(n,[a])):s>=r.length?(a=new Ym,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function WM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new qe};break;case"SpotLight":t={position:new A,direction:new A,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function XM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qM=0;function jM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function YM(i){let e=new WM,t=XM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new Rt,a=new Rt;function o(c){let h=0,u=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,E=0,v=0,R=0,w=0,x=0,S=0,L=0,I=0;c.sort(jM);for(let z=0,q=c.length;z<q;z++){let D=c[z],V=D.color,Z=D.intensity,W=D.distance,re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Os?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*Z,u+=V.g*Z,f+=V.b*Z;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],Z);I++}else if(D.isSunLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,X=t.get(D);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=re;let se=F.getViewportCount();for(let Ie=0;Ie<se;Ie++)n.sunShadowMatrix[_+Ie]=F.getMatrix(Ie),n.sunShadowCascade[_+Ie]=F._cascadeData[Ie];_+=se,g++}n.sun[d]=$,d++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,X=t.get(D);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=re,n.directionalShadowMatrix[p]=D.shadow.matrix,R++}n.directional[p]=$,p++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(V).multiplyScalar(Z),$.distance=W,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[y]=$;let F=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,F.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=F.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=re,x++}y++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(V).multiplyScalar(Z),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=$,E++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let F=D.shadow,X=t.get(D);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,X.shadowCameraNear=F.camera.near,X.shadowCameraFar=F.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=re,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=$,m++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(Z),$.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[v]=$,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==y||N.rectAreaLength!==E||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==R||N.numPointShadows!==w||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,N.sunLength=d,N.directionalLength=p,N.pointLength=m,N.spotLength=y,N.rectAreaLength=E,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=R,N.numPointShadows=w,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=I,n.version=qM++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(v.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function $m(i){let e=new YM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $M(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $m(i),e.set(s,[o])):r>=a.length?(o=new $m(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`,KM=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],QM=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Zm=new Rt,dl=new A,Ud=new A;function eb(i,e,t){let n=new Ls,s=new ie,r=new ie,a=new Ht,o=new kc,l=new Nc,c={},h=t.maxTextureSize,u={[Fs]:Xn,[Xn]:Fs,[Jt]:Jt},f=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:ZM,fragmentShader:JM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let m=this.type;this.render=function(w,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Yc&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=il);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(hr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=m!==this.type;q&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=w.length;D<V;D++){let Z=w[D],W=Z.shadow;if(W===void 0){Xe("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let re=W.getFrameExtents();s.multiply(re),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,W.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||q===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ba){if(Z.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new oi(s.x,s.y,{format:Os,type:Ai,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new as(s.x,s.y,mi),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=is,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn}else Z.isPointLight?(W.map=new pl(s.x),W.map.depthTexture=new No(s.x,wi)):(W.map=new oi(s.x,s.y),W.map.depthTexture=new as(s.x,s.y,wi)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=is,this.type===il?(W.map.depthTexture.compareFunction=$?Md:vd,W.map.depthTexture.minFilter=Vn,W.map.depthTexture.magFilter=Vn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let F=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,S);let X=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let se=0;se<F;se++){let Ie=W.getCamera(se);if(Z.isPointLight){let Y=W.camera,ae=W.matrix,oe=Z.distance||Y.far;oe!==Y.far&&(Y.far=oe,Y.updateProjectionMatrix()),dl.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(dl),Ud.copy(Y.position),Ud.add(KM[se]),Y.up.copy(QM[se]),Y.lookAt(Ud),Y.updateMatrixWorld(),ae.makeTranslation(-dl.x,-dl.y,-dl.z),Zm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Zm,Y.coordinateSystem,Y.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,se),i.clear();else{se===0&&(i.setRenderTarget(W.map),i.clear());let Y=W.getViewport(se);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(a)}n=W.getFrustum(se),v(x,S,Ie,Z,X,this.type)}W.isPointLightShadow!==!0&&this.type===ba&&y(W,S),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,I,N)};function y(w,x){let S=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new oi(s.x,s.y,{format:Os,type:Ai}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,_,null)}function E(w,x,S,L){let I=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)I=N;else if(I=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=I.uuid,q=x.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let V=D[q];V===void 0&&(V=I.clone(),D[q]=V,x.addEventListener("dispose",R)),I=V}if(I.visible=x.visible,I.wireframe=x.wireframe,L===ba?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=i.properties.get(I);z.light=S}return I}function v(w,x,S,L,I,N){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ba)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=e.update(w),V=w.material;if(Array.isArray(V)){let Z=D.groups;for(let W=0,re=Z.length;W<re;W++){let $=Z[W],F=V[$.materialIndex];if(F&&F.visible){let X=E(w,F,L,N);w.onBeforeShadow(i,w,x,S,D,X,$),i.renderBufferDirect(S,null,D,X,w,$),w.onAfterShadow(i,w,x,S,D,X,$)}}}else if(V.visible){let Z=E(w,V,L,N);w.onBeforeShadow(i,w,x,S,D,Z,null),i.renderBufferDirect(S,null,D,Z,w,null),w.onAfterShadow(i,w,x,S,D,Z,null)}}let q=w.children;for(let D=0,V=q.length;D<V;D++)v(q[D],x,S,L,I,N)}function R(w){w.target.removeEventListener("dispose",R);for(let S in c){let L=c[S],I=w.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function tb(i,e){function t(){let P=!1,ee=new Ht,J=null,ye=new Ht(0,0,0,0);return{setMask:function(de){J!==de&&!P&&(i.colorMask(de,de,de,de),J=de)},setLocked:function(de){P=de},setClear:function(de,xe,ze,it,he){he===!0&&(de*=it,xe*=it,ze*=it),ee.set(de,xe,ze,it),ye.equals(ee)===!1&&(i.clearColor(de,xe,ze,it),ye.copy(ee))},reset:function(){P=!1,J=null,ye.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,J=null,ye=null,de=null;return{setReversed:function(xe){if(ee!==xe){let ze=e.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ee=xe;let it=de;de=null,this.setClear(it)}},getReversed:function(){return ee},setTest:function(xe){xe?pe(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(xe){J!==xe&&!P&&(i.depthMask(xe),J=xe)},setFunc:function(xe){if(ee&&(xe=xm[xe]),ye!==xe){switch(xe){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case sa:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=xe}},setLocked:function(xe){P=xe},setClear:function(xe){de!==xe&&(de=xe,ee&&(xe=1-xe),i.clearDepth(xe))},reset:function(){P=!1,J=null,ye=null,de=null,ee=!1}}}function s(){let P=!1,ee=null,J=null,ye=null,de=null,xe=null,ze=null,it=null,he=null;return{setTest:function(He){P||(He?pe(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(He){ee!==He&&!P&&(i.stencilMask(He),ee=He)},setFunc:function(He,et,Te){(J!==He||ye!==et||de!==Te)&&(i.stencilFunc(He,et,Te),J=He,ye=et,de=Te)},setOp:function(He,et,Te){(xe!==He||ze!==et||it!==Te)&&(i.stencilOp(He,et,Te),xe=He,ze=et,it=Te)},setLocked:function(He){P=He},setClear:function(He){he!==He&&(i.clearStencil(He),he=He)},reset:function(){P=!1,ee=null,J=null,ye=null,de=null,xe=null,ze=null,it=null,he=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,R=null,w=null,x=null,S=new qe(0,0,0),L=0,I=!1,N=null,z=null,q=null,D=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,re=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec($)[1]),W=re>=1):$.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=re>=2);let F=null,X={},se=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Y=new Ht().fromArray(se),ae=new Ht().fromArray(Ie);function oe(P,ee,J,ye){let de=new Uint8Array(4),xe=i.createTexture();i.bindTexture(P,xe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<J;ze++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ee+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return xe}let Le={};Le[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(sa),Pe(!1),Ee(ed),pe(i.CULL_FACE),fe(hr);function pe(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Re(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ut(P,ee){return f[P]!==ee?(i.bindFramebuffer(P,ee),f[P]=ee,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Be(P,ee){let J=g,ye=!1;if(P){J=d.get(ee),J===void 0&&(J=[],d.set(ee,J));let de=P.textures;if(J.length!==de.length||J[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ze=de.length;xe<ze;xe++)J[xe]=i.COLOR_ATTACHMENT0+xe;J.length=de.length,ye=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ye=!0);ye&&i.drawBuffers(J)}function Ke(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let nt={[ur]:i.FUNC_ADD,[Bp]:i.FUNC_SUBTRACT,[Hp]:i.FUNC_REVERSE_SUBTRACT};nt[Gp]=i.MIN,nt[Vp]=i.MAX;let ne={[Wp]:i.ZERO,[Xp]:i.ONE,[qp]:i.SRC_COLOR,[sd]:i.SRC_ALPHA,[Kp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[jp]:i.ONE_MINUS_SRC_COLOR,[rd]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[em]:i.ONE_MINUS_CONSTANT_COLOR,[tm]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(P,ee,J,ye,de,xe,ze,it,he,He){if(P===hr){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),P!==zp){if(P!==m||He!==I){if((y!==ur||R!==ur)&&(i.blendEquation(i.FUNC_ADD),y=ur,R=ur),He)switch(P){case Sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case td:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case td:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nd:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}E=null,v=null,w=null,x=null,S.set(0,0,0),L=0,m=P,I=He}return}de=de||ee,xe=xe||J,ze=ze||ye,(ee!==y||de!==R)&&(i.blendEquationSeparate(nt[ee],nt[de]),y=ee,R=de),(J!==E||ye!==v||xe!==w||ze!==x)&&(i.blendFuncSeparate(ne[J],ne[ye],ne[xe],ne[ze]),E=J,v=ye,w=xe,x=ze),(it.equals(S)===!1||he!==L)&&(i.blendColor(it.r,it.g,it.b,he),S.copy(it),L=he),m=P,I=!1}function ce(P,ee){P.side===Jt?Re(i.CULL_FACE):pe(i.CULL_FACE);let J=P.side===Xn;ee&&(J=!J),Pe(J),P.blending===Sa&&P.transparent===!1?fe(hr):fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ye=P.stencilWrite;o.setTest(ye),ye&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Oe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function Ee(P){P!==Fp?(pe(i.CULL_FACE),P!==z&&(P===ed?i.cullFace(i.BACK):P===Op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),z=P}function Qe(P){P!==q&&(W&&i.lineWidth(P),q=P)}function Oe(P,ee,J){P?(pe(i.POLYGON_OFFSET_FILL),(D!==ee||V!==J)&&(D=ee,V=J,a.getReversed()&&(ee=-ee,J=-J),i.polygonOffset(ee,J))):Re(i.POLYGON_OFFSET_FILL)}function ct(P){P?pe(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function dt(P){P===void 0&&(P=i.TEXTURE0+Z-1),F!==P&&(i.activeTexture(P),F=P)}function bt(P,ee,J){J===void 0&&(F===null?J=i.TEXTURE0+Z-1:J=F);let ye=X[J];ye===void 0&&(ye={type:void 0,texture:void 0},X[J]=ye),(ye.type!==P||ye.texture!==ee)&&(F!==J&&(i.activeTexture(J),F=J),i.bindTexture(P,ee||Le[P]),ye.type=P,ye.texture=ee)}function U(){let P=X[F];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function kt(){try{i.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Me(){try{i.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function Ye(){try{i.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function C(){try{i.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function H(){try{i.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function le(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function te(P,ee){u[P]!==ee&&(i.pixelStorei(P,ee),u[P]=ee)}function ge(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function be(P){ae.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ae.copy(P))}function K(P,ee){let J=c.get(ee);J===void 0&&(J=new WeakMap,c.set(ee,J));let ye=J.get(P);ye===void 0&&(ye=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,ye,ye),J.set(P,ye))}function Q(P,ee,J){let de=c.get(ee).get(P);l[de]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,J),l[de]=J)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,X={},f={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,R=null,w=null,x=null,S=new qe(0,0,0),L=0,I=!1,N=null,z=null,q=null,D=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Re,bindFramebuffer:ut,drawBuffers:Be,useProgram:Ke,setBlending:fe,setMaterial:ce,setFlipSided:Pe,setCullFace:Ee,setLineWidth:Qe,setPolygonOffset:Oe,setScissorTest:ct,activeTexture:dt,bindTexture:bt,unbindTexture:U,compressedTexImage2D:nn,compressedTexImage3D:rt,texImage2D:M,texImage3D:H,pixelStorei:te,getParameter:le,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Ye,texStorage3D:C,texSubImage2D:kt,texSubImage3D:Me,compressedTexSubImage2D:$t,compressedTexSubImage3D:Ge,scissor:ge,viewport:be,reset:_e}}function nb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return p?new OffscreenCanvas(C,M):So("canvas")}function y(C,M,H){let le=1,te=Ye(C);if((te.width>H||te.height>H)&&(le=H/Math.max(te.width,te.height)),le<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let ge=Math.floor(le*te.width),be=Math.floor(le*te.height);f===void 0&&(f=m(ge,be));let K=M?m(ge,be):f;return K.width=ge,K.height=be,K.getContext("2d").drawImage(C,0,0,ge,be),Xe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+be+")."),K}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function E(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,H,le,te,ge=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;le&&(be=e.get("EXT_texture_norm16"),be||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&be&&(K=be.R16_EXT),H===i.SHORT&&be&&(K=be.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),M===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&be&&(K=be.RG16_EXT),H===i.SHORT&&be&&(K=be.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&be&&(K=be.RGB16_EXT),H===i.SHORT&&be&&(K=be.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Q=ge?bo:mt.getTransfer(te);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Q===At?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&be&&(K=be.RGBA16_EXT),H===i.SHORT&&be&&(K=be.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,M){let H;return C?M===null||M===wi||M===fr?H=i.DEPTH24_STENCIL8:M===mi?H=i.DEPTH32F_STENCIL8:M===Ta&&(H=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wi||M===fr?H=i.DEPTH_COMPONENT24:M===mi?H=i.DEPTH_COMPONENT32F:M===Ta&&(H=i.DEPTH_COMPONENT16),H}function S(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function L(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),_.register(C,M,M)}function I(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function N(C){q(C.target)}function z(C){D(C.target)}function q(C){C.removeEventListener("dispose",N),I(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",z),I(C),re(C)}function V(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):q(M))}g.clear(),u.clear()}function Z(C){let M=n.get(C);if(M.__webglInit===void 0)return;let H=C.source,le=d.get(H);if(le){let te=le[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&W(C),Object.keys(le).length===0&&d.delete(H)}n.remove(C)}function W(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let H=C.source,le=d.get(H);delete le[M.__cacheKey],a.memory.textures--}function re(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&q(H),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ge=0;ge<M.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let le=C.textures;for(let te=0,ge=le.length;te<ge;te++){let be=n.get(le[te]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(le[te])}n.remove(C)}let $=0;function F(){$=0}function X(){return $}function se(C){$=C}function Ie(){let C=$;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function Y(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ae(C,M){let H=n.get(C);if(C.isVideoTexture&&$t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let le=C.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function oe(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ce(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Le(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ce(H,C,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function pe(C,M){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Pe(H,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let Re={[Is]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},ut={[gn]:i.NEAREST,[rm]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},Be={[cm]:i.NEVER,[bd]:i.ALWAYS,[hm]:i.LESS,[vd]:i.LEQUAL,[um]:i.EQUAL,[Md]:i.GEQUAL,[dm]:i.GREATER,[fm]:i.NOTEQUAL};function Ke(C,M){if(M.type===mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===Jc||M.magFilter===rl||M.magFilter===ls||M.minFilter===Vn||M.minFilter===Jc||M.minFilter===rl||M.minFilter===ls)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Re[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Re[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Re[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==rl&&M.minFilter!==ls||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function nt(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",N),L(M));let le=M.source,te=d.get(le);te===void 0&&(te={},d.set(le,te));let ge=Y(M);if(ge!==C.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[ge].usedTimes++;let be=te[C.__cacheKey];be!==void 0&&(te[C.__cacheKey].usedTimes--,be.usedTimes===0&&W(M)),C.__cacheKey=ge,C.__webglTexture=te[ge].texture}return H}function ne(C,M,H){return Math.floor(Math.floor(C/H)/M)}function fe(C,M,H,le){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,le,M.data);else{ge.sort((P,ee)=>P.start-ee.start);let be=0;for(let P=1;P<ge.length;P++){let ee=ge[be],J=ge[P],ye=ee.start+ee.count,de=ne(J.start,M.width,4),xe=ne(ee.start,M.width,4);J.start<=ye+1&&de===xe&&ne(J.start+J.count-1,M.width,4)===de?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++be,ge[be]=J)}ge.length=be+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,ee=ge.length;P<ee;P++){let J=ge[P],ye=Math.floor(J.start/4),de=Math.ceil(J.count/4),xe=ye%M.width,ze=Math.floor(ye/M.width),it=de,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,xe,ze,it,he,H,le,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function ce(C,M,H){let le=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=i.TEXTURE_3D);let te=nt(C,M),ge=M.source;t.bindTexture(le,C.__webglTexture,i.TEXTURE0+H);let be=n.get(ge);if(ge.version!==be.__version||te===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let he=mt.getPrimaries(mt.workingColorSpace),He=M.colorSpace===hs?null:mt.getPrimaries(M.colorSpace),et=M.colorSpace===hs||he===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=y(M.image,!1,s.maxTextureSize);Q=Ge(M,Q);let _e=r.convert(M.format,M.colorSpace),P=r.convert(M.type),ee=w(M.internalFormat,_e,P,M.normalized,M.colorSpace,M.isVideoTexture);Ke(le,M);let J,ye=M.mipmaps,de=M.isVideoTexture!==!0,xe=be.__version===void 0||te===!0,ze=ge.dataReady,it=S(M,Q);if(M.isDepthTexture)ee=x(M.format===cs,M.type),xe&&(de?t.texStorage2D(i.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,_e,P,null));else if(M.isDataTexture)if(ye.length>0){de&&xe&&t.texStorage2D(i.TEXTURE_2D,it,ee,ye[0].width,ye[0].height);for(let he=0,He=ye.length;he<He;he++)J=ye[he],de?ze&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,_e,P,J.data):t.texImage2D(i.TEXTURE_2D,he,ee,J.width,J.height,0,_e,P,J.data);M.generateMipmaps=!1}else de?(xe&&t.texStorage2D(i.TEXTURE_2D,it,ee,Q.width,Q.height),ze&&fe(M,Q,_e,P)):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,_e,P,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){de&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ee,ye[0].width,ye[0].height,Q.depth);for(let he=0,He=ye.length;he<He;he++)if(J=ye[he],M.format!==Ri)if(_e!==null)if(de){if(ze)if(M.layerUpdates.size>0){let et=Cd(J.width,J.height,M.format,M.type);for(let Te of M.layerUpdates){let It=J.data.subarray(Te*et/J.data.BYTES_PER_ELEMENT,(Te+1)*et/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Te,J.width,J.height,1,_e,It)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Q.depth,_e,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,ee,J.width,J.height,Q.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Q.depth,_e,P,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,ee,J.width,J.height,Q.depth,0,_e,P,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{de&&xe&&t.texStorage2D(i.TEXTURE_2D,it,ee,ye[0].width,ye[0].height);for(let he=0,He=ye.length;he<He;he++)J=ye[he],M.format!==Ri?_e!==null?de?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,_e,J.data):t.compressedTexImage2D(i.TEXTURE_2D,he,ee,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ze&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,_e,P,J.data):t.texImage2D(i.TEXTURE_2D,he,ee,J.width,J.height,0,_e,P,J.data)}else if(M.isDataArrayTexture)if(de){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ee,Q.width,Q.height,Q.depth),ze)if(M.layerUpdates.size>0){let he=Cd(Q.width,Q.height,M.format,M.type);for(let He of M.layerUpdates){let et=Q.data.subarray(He*he/Q.data.BYTES_PER_ELEMENT,(He+1)*he/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,Q.width,Q.height,1,_e,P,et)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,P,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,_e,P,Q.data);else if(M.isData3DTexture)de?(xe&&t.texStorage3D(i.TEXTURE_3D,it,ee,Q.width,Q.height,Q.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,P,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,_e,P,Q.data);else if(M.isFramebufferTexture){if(xe)if(de)t.texStorage2D(i.TEXTURE_2D,it,ee,Q.width,Q.height);else{let he=Q.width,He=Q.height;for(let et=0;et<it;et++)t.texImage2D(i.TEXTURE_2D,et,ee,he,He,0,_e,P,null),he>>=1,He>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),Q.parentNode!==he){he.appendChild(Q),u.add(M),he.onpaint=He=>{let et=He.changedElements;for(let Te of u)et.includes(Te.image)&&(Te.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let et=i.RGBA,Te=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Te,It,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(de&&xe){let he=Ye(ye[0]);t.texStorage2D(i.TEXTURE_2D,it,ee,he.width,he.height)}for(let he=0,He=ye.length;he<He;he++)J=ye[he],de?ze&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,_e,P,J):t.texImage2D(i.TEXTURE_2D,he,ee,_e,P,J);M.generateMipmaps=!1}else if(de){if(xe){let he=Ye(Q);t.texStorage2D(i.TEXTURE_2D,it,ee,he.width,he.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,P,Q)}else t.texImage2D(i.TEXTURE_2D,0,ee,_e,P,Q);E(M)&&M.mipmapsAutoUpdate===!0&&v(le),be.__version=ge.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Pe(C,M,H){if(M.image.length!==6)return;let le=nt(C,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ge=n.get(te);if(te.version!==ge.__version||le===!0){t.activeTexture(i.TEXTURE0+H);let be=mt.getPrimaries(mt.workingColorSpace),K=M.colorSpace===hs?null:mt.getPrimaries(M.colorSpace),Q=M.colorSpace===hs||be===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let Te=0;Te<6;Te++)!_e&&!P?ee[Te]=y(M.image[Te],!0,s.maxCubemapSize):ee[Te]=P?M.image[Te].image:M.image[Te],ee[Te]=Ge(M,ee[Te]);let J=ee[0],ye=r.convert(M.format,M.colorSpace),de=r.convert(M.type),xe=w(M.internalFormat,ye,de,M.normalized,M.colorSpace),ze=M.isVideoTexture!==!0,it=ge.__version===void 0||le===!0,he=te.dataReady,He=S(M,J);Ke(i.TEXTURE_CUBE_MAP,M);let et;if(M.isDepthTexture){if(xe=x(M.format===cs,M.type),it)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,J.width,J.height,0,ye,de,null)}else if(_e){ze&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,xe,J.width,J.height);for(let Te=0;Te<6;Te++){et=ee[Te].mipmaps;for(let It=0;It<et.length;It++){let dn=et[It];M.format!==Ri?ye!==null?ze?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It,0,0,dn.width,dn.height,ye,dn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It,xe,dn.width,dn.height,0,dn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It,0,0,dn.width,dn.height,ye,de,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It,xe,dn.width,dn.height,0,ye,de,dn.data)}}}else{if(et=M.mipmaps,ze&&it){et.length>0&&He++;let Te=Ye(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(P){ze?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ee[Te].width,ee[Te].height,ye,de,ee[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,ee[Te].width,ee[Te].height,0,ye,de,ee[Te].data);for(let It=0;It<et.length;It++){let Ss=et[It].image[Te].image;ze?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It+1,0,0,Ss.width,Ss.height,ye,de,Ss.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It+1,xe,Ss.width,Ss.height,0,ye,de,Ss.data)}}else{ze?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ye,de,ee[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,ye,de,ee[Te]);for(let It=0;It<et.length;It++){let dn=et[It];ze?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It+1,0,0,ye,de,dn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,It+1,xe,ye,de,dn.image[Te])}}}E(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ge.__version=te.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ee(C,M,H,le,te,ge){let be=r.convert(H.format,H.colorSpace),K=r.convert(H.type),Q=w(H.internalFormat,be,K,H.normalized,H.colorSpace),_e=n.get(M),P=n.get(H);if(P.__renderTarget=M,!_e.__hasExternalTextures){let ee=Math.max(1,M.width>>ge),J=Math.max(1,M.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,Q,ee,J,M.depth,0,be,K,null):t.texImage2D(te,ge,Q,ee,J,0,be,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Me(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,te,P.__webglTexture,0,kt(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,te,P.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let le=M.depthTexture,te=le&&le.isDepthTexture?le.type:null,ge=x(M.stencilBuffer,te),be=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(M),ge,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{let le=M.textures;for(let te=0;te<le.length;te++){let ge=le[te],be=r.convert(ge.format,ge.colorSpace),K=r.convert(ge.type),Q=w(ge.internalFormat,be,K,ge.normalized,ge.colorSpace);Me(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(M),Q,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(C,M,H){let le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(M.depthTexture);te.__renderTarget=M;let ge=le?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),le?pe(M.depthTexture,0):ae(M.depthTexture,0);let be=te.__webglTexture,K=kt(M),Q=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,_e=M.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===is)Me(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,Q,be,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,_e,Q,be,0);else if(M.depthTexture.format===cs)Me(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,Q,be,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,_e,Q,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(C){let M=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",te)};le.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=le}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)Oe(M.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Oe(M.__webglFramebuffer[0],C,0):Oe(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=i.createRenderbuffer(),Qe(M.__webglDepthbuffer[le],C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Qe(M.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,M,H){let le=n.get(C);M!==void 0&&Ee(le.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ct(C)}function bt(C){let M=C.texture,H=n.get(C),le=n.get(M);C.addEventListener("dispose",z),L(C);let te=C.textures,ge=C.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=M.version,a.memory.textures++),ge){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[K][Q]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(be)for(let K=0,Q=te.length;K<Q;K++){let _e=n.get(te[K]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Me(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let Q=te[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let _e=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),ee=w(Q.internalFormat,_e,P,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=kt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ee(H.__webglFramebuffer[K][Q],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Ee(H.__webglFramebuffer[K],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(be){for(let K=0,Q=te.length;K<Q;K++){let _e=te[K],P=n.get(_e),ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),Ke(ee,_e),Ee(H.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+K,ee,0),E(_e)&&v(ee)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,le.__webglTexture),Ke(K,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ee(H.__webglFramebuffer[Q],C,M,i.COLOR_ATTACHMENT0,K,Q);else Ee(H.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,K,0);E(M)?v(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ct(C)}function U(C){let M=C.textures;for(let H=0,le=M.length;H<le;H++){let te=M[H];if(E(te)&&te.mipmapsAutoUpdate===!0){let ge=R(C),be=n.get(te).__webglTexture;t.bindTexture(ge,be),v(ge),t.unbindTexture()}}}let nn=[];function rt(C){if(C.samples>0){if(Me(C)===!1){let M=C.textures,H=C.width,le=C.height,te=i.COLOR_BUFFER_BIT,ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),K=M.length>1;if(K)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let P=n.get(M[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,H,le,0,0,H,le,te,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nn.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let P=n.get(M[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function kt(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $t(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ge(C,M){let H=C.colorSpace,le=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Mo&&H!==hs&&(mt.getTransfer(H)===At?(le!==Ri||te!==Jn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),M}function Ye(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=F,this.getTextureUnits=X,this.setTextureUnits=se,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=Le,this.setTextureCube=pe,this.rebindTextures=dt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Me,this.dispose=V}function ib(i,e){function t(n,s=hs){let r,a=mt.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===yd)return i.RGB;if(n===Ri)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===al||n===ol||n===ll||n===cl)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===ah||n===oh||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===hh||n===uh||n===dh||n===fh||n===hl||n===ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===hh)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hl)return r.COMPRESSED_RG11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===bh||n===Sh||n===Eh||n===Th||n===wh||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ch||n===Ih||n===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ch)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Dh||n===ul||n===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ui({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xn(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding!="undefined",p=new Vd,m={},y=t.getContextAttributes(),E=null,v=null,R=[],w=[],x=new ie,S=null,L=null,I=new Un;I.viewport=new Ht;let N=new Un;N.viewport=new Ht;let z=[I,N],q=new qc,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=R[Y];return ae===void 0&&(ae=new ca,R[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=R[Y];return ae===void 0&&(ae=new ca,R[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=R[Y];return ae===void 0&&(ae=new ca,R[Y]=ae),ae.getHandSpace()};function Z(Y){let ae=w.indexOf(Y.inputSource);if(ae===-1)return;let oe=R[ae];oe!==void 0&&(oe.update(Y.inputSource,Y.frame,c||a),oe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",re);for(let Y=0;Y<R.length;Y++){let ae=w[Y];ae!==null&&(w[Y]=null,R[Y].disconnect(ae))}D=null,V=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Le=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?cs:is,Le=y.stencil?fr:wi);let Re={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new oi(f.textureWidth,f.textureHeight,{format:Ri,type:Jn,depthTexture:new as(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new oi(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(Y){for(let ae=0;ae<Y.removed.length;ae++){let oe=Y.removed[ae],Le=w.indexOf(oe);Le>=0&&(w[Le]=null,R[Le].disconnect(oe))}for(let ae=0;ae<Y.added.length;ae++){let oe=Y.added[ae],Le=w.indexOf(oe);if(Le===-1){for(let Re=0;Re<R.length;Re++)if(Re>=w.length){w.push(oe),Le=Re;break}else if(w[Re]===null){w[Re]=oe,Le=Re;break}if(Le===-1)break}let pe=R[Le];pe&&pe.connect(oe)}}function $(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ae=Y.near,oe=Y.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),q.near=N.near=I.near=ae,q.far=N.far=I.far=oe,(D!==q.near||V!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,V=q.far),q.layers.mask=Y.layers.mask|6,I.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;let Le=Y.parent,pe=q.cameras;$(q,Le);for(let Re=0;Re<pe.length;Re++)$(pe[Re],Le);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),F(Y,q,Le)};function F(Y,ae,oe){oe===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(oe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=To*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(Y){return m[Y]};let X=null;function se(Y,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Le=!1;oe.length!==q.cameras.length&&(q.cameras.length=0,Le=!0);for(let Be=0;Be<oe.length;Be++){let Ke=oe[Be],nt=null;if(d!==null)nt=d.getViewport(Ke);else{let fe=u.getViewSubImage(f,Ke);nt=fe.viewport,Be===0&&(e.setRenderTargetTextures(v,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(v))}let ne=z[Be];ne===void 0&&(ne=new Un,ne.layers.enable(Be),ne.viewport=new Ht,z[Be]=ne),ne.matrix.fromArray(Ke.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ke.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(nt.x,nt.y,nt.width,nt.height),Be===0&&(q.matrix.copy(ne.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Le===!0&&q.cameras.push(ne)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Be=u.getDepthInformation(oe[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<oe.length;Be++){let Ke=oe[Be].camera;if(Ke){let nt=m[Ke];nt||(nt=new Uo,m[Ke]=nt);let ne=u.getCameraImage(Ke);nt.sourceTexture=ne}}}}for(let oe=0;oe<R.length;oe++){let Le=w[oe],pe=R[oe];Le!==null&&pe!==void 0&&pe.update(Le,ae,c||a)}X&&X(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Ie=new Jm;Ie.setAnimationLoop(se),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}},ab=new Rt,o0=new $e;o0.set(-1,0,0,0,1,0,0,0,1);function ob(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,wd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),E=y.envMap,v=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(o0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lb(i,e,t,n){let s={},r={};function a(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,E){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(y,R);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=i.createBuffer(),v=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,x=v.length;w<x;w++){let S=v[w];if(Array.isArray(S))for(let L=0,I=S.length;L<I;L++)h(S[L],w,L,R);else h(S,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,R){if(f(y,E,v,R)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){let I=x[L],N=_(I,!0);u(I,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function f(y,E,v,R){let w=y.value,x=E+"_"+v;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let S=R[x],L=!1;for(let I=0;I<w.length;I++)d(w[I],S,I)===!0&&(L=!0);return L}return d(w,R,x)}function d(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let R=E[v];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,R=16;for(let x=0,S=E.length;x<S;x++){let L=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,N=L.length;I<N;I++){let z=L[I],q=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(E[x])||Array.isArray(z.value),V=v;for(let W=0,re=q.length;W<re;W++){let $=q[W],F=_($,D),X=v%R,se=X%F.boundary,Ie=X+se;v+=se,Ie!==0&&R-Ie<F.storage&&(v+=R-Ie),W===0&&(V=v),v+=F.storage}let Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((v-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let w=v%R;return w>0&&(v+=R-w),y.__size=v,y.__cache={},this}function _(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function hb(){return Oi===null&&(Oi=new Lo(cb,16,16,Os,Ai),Oi.name="DFG_LUT",Oi.minFilter=Vn,Oi.magFilter=Vn,Oi.wrapS=ki,Oi.wrapT=ki,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var zh=class{constructor(e={}){let{canvas:t=pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,p=new Set([sh,ih,nh]),m=new Set([Jn,wi,Ta,fr,Qc,eh]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,w=null,x=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,z=null,q=null,D=null,V=null;this._outputColorSpace=mn;let Z=0,W=0,re=null,$=-1,F=null,X=new Ht,se=new Ht,Ie=null,Y=new qe(0),ae=0,oe=t.width,Le=t.height,pe=1,Re=null,ut=null,Be=new Ht(0,0,oe,Le),Ke=new Ht(0,0,oe,Le),nt=!1,ne=new Ls,fe=new Ac,ce=!1,Pe=!1,Ee=new Rt,Qe=new A,Oe=new Ht,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function bt(){return re===null?pe:1}let U=n;function nn(b,k){return t.getContext(b,k)}let rt,kt,Me,$t,Ge,Ye,C,M,H,le,te,ge,be,K,Q,_e,P,ee,J,ye,de,xe,ze;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let k="webgl2";if(U=nn(k,b),U===null)throw nn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(b){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),We("WebGLRenderer: "+b.message),b}function it(){rt=new Mv(U),rt.init(),de=new ib(U,rt),kt=new hv(U,rt,e,de),Me=new tb(U,rt),kt.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),q=U.createFramebuffer(),D=U.createFramebuffer(),V=U.createFramebuffer(),$t=new Ev(U),Ge=new HM,Ye=new nb(U,rt,Me,Ge,kt,de,$t),C=new vv(I),M=new wx(U),xe=new lv(U,M),H=new bv(U,M,$t,xe),le=new wv(U,H,M,xe,$t),ee=new Tv(U,kt,Ye),Q=new uv(Ge),te=new BM(I,C,rt,kt,xe,Q),ge=new ob(I,Ge),be=new VM,K=new $M(rt),P=new ov(I,C,Me,le,g,l),_e=new eb(I,le,kt),ze=new lb(U,$t,kt,Me),J=new cv(U,rt,$t),ye=new Sv(U,rt,$t),$t.programs=te.programs,I.capabilities=kt,I.extensions=rt,I.properties=Ge,I.renderLists=be,I.shadowMap=_e,I.state=Me,I.info=$t}_!==Jn&&(L=new Rv(_,t.width,t.height,o,s,r));let he=new Wd(I,U);this.xr=he,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b!==void 0&&(pe=b,this.setSize(oe,Le,!1))},this.getSize=function(b){return b.set(oe,Le)},this.setSize=function(b,k,j=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,Le=k,t.width=Math.floor(b*pe),t.height=Math.floor(k*pe),j===!0&&(t.style.width=b+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(oe*pe,Le*pe).floor()},this.setDrawingBufferSize=function(b,k,j){oe=b,Le=k,pe=j,t.width=Math.floor(b*j),t.height=Math.floor(k*j),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(_===Jn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,k,j,B){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,k,j,B),Me.viewport(X.copy(Be).multiplyScalar(bt()).round())},this.getScissor=function(b){return b.copy(Ke)},this.setScissor=function(b,k,j,B){b.isVector4?Ke.set(b.x,b.y,b.z,b.w):Ke.set(b,k,j,B),Me.scissor(se.copy(Ke).multiplyScalar(bt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){Me.setScissorTest(nt=b)},this.setOpaqueSort=function(b){Re=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,j=!0){let B=0;if(b){let G=!1;if(re!==null){let Se=re.texture.format;G=p.has(Se)}if(G){let Se=re.texture.type,De=m.has(Se),ve=P.getClearColor(),Ae=P.getClearAlpha(),Fe=ve.r,Ze=ve.g,ft=ve.b;De?(y[0]=Fe,y[1]=Ze,y[2]=ft,y[3]=Ae,U.clearBufferuiv(U.COLOR,0,y)):(E[0]=Fe,E[1]=Ze,E[2]=ft,E[3]=Ae,U.clearBufferiv(U.COLOR,0,E))}else B|=U.COLOR_BUFFER_BIT}k&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),P.dispose(),be.dispose(),K.dispose(),Ye.dispose(),Ge.dispose(),C.dispose(),le.dispose(),H.dispose(),xe.dispose(),ze.dispose(),te.dispose(),he.dispose(),he.removeEventListener("sessionstart",Xf),he.removeEventListener("sessionend",qf),Qs.stop()};function He(b){b.preventDefault(),Eo("WebGLRenderer: Context Lost."),N=!0}function et(){Eo("WebGLRenderer: Context Restored."),N=!1;let b=$t.autoReset,k=_e.enabled,j=_e.autoUpdate,B=_e.needsUpdate,G=_e.type;it(),$t.autoReset=b,_e.enabled=k,_e.autoUpdate=j,_e.needsUpdate=B,_e.type=G}function Te(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function It(b){let k=b.target;k.removeEventListener("dispose",It),dn(k)}function dn(b){Ss(b),Ge.remove(b)}function Ss(b){let k=Ge.get(b).programs;k!==void 0&&(k.forEach(function(j){te.releaseProgram(j)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,j,B,G,Se){k===null&&(k=ct);let De=G.isMesh&&G.matrixWorld.determinantAffine()<0,ve=dg(b,k,j,B,G);Me.setMaterial(B,De);let Ae=j.index,Fe=1;if(B.wireframe===!0){if(Ae=H.getWireframeAttribute(j),Ae===void 0)return;Fe=2}let Ze=j.drawRange,ft=j.attributes.position,ke=Ze.start*Fe,pt=(Ze.start+Ze.count)*Fe;Se!==null&&(ke=Math.max(ke,Se.start*Fe),pt=Math.min(pt,(Se.start+Se.count)*Fe)),Ae!==null?(ke=Math.max(ke,0),pt=Math.min(pt,Ae.count)):ft!=null&&(ke=Math.max(ke,0),pt=Math.min(pt,ft.count));let sn=pt-ke;if(sn<0||sn===1/0)return;xe.setup(G,B,ve,j,Ae);let Ut,Nt=J;if(Ae!==null&&(Ut=M.get(Ae),Nt=ye,Nt.setIndex(Ut)),G.isMesh)B.wireframe===!0?(Me.setLineWidth(B.wireframeLinewidth*bt()),Nt.setMode(U.LINES)):Nt.setMode(U.TRIANGLES);else if(G.isLine){let Ln=B.linewidth;Ln===void 0&&(Ln=1),Me.setLineWidth(Ln*bt()),G.isLineSegments?Nt.setMode(U.LINES):G.isLineLoop?Nt.setMode(U.LINE_LOOP):Nt.setMode(U.LINE_STRIP)}else G.isPoints?Nt.setMode(U.POINTS):G.isSprite&&Nt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ln=G._multiDrawStarts,Ne=G._multiDrawCounts,Hn=G._multiDrawCount,Et=Ae?M.get(Ae).bytesPerElement:1,er=Ge.get(B).currentProgram.getUniforms();for(let Dn=0;Dn<Hn;Dn++)er.setValue(U,"_gl_DrawID",Dn),Nt.render(Ln[Dn]/Et,Ne[Dn])}else if(G.isInstancedMesh)Nt.renderInstances(ke,sn,G.count);else if(j.isInstancedBufferGeometry){let Ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ne=Math.min(j.instanceCount,Ln);Nt.renderInstances(ke,sn,Ne)}else Nt.render(ke,sn)};function Wf(b,k,j,B){z!==null&&b.isNodeMaterial&&z.setObject(B,b),ce===!0&&Q.setState(b,j,!1),b.transparent===!0&&b.side===Jt&&b.forceSinglePass===!1?(b.side=Xn,b.needsUpdate=!0,ro(b,k,B),b.side=Fs,b.needsUpdate=!0,ro(b,k,B),b.side=Jt):ro(b,k,B)}this.compile=function(b,k,j=null){j===null&&(j=b),z!==null&&z.renderStart(b,k,j),w=K.get(j),w.init(k),S.push(w),j.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),b!==j&&b.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Pe=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,Pe),ce===!0&&Q.setGlobalState(this.clippingPlanes,k),z!==null&&_e.render(w.state.shadowsArray,j,k);let B=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Se=G.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let ve=Se[De];Wf(ve,j,k,G),B.add(ve)}else Wf(Se,j,k,G),B.add(Se)}),w=S.pop(),z!==null&&z.renderEnd(),B},this.compileAsync=function(b,k,j=null){let B=this.compile(b,k,j);return new Promise(G=>{function Se(){if(B.forEach(function(De){let Ae=Ge.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&B.delete(De)}),B.size===0){G(b);return}setTimeout(Se,10)}rt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let pu=null;function hg(b){pu&&pu(b)}function Xf(){Qs.stop()}function qf(){Qs.start()}let Qs=new Jm;Qs.setAnimationLoop(hg),typeof self!="undefined"&&Qs.setContext(self),this.setAnimationLoop=function(b){pu=b,he.setAnimationLoop(b),b===null?Qs.stop():Qs.start()},he.addEventListener("sessionstart",Xf),he.addEventListener("sessionend",qf),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(b,k);let j=he.enabled===!0&&he.isPresenting===!0,B=L!==null&&(re===null||j)&&L.begin(I,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,k,re),w=K.get(b,S.length),w.init(k),w.state.textureUnits=Ye.getTextureUnits(),S.push(w),Ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?fe.setFromArrayCamera(k):ne.setFromProjectionMatrix(Ee,pi,k.reversedDepth),Pe=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,Pe),R=be.get(b,x.length),R.init(),x.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let De=I.xr.getDepthSensingMesh();De!==null&&mu(De,k,-1/0,I.sortObjects)}mu(b,k,0,I.sortObjects),R.finish(),z!==null&&z.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(Re,ut),dt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,dt&&P.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Q.beginShadows();let G=w.state.shadowsArray;if(_e.render(G,b,k),ce===!0&&Q.endShadows(),(B&&L.hasRenderPass())===!1){let De=R.opaque,ve=R.transmissive;if(w.setupLights(),k.isArrayCamera){let Ae=k.cameras;if(ve.length>0)for(let Fe=0,Ze=Ae.length;Fe<Ze;Fe++){let ft=Ae[Fe];Yf(De,ve,b,ft)}dt&&P.render(b);for(let Fe=0,Ze=Ae.length;Fe<Ze;Fe++){let ft=Ae[Fe];jf(R,b,ft,ft.viewport)}}else ve.length>0&&Yf(De,ve,b,k),dt&&P.render(b),jf(R,b,k)}re!==null&&W===0&&(Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re)),B&&L.end(I),b.isScene===!0&&b.onAfterRender(I,b,k),xe.resetDefaultState(),$=-1,F=null,S.pop(),S.length>0?(w=S[S.length-1],Ye.setTextureUnits(w.state.textureUnits),ce===!0&&Q.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,z!==null&&z.renderEnd()};function mu(b,k,j,B){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let De=k.isArrayCamera?fe:ne;if(!b.frustumCulled||b.intersectsFrustum(De)){B&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let ve=le.update(b),Ae=b.material;Ae.visible&&R.push(b,ve,Ae,j,Oe.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let De=k.isArrayCamera?fe:ne;if(!b.frustumCulled||b.intersectsFrustum(De)){let ve=le.update(b),Ae=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Oe.copy(ve.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ae)){let Fe=ve.groups;for(let Ze=0,ft=Fe.length;Ze<ft;Ze++){let ke=Fe[Ze],pt=Ae[ke.materialIndex];pt&&pt.visible&&R.push(b,ve,pt,j,Oe.z,ke,k)}}else Ae.visible&&R.push(b,ve,Ae,j,Oe.z,null,k)}}}let Se=b.children;for(let De=0,ve=Se.length;De<ve;De++)mu(Se[De],k,j,B)}function jf(b,k,j,B){let{opaque:G,transmissive:Se,transparent:De}=b;w.setupLightsView(j),ce===!0&&Q.setGlobalState(I.clippingPlanes,j),B&&Me.viewport(X.copy(B)),G.length>0&&Ol(G,k,j),Se.length>0&&Ol(Se,k,j),De.length>0&&Ol(De,k,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Yf(b,k,j,B){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let ke=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new oi(1,1,{generateMipmaps:!0,type:ke?Ai:Jn,minFilter:ls,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Se=w.state.transmissionRenderTarget[B.id],De=B.viewport||X;Se.setSize(De.z*I.transmissionResolutionScale,De.w*I.transmissionResolutionScale);let ve=I.getRenderTarget(),Ae=I.getActiveCubeFace(),Fe=I.getActiveMipmapLevel();I.setRenderTarget(Se),I.getClearColor(Y),ae=I.getClearAlpha(),ae<1&&I.setClearColor(16777215,.5),I.clear(),dt&&P.render(j);let Ze=I.toneMapping;I.toneMapping=Fi;let ft=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ce===!0&&Q.setGlobalState(I.clippingPlanes,B),Ol(b,j,B),Ye.updateMultisampleRenderTarget(Se),Ye.updateRenderTargetMipmap(Se),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let pt=0,sn=k.length;pt<sn;pt++){let Ut=k[pt],{object:Nt,geometry:Ln,material:Ne,group:Hn}=Ut;if(Ne.side===Jt&&Nt.layers.test(B.layers)){let Et=Ne.side;Ne.side=Xn,Ne.needsUpdate=!0,$f(Nt,j,B,Ln,Ne,Hn),Ne.side=Et,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(Ye.updateMultisampleRenderTarget(Se),Ye.updateRenderTargetMipmap(Se))}I.setRenderTarget(ve,Ae,Fe),I.setClearColor(Y,ae),ft!==void 0&&(B.viewport=ft),I.toneMapping=Ze}function Ol(b,k,j){let B=k.isScene===!0?k.overrideMaterial:null;for(let G=0,Se=b.length;G<Se;G++){let De=b[G],{object:ve,geometry:Ae,group:Fe}=De,Ze=De.material;Ze.allowOverride===!0&&B!==null&&(Ze=B),ve.layers.test(j.layers)&&$f(ve,k,j,Ae,Ze,Fe)}}function $f(b,k,j,B,G,Se){z!==null&&G.isNodeMaterial&&z.setObject(b,G),b.onBeforeRender(I,k,j,B,G,Se),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(I,k,j,B,b,Se),G.transparent===!0&&G.side===Jt&&G.forceSinglePass===!1?(G.side=Xn,G.needsUpdate=!0,I.renderBufferDirect(j,k,B,G,b,Se),G.side=Fs,G.needsUpdate=!0,I.renderBufferDirect(j,k,B,G,b,Se),G.side=Jt):I.renderBufferDirect(j,k,B,G,b,Se),b.onAfterRender(I,k,j,B,G,Se)}function Zf(b){let k=0;for(let j of b)j.texture!==null&&k++;return k}function ro(b,k,j){k.isScene!==!0&&(k=ct);let B=Ge.get(b),G=w.state.lights,Se=w.state.shadowsArray,De=G.state.version,ve=te.getParameters(b,G.state,Se,k,j,w.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ve),Fe=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,B.fog=k.fog;let Ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=C.get(b.envMap||B.environment,Ze),B.envMapRotation=B.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",It),Fe=new Map,B.programs=Fe,B.programVariants=new Map);let ft=Fe.get(Ae);if(ft!==void 0){if(B.currentProgram===ft&&B.lightsStateVersion===De)return Kf(b,ve),ft}else ve.uniforms=te.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,j,ve),b.onBeforeCompile(ve,I),ft=te.acquireProgram(ve,Ae),Fe.set(Ae,ft),B.uniforms=ve.uniforms;let ke=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=Q.uniform),Kf(b,ve),B.needsLights=pg(b),B.lightsStateVersion=De,B.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.sunLights.value=G.state.sun,ke.sunLightShadows.value=G.state.sunShadow,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.sunShadowMatrix.value=G.state.sunShadowMatrix,ke.sunShadowCascade.value=G.state.sunShadowCascade,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Zf(w.state.lightProbeGridArray),B.currentProgram=ft,B.uniformsList=null,ft}function ug(b,k,j,B,G){let Se=Ge.get(b),De=Se.currentProgram.id+","+B+","+G,ve=Se.programVariants.get(De);return ve===void 0?(ve=ro(b,k,j),Se.programVariants.set(De,ve)):(Se.currentProgram=ve,Se.uniformsList=null,Se.outputColorSpace=B,Se.toneMapping=G),ve}function Jf(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=wa.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Kf(b,k){let j=Ge.get(b);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function dg(b,k,j,B,G){k.isScene!==!0&&(k=ct),Ye.resetTextureUnits();let Se=k.fog,De=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?k.environment:null,ve=re===null?I.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:mt.workingColorSpace,Ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Fe=C.get(B.envMap||De,Ae),Ze=B.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ke=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,sn=!!j.morphAttributes.color,Ut=Fi;B.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ut=I.toneMapping);let Nt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ln=Nt!==void 0?Nt.length:0,Ne=Ge.get(B),Hn=w.state.lights;if(ce===!0&&(Pe===!0||b!==F)){let Xt=b===F&&B.id===$;Q.setState(B,b,Xt)}let Et=!1,er=!1;B.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Hn.state.version||G.isBatchedMesh&&Ne.batching===!1||!G.isBatchedMesh&&Ne.batching===!0||G.isBatchedMesh&&Ne.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ne.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ne.instancing===!1||!G.isInstancedMesh&&Ne.instancing===!0||G.isSkinnedMesh&&Ne.skinning===!1||!G.isSkinnedMesh&&Ne.skinning===!0||G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null||Ne.envMap!==Fe||B.fog===!0&&Ne.fog!==Se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==ft||Ne.morphTargets!==ke||Ne.morphNormals!==pt||Ne.morphColors!==sn||Ne.morphTargetsCount!==Ln||Ne.numLightProbeGrids!==Zf(w.state.lightProbeGridArray)?Et=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==Ut)&&(er=!0):(Et=!0,Ne.__version=B.version);let Dn=Ne.currentProgram;(Et===!0||er===!0)&&(Dn=er===!0?ug(B,k,G,ve,Ut):ro(B,k,G),z&&B.isNodeMaterial&&z.onUpdateProgram(B,Dn,Ne));let zl=!1,Es=!1,tr=!1,vt=Dn.getUniforms(),wn=Ne.uniforms;if(Me.useProgram(Dn.program)&&(zl=!0,Es=!0,tr=!0),B.id!==$&&($=B.id,Es=!0),zl||F!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),vt.setValue(U,"projectionMatrix",b.projectionMatrix),vt.setValue(U,"viewMatrix",b.matrixWorldInverse);let fn=vt.map.cameraPosition;fn!==void 0&&fn.setValue(U,Qe.setFromMatrixPosition(b.matrixWorld)),kt.logarithmicDepthBuffer&&vt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&vt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,Es=!0,tr=!0)}if(Ne.needsLights&&(Hn.state.sunShadowMap.length>0&&vt.setValue(U,"sunShadowMap",Hn.state.sunShadowMap,Ye),Hn.state.directionalShadowMap.length>0&&vt.setValue(U,"directionalShadowMap",Hn.state.directionalShadowMap,Ye),Hn.state.spotShadowMap.length>0&&vt.setValue(U,"spotShadowMap",Hn.state.spotShadowMap,Ye),Hn.state.pointShadowMap.length>0&&vt.setValue(U,"pointShadowMap",Hn.state.pointShadowMap,Ye)),G.isSkinnedMesh){vt.setOptional(U,G,"bindMatrix"),vt.setOptional(U,G,"bindMatrixInverse");let Xt=G.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),vt.setValue(U,"boneTexture",Xt.boneTexture,Ye))}G.isBatchedMesh&&(vt.setOptional(U,G,"batchingTexture"),vt.setValue(U,"batchingTexture",G._matricesTexture,Ye),vt.setOptional(U,G,"batchingIdTexture"),vt.setValue(U,"batchingIdTexture",G._indirectTexture,Ye),vt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&vt.setValue(U,"batchingColorTexture",G._colorsTexture,Ye));let Mi=j.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&ee.update(G,j,Dn),(Es||Ne.receiveShadow!==G.receiveShadow)&&(Ne.receiveShadow=G.receiveShadow,vt.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&k.environment!==null&&(wn.envMapIntensity.value=k.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=hb()),Es){if(vt.setValue(U,"toneMappingExposure",I.toneMappingExposure),Ne.needsLights&&fg(wn,tr),Se&&B.fog===!0&&ge.refreshFogUniforms(wn,Se),ge.refreshMaterialUniforms(wn,B,pe,Le,w.state.transmissionRenderTarget[b.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Xt=v,fn=0;for(let $i of w.state.lightProbeGridArray)$i.texture!==null&&(Xt.textures[fn]=$i.texture,Xt.min[fn]=$i.boundingBox.min,Xt.max[fn]=$i.boundingBox.max,Xt.resolution[fn]=$i.resolution,fn++);for(let $i in Xt)Xt[$i].length=fn;wn.probesSH.value=Xt.textures,wn.probesMin.value=Xt.min,wn.probesMax.value=Xt.max,wn.probesResolution.value=Xt.resolution}wa.upload(U,Jf(Ne),wn,Ye)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(wa.upload(U,Jf(Ne),wn,Ye),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&vt.setValue(U,"center",G.center),vt.setValue(U,"modelViewMatrix",G.modelViewMatrix),vt.setValue(U,"normalMatrix",G.normalMatrix),vt.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let Xt=B.uniformsGroups;for(let fn=0,$i=Xt.length;fn<$i;fn++){let ep=Xt[fn];ze.update(ep,Dn),ze.bind(ep,Dn)}}return Dn}function fg(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function pg(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,k,j){let B=Ge.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ge.get(b.texture).__webglTexture=k,Ge.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:j,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let j=Ge.get(b);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,j=0){re=b,Z=k,W=j;let B=null,G=!1,Se=!1;if(b){let ve=Ge.get(b);if(ve.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(U.FRAMEBUFFER,ve.__webglFramebuffer),X.copy(b.viewport),se.copy(b.scissor),Ie=b.scissorTest,Me.viewport(X),Me.scissor(se),Me.setScissorTest(Ie),$=-1;return}else if(ve.__webglFramebuffer===void 0)Ye.setupRenderTarget(b);else if(ve.__hasExternalTextures)Ye.rebindTextures(b,Ge.get(b.texture).__webglTexture,Ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ze=b.depthTexture;if(ve.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(b)}}let Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);let Fe=Ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[k])?B=Fe[k][j]:B=Fe[k],G=!0):b.samples>0&&Ye.useMultisampledRTT(b)===!1?B=Ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[j]:B=Fe,X.copy(b.viewport),se.copy(b.scissor),Ie=b.scissorTest}else X.copy(Be).multiplyScalar(pe).floor(),se.copy(Ke).multiplyScalar(pe).floor(),Ie=nt;if(j!==0&&(B=q),Me.bindFramebuffer(U.FRAMEBUFFER,B)&&Me.drawBuffers(b,B),Me.viewport(X),Me.scissor(se),Me.setScissorTest(Ie),G){let ve=Ge.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,j)}else if(Se){let ve=k;for(let Ae=0;Ae<b.textures.length;Ae++){let Fe=Ge.get(b.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,j,ve)}}else if(b!==null&&j!==0){let ve=Ge.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,j)}$=-1};function Qf(b){let k=Ge.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=kt.textureFormatReadable(b.format),k.__typeReadable=kt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,j,B,G,Se,De,ve=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Me.bindFramebuffer(U.FRAMEBUFFER,Ae);try{let Fe=b.textures[ve],Ze=Fe.format,ft=Fe.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve);let ke=Qf(Fe);if(ke.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-B&&j>=0&&j<=b.height-G&&U.readPixels(k,j,B,G,de.convert(Ze),de.convert(ft),Se)}finally{let Fe=re!==null?Ge.get(re).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,k,j,B,G,Se,De,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(k>=0&&k<=b.width-B&&j>=0&&j<=b.height-G){Me.bindFramebuffer(U.FRAMEBUFFER,Ae);let Fe=b.textures[ve],Ze=Fe.format,ft=Fe.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve);let ke=Qf(Fe);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.bufferData(U.PIXEL_PACK_BUFFER,Se.byteLength,U.STREAM_READ),U.readPixels(k,j,B,G,de.convert(Ze),de.convert(ft),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let sn=re!==null?Ge.get(re).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,sn);let Ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await gm(U,Ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Se),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(pt),U.deleteSync(Ut),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,j=0){let B=Math.pow(2,-j),G=Math.floor(b.image.width*B),Se=Math.floor(b.image.height*B),De=k!==null?k.x:0,ve=k!==null?k.y:0;Ye.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,De,ve,G,Se),Me.unbindTexture()},this.copyTextureToTexture=function(b,k,j=null,B=null,G=0,Se=0){let De,ve,Ae,Fe,Ze,ft,ke,pt,sn,Ut=b.isCompressedTexture?b.mipmaps[Se]:b.image;if(j!==null)De=j.max.x-j.min.x,ve=j.max.y-j.min.y,Ae=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,Ze=j.min.y,ft=j.isBox3?j.min.z:0;else{let vt=Math.pow(2,-G);De=Math.floor(Ut.width*vt),ve=Math.floor(Ut.height*vt),b.isDataArrayTexture?Ae=Ut.depth:b.isData3DTexture?Ae=Math.floor(Ut.depth*vt):Ae=1,Fe=0,Ze=0,ft=0}B!==null?(ke=B.x,pt=B.y,sn=B.z):(ke=0,pt=0,sn=0);let Nt=de.convert(k.format),Ln=de.convert(k.type),Ne;k.isData3DTexture?(Ye.setTexture3D(k,0),Ne=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ye.setTexture2DArray(k,0),Ne=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(k,0),Ne=U.TEXTURE_2D),Me.activeTexture(U.TEXTURE0),Me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),Me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Me.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Hn=Me.getParameter(U.UNPACK_ROW_LENGTH),Et=Me.getParameter(U.UNPACK_IMAGE_HEIGHT),er=Me.getParameter(U.UNPACK_SKIP_PIXELS),Dn=Me.getParameter(U.UNPACK_SKIP_ROWS),zl=Me.getParameter(U.UNPACK_SKIP_IMAGES);Me.pixelStorei(U.UNPACK_ROW_LENGTH,Ut.width),Me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut.height),Me.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),Me.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),Me.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let Es=b.isDataArrayTexture||b.isData3DTexture,tr=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let vt=Ge.get(b),wn=Ge.get(k),Mi=Ge.get(vt.__renderTarget),Xt=Ge.get(wn.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let fn=0;fn<Ae;fn++)Es&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(b).__webglTexture,G,ft+fn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,Se,sn+fn)),U.blitFramebuffer(Fe,Ze,Fe+De,Ze+ve,ke,pt,ke+De,pt+ve,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Ge.has(b)){let vt=Ge.get(b),wn=Ge.get(k);Me.bindFramebuffer(U.READ_FRAMEBUFFER,D),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Mi=0;Mi<Ae;Mi++)Es?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.__webglTexture,G,ft+Mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,G),tr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,Se,sn+Mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,Se),G!==0?U.blitFramebuffer(Fe,Ze,Fe+De,Ze+ve,ke,pt,ke+De,pt+ve,U.COLOR_BUFFER_BIT,U.NEAREST):tr?U.copyTexSubImage3D(Ne,Se,ke,pt,sn+Mi,Fe,Ze,De,ve):U.copyTexSubImage2D(Ne,Se,ke,pt,Fe,Ze,De,ve);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else tr?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ne,Se,ke,pt,sn,De,ve,Ae,Nt,Ln,Ut.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,Se,ke,pt,sn,De,ve,Ae,Nt,Ut.data):U.texSubImage3D(Ne,Se,ke,pt,sn,De,ve,Ae,Nt,Ln,Ut):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Se,ke,pt,De,ve,Nt,Ln,Ut.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Se,ke,pt,Ut.width,Ut.height,Nt,Ut.data):U.texSubImage2D(U.TEXTURE_2D,Se,ke,pt,De,ve,Nt,Ln,Ut);Me.pixelStorei(U.UNPACK_ROW_LENGTH,Hn),Me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et),Me.pixelStorei(U.UNPACK_SKIP_PIXELS,er),Me.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),Me.pixelStorei(U.UNPACK_SKIP_IMAGES,zl),Se===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),Me.unbindTexture()},this.initRenderTarget=function(b){Ge.get(b).__webglFramebuffer===void 0&&Ye.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ye.setTextureCube(b,0):b.isData3DTexture?Ye.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ye.setTexture2DArray(b,0):Ye.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){Z=0,W=0,re=null,Me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var ui=[{k:"cab",n:"\u9AD8\u9E97\u83DC",hand:24,bulk:.22},{k:"ten",n:"\u5929\u304B\u3059",hand:9,bulk:.05},{k:"gin",n:"\u7D05\u8591",hand:7,bulk:.02},{k:"oni",n:"\u8525\u82B1",hand:12,bulk:.03},{k:"ebi",n:"\u8766\u4EC1",hand:3,bulk:.08},{k:"ika",n:"\u9B77\u9B5A",hand:3,bulk:.08},{k:"tako",n:"\u7AE0\u9B5A",hand:3,bulk:.08},{k:"corn",n:"\u7389\u7C73",hand:10,bulk:.05},{k:"chz",n:"\u8D77\u53F8",hand:8,bulk:.06},{k:"mochi",n:"\u9EBB\u7CEC",hand:4,bulk:.07},{k:"kim",n:"\u6CE1\u83DC",hand:5,bulk:.06},{k:"mnt",n:"\u660E\u592A\u5B50",hand:3,bulk:.05}],gi=Object.fromEntries(ui.map(i=>[i.k,i.n])),c0=[{k:"sauce",n:"\u5FA1\u597D\u71D2\u91AC",tool:"brush"},{k:"mayo",n:"\u7F8E\u4E43\u6ECB",tool:"bottle"},{k:"hot",n:"\u8FA3\u7F8E\u4E43\u6ECB",tool:"bottle"}],Xd=[{k:"nori",n:"\u6D77\u82D4\u7C89"},{k:"kat",n:"\u67F4\u9B5A\u7247"},{k:"tgin",n:"\u7D05\u8591\u7D72"}],mr=[{id:"fly",t:"\u98DB\u5929\u5927\u962A\u71D2",e:"\u{1F680}",h:"\u7FFB\u9762\u7684\u6642\u5019\u2026\u2026\u529B\u6C23\u4E5F\u592A\u5927\u4E86\u5427\uFF1F",c:i=>i.flip==="fly",say:["\u5B83\u98DB\u8D77\u4F86\u7684\u90A3\u4E00\u77AC\u9593\uFF0C\u6211\u770B\u898B\u4E86\u81EA\u7531","\u9435\u677F\u8AAA\uFF1A\u4F60\u56DE\u4F86\u5566","\u5728\u7A7A\u4E2D\u8F49\u4E86\u4E00\u5708\u534A\uFF0C\u843D\u5730\u9084\u6709\u9EDE\u5E25"]},{id:"burn",t:"\u70AD\u70E4\u5927\u962A\u71D2",e:"\u{1F525}",h:"\u6709\u6C92\u6709\u53EF\u80FD\u2026\u2026\u714E\u592A\u4E45\u4E86\uFF1F",c:i=>i.b1>1.12||i.b2>1.25,say:["\u9019\u4E0D\u662F\u7126\u6389\uFF0C\u9019\u662F\u70AD\u706B\u98A8\u5473","\u54AC\u4E0B\u53BB\u6703\u767C\u51FA\u5580\u6ECB\u5580\u6ECB\u7684\u8072\u97F3","\u9694\u58C1\u684C\u4EE5\u70BA\u6211\u5011\u5728\u70E4\u8089"]},{id:"raw",t:"\u751F\u751F\u7684\u5927\u962A\u71D2",e:"\u{1F95A}",h:"\u9084\u6C92\u719F\u5C31\u6025\u8457\u7FFB\u9762\u6703\u600E\u6A23\uFF1F",c:i=>i.b1<.28,say:["\u9EB5\u7CCA\u9084\u5728\u6D41\u52D5\uFF0C\u5B83\u9084\u6C92\u6E96\u5099\u597D\u9762\u5C0D\u4E16\u754C","\u5916\u9762\u770B\u8D77\u4F86\u9084\u884C\uFF0C\u88E1\u9762\u5728\u5192\u6CE1","\u9019\u53EB\u534A\u719F\u6D41\u5FC3\uFF0C\u807D\u8D77\u4F86\u6BD4\u8F03\u9AD8\u7D1A"]},{id:"fold",t:"\u647A\u7D19\u5927\u962A\u71D2",e:"\u{1F4C4}",h:"\u7FFB\u9762\u6642\u624B\u8EDF\u4E86\u4E00\u4E0B\u2026\u2026",c:i=>i.flip==="fold",say:["\u7FFB\u5230\u4E00\u534A\u5C31\u653E\u68C4\u4E86\uFF0C\u8DDF\u6211\u7684\u4EBA\u751F\u4E00\u6A23","\u5C0D\u6298\u8D77\u4F86\u525B\u597D\u53EF\u4EE5\u62FF\u8457\u8D70","\u9019\u662F\u5927\u962A\u71D2\uFF0C\u4E5F\u662F\u53EF\u9E97\u9905"]},{id:"soup",t:"\u9EB5\u7CCA\u6E6F",e:"\u{1F963}",h:"\u9AD8\u6E6F\u662F\u4E0D\u662F\u5012\u592A\u591A\u4E86\uFF1F",c:i=>i.ratio>1.7,say:["\u5B83\u5728\u9435\u677F\u4E0A\u6D41\u6210\u4E86\u4E00\u689D\u6CB3","\u7528\u6E6F\u5319\u5403\u4E5F\u53EF\u4EE5","\u9AD8\u6E6F\u5473\u5F88\u8DB3\uFF0C\u5F62\u72C0\u5F88\u81EA\u7531"]},{id:"brick",t:"\u5927\u962A\u71D2\u78DA",e:"\u{1F9F1}",h:"\u9EB5\u7C89\u653E\u8D85\u591A\uFF0C\u9AD8\u6E6F\u537B\u5F88\u5C11",c:i=>i.ratio<.5,say:["\u53EF\u4EE5\u62FF\u4F86\u84CB\u623F\u5B50","\u5BC6\u5EA6\u5F88\u9AD8\uFF0C\u4E00\u53E3\u9802\u4E09\u53E3","\u54AC\u4E0B\u53BB\u7684\u6642\u5019\u7259\u9F52\u5728\u601D\u8003\u4EBA\u751F"]},{id:"fridge",t:"\u51B0\u7BB1\u6E05\u7A7A\u71D2",e:"\u{1F9CA}",h:"\u628A\u6599\u53F0\u4E0A\u7684\u6599\u5168\u90E8\u90FD\u52A0\u9032\u53BB",c:i=>i.kinds>=9,say:["\u6BCF\u4E00\u53E3\u90FD\u662F\u4E0D\u540C\u7684\u9A5A\u559C","\u51B0\u7BB1\u8AAA\u8B1D\u8B1D\u4F60","\u9019\u4E0D\u662F\u5927\u962A\u71D2\uFF0C\u9019\u662F\u4E00\u5834\u6D3E\u5C0D"]},{id:"tsunami",t:"\u91AC\u6C41\u6D77\u562F",e:"\u{1F30A}",h:"\u91AC\u6C41\u5237\u5230\u770B\u4E0D\u898B\u9EB5\u7CCA",c:i=>i.sauceCov>.93,say:["\u91AC\u6C41\u591A\u5230\u53EF\u4EE5\u6E38\u6CF3","\u4E0B\u9762\u6709\u5927\u962A\u71D2\u55CE\uFF1F\u6211\u76F8\u4FE1\u6709","\u5FA1\u597D\u71D2\u91AC\u7684\u516C\u53F8\u6703\u60F3\u8ACB\u4F60\u4EE3\u8A00"]},{id:"snow",t:"\u7F8E\u4E43\u6ECB\u96EA\u539F",e:"\u26C4",h:"\u7F8E\u4E43\u6ECB\u64E0\u5230\u6EFF\u51FA\u4F86",c:i=>i.mayoCov>.45,say:["\u4E00\u7247\u767D\u832B\u832B\uFF0C\u597D\u4E7E\u6DE8","\u7F8E\u4E43\u6ECB\u661F\u4EBA\u6703\u5F88\u559C\u6B61","\u9019\u662F\u51AC\u5929\u9650\u5B9A\u53E3\u5473"]},{id:"naked",t:"\u7D20\u984F\u5927\u962A\u71D2",e:"\u{1F636}",h:"\u4EC0\u9EBC\u91AC\u90FD\u4E0D\u5237\u6703\u600E\u6A23\uFF1F",c:i=>i.sauceCov<.04&&i.mayoCov<.02,say:["\u7D20\u984F\u4E5F\u5F88\u6709\u81EA\u4FE1","\u539F\u5473\u6D3E\u7684\u52DD\u5229","\u5B83\u5728\u7B49\u4F60\u6C7A\u5B9A\u8981\u4E0D\u8981\u6DCB\u91AC"]},{id:"meadow",t:"\u6D77\u82D4\u8349\u539F",e:"\u{1F33F}",h:"\u6D77\u82D4\u7C89\u6492\u597D\u6492\u6EFF",c:i=>i.nori>.6,say:["\u7DA0\u5F97\u50CF\u6625\u5929\u7684\u6CB3\u5824","\u5403\u5B8C\u8A18\u5F97\u7167\u93E1\u5B50\u770B\u7259\u9F52","\u6D77\u82D4\u7C89\u7684\u9999\u6C23\u5148\u5230\u4E86"]},{id:"dance",t:"\u67F4\u9B5A\u4E4B\u821E",e:"\u{1F483}",h:"\u67F4\u9B5A\u7247\u591A\u5230\u53EF\u4EE5\u958B\u821E\u6703",c:i=>i.kat>=90,say:["\u67F4\u9B5A\u7247\u5728\u71B1\u6C23\u4E0A\u8DF3\u5F97\u597D\u958B\u5FC3","\u5B83\u5011\u5728\u8DF3\u821E\uFF0C\u4F60\u5728\u6D41\u53E3\u6C34","\u9019\u4EFD\u7684\u67F4\u9B5A\u7247\u6BD4\u9EB5\u7CCA\u9084\u591A"]},{id:"kimchi",t:"\u8C5A\u6CE1\u83DC\u71D2",e:"\u{1F336}\uFE0F",h:"\u8C6C\u4E94\u82B1\u52A0\u4E0A\u67D0\u7A2E\u97D3\u570B\u7684\u597D\u670B\u53CB",c:i=>i.pork>0&&i.mix.kim,say:["\u9178\u8FA3\u914D\u8C6C\u6CB9\uFF0C\u5B8C\u7F8E\u7684\u5A5A\u59FB","\u5927\u962A\u548C\u9996\u723E\u63E1\u624B\u4E86","\u914D\u4E00\u676F\u51B0\u5564\u9152\u525B\u525B\u597D"]},{id:"mochichz",t:"\u9EBB\u7CEC\u8D77\u53F8\u71D2",e:"\u{1F9C0}",h:"\u8EDF\u8EDF\u7684\u52A0\u4E0A\u6703\u727D\u7D72\u7684",c:i=>i.mix.mochi&&i.mix.chz,say:["\u54AC\u4E0B\u53BB\u62C9\u51FA\u4E00\u689D\u9577\u9577\u7684\u7D72","Q \u5F48\u53C8\u727D\u7D72\uFF0C\u7F6A\u60E1\u611F\u6EFF\u5206","\u9019\u662F\u95DC\u897F\u4EBA\u7684\u5FC3\u982D\u597D"]},{id:"mentai",t:"\u660E\u592A\u5B50\u8D77\u53F8\u71D2",e:"\u{1F41F}",h:"\u9E79\u9E79\u7684\u9B5A\u5375\u914D\u4E0A\u8D77\u53F8",c:i=>i.mix.mnt&&i.mix.chz,say:["\u9E79\u9999\u8DDF\u5976\u9999\u6253\u6210\u4E00\u7247","\u535A\u591A\u548C\u5927\u962A\u7684\u53CB\u60C5","\u660E\u592A\u5B50\u5728\u8D77\u53F8\u88E1\u6E38\u6CF3"]},{id:"sea",t:"\u6D77\u9BAE\u8C6A\u83EF\u71D2",e:"\u{1F990}",h:"\u628A\u6D77\u88E1\u7684\u670B\u53CB\u90FD\u8ACB\u4F86\uFF08\u81F3\u5C11\u5169\u7A2E\uFF09",c:i=>(i.mix.ebi?1:0)+(i.mix.ika?1:0)+(i.mix.tako?1:0)>=2,say:["\u4E00\u53E3\u5403\u5230\u6574\u7247\u6D77","\u8766\u5B50\u548C\u9B77\u9B5A\u5728\u88E1\u9762\u958B\u540C\u5B78\u6703","\u6F01\u592B\u770B\u4E86\u6703\u9EDE\u982D"]},{id:"meat",t:"\u8C6C\u4E94\u82B1\u6EFF\u8F09",e:"\u{1F437}",h:"\u8C6C\u4E94\u82B1\u92EA\u5230\u770B\u4E0D\u898B\u9EB5\u7CCA",c:i=>i.pork>=6,say:["\u9019\u662F\u8089\uFF0C\u9806\u4FBF\u6709\u4E00\u9EDE\u5927\u962A\u71D2","\u8C6C\u6CB9\u9999\u98C4\u5230\u9580\u5916\u4E86","\u4ECA\u5929\u5C31\u653E\u7E31\u4E00\u4E0B\u5427"]},{id:"cabbage",t:"\u6E05\u723D\u9AD8\u9E97\u83DC\u71D2",e:"\u{1F96C}",h:"\u53EA\u52A0\u9AD8\u9E97\u83DC\u3001\u4E0D\u52A0\u8089",c:i=>i.kinds===1&&i.mix.cab&&i.pork===0,say:["\u6A38\u7D20\u4F46\u5F88\u5BE6\u5728","\u9AD8\u9E97\u83DC\u7684\u751C\u5473\u5168\u90FD\u51FA\u4F86\u4E86","\u5065\u5EB7\u5230\u53EF\u4EE5\u62FF\u53BB\u7D66\u5ABD\u5ABD\u770B"]},{id:"mini",t:"\u8FF7\u4F60\u5927\u962A\u71D2",e:"\u{1F90F}",h:"\u9EB5\u7C89\u53EA\u653E\u4E00\u9EDE\u9EDE",c:i=>i.area<1.2,say:["\u4E00\u53E3\u5C31\u5403\u5B8C\u4E86","\u53EF\u611B\u5230\u6368\u4E0D\u5F97\u5403","\u9019\u662F\u7D66\u5009\u9F20\u7684\u5927\u962A\u71D2\u55CE"]},{id:"giant",t:"\u5DE8\u7121\u9738\u5927\u962A\u71D2",e:"\u{1F5FB}",h:"\u505A\u4E00\u4EFD\u9435\u677F\u5FEB\u653E\u4E0D\u4E0B\u7684",c:i=>i.area>3,say:["\u56DB\u500B\u4EBA\u4E00\u8D77\u5403\u90FD\u5403\u4E0D\u5B8C","\u9435\u677F\u8AAA\u5B83\u6709\u9EDE\u64E0","\u9019\u4EFD\u53EF\u4EE5\u5403\u5230\u660E\u5929"]},{id:"cloud",t:"\u84EC\u9B06\u96F2\u6735\u71D2",e:"\u2601\uFE0F",h:"\u84CB\u4E0A\u934B\u84CB\u60B6\u4E00\u4E0B",c:i=>i.lid>3&&i.score>=65,say:["\u8EDF\u7DBF\u7DBF\u7684\uFF0C\u50CF\u5728\u5403\u96F2","\u934B\u84CB\u60B6\u51FA\u4F86\u7684\u84EC\u9B06\u611F","\u7528\u7B77\u5B50\u58D3\u4E0B\u53BB\u6703\u5F48\u56DE\u4F86"]},{id:"moon",t:"\u6EFF\u6708\u5927\u962A\u71D2",e:"\u{1F315}",h:"\u5713\u5230\u50CF\u6EFF\u6708\uFF0C\u800C\u4E14\u714E\u5F97\u525B\u525B\u597D",c:i=>i.round>=.93&&i.flip==="ok"&&i.score>=85,say:["\u5713\u5F97\u50CF\u4E2D\u79CB\u7BC0\u7684\u6708\u4EAE","\u8001\u95C6\u8AAA\u4F60\u53EF\u4EE5\u4F86\u6253\u5DE5\u4E86","\u9019\u4E00\u4EFD\u53EF\u4EE5\u62CD\u7167\u653E\u83DC\u55AE"]},{id:"classic",t:"\u7D93\u5178\u5927\u962A\u71D2",e:"\u{1F95E}",h:"\u597D\u597D\u505A\u4E00\u4EFD\u6B63\u7D71\u7684",c:i=>i.score>=60,say:["\u5C31\u662F\u9019\u500B\u5473\u9053\uFF01","\u5916\u9165\u5167\u8EDF\uFF0C\u91AC\u9999\u56DB\u6EA2","\u5927\u962A\u7684\u963F\u59E8\u770B\u4E86\u6703\u8AAA\u300C\u4E0D\u932F\u5594\u300D"]},{id:"free",t:"\u81EA\u7531\u5927\u962A\u71D2",e:"\u{1F3A8}",h:"\u505A\u4EC0\u9EBC\u90FD\u53EF\u4EE5",c:()=>!0,say:["\u9019\u662F\u4E00\u4EFD\u5F88\u6709\u500B\u6027\u7684\u5927\u962A\u71D2","\u6BCF\u4E00\u53E3\u90FD\u662F\u4F60\u7684\u98A8\u683C","\u96D6\u7136\u6709\u9EDE\u602A\uFF0C\u4F46\u662F\u5F88\u597D\u5403"]}],nT=Object.fromEntries(mr.map(i=>[i.id,i]));var lf={};gg(lf,{bottle:()=>_l,brush:()=>nf,chopsticks:()=>tf,egg:()=>Xh,eggBasket:()=>ef,flourBox:()=>Qd,katBag:()=>rf,katGeo:()=>Yd,lid:()=>Zd,lumpy:()=>xi,mesh:()=>Je,mixBowl:()=>Jd,pieceGeo:()=>qd,pieceMat:()=>jd,pitcher:()=>Kd,plate:()=>af,porkMap:()=>of,rnd:()=>gl,rr:()=>gr,scoop:()=>d0,shaker:()=>sf,smallBowl:()=>Wh,spatula:()=>Vh,std:()=>Tt,steel:()=>$d,tex:()=>Ca,woodM:()=>xl});var h0=11,gl=()=>(h0=h0*16807%2147483647)/2147483647,gr=(i,e)=>i+(e-i)*gl(),Tt=(i,e)=>new cr(Object.assign({color:i,roughness:.55,metalness:0},e||{}));function Je(i,e,t=!0,n=!0){let s=new xn(i,e);return s.castShadow=t,s.receiveShadow=n,s}function Ca(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ds(s);return r.colorSpace=mn,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Is,r.repeat.set(n[0],n[1])),r}function xi(i,e,t){let n=i.attributes.position,s=new A;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let a=s.clone().normalize();s.multiplyScalar(1+e*(Math.sin(a.x*3.1+t)*Math.sin(a.y*2.7+t*2)+.5*Math.sin(a.z*5.3+t*3))),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function Kn(i,e){let t=i.attributes.position,n=new Float32Array(t.count*3),s=new qe,r=new A;for(let a=0;a<t.count;a++){r.fromBufferAttribute(t,a);let o=typeof e=="function"?e(r,a):e;s.set(o),n[a*3]=s.r,n[a*3+1]=s.g,n[a*3+2]=s.b}return i.setAttribute("color",new on(n,3)),i}function Qn(i){i=i.index?i.toNonIndexed():i;for(let e of Object.keys(i.attributes))e!=="position"&&e!=="normal"&&e!=="color"&&i.deleteAttribute(e);return i}function u0(i){let e=i.map(Qn),t=e.reduce((s,r)=>s+r.attributes.position.count,0),n=new jt;for(let s of["position","normal","color"]){let r=new Float32Array(t*3),a=0;for(let o of e){let l=o.attributes[s];l?r.set(l.array,a):r.fill(1,a,a+o.attributes.position.count*3),a+=o.attributes.position.count*3}n.setAttribute(s,new on(r,3))}return n}function qd(i){switch(i){case"cab":{let e=new Gt(.12,.007,.018,6,1,1),t=e.attributes.position;for(let n=0;n<t.count;n++)t.setY(n,t.getY(n)+.012*Math.sin(t.getX(n)*30));return e.computeVertexNormals(),Kn(Qn(e),"#e4efc0")}case"ten":return Kn(Qn(xi(new $o(.02,0),.25,2).scale(1,.65,1.1)),"#e8bf72");case"gin":return Kn(Qn(new Gt(.075,.006,.011)),"#d9324a");case"oni":return Kn(Qn(new Ti(.014,.0055,4,9).rotateX(Math.PI/2)),e=>Math.abs(e.x)>.012?"#3f8f2c":"#6fb34a");case"ebi":{let e=[];for(let n=0;n<7;n++){let s=-.3+n*.6,r=.07,a=xi(new _n(.034-n*.003,8,5),.08,n).scale(1.15,.78,1).translate(Math.cos(s)*r,0,Math.sin(s)*r);e.push(Kn(Qn(a),o=>o.y>.008?n%2?"#f6b59a":"#f08a62":"#fbe3d6"))}let t=-.3+7*.6;for(let n of[-1,1])e.push(Kn(Qn(new or(.02,.065,3,1).rotateZ(Math.PI/2).rotateY(n*.5).scale(1,.35,1).translate(Math.cos(t)*.07+.01,0,Math.sin(t)*.07+n*.012)),"#e0543a"));return u0(e)}case"ika":return Kn(Qn(xi(new Ti(.056,.018,6,16),.06,1).rotateX(Math.PI/2).scale(1,.75,1)),e=>e.y>.008?"#e3c8d2":"#f6efe8");case"tako":return Kn(Qn(xi(new Oo(.034,1),.18,3).scale(1.1,.8,1)),e=>e.y>.004?"#8e2f3a":e.y>-.008?"#c56a6a":"#f2e7de");case"corn":return Kn(Qn(xi(new _n(.019,6,5),.1,4).scale(1,.8,1.15)),"#f2c230");case"chz":return Kn(Qn(xi(new da(.011,.07,2,6),.14,2).rotateZ(Math.PI/2).scale(1,.55,1.3)),"#f5d061");case"mochi":return Kn(Qn(xi(new Gt(.065,.045,.065,3,3,3),.12,2)),"#f6f1e6");case"kim":{let e=new Zn(.1,.07,6,4),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,.012*Math.sin(t.getX(s)*40+t.getY(s)*20));e.rotateX(-Math.PI/2),e.computeVertexNormals();let n=e.clone().scale(1,-1,1);return n.index&&n.index.array.reverse(),Kn(u0([e,n]),s=>s.x<-.025?"#ead9a8":"#c8432b")}case"mnt":return Kn(Qn(xi(new da(.02,.05,3,8),.1,5).rotateZ(Math.PI/2).scale(1,.7,1)),(e,t)=>t%7===0?"#f7b2b8":"#e2576a")}}function jd(){return Tt(16777215,{vertexColors:!0,roughness:.42})}function Yd(){let i=new Zn(.09,.06,7,4),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t);e.setZ(t,.006*Math.sin(n*70)+.022*(s/.03)**2+.01*(n/.045)**2)}return i.rotateX(-Math.PI/2),i.computeVertexNormals(),Kn(Qn(i),(t,n)=>["#ecd0b4","#dcb08e","#f3dcc6","#c9946e","#e6bfa0"][n%5])}var xr=.008,$d=()=>Tt(14078667,{metalness:.9,roughness:.25,envMapIntensity:2}),ub=Ca(256,64,(i,e,t)=>{i.fillStyle="#7a4a26",i.fillRect(0,0,e,t);for(let n=0;n<40;n++){i.strokeStyle=`rgba(40,20,8,${gr(.15,.4)})`,i.lineWidth=gr(1,2.5),i.beginPath();let s=gl()*t;i.moveTo(0,s),i.lineTo(e,s+gr(-4,4)),i.stroke()}}),xl=()=>Tt(16777215,{map:ub,roughness:.5});function Vh(){let i=new wt,e=$d(),t=new ma;t.moveTo(-.2,0),t.lineTo(.2,0),t.lineTo(.2,.26),t.quadraticCurveTo(.2,.3,.16,.3),t.lineTo(.05,.3),t.lineTo(.035,.36),t.lineTo(-.035,.36),t.lineTo(-.05,.3),t.lineTo(-.16,.3),t.quadraticCurveTo(-.2,.3,-.2,.26),t.closePath();let n=Je(new Yo(t,{depth:.008,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),e);n.rotation.x=-Math.PI/2,i.add(n),i.add(Je(new Zo(new pa([new A(0,.01,-.36),new A(0,.05,-.46),new A(0,.13,-.56)]),12,.012,6),e));let s=Je(new an(.032,.036,.42,14),xl());s.position.set(0,.245,-.76),s.rotation.x=-1.05,i.add(s);let r=Je(new an(.037,.037,.03,14),e);return r.position.set(0,.13,-.56),r.rotation.x=-1.05,i.add(r),i.scale.setScalar(1.55),i}function Zd(){let i=new wt,e=Tt(14473424,{metalness:.92,roughness:.18,envMapIntensity:2.2,side:Jt}),t=[];for(let a=0;a<=16;a++){let o=a/16;t.push(new ie(1.3*Math.sin(o*Math.PI/2)+1e-4,.42*Math.cos(o*Math.PI/2)))}i.add(Je(new ci(t,48),e));let n=Je(new Ti(1.3,.018,8,48),e);n.rotation.x=Math.PI/2,i.add(n);let s=Je(new an(.07,.09,.08,16),Tt(2759184,{roughness:.4}));s.position.y=.46,i.add(s);let r=Je(new _n(.1,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1),Tt(2759184,{roughness:.35}));return r.position.y=.5,i.add(r),i}function Jd(){let i=new wt,e=Tt(13617858,{metalness:.88,roughness:.22,envMapIntensity:2,side:Jt}),t=[new ie(.001,0)];for(let s=0;s<=16;s++){let r=s/16;t.push(new ie(.2+.32*Math.sin(r*Math.PI/2),.36*(1-Math.cos(r*Math.PI/2))))}i.add(Je(new ci(t,48).translate(0,xr,0),e));let n=Je(new Ti(.52,.014,8,48),e);return n.rotation.x=Math.PI/2,n.position.y=.36+xr,i.add(n),i}var db=[["#2d4766","#e9e2d4","#f2ede2"],["#e6dcc6","#efe8da","#8a5a34"],["#6e3f24","#e7dccb","#3a2214"],["#e6dcc6","#efe8da","#2d4766"]];function Wh(i,e=.24){let t=db[i%4],n=new wt,s=[];for(let o=0;o<=6;o++){let l=o/6;s.push(new ie(e*(.56+.44*Math.sin(l*Math.PI/2)),e*.66*l))}let r=s.slice().reverse().map(o=>new ie(o.x-.014,Math.max(e*.1,o.y)));r.push(new ie(.001,e*.1)),s.unshift(new ie(.001,0)),n.add(Je(new ci(s,24).translate(0,xr,0),Tt(t[0],{roughness:.25})),Je(new ci(r,24).translate(0,xr,0),Tt(t[1],{roughness:.3,side:Jt})));let a=Je(new Ti(e,.009,4,24),Tt(t[2],{roughness:.3}));return a.rotation.x=Math.PI/2,a.position.y=e*.66+xr,n.add(a),n}function Kd(){let i=new wt,e=Tt(5929610,{roughness:.28}),t=[[.001,0],[.16,0],[.19,.05],[.2,.18],[.17,.3],[.13,.36],[.135,.4],[.12,.4],[.11,.36]].map(a=>new ie(a[0],a[1]));i.add(Je(new ci(t,32).translate(0,xr,0),e));let n=Je(new or(.045,.14,12,1,!0).rotateZ(-Math.PI/2-.5),e);n.position.set(.16,.37,0),i.add(n);let s=Je(new Ti(.09,.02,8,16,Math.PI*1.2),e);s.position.set(-.2,.2,0),s.rotation.z=Math.PI/2+.6,i.add(s);let r=Je(new os(.12,24).rotateX(-Math.PI/2),Tt(13213786,{roughness:.08,transparent:!0,opacity:.9}),!1);return r.position.y=.35,i.add(r),i.userData.spout=new A(.23,.39,0),i}function Qd(){let i=new wt,e=xl(),t=.62,n=.46,s=.22,r=.03;for(let[h,u,f,d]of[[0,n/2,t,r],[0,-n/2,t,r],[t/2,0,r,n],[-t/2,0,r,n]]){let g=Je(new Gt(f,s,d),e);g.position.set(h,s/2,u),i.add(g)}let a=new Zn(t-.05,n-.05,20,14),o=a.attributes.position;for(let h=0;h<o.count;h++)o.setZ(h,.025*Math.sin(o.getX(h)*13)*Math.cos(o.getY(h)*11)+.03*(1-(o.getX(h)/.3)**2));a.rotateX(-Math.PI/2),a.computeVertexNormals();let l=Je(a,Tt(16183784,{roughness:.95}));l.position.y=s-.05,i.add(l);let c=d0();return c.position.set(.05,s-.01,.02),c.rotation.set(.1,.4,0),i.add(c),i.userData.scoop=c,i}function d0(){let i=new wt,e=$d(),t=Je(new _n(.075,18,10,0,Math.PI*2,Math.PI/2,Math.PI/2),Tt(14078667,{metalness:.9,roughness:.25,envMapIntensity:2,side:Jt}));t.position.y=.07,i.add(t);let n=Je(new os(.07,18).rotateX(-Math.PI/2),Tt(16183784,{roughness:.95}),!1);n.position.y=.065,i.add(n),i.userData.fill=n;let s=Je(new Gt(.03,.012,.3),e);return s.position.set(0,.075,-.2),i.add(s),i}function Xh(){return Je(new _n(.06,16,12).scale(1,1.3,1),Tt(15785152,{roughness:.6}))}function ef(){let i=new wt,e=Ca(128,64,(n,s,r)=>{n.fillStyle="#a8763e",n.fillRect(0,0,s,r),n.strokeStyle="#6a4220",n.lineWidth=3;for(let a=0;a<16;a++)n.beginPath(),n.moveTo(a*8,0),n.lineTo(a*8+8,r),n.stroke(),n.beginPath(),n.moveTo(a*8+8,0),n.lineTo(a*8,r),n.stroke()},[4,1]),t=[new ie(.001,0)];for(let n=0;n<=8;n++){let s=n/8;t.push(new ie(.16+.1*s,.12*s))}return i.add(Je(new ci(t,24).translate(0,xr,0),Tt(16777215,{map:e,side:Jt,roughness:.8}))),i}function tf(){let i=new wt;for(let e of[-1,1]){let t=Je(new an(.006,.013,.9,8),xl());t.position.set(e*.02,.45,0),t.rotation.z=e*.03,i.add(t)}return i}function nf(){let i=new wt,e=Je(new Gt(.05,.02,.4),xl());e.position.set(0,.2,-.22),e.rotation.x=.6,i.add(e);let t=Je(new Gt(.16,.08,.04),Tt(6965802,{roughness:.9}));t.position.set(0,.04,0),i.add(t);let n=Je(new Gt(.17,.04,.05),Tt(11569722,{metalness:.8,roughness:.3}));return n.position.set(0,.09,-.02),i.add(n),i}function _l(i){let e=new wt;if(i==="sauce"){let t=[[.001,0],[.11,0],[.12,.02],[.12,.3],[.08,.38],[.04,.42],[.04,.48],[.001,.48]].map(r=>new ie(r[0],r[1]));e.add(Je(new ci(t,24),Tt(2757130,{roughness:.15})));let n=Je(new an(.123,.123,.16,24,1,!0),Tt(16777215,{map:Gh("#f3e3c8","#b3261e","\u30BD\u30FC\u30B9"),roughness:.6}));n.position.y=.16,e.add(n);let s=Je(new an(.045,.045,.05,16),Tt(11740702,{roughness:.4}));s.position.y=.5,e.add(s)}else{let t=i==="hot"?15764026:16249052,n=[[.001,0],[.09,0],[.1,.03],[.1,.32],[.06,.4],[.03,.43],[.001,.43]].map(a=>new ie(a[0],a[1]));e.add(Je(new ci(n,24),Tt(t,{roughness:.3,transparent:!0,opacity:.96})));let s=Je(new an(.103,.103,.13,24,1,!0),Tt(16777215,{map:Gh(i==="hot"?"#c0281c":"#e0322a","#fff6e0",i==="hot"?"\u8F9B\u30DE\u30E8":"\u30DE\u30E8"),roughness:.5}));s.position.y=.17,e.add(s);let r=Je(new or(.035,.12,12),Tt(i==="hot"?8002064:14692906,{roughness:.4}));r.position.y=.48,e.add(r)}return e}function Gh(i,e,t){return Ca(256,96,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),n.fillStyle=e,n.font='bold 44px "Noto Sans CJK JP","Noto Sans JP",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,s/4,r/2),n.fillText(t,s*3/4,r/2)})}function sf(){let i=new wt;i.add(Je(new an(.08,.08,.26,20).translate(0,.13,0),Tt(16777215,{map:Gh("#2f6a2a","#f3e3c8","\u9752\u306E\u308A"),roughness:.5})));let e=Je(new an(.083,.083,.04,20),Tt(13683908,{metalness:.8,roughness:.3}));return e.position.y=.28,i.add(e),i}function rf(){let i=new wt,e=new Gt(.3,.34,.1,4,4,2),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getY(n);t.setZ(n,t.getZ(n)*(1-.5*Math.max(0,s/.17)))}return e.computeVertexNormals(),e.translate(0,.17,0),i.add(Je(e,Tt(16777215,{map:Gh("#f0e2c4","#8a3a1e","\u304B\u3064\u304A"),roughness:.4}))),i}function af(){let i=[];for(let o=0;o<=12;o++){let l=o/12;i.push(new ie(.001+1.35*l,l<.75?.02:.02+.09*((l-.75)/.25)**2))}let e=Ca(512,512,(o,l,c)=>{o.fillStyle="#efe6d4",o.fillRect(0,0,l,c),o.strokeStyle="#2d4766",o.lineWidth=10,o.beginPath(),o.arc(l/2,c/2,l*.47,0,7),o.stroke(),o.lineWidth=3,o.beginPath(),o.arc(l/2,c/2,l*.43,0,7),o.stroke();for(let h=0;h<24;h++){let u=h/24*Math.PI*2;o.fillStyle="#2d4766",o.beginPath(),o.arc(l/2+Math.cos(u)*l*.45,c/2+Math.sin(u)*c*.45,5,0,7),o.fill()}}),t=new ci(i,48),n=t.attributes.uv,s=t.attributes.position;for(let o=0;o<s.count;o++)n.setXY(o,.5+s.getX(o)/2.8,.5+s.getZ(o)/2.8);let r=new wt;r.add(Je(t,Tt(16777215,{map:e,roughness:.25,side:Jt})));let a=Je(new Ti(1.35,.02,8,48),Tt(2967398,{roughness:.3}));return a.rotation.x=Math.PI/2,a.position.y=.11,r.add(a),r}var of=Ca(512,128,(i,e,t)=>{let n=[["#f2e1d2",12],["#cf6765",24],["#ecd6c4",8],["#bb4f50",28],["#efdccb",10],["#d0706e",22],["#f2e1d2",24]],s=0;for(let[r,a]of n)i.fillStyle=r,i.fillRect(0,s,e,a),s+=a;for(let r=0;r<260;r++)i.fillStyle=`rgba(255,255,255,${gr(.05,.18)})`,i.fillRect(gl()*e,gl()*t,gr(6,30),gr(1,3))});var Bs=(()=>{let e=new URLSearchParams(location.search).get("lang");if(!e)try{e=localStorage.getItem("izakaya-lang")}catch{}return["zh-Hans","en","ja","ko","id"].includes(e)?e:"zh-Hant"})();function O(i,...e){let t=Bs!=="zh-Hant"&&fb[i],n=t?t[Bs]:i;return e.length?n.replace(/\{(\d)\}/g,(s,r)=>e[r]):n}var fb={\u8ABF\u9EB5\u7CCA:{"zh-Hans":"\u8C03\u9762\u7CCA",en:"Mix batter",ja:"\u751F\u5730\u3092\u4F5C\u308B",ko:"\uBC18\uC8FD \uB9CC\uB4E4\uAE30",id:"Aduk adonan"},\u52A0\u6599:{"zh-Hans":"\u52A0\u6599",en:"Fillings",ja:"\u5177\u3092\u5165\u308C\u308B",ko:"\uC7AC\uB8CC \uB123\uAE30",id:"Isian"},\u5012\u4E0A\u9435\u677F:{"zh-Hans":"\u5012\u4E0A\u94C1\u677F",en:"Pour",ja:"\u9244\u677F\u3078\u6D41\u3059",ko:"\uCCA0\uD310\uC5D0 \uBD93\uAE30",id:"Tuang"},\u714E:{"zh-Hans":"\u714E",en:"Grill",ja:"\u713C\u304F",ko:"\uAD7D\uAE30",id:"Panggang"},\u7FFB\u9762:{"zh-Hans":"\u7FFB\u9762",en:"Flip",ja:"\u8FD4\u3059",ko:"\uB4A4\uC9D1\uAE30",id:"Balik"},\u5237\u91AC:{"zh-Hans":"\u5237\u9171",en:"Sauce",ja:"\u30BD\u30FC\u30B9",ko:"\uC18C\uC2A4",id:"Saus"},\u6492\u6599:{"zh-Hans":"\u6492\u6599",en:"Toppings",ja:"\u4ED5\u4E0A\u3052",ko:"\uD1A0\uD551",id:"Taburan"},\u5B8C\u6210:{"zh-Hans":"\u5B8C\u6210",en:"Done",ja:"\u5B8C\u6210",ko:"\uC644\uC131",id:"Selesai"},\u97F3\u6548:{"zh-Hans":"\u97F3\u6548",en:"Sound",ja:"\u52B9\u679C\u97F3",ko:"\uD6A8\uACFC\uC74C",id:"Suara"},\u66AB\u505C:{"zh-Hans":"\u6682\u505C",en:"Pause",ja:"\u4E00\u6642\u505C\u6B62",ko:"\uC77C\uC2DC\uC815\uC9C0",id:"Jeda"},\u7A20\u5EA6:{"zh-Hans":"\u7A20\u5EA6",en:"Thickness",ja:"\u3068\u308D\u307F",ko:"\uB18D\uB3C4",id:"Kekentalan"},\u652A\u62CC:{"zh-Hans":"\u6405\u62CC",en:"Mixing",ja:"\u6DF7\u305C\u5177\u5408",ko:"\uC11E\uAE30",id:"Adukan"},\u9084\u6C92\u6709\u9EB5\u7C89:{"zh-Hans":"\u8FD8\u6CA1\u6709\u9762\u7C89",en:"No flour yet",ja:"\u7C89\u304C\u307E\u3060",ko:"\uBC00\uAC00\uB8E8 \uC5C6\uC74C",id:"Belum ada tepung"},\u592A\u7A20:{"zh-Hans":"\u592A\u7A20",en:"Too thick",ja:"\u56FA\u3059\u304E",ko:"\uB108\uBB34 \uB418\uC9C1",id:"Terlalu kental"},\u504F\u7A20:{"zh-Hans":"\u504F\u7A20",en:"A bit thick",ja:"\u5C11\u3057\u56FA\u3044",ko:"\uC57D\uAC04 \uB418\uC9C1",id:"Agak kental"},\u525B\u597D:{"zh-Hans":"\u521A\u597D",en:"Just right",ja:"\u3061\u3087\u3046\u3069\u3044\u3044",ko:"\uB531 \uC88B\uC74C",id:"Pas"},\u504F\u7A00:{"zh-Hans":"\u504F\u7A00",en:"A bit runny",ja:"\u5C11\u3057\u3086\u308B\u3044",ko:"\uC57D\uAC04 \uBB3D\uC74C",id:"Agak encer"},\u592A\u7A00:{"zh-Hans":"\u592A\u7A00",en:"Too runny",ja:"\u3086\u308B\u3059\u304E",ko:"\uB108\uBB34 \uBB3D\uC74C",id:"Terlalu encer"},\u652A\u904E\u982D\u4E86:{"zh-Hans":"\u6405\u8FC7\u5934\u4E86",en:"Overmixed",ja:"\u6DF7\u305C\u3059\u304E",ko:"\uB108\uBB34 \uC800\uC74C",id:"Kebanyakan diaduk"},\u6ED1\u9806:{"zh-Hans":"\u6ED1\u987A",en:"Smooth",ja:"\u306A\u3081\u3089\u304B",ko:"\uB9E4\uB048\uD568",id:"Halus"},\u9084\u6709\u7C89\u584A:{"zh-Hans":"\u8FD8\u6709\u7C89\u5757",en:"Still lumpy",ja:"\u30C0\u30DE\u304C\u3042\u308B",ko:"\uB369\uC5B4\uB9AC \uC788\uC74C",id:"Masih bergumpal"},\u9084\u6C92\u652A:{"zh-Hans":"\u8FD8\u6CA1\u6405",en:"Not mixed",ja:"\u307E\u3060\u6DF7\u305C\u3066\u306A\u3044",ko:"\uC544\uC9C1 \uC548 \uC11E\uC74C",id:"Belum diaduk"},"\u2460 \u9EDE\u9EB5\u7C89\u76D2\uFF0C\u8200\u5E7E\u5319\u9EB5\u7C89\u9032\u7897\uFF08\u8200\u8D8A\u591A\uFF0C\u5927\u962A\u71D2\u8D8A\u5927\uFF09":{"zh-Hans":"\u2460 \u70B9\u9762\u7C89\u76D2\uFF0C\u8200\u51E0\u5319\u9762\u7C89\u8FDB\u7897\uFF08\u8200\u8D8A\u591A\uFF0C\u5927\u962A\u70E7\u8D8A\u5927\uFF09",en:"\u2460 Tap the flour box to scoop flour (more flour, bigger pancake)",ja:"\u2460 \u7C89\u306E\u7BB1\u3092\u30BF\u30C3\u30D7\u3057\u3066\u7C89\u3092\u3059\u304F\u3046\uFF08\u591A\u3044\u307B\u3069\u5927\u304D\u304F\u306A\u308B\uFF09",ko:"\u2460 \uBC00\uAC00\uB8E8 \uD1B5\uC744 \uB20C\uB7EC \uADF8\uB987\uC5D0 \uD37C \uB2F4\uAE30 (\uB9CE\uC744\uC218\uB85D \uCEE4\uC838\uC694)",id:"\u2460 Ketuk kotak tepung untuk menyendok (makin banyak, makin besar)"},"\u2461 \u628A\u9AD8\u6E6F\u58FA\u62D6\u5230\u7897\u4E0A\u9762\u5012\u9AD8\u6E6F":{"zh-Hans":"\u2461 \u628A\u9AD8\u6C64\u58F6\u62D6\u5230\u7897\u4E0A\u9762\u5012\u9AD8\u6C64",en:"\u2461 Drag the broth pot over the bowl to pour",ja:"\u2461 \u51FA\u6C41\u306E\u30DD\u30C3\u30C8\u3092\u30DC\u30A6\u30EB\u306E\u4E0A\u3078\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u6CE8\u3050",ko:"\u2461 \uC721\uC218 \uC8FC\uC804\uC790\uB97C \uADF8\uB987 \uC704\uB85C \uB04C\uC5B4 \uBD93\uAE30",id:"\u2461 Seret teko kaldu ke atas mangkuk untuk menuang"},"\u2462 \u9EDE\u96DE\u86CB\uFF0C\u6253\u4E00\u9846\u9032\u53BB\uFF08\u53EF\u4EE5\u4E0D\u52A0\uFF09":{"zh-Hans":"\u2462 \u70B9\u9E21\u86CB\uFF0C\u6253\u4E00\u9897\u8FDB\u53BB\uFF08\u53EF\u4EE5\u4E0D\u52A0\uFF09",en:"\u2462 Tap an egg to crack it in (optional)",ja:"\u2462 \u5375\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5272\u308A\u5165\u308C\u308B\uFF08\u5165\u308C\u306A\u304F\u3066\u3082OK\uFF09",ko:"\u2462 \uB2EC\uAC40\uC744 \uB20C\uB7EC \uAE68 \uB123\uAE30 (\uC0DD\uB7B5 \uAC00\uB2A5)",id:"\u2462 Ketuk telur untuk memecahkannya (boleh dilewati)"},"\u2463 \u624B\u6307\u5728\u7897\u88E1\u756B\u5708\u652A\u62CC":{"zh-Hans":"\u2463 \u624B\u6307\u5728\u7897\u91CC\u753B\u5708\u6405\u62CC",en:"\u2463 Draw circles in the bowl to mix",ja:"\u2463 \u30DC\u30A6\u30EB\u306E\u4E2D\u3067\u6307\u3067\u5186\u3092\u63CF\u3044\u3066\u6DF7\u305C\u308B",ko:"\u2463 \uADF8\uB987 \uC548\uC5D0\uC11C \uC190\uAC00\uB77D\uC73C\uB85C \uC6D0\uC744 \uADF8\uB824 \uC11E\uAE30",id:"\u2463 Putar jari di mangkuk untuk mengaduk"},"\u53EF\u4EE5\u7E7C\u7E8C\u8ABF\u6574\uFF0C\u597D\u4E86\u5C31\u6309\u300C\u4E0B\u4E00\u6B65\u300D":{"zh-Hans":"\u53EF\u4EE5\u7EE7\u7EED\u8C03\u6574\uFF0C\u597D\u4E86\u5C31\u6309\u300C\u4E0B\u4E00\u6B65\u300D",en:"Adjust more if you like, then tap Next",ja:"\u307E\u3060\u8ABF\u6574\u3067\u304D\u307E\u3059\u3002\u3067\u304D\u305F\u3089\u300C\u6B21\u3078\u300D",ko:"\uB354 \uC870\uC808\uD574\uB3C4 \uB3FC\uC694. \uB05D\uB098\uBA74 \u2018\uB2E4\uC74C\u2019",id:"Masih bisa diatur. Kalau sudah, ketuk Lanjut"},"\u4E0B\u4E00\u6B65\uFF1A\u52A0\u6599 \u2192":{"zh-Hans":"\u4E0B\u4E00\u6B65\uFF1A\u52A0\u6599 \u2192",en:"Next: fillings \u2192",ja:"\u6B21\u3078\uFF1A\u5177\u3092\u5165\u308C\u308B \u2192",ko:"\uB2E4\uC74C: \uC7AC\uB8CC \uB123\uAE30 \u2192",id:"Lanjut: isian \u2192"},\u9EB5\u7C89:{"zh-Hans":"\u9762\u7C89",en:"Flour",ja:"\u5C0F\u9EA6\u7C89",ko:"\uBC00\uAC00\uB8E8",id:"Tepung"},\u9AD8\u6E6F:{"zh-Hans":"\u9AD8\u6C64",en:"Broth",ja:"\u51FA\u6C41",ko:"\uC721\uC218",id:"Kaldu"},\u96DE\u86CB:{"zh-Hans":"\u9E21\u86CB",en:"Egg",ja:"\u5375",ko:"\uB2EC\uAC40",id:"Telur"},"\u9EB5\u7C89\u5DF2\u7D93\u5F88\u591A\u4E86\uFF01":{"zh-Hans":"\u9762\u7C89\u5DF2\u7ECF\u5F88\u591A\u4E86\uFF01",en:"That's plenty of flour!",ja:"\u7C89\u306F\u3082\u3046\u5341\u5206\uFF01",ko:"\uBC00\uAC00\uB8E8\uAC00 \uC774\uBBF8 \uB9CE\uC544\uC694!",id:"Tepungnya sudah banyak!"},\u5319:{"zh-Hans":"\u5319",en:"scoop",ja:"\u676F",ko:"\uC2A4\uD47C",id:"sendok"},\u86CB\u5DF2\u7D93\u5920\u4E86:{"zh-Hans":"\u86CB\u5DF2\u7ECF\u591F\u4E86",en:"Enough eggs",ja:"\u5375\u306F\u3082\u3046\u5341\u5206",ko:"\uB2EC\uAC40\uC740 \uCDA9\uBD84\uD574\uC694",id:"Telurnya sudah cukup"},"\u7897\u88E1\u9084\u662F\u7A7A\u7684\uFF0C\u5148\u8200\u9EB5\u7C89":{"zh-Hans":"\u7897\u91CC\u8FD8\u662F\u7A7A\u7684\uFF0C\u5148\u8200\u9762\u7C89",en:"The bowl is empty. Scoop flour first",ja:"\u307E\u305A\u7C89\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044",ko:"\uADF8\uB987\uC774 \uBE44\uC5C8\uC5B4\uC694. \uBC00\uAC00\uB8E8 \uBA3C\uC800",id:"Mangkuk masih kosong. Sendok tepung dulu"},"\u5FEB\u6EFF\u51FA\u4F86\u4E86\uFF01":{"zh-Hans":"\u5FEB\u6EE1\u51FA\u6765\u4E86\uFF01",en:"It's about to overflow!",ja:"\u3042\u3075\u308C\u305D\u3046\uFF01",ko:"\uB118\uCE58\uACA0\uC5B4\uC694!",id:"Hampir tumpah!"},"\u652A\u592A\u4E45\u6703\u51FA\u7B4B\uFF0C\u5C31\u4E0D\u84EC\u9B06\u4E86\u5594":{"zh-Hans":"\u6405\u592A\u4E45\u4F1A\u51FA\u7B4B\uFF0C\u5C31\u4E0D\u84EC\u677E\u4E86\u5594",en:"Mix too long and it won't be fluffy",ja:"\u6DF7\u305C\u3059\u304E\u308B\u3068\u3075\u3093\u308F\u308A\u3057\u306A\u304F\u306A\u308B\u3088",ko:"\uB108\uBB34 \uC800\uC73C\uBA74 \uD3ED\uC2E0\uD558\uC9C0 \uC54A\uC544\uC694",id:"Kalau kelamaan diaduk, jadi tidak empuk"},"\u9EDE\u4E00\u4E0B\u6216\u62D6\u6599\u53F0\u4E0A\u7684\u6599\uFF0C\u4E00\u6B21\u4E00\u628A\u52A0\u9032\u7897\u88E1\uFF08\u60F3\u6293\u5E7E\u628A\u5C31\u5E7E\u628A\uFF09\u3002\u52A0\u597D\u53EF\u4EE5\u5728\u7897\u88E1\u756B\u5708\u62CC\u4E00\u62CC":{"zh-Hans":"\u70B9\u4E00\u4E0B\u6216\u62D6\u6599\u53F0\u4E0A\u7684\u6599\uFF0C\u4E00\u6B21\u4E00\u628A\u52A0\u8FDB\u7897\u91CC\uFF08\u60F3\u6293\u51E0\u628A\u5C31\u51E0\u628A\uFF09\u3002\u52A0\u597D\u53EF\u4EE5\u5728\u7897\u91CC\u753B\u5708\u62CC\u4E00\u62CC",en:"Tap or drag a filling into the bowl, a handful each time, as many as you like. Then circle to mix",ja:"\u5177\u306F\u30BF\u30C3\u30D7\u304B\u30C9\u30E9\u30C3\u30B0\u3067\u4E00\u3064\u304B\u307F\u305A\u3064\u5165\u308A\u307E\u3059\uFF08\u4F55\u56DE\u3067\u3082OK\uFF09\u3002\u5165\u308C\u305F\u3089\u5186\u3092\u63CF\u3044\u3066\u6DF7\u305C\u3088\u3046",ko:"\uC7AC\uB8CC\uB97C \uB204\uB974\uAC70\uB098 \uB04C\uC5B4\uC11C \uD55C \uC90C\uC529 \uB123\uC5B4\uC694 (\uC6D0\uD558\uB294 \uB9CC\uD07C). \uB123\uACE0 \uB098\uC11C \uC6D0\uC744 \uADF8\uB824 \uC11E\uAE30",id:"Ketuk atau seret isian ke mangkuk, segenggam tiap kali, sesukamu. Lalu putar jari untuk mengaduk"},\u9019\u4EFD\u52A0\u4E86:{"zh-Hans":"\u8FD9\u4EFD\u52A0\u4E86",en:"In this one",ja:"\u5165\u308C\u305F\u5177",ko:"\uB123\uC740 \uC7AC\uB8CC",id:"Isinya"},\u6A23:{"zh-Hans":"\u6837",en:"type(s)",ja:"\u7A2E\u985E",ko:"\uAC00\uC9C0",id:"jenis"},"\u9084\u6C92\u52A0\u6599\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5403\u9EB5\u7CCA":{"zh-Hans":"\u8FD8\u6CA1\u52A0\u6599\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5403\u9762\u7CCA",en:"Nothing yet. Plain batter is fine too",ja:"\u307E\u3060\u4F55\u3082\u5165\u3063\u3066\u306A\u3044\uFF08\u751F\u5730\u3060\u3051\u3067\u3082OK\uFF09",ko:"\uC544\uC9C1 \uC5C6\uC74C. \uBC18\uC8FD\uB9CC\uB3C4 \uAD1C\uCC2E\uC544\uC694",id:"Belum ada isian. Polos juga boleh"},"\u4E0B\u4E00\u6B65\uFF1A\u5012\u4E0A\u9435\u677F \u2192":{"zh-Hans":"\u4E0B\u4E00\u6B65\uFF1A\u5012\u4E0A\u94C1\u677F \u2192",en:"Next: pour \u2192",ja:"\u6B21\u3078\uFF1A\u9244\u677F\u3078 \u2192",ko:"\uB2E4\uC74C: \uCCA0\uD310\uC5D0 \uBD93\uAE30 \u2192",id:"Lanjut: tuang \u2192"},"\u62D6\u8457\u7897\u5230\u9435\u677F\u4E0A\uFF0C\u9EB5\u7CCA\u6703\u843D\u5728\u624B\u6307\u4E0A\u65B9\u4E00\u9EDE\u7684\u5730\u65B9\u3002\u6574\u584A\u9435\u677F\u54EA\u88E1\u90FD\u80FD\u5012\uFF0C\u908A\u5012\u908A\u79FB\u52D5\u53EF\u4EE5\u756B\u51FA\u5F62\u72C0\uFF0C\u5206\u958B\u5012\u6703\u8B8A\u6210\u597D\u5E7E\u584A":{"zh-Hans":"\u62D6\u7740\u7897\u5230\u94C1\u677F\u4E0A\uFF0C\u9762\u7CCA\u4F1A\u843D\u5728\u624B\u6307\u4E0A\u65B9\u4E00\u70B9\u7684\u5730\u65B9\u3002\u6574\u5757\u94C1\u677F\u54EA\u91CC\u90FD\u80FD\u5012\uFF0C\u8FB9\u5012\u8FB9\u79FB\u52A8\u53EF\u4EE5\u753B\u51FA\u5F62\u72B6\uFF0C\u5206\u5F00\u5012\u4F1A\u53D8\u6210\u597D\u51E0\u5757",en:"Drag the bowl over the griddle. Batter lands just above your finger. Move while pouring to shape it; pour apart to make several",ja:"\u30DC\u30A6\u30EB\u3092\u9244\u677F\u3078\u30C9\u30E9\u30C3\u30B0\u3002\u751F\u5730\u306F\u6307\u306E\u5C11\u3057\u4E0A\u306B\u843D\u3061\u307E\u3059\u3002\u52D5\u304B\u3057\u306A\u304C\u3089\u5F62\u3092\u4F5C\u308C\u307E\u3059\u3002\u96E2\u3057\u3066\u6D41\u3059\u3068\u4F55\u679A\u304B\u306B\u306A\u308A\u307E\u3059",ko:"\uADF8\uB987\uC744 \uCCA0\uD310\uC73C\uB85C \uB04C\uC5B4\uC694. \uBC18\uC8FD\uC740 \uC190\uAC00\uB77D \uC870\uAE08 \uC704\uC5D0 \uB5A8\uC5B4\uC838\uC694. \uC6C0\uC9C1\uC774\uBA70 \uBAA8\uC591\uC744 \uB9CC\uB4E4\uACE0, \uB530\uB85C \uBD80\uC73C\uBA74 \uC5EC\uB7EC \uAC1C\uAC00 \uB3FC\uC694",id:"Seret mangkuk ke panggangan. Adonan jatuh sedikit di atas jari. Gerakkan untuk membentuk; tuang terpisah jadi beberapa"},\u7897\u88E1\u5269\u4E0B:{"zh-Hans":"\u7897\u91CC\u5269\u4E0B",en:"Left in bowl",ja:"\u6B8B\u308A",ko:"\uB0A8\uC740 \uBC18\uC8FD",id:"Sisa di mangkuk"},"\u958B\u706B\u714E\uFF01 \u2192":{"zh-Hans":"\u5F00\u706B\u714E\uFF01 \u2192",en:"Start grilling! \u2192",ja:"\u713C\u304F\uFF01 \u2192",ko:"\uAD7D\uAE30 \uC2DC\uC791! \u2192",id:"Mulai panggang! \u2192"},\u62D6\u8457\u7897\u5012\u9EB5\u7CCA:{"zh-Hans":"\u62D6\u7740\u7897\u5012\u9762\u7CCA",en:"Drag to pour",ja:"\u30C9\u30E9\u30C3\u30B0\u3067\u6D41\u3059",ko:"\uB04C\uC5B4\uC11C \uBD93\uAE30",id:"Seret untuk menuang"},"\u9EB5\u7CCA\u5012\u597D\u4E86\uFF01\u624B\u6307\u6309\u8457\u93DF\u5B50\u7684\u628A\u624B\uFF0C\u7528\u93DF\u9762\u5728\u908A\u7DE3\u63A8\u4E00\u63A8\u3001\u4FEE\u5713\u4E00\u9EDE\uFF08\u4E5F\u53EF\u4EE5\u4E0D\u4FEE\uFF09\uFF0C\u597D\u4E86\u5C31\u958B\u706B":{"zh-Hans":"\u9762\u7CCA\u5012\u597D\u4E86\uFF01\u624B\u6307\u6309\u7740\u94F2\u5B50\u7684\u628A\u624B\uFF0C\u7528\u94F2\u9762\u5728\u8FB9\u7F18\u63A8\u4E00\u63A8\u3001\u4FEE\u5706\u4E00\u70B9\uFF08\u4E5F\u53EF\u4EE5\u4E0D\u4FEE\uFF09\uFF0C\u597D\u4E86\u5C31\u5F00\u706B",en:"Poured! Hold the spatula handle and nudge the edges round (optional), then start grilling",ja:"\u6D41\u305B\u307E\u3057\u305F\uFF01\u30D8\u30E9\u306E\u6301\u3061\u624B\u3092\u62BC\u3055\u3048\u3066\u7E01\u3092\u6574\u3048\u3088\u3046\uFF08\u3057\u306A\u304F\u3066\u3082OK\uFF09\u3002\u3067\u304D\u305F\u3089\u706B\u3092\u3064\u3051\u3066",ko:"\uB2E4 \uBD80\uC5C8\uC5B4\uC694! \uB4A4\uC9D1\uAC1C \uC190\uC7A1\uC774\uB97C \uC7A1\uACE0 \uAC00\uC7A5\uC790\uB9AC\uB97C \uB465\uAE00\uAC8C \uB2E4\uB4EC\uC740 \uB4A4(\uC0DD\uB7B5 \uAC00\uB2A5) \uBD88\uC744 \uCF1C\uC694",id:"Sudah dituang! Tahan gagang spatula dan rapikan tepinya (opsional), lalu mulai panggang"},\u5F62\u72C0:{"zh-Hans":"\u5F62\u72B6",en:"Shape",ja:"\u5F62",ko:"\uBAA8\uC591",id:"Bentuk"},"\u5E95\u9762\u5728\u714E\u4E86\uFF01\u628A\u8C6C\u4E94\u82B1\u62D6\u5230\u9EB5\u7CCA\u4E0A\uFF0C\u4E5F\u53EF\u4EE5\u84CB\u934B\u84CB\u60B6\u4E00\u4E0B\u3002\u908A\u7DE3\u8B8A\u91D1\u9EC3\u5C31\u53EF\u4EE5\u7FFB\u9762":{"zh-Hans":"\u5E95\u9762\u5728\u714E\u4E86\uFF01\u628A\u732A\u4E94\u82B1\u62D6\u5230\u9762\u7CCA\u4E0A\uFF0C\u4E5F\u53EF\u4EE5\u76D6\u9505\u76D6\u95F7\u4E00\u4E0B\u3002\u8FB9\u7F18\u53D8\u91D1\u9EC4\u5C31\u53EF\u4EE5\u7FFB\u9762",en:"The bottom is cooking! Drag pork belly on top, or cover with the lid. Flip when the edges turn golden",ja:"\u4E0B\u306E\u9762\u304C\u713C\u3051\u3066\u3044\u307E\u3059\uFF01\u8C5A\u30D0\u30E9\u3092\u306E\u305B\u3066\u3001\u3075\u305F\u3092\u3057\u3066\u3082OK\u3002\u7E01\u304C\u304D\u3064\u306D\u8272\u306B\u306A\u3063\u305F\u3089\u8FD4\u305D\u3046",ko:"\uBC14\uB2E5\uC774 \uC775\uB294 \uC911! \uC0BC\uACB9\uC0B4\uC744 \uC62C\uB9AC\uACE0 \uB69C\uAED1\uC744 \uB36E\uC5B4\uB3C4 \uB3FC\uC694. \uAC00\uC7A5\uC790\uB9AC\uAC00 \uB178\uB987\uD574\uC9C0\uBA74 \uB4A4\uC9D1\uAE30",id:"Bagian bawah sedang matang! Seret irisan perut babi ke atasnya, boleh ditutup. Balik saat tepinya keemasan"},"\u719F\u5EA6\uFF08\u5E95\u9762\uFF09":{"zh-Hans":"\u719F\u5EA6\uFF08\u5E95\u9762\uFF09",en:"Doneness (bottom)",ja:"\u713C\u304D\u52A0\u6E1B\uFF08\u4E0B\uFF09",ko:"\uC775\uD798 (\uBC14\uB2E5)",id:"Kematangan (bawah)"},\u8C6C\u4E94\u82B1:{"zh-Hans":"\u732A\u4E94\u82B1",en:"Pork belly",ja:"\u8C5A\u30D0\u30E9",ko:"\uC0BC\uACB9\uC0B4",id:"Perut babi"},\u7247:{"zh-Hans":"\u7247",en:"pcs",ja:"\u679A",ko:"\uC7A5",id:"lembar"},\u934B\u84CB:{"zh-Hans":"\u9505\u76D6",en:"Lid",ja:"\u3075\u305F",ko:"\uB69C\uAED1",id:"Tutup"},\u6C92\u84CB:{"zh-Hans":"\u6CA1\u76D6",en:"Off",ja:"\u306A\u3057",ko:"\uC548 \uB36E\uC74C",id:"Terbuka"},"\u62FF\u93DF\u5B50\u7FFB\u9762 \u2192":{"zh-Hans":"\u62FF\u94F2\u5B50\u7FFB\u9762 \u2192",en:"Grab spatulas to flip \u2192",ja:"\u30D8\u30E9\u3067\u8FD4\u3059 \u2192",ko:"\uB4A4\uC9D1\uAC1C\uB85C \uB4A4\uC9D1\uAE30 \u2192",id:"Balik dengan spatula \u2192"},\u751F:{"zh-Hans":"\u751F",en:"Raw",ja:"\u751F",ko:"\uC548 \uC775\uC74C",id:"Mentah"},\u5FAE\u9EC3:{"zh-Hans":"\u5FAE\u9EC4",en:"Pale",ja:"\u3046\u3063\u3059\u3089",ko:"\uC0B4\uC9DD \uB178\uB987",id:"Mulai kuning"},\u5FEB\u597D\u4E86:{"zh-Hans":"\u5FEB\u597D\u4E86",en:"Almost",ja:"\u3082\u3046\u5C11\u3057",ko:"\uAC70\uC758 \uB428",id:"Hampir"},"\u91D1\u9EC3\uFF08\u6700\u4F73\uFF09":{"zh-Hans":"\u91D1\u9EC4\uFF08\u6700\u4F73\uFF09",en:"Golden (best)",ja:"\u304D\u3064\u306D\u8272\uFF08\u6700\u9AD8\uFF09",ko:"\uB178\uB987 (\uCD5C\uACE0)",id:"Keemasan (pas)"},\u7126\u9999:{"zh-Hans":"\u7126\u9999",en:"Toasty",ja:"\u9999\u3070\u3057\u3044",ko:"\uBC14\uC0AD \uAD6C\uC218",id:"Garing"},"\u7126\u6389\u4E86\uFF01":{"zh-Hans":"\u7126\u6389\u4E86\uFF01",en:"Burnt!",ja:"\u7126\u3052\u305F\uFF01",ko:"\uD0D4\uC5B4\uC694!",id:"Gosong!"},"\u84CB\u8457\uFF08\u6BD4\u8F03\u5FEB\u719F\u3001\u6BD4\u8F03\u84EC\uFF09":{"zh-Hans":"\u76D6\u7740\uFF08\u6BD4\u8F83\u5FEB\u719F\u3001\u6BD4\u8F83\u84EC\uFF09",en:"On (faster, fluffier)",ja:"\u3042\u308A\uFF08\u65E9\u304F\u713C\u3051\u3066\u3075\u3093\u308F\u308A\uFF09",ko:"\uB36E\uC74C (\uBE68\uB9AC \uC775\uACE0 \uD3ED\uC2E0)",id:"Tertutup (lebih cepat, empuk)"},"\u908A\u7DE3\u91D1\u9EC3\u4E86\uFF0C\u53EF\u4EE5\u7FFB\u9762\u56C9\uFF01":{"zh-Hans":"\u8FB9\u7F18\u91D1\u9EC4\u4E86\uFF0C\u53EF\u4EE5\u7FFB\u9762\u5570\uFF01",en:"Edges are golden. Time to flip!",ja:"\u7E01\u304C\u304D\u3064\u306D\u8272\u3001\u8FD4\u3057\u3069\u304D\uFF01",ko:"\uAC00\uC7A5\uC790\uB9AC\uAC00 \uB178\uB987\uD574\uC694. \uB4A4\uC9D1\uC744 \uB54C!",id:"Tepinya keemasan, saatnya dibalik!"},"\u5FEB\u7126\u4E86\uFF01\u5FEB\u7FFB\u9762\uFF01":{"zh-Hans":"\u5FEB\u7126\u4E86\uFF01\u5FEB\u7FFB\u9762\uFF01",en:"It's burning! Flip now!",ja:"\u7126\u3052\u305D\u3046\uFF01\u65E9\u304F\u8FD4\u3057\u3066\uFF01",ko:"\uD0C0\uAE30 \uC9C1\uC804! \uC5BC\uB978 \uB4A4\uC9D1\uC5B4\uC694!",id:"Hampir gosong! Cepat balik!"},\u5148\u628A\u934B\u84CB\u62FF\u8D77\u4F86:{"zh-Hans":"\u5148\u628A\u9505\u76D6\u62FF\u8D77\u6765",en:"Take the lid off first",ja:"\u5148\u306B\u3075\u305F\u3092\u53D6\u3063\u3066",ko:"\uB69C\uAED1 \uBA3C\uC800 \uB4E4\uC5B4\uC694",id:"Angkat tutupnya dulu"},"\u5169\u652F\u93DF\u5B50\u63D2\u597D\u4E86\uFF01\u624B\u6307\u5728\u756B\u9762\u4E0A\u5F80\u4E0A\u6ED1\uFF0C\u4E00\u53E3\u6C23\u7FFB\u904E\u53BB\u3002\u592A\u6162\u6703\u6298\u8D77\u4F86\uFF0C\u592A\u7528\u529B\u6703\u98DB\u51FA\u53BB":{"zh-Hans":"\u4E24\u652F\u94F2\u5B50\u63D2\u597D\u4E86\uFF01\u624B\u6307\u5728\u753B\u9762\u4E0A\u5F80\u4E0A\u6ED1\uFF0C\u4E00\u53E3\u6C14\u7FFB\u8FC7\u53BB\u3002\u592A\u6162\u4F1A\u6298\u8D77\u6765\uFF0C\u592A\u7528\u529B\u4F1A\u98DE\u51FA\u53BB",en:"Spatulas ready! Swipe up to flip in one go. Too slow and it folds; too hard and it flies",ja:"\u30D8\u30E9\u3092\u5DEE\u3057\u307E\u3057\u305F\uFF01\u4E0A\u306B\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u4E00\u6C17\u306B\u8FD4\u305D\u3046\u3002\u9045\u3044\u3068\u6298\u308C\u3066\u3001\u5F37\u3059\u304E\u308B\u3068\u98DB\u3073\u307E\u3059",ko:"\uB4A4\uC9D1\uAC1C \uC900\uBE44 \uC644\uB8CC! \uC704\uB85C \uBC00\uC5B4 \uD55C \uBC88\uC5D0 \uB4A4\uC9D1\uAE30. \uB290\uB9AC\uBA74 \uC811\uD788\uACE0, \uC138\uBA74 \uB0A0\uC544\uAC00\uC694",id:"Spatula siap! Geser ke atas untuk membalik sekaligus. Terlalu pelan terlipat, terlalu kuat terbang"},\u671D\u4E0B:{"zh-Hans":"\u671D\u4E0B",en:"Bottom",ja:"\u4E0B\u306E\u9762",ko:"\uC544\uB7AB\uBA74",id:"Bawah"},\u671D\u4E0A:{"zh-Hans":"\u671D\u4E0A",en:"Top",ja:"\u4E0A\u306E\u9762",ko:"\uC717\uBA74",id:"Atas"},"\u5F80\u4E0A\u6ED1\u9577\u4E00\u9EDE\uFF0C\u4E00\u53E3\u6C23\u7FFB\u904E\u53BB\uFF01":{"zh-Hans":"\u5F80\u4E0A\u6ED1\u957F\u4E00\u70B9\uFF0C\u4E00\u53E3\u6C14\u7FFB\u8FC7\u53BB\uFF01",en:"Swipe farther to flip in one go!",ja:"\u3082\u3063\u3068\u9577\u304F\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u4E00\u6C17\u306B\uFF01",ko:"\uB354 \uAE38\uAC8C \uBC00\uC5B4 \uD55C \uBC88\uC5D0!",id:"Geser lebih panjang, balik sekaligus!"},"\u6F02\u4EAE\uFF01\u5B8C\u7F8E\u7FFB\u9762\uFF01":{"zh-Hans":"\u6F02\u4EAE\uFF01\u5B8C\u7F8E\u7FFB\u9762\uFF01",en:"Beautiful flip!",ja:"\u304A\u898B\u4E8B\uFF01\u5B8C\u74A7\uFF01",ko:"\uBA4B\uC838\uC694! \uC644\uBCBD\uD55C \uB4A4\uC9D1\uAE30!",id:"Mantap! Balikan sempurna!"},"\u554A\uFF0C\u6298\u8D77\u4F86\u4E86\u2026":{"zh-Hans":"\u554A\uFF0C\u6298\u8D77\u6765\u4E86\u2026",en:"Oh, it folded\u2026",ja:"\u3042\u3001\u6298\u308C\u305F\u2026",ko:"\uC557, \uC811\uD614\uC5B4\uC694\u2026",id:"Yah, terlipat\u2026"},"\u98DB\u3001\u98DB\u51FA\u53BB\u4E86\uFF01\uFF01":{"zh-Hans":"\u98DE\u3001\u98DE\u51FA\u53BB\u4E86\uFF01\uFF01",en:"It flew off!!",ja:"\u3068\u3001\u98DB\u3093\u3067\u3063\u305F\uFF01\uFF01",ko:"\uB098, \uB0A0\uC544\uAC14\uB2E4!!",id:"Te-terbang!!"},"\u7FFB\u597D\u4E86\uFF01\u9084\u80FD\u518D\u7FFB\uFF0C\u6EFF\u610F\u4E86\u6309\u300C\u4E0B\u4E00\u6B65\u300D":{"zh-Hans":"\u7FFB\u597D\u4E86\uFF01\u8FD8\u80FD\u518D\u7FFB\uFF0C\u6EE1\u610F\u4E86\u6309\u300C\u4E0B\u4E00\u6B65\u300D",en:"Flipped! Flip again if you like, or tap Next",ja:"\u8FD4\u305B\u307E\u3057\u305F\uFF01\u4F55\u5EA6\u3067\u3082OK\u3002\u3088\u3051\u308C\u3070\u300C\u6B21\u3078\u300D",ko:"\uB4A4\uC9D1\uC5C8\uC5B4\uC694! \uB610 \uB4A4\uC9D1\uC5B4\uB3C4 \uB3FC\uC694. \uC88B\uC73C\uBA74 \u2018\uB2E4\uC74C\u2019",id:"Sudah dibalik! Boleh balik lagi, atau ketuk Lanjut"},"\u4E0B\u4E00\u6B65\uFF1A\u5237\u91AC \u2192":{"zh-Hans":"\u4E0B\u4E00\u6B65\uFF1A\u5237\u9171 \u2192",en:"Next: sauce \u2192",ja:"\u6B21\u3078\uFF1A\u30BD\u30FC\u30B9 \u2192",ko:"\uB2E4\uC74C: \uC18C\uC2A4 \u2192",id:"Lanjut: saus \u2192"},"\u706B\u8F49\u5C0F\u4E86\u3002\u6309\u4F4F\u524D\u9762\u7684\u91AC\u6599\u62D6\u5230\u5927\u962A\u71D2\u4E0A\u5237\u91AC\u3001\u756B\u7F8E\u4E43\u6ECB\uFF0C\u60F3\u600E\u9EBC\u756B\u90FD\u53EF\u4EE5":{"zh-Hans":"\u706B\u8F6C\u5C0F\u4E86\u3002\u6309\u4F4F\u524D\u9762\u7684\u9171\u6599\u62D6\u5230\u5927\u962A\u70E7\u4E0A\u5237\u9171\u3001\u753B\u7F8E\u4E43\u6ECB\uFF0C\u60F3\u600E\u4E48\u753B\u90FD\u53EF\u4EE5",en:"Heat lowered. Drag a sauce onto the okonomiyaki, then brush and draw however you like",ja:"\u706B\u3092\u5F31\u3081\u307E\u3057\u305F\u3002\u30BD\u30FC\u30B9\u3092\u62BC\u3057\u305F\u307E\u307E\u304A\u597D\u307F\u713C\u304D\u307E\u3067\u904B\u3093\u3067\u3001\u81EA\u7531\u306B\u5857\u308D\u3046",ko:"\uBD88\uC744 \uC904\uC600\uC5B4\uC694. \uC18C\uC2A4\uB97C \uB204\uB978 \uCC44 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4\uB85C \uB04C\uC5B4\uC11C \uB9C8\uC74C\uAECF \uBC1C\uB77C\uC694",id:"Api dikecilkan. Seret saus ke okonomiyaki, lalu oles dan gambar sesukamu"},\u5FA1\u597D\u71D2\u91AC:{"zh-Hans":"\u5FA1\u597D\u70E7\u9171",en:"Okonomi sauce",ja:"\u304A\u597D\u307F\u30BD\u30FC\u30B9",ko:"\uC624\uCF54\uB178\uBBF8 \uC18C\uC2A4",id:"Saus okonomi"},\u7F8E\u4E43\u6ECB:{"zh-Hans":"\u7F8E\u4E43\u6ECB",en:"Mayo",ja:"\u30DE\u30E8\u30CD\u30FC\u30BA",ko:"\uB9C8\uC694\uB124\uC988",id:"Mayones"},"\u4E0B\u4E00\u6B65\uFF1A\u6492\u6599 \u2192":{"zh-Hans":"\u4E0B\u4E00\u6B65\uFF1A\u6492\u6599 \u2192",en:"Next: toppings \u2192",ja:"\u6B21\u3078\uFF1A\u4ED5\u4E0A\u3052 \u2192",ko:"\uB2E4\uC74C: \uD1A0\uD551 \u2192",id:"Lanjut: taburan \u2192"},\u9084\u6C92\u756B:{"zh-Hans":"\u8FD8\u6CA1\u753B",en:"None yet",ja:"\u307E\u3060",ko:"\uC544\uC9C1 \uC5C6\uC74C",id:"Belum"},\u597D\u591A:{"zh-Hans":"\u597D\u591A",en:"Lots",ja:"\u305F\u3063\u3077\u308A",ko:"\uC794\uB729",id:"Banyak"},"\u6309\u4F4F\u6D77\u82D4\u7C89\u3001\u67F4\u9B5A\u7247\u3001\u7D05\u8591\u7D72\uFF0C\u62D6\u5230\u5927\u962A\u71D2\u4E0A\u6492\u3002\u67F4\u9B5A\u7247\u78B0\u5230\u71B1\u6C23\u6703\u8DF3\u821E\u5594":{"zh-Hans":"\u6309\u4F4F\u6D77\u82D4\u7C89\u3001\u67F4\u9C7C\u7247\u3001\u7EA2\u59DC\u4E1D\uFF0C\u62D6\u5230\u5927\u962A\u70E7\u4E0A\u6492\u3002\u67F4\u9C7C\u7247\u78B0\u5230\u70ED\u6C14\u4F1A\u8DF3\u821E\u5594",en:"Drag aonori, bonito flakes or red ginger onto the okonomiyaki. Bonito flakes dance in the heat",ja:"\u9752\u306E\u308A\u30FB\u304B\u3064\u304A\u7BC0\u30FB\u7D05\u3057\u3087\u3046\u304C\u3092\u62BC\u3057\u305F\u307E\u307E\u304A\u597D\u307F\u713C\u304D\u3078\u3002\u304B\u3064\u304A\u7BC0\u306F\u71B1\u3067\u8E0A\u308A\u307E\u3059",ko:"\uD30C\uB798 \uAC00\uB8E8, \uAC00\uC4F0\uC624\uBD80\uC2DC, \uC0DD\uAC15\uCC44\uB97C \uB04C\uC5B4\uB2E4 \uBFCC\uB824\uC694. \uAC00\uC4F0\uC624\uBD80\uC2DC\uB294 \uC5F4\uAE30\uC5D0 \uCDA4\uCDB0\uC694",id:"Seret aonori, serutan bonito, atau jahe merah ke okonomiyaki. Bonito akan menari kena panas"},\u6D77\u82D4\u7C89:{"zh-Hans":"\u6D77\u82D4\u7C89",en:"Aonori",ja:"\u9752\u306E\u308A",ko:"\uD30C\uB798 \uAC00\uB8E8",id:"Aonori"},\u67F4\u9B5A\u7247:{"zh-Hans":"\u67F4\u9C7C\u7247",en:"Bonito flakes",ja:"\u304B\u3064\u304A\u7BC0",ko:"\uAC00\uC4F0\uC624\uBD80\uC2DC",id:"Serutan bonito"},\u7D05\u8591\u7D72:{"zh-Hans":"\u7EA2\u59DC\u4E1D",en:"Red ginger",ja:"\u7D05\u3057\u3087\u3046\u304C",ko:"\uC0DD\uAC15\uCC44",id:"Jahe merah"},"\u8D77\u934B\uFF01 \u2192":{"zh-Hans":"\u8D77\u9505\uFF01 \u2192",en:"Serve it up! \u2192",ja:"\u76DB\u308A\u4ED8\u3051\uFF01 \u2192",ko:"\uC811\uC2DC\uC5D0 \uB2F4\uAE30! \u2192",id:"Angkat! \u2192"},\u6C92\u6492:{"zh-Hans":"\u6CA1\u6492",en:"None",ja:"\u306A\u3057",ko:"\uC548 \uBFCC\uB9BC",id:"Belum"},\u4E00\u9EDE:{"zh-Hans":"\u4E00\u70B9",en:"A little",ja:"\u5C11\u3057",ko:"\uC870\uAE08",id:"Sedikit"},\u6EFF\u6EFF:{"zh-Hans":"\u6EE1\u6EE1",en:"Loads",ja:"\u305F\u3063\u3077\u308A",ko:"\uB4EC\uBFCD",id:"Penuh"},\u6709:{"zh-Hans":"\u6709",en:"Yes",ja:"\u3042\u308A",ko:"\uC788\uC74C",id:"Ada"},\u6C92\u653E:{"zh-Hans":"\u6CA1\u653E",en:"None",ja:"\u306A\u3057",ko:"\uC5C6\uC74C",id:"Tidak ada"},"\u5F88\u5713\uFF01":{"zh-Hans":"\u5F88\u5706\uFF01",en:"Very round!",ja:"\u307E\u3093\u307E\u308B\uFF01",ko:"\uC544\uC8FC \uB3D9\uAE00!",id:"Bulat sekali!"},\u9084\u7B97\u5713:{"zh-Hans":"\u8FD8\u7B97\u5706",en:"Fairly round",ja:"\u307E\u3042\u307E\u3042\u4E38\u3044",ko:"\uAF64 \uB3D9\uAE00",id:"Cukup bulat"},\u6709\u9EDE\u6B6A:{"zh-Hans":"\u6709\u70B9\u6B6A",en:"A bit lopsided",ja:"\u3061\u3087\u3063\u3068\u3044\u3073\u3064",ko:"\uC0B4\uC9DD \uC090\uB6A4",id:"Agak miring"},\u70AD\u70E4:{"zh-Hans":"\u70AD\u70E4",en:"Charred",ja:"\u70AD\u713C\u304D",ko:"\uC22F\uBD88",id:"Gosong"},\u534A\u719F:{"zh-Hans":"\u534A\u719F",en:"Half-Done",ja:"\u534A\u719F",ko:"\uBC18\uC219",id:"Setengah Matang"},\u84EC\u9B06:{"zh-Hans":"\u84EC\u677E",en:"Fluffy",ja:"\u3075\u308F\u3075\u308F",ko:"\uD3ED\uC2E0",id:"Empuk"},\u9EC3\u91D1:{"zh-Hans":"\u9EC4\u91D1",en:"Golden",ja:"\u9EC4\u91D1",ko:"\uD669\uAE08",id:"Emas"},\u4EC0\u9326\u5168\u9910:{"zh-Hans":"\u4EC0\u9526\u5168\u9910",en:"Everything",ja:"\u5168\u90E8\u306E\u305B",ko:"\uBAA8\uB460",id:"Komplit"},\u8C5A\u6CE1\u83DC:{"zh-Hans":"\u8C5A\u6CE1\u83DC",en:"Pork Kimchi",ja:"\u8C5A\u30AD\u30E0\u30C1",ko:"\uB3FC\uC9C0\uAE40\uCE58",id:"Babi Kimchi"},\u9EBB\u7CEC\u8D77\u53F8:{"zh-Hans":"\u9EBB\u7CEC\u8D77\u53F8",en:"Mochi Cheese",ja:"\u3082\u3061\u30C1\u30FC\u30BA",ko:"\uB5A1 \uCE58\uC988",id:"Mochi Keju"},\u660E\u592A\u5B50\u8D77\u53F8:{"zh-Hans":"\u660E\u592A\u5B50\u8D77\u53F8",en:"Mentai Cheese",ja:"\u660E\u592A\u30C1\u30FC\u30BA",ko:"\uBA85\uB780 \uCE58\uC988",id:"Mentai Keju"},\u6D77\u9BAE:{"zh-Hans":"\u6D77\u9C9C",en:"Seafood",ja:"\u6D77\u9BAE",ko:"\uD574\uBB3C",id:"Seafood"},\u7AE0\u9B5A:{"zh-Hans":"\u7AE0\u9C7C",en:"Octopus",ja:"\u305F\u3053",ko:"\uBB38\uC5B4",id:"Gurita"},\u8766\u4EC1:{"zh-Hans":"\u867E\u4EC1",en:"Shrimp",ja:"\u3048\u3073",ko:"\uC0C8\uC6B0",id:"Udang"},\u9B77\u9B5A:{"zh-Hans":"\u9C7F\u9C7C",en:"Squid",ja:"\u3044\u304B",ko:"\uC624\uC9D5\uC5B4",id:"Cumi"},\u8D77\u53F8:{"zh-Hans":"\u8D77\u53F8",en:"Cheese",ja:"\u30C1\u30FC\u30BA",ko:"\uCE58\uC988",id:"Keju"},\u7389\u7C73:{"zh-Hans":"\u7389\u7C73",en:"Corn",ja:"\u30B3\u30FC\u30F3",ko:"\uC625\uC218\uC218",id:"Jagung"},\u6CE1\u83DC:{"zh-Hans":"\u6CE1\u83DC",en:"Kimchi",ja:"\u30AD\u30E0\u30C1",ko:"\uAE40\uCE58",id:"Kimchi"},\u8C6C\u8089:{"zh-Hans":"\u732A\u8089",en:"Pork",ja:"\u8C5A\u7389",ko:"\uB3FC\uC9C0\uACE0\uAE30",id:"Babi"},\u9AD8\u9E97\u83DC:{"zh-Hans":"\u9AD8\u4E3D\u83DC",en:"Cabbage",ja:"\u30AD\u30E3\u30D9\u30C4",ko:"\uC591\uBC30\uCD94",id:"Kubis"},\u539F\u5473:{"zh-Hans":"\u539F\u5473",en:"Plain",ja:"\u30D7\u30EC\u30FC\u30F3",ko:"\uD50C\uB808\uC778",id:"Polos"},\u534A\u6708:{"zh-Hans":"\u534A\u6708",en:"Half-Moon",ja:"\u534A\u6708",ko:"\uBC18\uB2EC",id:"Setengah Bulan"},\u5713\u6708:{"zh-Hans":"\u5706\u6708",en:"Full-Moon",ja:"\u6E80\u6708",ko:"\uBCF4\uB984\uB2EC",id:"Purnama"},\u5DE8\u7121\u9738:{"zh-Hans":"\u5DE8\u65E0\u9738",en:"Jumbo",ja:"\u7279\u5927",ko:"\uC655\uB300",id:"Jumbo"},\u8FF7\u4F60:{"zh-Hans":"\u8FF7\u4F60",en:"Mini",ja:"\u30DF\u30CB",ko:"\uBBF8\uB2C8",id:"Mini"},\u5927\u962A\u71D2:{"zh-Hans":"\u5927\u962A\u70E7",en:"Okonomiyaki",ja:"\u304A\u597D\u307F\u713C\u304D",ko:"\uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki"},\u53EA\u6709\u9EB5\u7CCA:{"zh-Hans":"\u53EA\u6709\u9762\u7CCA",en:"Batter only",ja:"\u751F\u5730\u3060\u3051",ko:"\uBC18\uC8FD\uB9CC",id:"Hanya adonan"},\u7D50\u5C40:{"zh-Hans":"\u7ED3\u5C40",en:"Ending",ja:"\u7D50\u672B",ko:"\uACB0\uB9D0",id:"Akhir"},\u9EB5\u7CCA:{"zh-Hans":"\u9762\u7CCA",en:"Batter",ja:"\u751F\u5730",ko:"\uBC18\uC8FD",id:"Adonan"},\u706B\u5019:{"zh-Hans":"\u706B\u5019",en:"Doneness",ja:"\u713C\u304D\u52A0\u6E1B",ko:"\uAD7D\uAE30",id:"Kematangan"},\u91AC\u6C41:{"zh-Hans":"\u9171\u6C41",en:"Sauce",ja:"\u30BD\u30FC\u30B9",ko:"\uC18C\uC2A4",id:"Saus"},\u64FA\u76E4:{"zh-Hans":"\u6446\u76D8",en:"Plating",ja:"\u76DB\u308A\u4ED8\u3051",ko:"\uB2F4\uC74C\uC0C8",id:"Penyajian"},\u5206\u6578:{"zh-Hans":"\u5206\u6570",en:"Score",ja:"\u5F97\u70B9",ko:"\uC810\uC218",id:"Skor"},\u65B0\u7D00\u9304:{"zh-Hans":"\u65B0\u7EAA\u5F55",en:"New best",ja:"\u65B0\u8A18\u9332",ko:"\uC2E0\uAE30\uB85D",id:"Rekor baru"},\u7528\u6599:{"zh-Hans":"\u7528\u6599",en:"Used",ja:"\u5177\u6750",ko:"\uC7AC\uB8CC",id:"Bahan"},\u5B58\u6210\u5361\u7247:{"zh-Hans":"\u5B58\u6210\u5361\u7247",en:"Save card",ja:"\u30AB\u30FC\u30C9\u4FDD\u5B58",ko:"\uCE74\uB4DC \uC800\uC7A5",id:"Simpan kartu"},\u518D\u505A\u4E00\u4EFD:{"zh-Hans":"\u518D\u505A\u4E00\u4EFD",en:"Make another",ja:"\u3082\u3046\u4E00\u679A",ko:"\uD55C \uC7A5 \uB354",id:"Buat lagi"},\u5716\u9451:{"zh-Hans":"\u56FE\u9274",en:"Collection",ja:"\u56F3\u9451",ko:"\uB3C4\uAC10",id:"Koleksi"},\u96E2\u958B:{"zh-Hans":"\u79BB\u5F00",en:"Leave",ja:"\u51FA\u308B",ko:"\uB098\uAC00\uAE30",id:"Keluar"},\u6A19\u984C:{"zh-Hans":"\u6807\u9898",en:"Title",ja:"\u30BF\u30A4\u30C8\u30EB",ko:"\uD0C0\uC774\uD2C0",id:"Judul"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B\u30FB\u5927\u962A\u71D2\u5DE5\u574A":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B\u30FB\u5927\u962A\u70E7\u5DE5\u574A",en:"Kanpai! Izakaya \xB7 Okonomiyaki Studio",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B\u30FB\u304A\u597D\u307F\u713C\u304D\u5DE5\u623F",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C \xB7 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4 \uACF5\uBC29",id:"Kanpai! Izakaya \xB7 Studio Okonomiyaki"},"\u9577\u6309\u5716\u7247\u53EF\u4EE5\u5B58\u5230\u76F8\u7C3F\uFF0C\u6216\u6309\u4E0B\u8F09":{"zh-Hans":"\u957F\u6309\u56FE\u7247\u53EF\u4EE5\u5B58\u5230\u56FE\u5E93\uFF0C\u6216\u6309\u4E0B\u8F7D",en:"Long-press the image to save it, or tap Download",ja:"\u753B\u50CF\u3092\u9577\u62BC\u3057\u3067\u4FDD\u5B58\u3001\u307E\u305F\u306F\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",ko:"\uC774\uBBF8\uC9C0\uB97C \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5\uD558\uAC70\uB098 \uB2E4\uC6B4\uB85C\uB4DC",id:"Tekan lama gambar untuk menyimpan, atau ketuk Unduh"},\u4E0B\u8F09:{"zh-Hans":"\u4E0B\u8F7D",en:"Download",ja:"\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",ko:"\uB2E4\uC6B4\uB85C\uB4DC",id:"Unduh"},\u95DC\u9589:{"zh-Hans":"\u5173\u95ED",en:"Close",ja:"\u9589\u3058\u308B",ko:"\uB2EB\uAE30",id:"Tutup"},\u5927\u962A\u71D2\u5716\u9451:{"zh-Hans":"\u5927\u962A\u70E7\u56FE\u9274",en:"Okonomiyaki Collection",ja:"\u304A\u597D\u307F\u713C\u304D\u56F3\u9451",ko:"\uC624\uCF54\uB178\uBBF8\uC57C\uD0A4 \uB3C4\uAC10",id:"Koleksi Okonomiyaki"},\u505A\u904E:{"zh-Hans":"\u505A\u8FC7",en:"Made",ja:"\u4F5C\u3063\u305F\u6570",ko:"\uB9CC\uB4E0 \uC218",id:"Dibuat"},\u4EFD:{"zh-Hans":"\u4EFD",en:"pcs",ja:"\u679A",ko:"\uC7A5",id:"porsi"},\u6700\u9AD8\u5206:{"zh-Hans":"\u6700\u9AD8\u5206",en:"Best",ja:"\u6700\u9AD8\u70B9",ko:"\uCD5C\uACE0\uC810",id:"Skor tertinggi"},\u5927\u962A\u71D2\u5DE5\u574A:{"zh-Hans":"\u5927\u962A\u70E7\u5DE5\u574A",en:"Okonomiyaki Studio",ja:"\u304A\u597D\u307F\u713C\u304D\u5DE5\u623F",ko:"\uC624\uCF54\uB178\uBBF8\uC57C\uD0A4 \uACF5\uBC29",id:"Studio Okonomiyaki"},"\u81EA\u5DF1\u8ABF\u9EB5\u7CCA\u3001\u6311\u6599\u3001\u7FFB\u9762\u3001\u756B\u91AC\u3002\u6BCF\u4E00\u4EFD\u90FD\u662F\u7368\u4E00\u7121\u4E8C\u7684":{"zh-Hans":"\u81EA\u5DF1\u8C03\u9762\u7CCA\u3001\u6311\u6599\u3001\u7FFB\u9762\u3001\u753B\u9171\u3002\u6BCF\u4E00\u4EFD\u90FD\u662F\u72EC\u4E00\u65E0\u4E8C\u7684",en:"Mix, fill, flip and sauce it yourself. Every one is one of a kind",ja:"\u751F\u5730\u4F5C\u308A\u304B\u3089\u5177\u9078\u3073\u3001\u8FD4\u3057\u3001\u30BD\u30FC\u30B9\u307E\u3067\u81EA\u5206\u306E\u624B\u3067\u3002\u3069\u308C\u3082\u4E16\u754C\u306B\u4E00\u679A",ko:"\uBC18\uC8FD, \uC7AC\uB8CC, \uB4A4\uC9D1\uAE30, \uC18C\uC2A4\uAE4C\uC9C0 \uC9C1\uC811. \uBAA8\uB450 \uB2E8 \uD558\uB098\uBFD0",id:"Aduk, isi, balik, dan beri saus sendiri. Setiap porsi unik"},\u958B\u9580\u63A5\u5BA2:{"zh-Hans":"\u5F00\u95E8\u63A5\u5BA2",en:"Open for guests",ja:"\u958B\u5E97\u3057\u3066\u63A5\u5BA2",ko:"\uC601\uC5C5 \uC2DC\uC791",id:"Buka kedai"},\u81EA\u7531\u505A\u4E00\u4EFD:{"zh-Hans":"\u81EA\u7531\u505A\u4E00\u4EFD",en:"Free cooking",ja:"\u81EA\u7531\u306B\u4F5C\u308B",ko:"\uC790\uC720 \uC694\uB9AC",id:"Masak bebas"},\u756B\u8CEA:{"zh-Hans":"\u753B\u8D28",en:"Graphics",ja:"\u753B\u8CEA",ko:"\uD654\uC9C8",id:"Grafik"},\u9AD8\u756B\u8CEA:{"zh-Hans":"\u9AD8\u6E05",en:"High",ja:"\u9AD8\u753B\u8CEA",ko:"\uACE0\uD654\uC9C8",id:"Tinggi"},\u6D41\u66A2:{"zh-Hans":"\u6D41\u7545",en:"Smooth",ja:"\u306A\u3081\u3089\u304B\u512A\u5148",ko:"\uBD80\uB4DC\uB7FD\uAC8C",id:"Lancar"},\u986F\u793A\u9806\u66A2\u5EA6:{"zh-Hans":"\u663E\u793A\u987A\u7545\u5EA6",en:"Show FPS",ja:"FPS\u8868\u793A",ko:"FPS \uD45C\uC2DC",id:"Tampilkan FPS"},\u958B:{"zh-Hans":"\u5F00",en:"On",ja:"\u30AA\u30F3",ko:"\uCF2C",id:"Aktif"},\u95DC:{"zh-Hans":"\u5173",en:"Off",ja:"\u30AA\u30D5",ko:"\uB054",id:"Mati"},\u7E7C\u7E8C:{"zh-Hans":"\u7EE7\u7EED",en:"Resume",ja:"\u7D9A\u3051\u308B",ko:"\uACC4\uC18D",id:"Lanjutkan"},\u91CD\u65B0\u505A\u9019\u4E00\u4EFD:{"zh-Hans":"\u91CD\u65B0\u505A\u8FD9\u4E00\u4EFD",en:"Restart this one",ja:"\u4F5C\u308A\u76F4\u3059",ko:"\uB2E4\uC2DC \uB9CC\uB4E4\uAE30",id:"Ulangi porsi ini"},\u56DE\u6A19\u984C:{"zh-Hans":"\u56DE\u6807\u9898",en:"Back to title",ja:"\u30BF\u30A4\u30C8\u30EB\u3078",ko:"\uD0C0\uC774\uD2C0\uB85C",id:"Ke judul"},\u6700\u5361:{"zh-Hans":"\u6700\u5361",en:"worst",ja:"\u6700\u5927\u9045\u5EF6",ko:"\uCD5C\uB300 \uC9C0\uC5F0",id:"terburuk"},"\uFF1A":{"zh-Hans":"\uFF1A",en:": ",ja:"\uFF1A",ko:": ",id:": "},"\u3001":{"zh-Hans":"\u3001",en:", ",ja:"\u3001",ko:", ",id:", "},"\u300C{0}\u300D":{"zh-Hans":"\u300C{0}\u300D",en:"\u201C{0}\u201D",ja:"\u300C{0}\u300D",ko:"\u201C{0}\u201D",id:"\u201C{0}\u201D"},"\u4F50\u85E4 \u7F8E\u54B2":{"zh-Hans":"\u4F50\u85E4 \u7F8E\u54B2",en:"Misaki Sato",ja:"\u4F50\u85E4 \u7F8E\u54B2",ko:"\uC0AC\uD1A0 \uBBF8\uC0AC\uD0A4",id:"Misaki Sato"},"\u9AD8\u6A4B \u84EE":{"zh-Hans":"\u9AD8\u6865 \u83B2",en:"Ren Takahashi",ja:"\u9AD8\u6A4B \u84EE",ko:"\uB2E4\uCE74\uD558\uC2DC \uB80C",id:"Ren Takahashi"},"\u5C0F\u6797 \u65E5\u5411":{"zh-Hans":"\u5C0F\u6797 \u65E5\u5411",en:"Hinata Kobayashi",ja:"\u5C0F\u6797 \u65E5\u5411",ko:"\uACE0\uBC14\uC57C\uC2DC \uD788\uB098\uD0C0",id:"Hinata Kobayashi"},"\u6E90 \u5927\u9020":{"zh-Hans":"\u6E90 \u5927\u9020",en:"Taizo Minamoto",ja:"\u6E90 \u5927\u9020",ko:"\uBBF8\uB098\uBAA8\uD1A0 \uB2E4\uC774\uC870",id:"Taizo Minamoto"},"\u4E2D\u6751 \u8AB2\u9577":{"zh-Hans":"\u4E2D\u6751 \u8BFE\u957F",en:"Manager Nakamura",ja:"\u4E2D\u6751\u8AB2\u9577",ko:"\uB098\uCE74\uBB34\uB77C \uACFC\uC7A5",id:"Manajer Nakamura"},"\u5C71\u672C \u5343\u4EE3":{"zh-Hans":"\u5C71\u672C \u5343\u4EE3",en:"Chiyo Yamamoto",ja:"\u5C71\u672C \u5343\u4EE3",ko:"\uC57C\uB9C8\uBAA8\uD1A0 \uC9C0\uC694",id:"Chiyo Yamamoto"},"\u897F\u5712\u5BFA \u5B97\u4E00\u90CE":{"zh-Hans":"\u897F\u56ED\u5BFA \u5B97\u4E00\u90CE",en:"Soichiro Saionji",ja:"\u897F\u5712\u5BFA \u5B97\u4E00\u90CE",ko:"\uC0AC\uC774\uC628\uC9C0 \uC18C\uC774\uCE58\uB85C",id:"Soichiro Saionji"},"\u767D\u9CE5 \u9E97\u5B50":{"zh-Hans":"\u767D\u9E1F \u4E3D\u5B50",en:"Reiko Shiratori",ja:"\u767D\u9CE5 \u9E97\u5B50",ko:"\uC2DC\uB77C\uD1A0\uB9AC \uB808\uC774\uCF54",id:"Reiko Shiratori"},"\u6843\u4E95 \u8389\u5B50":{"zh-Hans":"\u6843\u4E95 \u8389\u5B50",en:"Riko Momoi",ja:"\u6843\u4E95 \u8389\u5B50",ko:"\uBAA8\uBAA8\uC774 \uB9AC\uCF54",id:"Riko Momoi"},\u827E\u871C\u8389:{"zh-Hans":"\u827E\u871C\u8389",en:"Emily",ja:"\u30A8\u30DF\u30EA\u30FC",ko:"\uC5D0\uBC00\uB9AC",id:"Emily"},"\u9ED1\u7530 \u93E1":{"zh-Hans":"\u9ED1\u7530 \u955C",en:"Kagami Kuroda",ja:"\u9ED2\u7530 \u93E1",ko:"\uAD6C\uB85C\uB2E4 \uAC00\uAC00\uBBF8",id:"Kagami Kuroda"},"\u6D5C\u7530 \u5E78\u5B50":{"zh-Hans":"\u6D5C\u7530 \u5E78\u5B50",en:"Sachiko Hamada",ja:"\u6D5C\u7530 \u5E78\u5B50",ko:"\uD558\uB9C8\uB2E4 \uC0AC\uCE58\uCF54",id:"Sachiko Hamada"},"\u9B3C\u585A \u9F8D\u4E8C":{"zh-Hans":"\u9B3C\u51A2 \u9F99\u4E8C",en:"Ryuji Onizuka",ja:"\u9B3C\u585A \u9F8D\u4E8C",ko:"\uC624\uB2C8\uC988\uCE74 \uB958\uC9C0",id:"Ryuji Onizuka"},"\u68EE \u548C\u592B":{"zh-Hans":"\u68EE \u548C\u592B",en:"Kazuo Mori",ja:"\u68EE \u548C\u592B",ko:"\uBAA8\uB9AC \uAC00\uC988\uC624",id:"Kazuo Mori"},"\u8766\u4EC1\uFF08\u904E\u654F\uFF09":{"zh-Hans":"\u867E\u4EC1\uFF08\u8FC7\u654F\uFF09",en:"Shrimp (allergy)",ja:"\u3048\u3073\uFF08\u30A2\u30EC\u30EB\u30AE\u30FC\uFF09",ko:"\uC0C8\uC6B0 (\uC54C\uB808\uB974\uAE30)",id:"Udang (alergi)"},"\u6211\u8981{0}\u591A\u4E00\u9EDE\uFF08\u5169\u628A\uFF09\uFF0C\u4E0A\u9762\u653E{1}\uFF01":{"zh-Hans":"\u6211\u8981{0}\u591A\u4E00\u70B9\uFF08\u4E24\u628A\uFF09\uFF0C\u4E0A\u9762\u653E{1}\uFF01",en:"Extra {0}, two handfuls, and {1} on top!",ja:"{0}\u591A\u3081\uFF08\u4E8C\u3064\u304B\u307F\uFF09\u3067\u3001\u4E0A\u306B{1}\uFF01",ko:"{0} \uB4EC\uBFCD(\uB450 \uC90C), \uC704\uC5D0\uB294 {1}!",id:"{0} ekstra (dua genggam), atasnya {1}!"},"\u6211\u8981\u52A0{0}\uFF0C\u4E0A\u9762\u653E{1}\uFF01":{"zh-Hans":"\u6211\u8981\u52A0{0}\uFF0C\u4E0A\u9762\u653E{1}\uFF01",en:"Add {0}, with {1} on top!",ja:"{0}\u3092\u5165\u308C\u3066\u3001\u4E0A\u306B{1}\uFF01",ko:"{0} \uB123\uACE0, \uC704\uC5D0\uB294 {1}!",id:"Tambah {0}, atasnya {1}!"},"\u8766\u5B50\u6703\u904E\u654F\uFF0C\u5343\u842C\u4E0D\u8981\u653E\u5594\uFF5E":{"zh-Hans":"\u867E\u5B50\u4F1A\u8FC7\u654F\uFF0C\u5343\u4E07\u4E0D\u8981\u653E\u5594\uFF5E",en:"I'm allergic to shrimp, so none at all, please~",ja:"\u3048\u3073\u30A2\u30EC\u30EB\u30AE\u30FC\u3060\u304B\u3089\u3001\u7D76\u5BFE\u5165\u308C\u306A\u3044\u3067\u306D\uFF5E",ko:"\uC0C8\uC6B0 \uC54C\uB808\uB974\uAE30\uB77C \uC808\uB300 \uB123\uC9C0 \uB9C8\uC138\uC694~",id:"Saya alergi udang, jangan sama sekali ya~"},"{0}\u4E0D\u8981\u653E\u5594\uFF5E":{"zh-Hans":"{0}\u4E0D\u8981\u653E\u5594\uFF5E",en:"No {0}, please~",ja:"{0}\u306F\u5165\u308C\u306A\u3044\u3067\u306D\uFF5E",ko:"{0}\uB294 \uBE7C \uC8FC\uC138\uC694~",id:"Jangan pakai {0} ya~"},"\u{1F553} {0}\u30FB\u7B2C {1} / {2} \u4F4D":{"zh-Hans":"\u{1F553} {0}\u30FB\u7B2C {1} / {2} \u4F4D",en:"\u{1F553} {0} \xB7 Guest {1} / {2}",ja:"\u{1F553} {0}\u30FB{1} / {2}\u4EBA\u76EE",ko:"\u{1F553} {0} \xB7 \uC190\uB2D8 {1} / {2}",id:"\u{1F553} {0} \xB7 Tamu {1} / {2}"},"\u{1F501} \u719F\u5BA2\uFF1A\u300C{0}\u300D":{"zh-Hans":"\u{1F501} \u719F\u5BA2\uFF1A\u300C{0}\u300D",en:"\u{1F501} Regular: \u201C{0}\u201D",ja:"\u{1F501} \u5E38\u9023\uFF1A\u300C{0}\u300D",ko:"\u{1F501} \uB2E8\uACE8: \u201C{0}\u201D",id:"\u{1F501} Langganan: \u201C{0}\u201D"},"\u597D\uFF0C\u958B\u59CB\u505A \u2192":{"zh-Hans":"\u597D\uFF0C\u5F00\u59CB\u505A \u2192",en:"OK, start cooking \u2192",ja:"\u306F\u3044\u3001\u4F5C\u308A\u307E\u3059 \u2192",ko:"\uB124, \uB9CC\uB4E4\uAC8C\uC694 \u2192",id:"Oke, mulai masak \u2192"},\u6253\u70CA:{"zh-Hans":"\u6253\u70CA",en:"Close up",ja:"\u9589\u5E97",ko:"\uB9C8\uAC10",id:"Tutup kedai"},"\u4E0A\u6B21\u653E\u4E86\u6211\u4E0D\u8981\u7684\u6599\u2026\u9019\u6B21\u62DC\u8A17\u4E86":{"zh-Hans":"\u4E0A\u6B21\u653E\u4E86\u6211\u4E0D\u8981\u7684\u6599\u2026\u8FD9\u6B21\u62DC\u6258\u4E86",en:"Last time you added what I didn't want\u2026 please don't",ja:"\u524D\u56DE\u3044\u3089\u306A\u3044\u5177\u304C\u5165\u3063\u3066\u305F\u2026\u4ECA\u56DE\u306F\u983C\u3080\u306D",ko:"\uC9C0\uB09C\uBC88\uC5D4 \uBE7C \uB2EC\uB77C\uB294 \uAC78 \uB123\uC5C8\uC8E0\u2026 \uC774\uBC88\uC5D4 \uBD80\uD0C1\uD574\uC694",id:"Kemarin ada yang tidak saya mau\u2026 tolong ya"},"\u4E0A\u6B21\u90A3\u500B\u6211\u4E0D\u80FD\u5403\u7684\u2026\u4F60\u9084\u8A18\u5F97\u5427\uFF1F":{"zh-Hans":"\u4E0A\u6B21\u90A3\u4E2A\u6211\u4E0D\u80FD\u5403\u7684\u2026\u4F60\u8FD8\u8BB0\u5F97\u5427\uFF1F",en:"That thing I can't eat\u2026 you remember, right?",ja:"\u79C1\u304C\u98DF\u3079\u3089\u308C\u306A\u3044\u3084\u3064\u2026\u899A\u3048\u3066\u308B\u3088\u306D\uFF1F",ko:"\uC81C\uAC00 \uBABB \uBA39\uB294 \uAC70\u2026 \uAE30\uC5B5\uD558\uC8E0?",id:"Yang tidak bisa saya makan itu\u2026 masih ingat kan?"},"\u4E0A\u6B21\u5B83\u98DB\u8D77\u4F86\u90A3\u4E00\u4E0B\uFF0C\u6211\u7B11\u5230\u73FE\u5728":{"zh-Hans":"\u4E0A\u6B21\u5B83\u98DE\u8D77\u6765\u90A3\u4E00\u4E0B\uFF0C\u6211\u7B11\u5230\u73B0\u5728",en:"I'm still laughing about the one that flew",ja:"\u524D\u306B\u98DB\u3093\u3060\u3084\u3064\u3001\u307E\u3060\u7B11\u3063\u3066\u308B",ko:"\uC9C0\uB09C\uBC88\uC5D0 \uB0A0\uC544\uAC04 \uAC70, \uC544\uC9C1\uB3C4 \uC6C3\uACA8\uC694",id:"Yang terbang kemarin, saya masih tertawa"},"\u4ECA\u5929\u9084\u6703\u8868\u6F14\u98DB\u5929\u55CE\uFF1F":{"zh-Hans":"\u4ECA\u5929\u8FD8\u4F1A\u8868\u6F14\u98DE\u5929\u5417\uFF1F",en:"Any flying tricks today?",ja:"\u4ECA\u65E5\u3082\u98DB\u3070\u3059\u306E\uFF1F",ko:"\uC624\uB298\uB3C4 \uB0A0\uB9AC\uB098\uC694?",id:"Hari ini ada atraksi terbang lagi?"},"\u4E0A\u6B21\u90A3\u500B\u7126\u7684\u2026\u9019\u6B21\u62DC\u8A17\u4E86":{"zh-Hans":"\u4E0A\u6B21\u90A3\u4E2A\u7126\u7684\u2026\u8FD9\u6B21\u62DC\u6258\u4E86",en:"Last one was burnt\u2026 easy this time",ja:"\u524D\u56DE\u306F\u7126\u3052\u3066\u305F\u2026\u4ECA\u56DE\u306F\u304A\u9858\u3044\u306D",ko:"\uC9C0\uB09C\uBC88 \uD0C4 \uAC70\u2026 \uC774\uBC88\uC5D4 \uBD80\uD0C1\uD574\uC694",id:"Kemarin gosong\u2026 kali ini tolong ya"},"\u4E0A\u6B21\u6709\u9EDE\u7126\uFF0C\u4ECA\u5929\u706B\u5C0F\u4E00\u9EDE\u5594":{"zh-Hans":"\u4E0A\u6B21\u6709\u70B9\u7126\uFF0C\u4ECA\u5929\u706B\u5C0F\u4E00\u70B9\u5594",en:"It was a bit burnt last time, go gentle today",ja:"\u524D\u306F\u3061\u3087\u3063\u3068\u7126\u3052\u3066\u305F\u304B\u3089\u3001\u4ECA\u65E5\u306F\u5F31\u706B\u3067\u306D",ko:"\uC9C0\uB09C\uBC88\uC5D0 \uC0B4\uC9DD \uD0D4\uC73C\uB2C8 \uC624\uB298\uC740 \uC57D\uBD88\uB85C",id:"Kemarin agak gosong, hari ini apinya kecil ya"},"\u4E0A\u6B21\u88E1\u9762\u9084\u6C92\u719F\uFF0C\u4ECA\u5929\u714E\u4E45\u4E00\u9EDE\u5594":{"zh-Hans":"\u4E0A\u6B21\u91CC\u9762\u8FD8\u6CA1\u719F\uFF0C\u4ECA\u5929\u714E\u4E45\u4E00\u70B9\u5594",en:"The middle was raw last time, cook it longer",ja:"\u524D\u306F\u4E2D\u304C\u751F\u3060\u3063\u305F\u304B\u3089\u3001\u9577\u3081\u306B\u713C\u3044\u3066\u306D",ko:"\uC9C0\uB09C\uBC88\uC5D4 \uC18D\uC774 \uB35C \uC775\uC5C8\uC5B4\uC694. \uB354 \uAD6C\uC6CC \uC8FC\uC138\uC694",id:"Kemarin tengahnya mentah, panggang lebih lama ya"},"\u4E0A\u6B21\u662F\u534A\u719F\u6D41\u5FC3\u7248\u2026":{"zh-Hans":"\u4E0A\u6B21\u662F\u534A\u719F\u6D41\u5FC3\u7248\u2026",en:"Last time was the gooey-center edition\u2026",ja:"\u524D\u56DE\u306F\u4E2D\u3068\u308D\u3068\u308D\u7248\u3060\u3063\u305F\u306D\u2026",ko:"\uC9C0\uB09C\uBC88\uC740 \uBC18\uC219 \uBC84\uC804\uC774\uC5C8\uC8E0\u2026",id:"Kemarin versi tengah lumer\u2026"},\u4E0A\u6B21\u5C11\u4E86\u6211\u8981\u7684\u6599\u5594:{"zh-Hans":"\u4E0A\u6B21\u5C11\u4E86\u6211\u8981\u7684\u6599\u5594",en:"You left out what I asked for last time",ja:"\u524D\u56DE\u306F\u983C\u3093\u3060\u5177\u304C\u306A\u304B\u3063\u305F\u3088",ko:"\uC9C0\uB09C\uBC88\uC5D4 \uC8FC\uBB38\uD55C \uC7AC\uB8CC\uAC00 \uC5C6\uC5C8\uC5B4\uC694",id:"Kemarin pesanan saya kurang"},\u9019\u6B21\u4E0D\u8981\u6F0F\u6389\u6211\u9EDE\u7684\u5594:{"zh-Hans":"\u8FD9\u6B21\u4E0D\u8981\u6F0F\u6389\u6211\u70B9\u7684\u5594",en:"Don't miss anything this time",ja:"\u4ECA\u56DE\u306F\u5FD8\u308C\u306A\u3044\u3067\u306D",ko:"\uC774\uBC88\uC5D4 \uBE60\uB728\uB9AC\uC9C0 \uB9C8\uC138\uC694",id:"Kali ini jangan ada yang terlewat ya"},"\u4E0A\u6B21\u90A3\u4EFD\u8D85\u597D\u5403\uFF0C\u6211\u53C8\u4F86\u4E86\uFF01":{"zh-Hans":"\u4E0A\u6B21\u90A3\u4EFD\u8D85\u597D\u5403\uFF0C\u6211\u53C8\u6765\u4E86\uFF01",en:"Last one was amazing, so I'm back!",ja:"\u524D\u306E\u3059\u3054\u304F\u304A\u3044\u3057\u304B\u3063\u305F\u304B\u3089\u3001\u307E\u305F\u6765\u305F\uFF01",ko:"\uC9C0\uB09C\uBC88 \uAC8C \uC815\uB9D0 \uB9DB\uC788\uC5B4\uC11C \uB610 \uC654\uC5B4\uC694!",id:"Yang kemarin enak sekali, saya datang lagi!"},\u6211\u8DDF\u670B\u53CB\u70AB\u8000\u904E\u4E0A\u6B21\u7684\u7167\u7247\u4E86:{"zh-Hans":"\u6211\u8DDF\u670B\u53CB\u70AB\u8000\u8FC7\u4E0A\u6B21\u7684\u7167\u7247\u4E86",en:"I showed off last time's photo to my friends",ja:"\u524D\u306E\u5199\u771F\u3001\u53CB\u9054\u306B\u81EA\u6162\u3057\u305F\u3088",ko:"\uC9C0\uB09C\uBC88 \uC0AC\uC9C4 \uCE5C\uAD6C\uD55C\uD14C \uC790\uB791\uD588\uC5B4\uC694",id:"Foto yang kemarin sudah saya pamerkan ke teman"},"\u8766\u3001\u8766\u5B50\uFF01\uFF01\u81C9\u597D\u7662\uFF5E\u6211\u4E0D\u662F\u8AAA\u6703\u904E\u654F\u55CE\uFF01":{"zh-Hans":"\u867E\u3001\u867E\u5B50\uFF01\uFF01\u8138\u597D\u75D2\uFF5E\u6211\u4E0D\u662F\u8BF4\u4F1A\u8FC7\u654F\u5417\uFF01",en:"Sh-shrimp!! My face itches! I said I'm allergic!",ja:"\u3048\u3001\u3048\u3073\uFF01\uFF01\u9854\u304C\u304B\u3086\u3044\uFF5E\u30A2\u30EC\u30EB\u30AE\u30FC\u3063\u3066\u8A00\u3063\u305F\u3067\u3057\u3087\uFF01",ko:"\uC0C8, \uC0C8\uC6B0!! \uC5BC\uAD74\uC774 \uAC00\uB824\uC6CC~ \uC54C\uB808\uB974\uAE30\uB77C\uACE0 \uD588\uC796\uC544\uC694!",id:"U-udang!! Muka saya gatal! Kan saya bilang alergi!"},"\u6211\u4E0D\u662F\u8AAA{0}\u4E0D\u8981\u653E\u55CE\uFF01":{"zh-Hans":"\u6211\u4E0D\u662F\u8BF4{0}\u4E0D\u8981\u653E\u5417\uFF01",en:"I said no {0}!",ja:"{0}\u306F\u5165\u308C\u306A\u3044\u3067\u3063\u3066\u8A00\u3063\u305F\u306E\u306B\uFF01",ko:"{0} \uBE7C \uB2EC\uB77C\uACE0 \uD588\uC796\uC544\uC694!",id:"Kan saya bilang jangan pakai {0}!"},"\u54A6\uFF0C\u6211\u7684{0}\u5462\uFF1F":{"zh-Hans":"\u54A6\uFF0C\u6211\u7684{0}\u5462\uFF1F",en:"Huh, where's my {0}?",ja:"\u3042\u308C\u3001{0}\u306F\uFF1F",ko:"\uC5B4, \uC81C {0}\uB294\uC694?",id:"Lho, {0} saya mana?"},"\u54A6\uFF0C\u6211\u7684{0}\u5462\u2026\u6211\u8AAA\u5169\u628A\u8036\uFF1F":{"zh-Hans":"\u54A6\uFF0C\u6211\u7684{0}\u5462\u2026\u6211\u8BF4\u4E24\u628A\u8036\uFF1F",en:"Huh, my {0}\u2026 didn't I say two handfuls?",ja:"\u3042\u308C\u3001{0}\u2026\u4E8C\u3064\u304B\u307F\u3063\u3066\u8A00\u3063\u305F\u3088\u306D\uFF1F",ko:"\uC5B4, {0}\u2026 \uB450 \uC90C\uC774\uB77C\uACE0 \uD588\uB294\uB370\uC694?",id:"Lho, {0} saya\u2026 kan saya bilang dua genggam?"},"\u5C11\u4E86{0}\u5566\uFF0C\u4E0B\u6B21\u8A18\u5F97\u5594":{"zh-Hans":"\u5C11\u4E86{0}\u5566\uFF0C\u4E0B\u6B21\u8BB0\u5F97\u5594",en:"You forgot the {0}. Next time, remember!",ja:"{0}\u304C\u306A\u3044\u3088\u3001\u6B21\u306F\u5FD8\u308C\u306A\u3044\u3067\u306D",ko:"{0} \uBE60\uC84C\uC5B4\uC694. \uB2E4\uC74C\uC5D4 \uAE30\uC5B5\uD574\uC694",id:"{0}-nya kurang, lain kali ingat ya"},"\u6599\u662F\u5C0D\u7684\u2026\u53EF\u662F\u5B83\u525B\u525B\u662F\u4E0D\u662F\u98DB\u904E\uFF1F":{"zh-Hans":"\u6599\u662F\u5BF9\u7684\u2026\u53EF\u662F\u5B83\u521A\u521A\u662F\u4E0D\u662F\u98DE\u8FC7\uFF1F",en:"Right fillings\u2026 but did it just fly?",ja:"\u5177\u306F\u5408\u3063\u3066\u308B\u2026\u3067\u3082\u4ECA\u3001\u98DB\u3093\u3067\u306A\u304B\u3063\u305F\uFF1F",ko:"\uC7AC\uB8CC\uB294 \uB9DE\uB294\uB370\u2026 \uBC29\uAE08 \uB0A0\uC9C0 \uC54A\uC558\uC5B4\uC694?",id:"Isiannya benar\u2026 tapi tadi dia terbang, ya?"},"\u6709\u7167\u6211\u8AAA\u7684\uFF0C\u5C31\u662F\u7126\u4E86\u4E00\u9EDE\u2026":{"zh-Hans":"\u6709\u7167\u6211\u8BF4\u7684\uFF0C\u5C31\u662F\u7126\u4E86\u4E00\u70B9\u2026",en:"Just as I asked, only a bit burnt\u2026",ja:"\u6CE8\u6587\u901A\u308A\u3060\u3051\u3069\u3001\u3061\u3087\u3063\u3068\u7126\u3052\u3066\u308B\u2026",ko:"\uC8FC\uBB38\uB300\uB85C\uC778\uB370 \uC0B4\uC9DD \uD0D4\uB124\uC694\u2026",id:"Sesuai pesanan, cuma agak gosong\u2026"},"\u88E1\u9762\u9084\u662F\u7CCA\u7684\u8036\u2026":{"zh-Hans":"\u91CC\u9762\u8FD8\u662F\u7CCA\u7684\u8036\u2026",en:"The inside is still gooey\u2026",ja:"\u4E2D\u304C\u307E\u3060\u30C9\u30ED\u30C9\u30ED\u2026",ko:"\uC18D\uC774 \uC544\uC9C1 \uB35C \uC775\uC5C8\uC5B4\uC694\u2026",id:"Dalamnya masih mentah\u2026"},"\u592A\u5B8C\u7F8E\u4E86\uFF01\u6211\u8981\u62CD\u7167\uFF01":{"zh-Hans":"\u592A\u5B8C\u7F8E\u4E86\uFF01\u6211\u8981\u62CD\u7167\uFF01",en:"Perfect! I need a photo!",ja:"\u5B8C\u74A7\uFF01\u5199\u771F\u64AE\u3089\u305B\u3066\uFF01",ko:"\uC644\uBCBD\uD574\uC694! \uC0AC\uC9C4 \uCC0D\uC744\uB798\uC694!",id:"Sempurna! Saya mau foto!"},"\u5C31\u662F\u9019\u500B\u5473\u9053\uFF5E":{"zh-Hans":"\u5C31\u662F\u8FD9\u4E2A\u5473\u9053\uFF5E",en:"That's the taste~",ja:"\u3053\u306E\u5473\u3060\u3088\uFF5E",ko:"\uBC14\uB85C \uC774 \uB9DB\uC774\uC5D0\uC694~",id:"Ini dia rasanya~"},"\u7167\u6211\u8AAA\u7684\u505A\uFF0C\u8B9A\u5566\uFF01":{"zh-Hans":"\u7167\u6211\u8BF4\u7684\u505A\uFF0C\u8D5E\u5566\uFF01",en:"Exactly as ordered. Great!",ja:"\u6CE8\u6587\u901A\u308A\u3001\u6700\u9AD8\uFF01",ko:"\uC8FC\uBB38 \uADF8\uB300\uB85C, \uCD5C\uACE0!",id:"Persis pesanan, mantap!"},"\u597D\u5403\uFF01\u4E0B\u6B21\u9084\u8981\u4F86":{"zh-Hans":"\u597D\u5403\uFF01\u4E0B\u6B21\u8FD8\u8981\u6765",en:"Delicious! I'll be back",ja:"\u304A\u3044\u3057\u3044\uFF01\u307E\u305F\u6765\u308B\u306D",ko:"\uB9DB\uC788\uC5B4\uC694! \uB610 \uC62C\uAC8C\uC694",id:"Enak! Saya akan datang lagi"},"\u6C92\u653E{0}":{"zh-Hans":"\u6CA1\u653E{0}",en:"No {0}",ja:"{0}\u629C\u304D",ko:"{0} \uBE7C\uAE30",id:"Tanpa {0}"},"\u9910\u8CBB\uFF0B\u5C0F\u8CBB":{"zh-Hans":"\u9910\u8D39\uFF0B\u5C0F\u8D39",en:"Bill + tip",ja:"\u304A\u4EE3\uFF0B\u30C1\u30C3\u30D7",ko:"\uC2DD\uBE44 + \uD301",id:"Tagihan + tip"},"\u751F\u6C23\u8D70\u6389\u4E86\uFF0C\u6C92\u4ED8\u9322":{"zh-Hans":"\u751F\u6C14\u8D70\u6389\u4E86\uFF0C\u6CA1\u4ED8\u94B1",en:"Stormed off without paying",ja:"\u6012\u3063\u3066\u5E30\u3063\u305F\uFF08\u652F\u6255\u3044\u306A\u3057\uFF09",ko:"\uD654\uB098\uC11C \uB3C8\uB3C4 \uC548 \uB0B4\uACE0 \uAC14\uC5B4\uC694",id:"Pergi marah tanpa membayar"},"\u4ECA\u5929\u5171 {0}":{"zh-Hans":"\u4ECA\u5929\u5171 {0}",en:"Today {0}",ja:"\u672C\u65E5 {0}",ko:"\uC624\uB298 {0}",id:"Hari ini {0}"},"\u4E0B\u4E00\u4F4D\u5BA2\u4EBA \u2192":{"zh-Hans":"\u4E0B\u4E00\u4F4D\u5BA2\u4EBA \u2192",en:"Next guest \u2192",ja:"\u6B21\u306E\u304A\u5BA2\u3055\u3093 \u2192",ko:"\uB2E4\uC74C \uC190\uB2D8 \u2192",id:"Tamu berikutnya \u2192"},"\u{1F4F8} \u5206\u4EAB\u7167\u7247":{"zh-Hans":"\u{1F4F8} \u5206\u4EAB\u7167\u7247",en:"\u{1F4F8} Share photo",ja:"\u{1F4F8} \u5199\u771F\u3092\u5171\u6709",ko:"\u{1F4F8} \uC0AC\uC9C4 \uACF5\uC720",id:"\u{1F4F8} Bagikan foto"},"\u6253\u70CA\u4E86 \u{1F3EE}":{"zh-Hans":"\u6253\u70CA\u4E86 \u{1F3EE}",en:"Closed for the night \u{1F3EE}",ja:"\u9589\u5E97\u3057\u307E\u3057\u305F \u{1F3EE}",ko:"\uC601\uC5C5 \uC885\uB8CC \u{1F3EE}",id:"Kedai tutup \u{1F3EE}"},"\u62DB\u5F85\u4E86 {0} \u4F4D\u5BA2\u4EBA":{"zh-Hans":"\u62DB\u5F85\u4E86 {0} \u4F4D\u5BA2\u4EBA",en:"Guests served: {0}",ja:"\u63A5\u5BA2\u3057\u305F\u304A\u5BA2\u3055\u3093\uFF1A{0}\u4EBA",ko:"\uB300\uC811\uD55C \uC190\uB2D8: {0}\uBA85",id:"Tamu dilayani: {0}"},\u6536\u5165:{"zh-Hans":"\u6536\u5165",en:"Earnings",ja:"\u58F2\u4E0A",ko:"\uC218\uC785",id:"Pendapatan"},\u518D\u958B\u4E00\u5929:{"zh-Hans":"\u518D\u5F00\u4E00\u5929",en:"Another day",ja:"\u3082\u3046\u4E00\u65E5",ko:"\uD558\uB8E8 \uB354",id:"Buka lagi"},"{0}\u62CD\u7684\u5927\u962A\u71D2":{"zh-Hans":"{0}\u62CD\u7684\u5927\u962A\u70E7",en:"Okonomiyaki, photo by {0}",ja:"{0}\u304C\u64AE\u3063\u305F\u304A\u597D\u307F\u713C\u304D",ko:"{0} \uB2D8\uC774 \uCC0D\uC740 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki foto {0}"},"\u6211\u7684\u5927\u962A\u71D2\u88AB\u5BA2\u4EBA\u62CD\u7167\u4E86\uFF01{0}":{"zh-Hans":"\u6211\u7684\u5927\u962A\u70E7\u88AB\u5BA2\u4EBA\u62CD\u7167\u4E86\uFF01{0}",en:"A guest took a photo of my okonomiyaki! {0}",ja:"\u304A\u5BA2\u3055\u3093\u304C\u79C1\u306E\u304A\u597D\u307F\u713C\u304D\u3092\u64AE\u3063\u3066\u304F\u308C\u305F\uFF01{0}",ko:"\uC190\uB2D8\uC774 \uB0B4 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4\uB97C \uCC0D\uC5C8\uC5B4\uC694! {0}",id:"Tamu memotret okonomiyaki saya! {0}"},"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B":{"zh-Hans":"\u5E72\u676F\uFF01\u5C45\u9152\u5C4B",en:"Kanpai! Izakaya",ja:"\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B",ko:"\uAC74\uBC30! \uC774\uC790\uCE74\uC57C",id:"Kanpai! Izakaya"},"\u5657\u54C8\u54C8\u54C8\uFF01\u98DB\u8D77\u4F86\u4E86\uFF01":{"zh-Hans":"\u5657\u54C8\u54C8\u54C8\uFF01\u98DE\u8D77\u6765\u4E86\uFF01",en:"Pfft hahaha! It flew!",ja:"\u3076\u306F\u306F\uFF01\u98DB\u3093\u3060\uFF01",ko:"\uD478\uD558\uD558! \uB0A0\uC544\uAC14\uC5B4!",id:"Pfft hahaha! Terbang!"},\u5929\u304B\u3059:{"zh-Hans":"\u5929\u304B\u3059",en:"Tempura",ja:"\u5929\u304B\u3059",ko:"\uD280\uAE40 \uBD80\uC2A4\uB7EC\uAE30",id:"Tempura"},\u7D05\u8591:{"zh-Hans":"\u7EA2\u59DC",en:"Ginger",ja:"\u7D05\u3057\u3087\u3046\u304C",ko:"\uCD08\uC0DD\uAC15",id:"Jahe"},\u8525\u82B1:{"zh-Hans":"\u8471\u82B1",en:"Scallion",ja:"\u306D\u304E",ko:"\uD30C",id:"Bawang"},\u9EBB\u7CEC:{"zh-Hans":"\u9EBB\u7CEC",en:"Mochi",ja:"\u3082\u3061",ko:"\uB5A1",id:"Mochi"},\u660E\u592A\u5B50:{"zh-Hans":"\u660E\u592A\u5B50",en:"Mentaiko",ja:"\u660E\u592A\u5B50",ko:"\uBA85\uB780",id:"Mentaiko"},\u8FA3\u7F8E\u4E43\u6ECB:{"zh-Hans":"\u8FA3\u7F8E\u4E43\u6ECB",en:"Spicy mayo",ja:"\u8F9B\u5B50\u30DE\u30E8",ko:"\uB9E4\uC6B4 \uB9C8\uC694",id:"Mayo pedas"},\u98DB\u5929\u5927\u962A\u71D2:{"zh-Hans":"\u98DE\u5929\u5927\u962A\u70E7",en:"Flying Okonomiyaki",ja:"\u7A7A\u98DB\u3076\u304A\u597D\u307F\u713C\u304D",ko:"\uD558\uB298\uC744 \uB098\uB294 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Terbang"},"\u7FFB\u9762\u7684\u6642\u5019\u2026\u2026\u529B\u6C23\u4E5F\u592A\u5927\u4E86\u5427\uFF1F":{"zh-Hans":"\u7FFB\u9762\u7684\u65F6\u5019\u2026\u2026\u529B\u6C14\u4E5F\u592A\u5927\u4E86\u5427\uFF1F",en:"When flipping\u2026 that's a lot of muscle, isn't it?",ja:"\u8FD4\u3059\u3068\u304D\u2026\u529B\u304C\u5F37\u3059\u304E\u306A\u3044\uFF1F",ko:"\uB4A4\uC9D1\uC744 \uB54C\u2026 \uD798\uC774 \uB108\uBB34 \uC138\uC9C0 \uC54A\uC544\uC694?",id:"Saat membalik\u2026 tenaganya kebesaran, ya?"},"\u5B83\u98DB\u8D77\u4F86\u7684\u90A3\u4E00\u77AC\u9593\uFF0C\u6211\u770B\u898B\u4E86\u81EA\u7531":{"zh-Hans":"\u5B83\u98DE\u8D77\u6765\u7684\u90A3\u4E00\u77AC\u95F4\uFF0C\u6211\u770B\u89C1\u4E86\u81EA\u7531",en:"The moment it flew, I saw freedom",ja:"\u98DB\u3093\u3060\u77AC\u9593\u3001\u81EA\u7531\u304C\u898B\u3048\u305F",ko:"\uB0A0\uC544\uC624\uB978 \uC21C\uAC04, \uC790\uC720\uB97C \uBD24\uC5B4\uC694",id:"Saat ia terbang, saya melihat kebebasan"},"\u9435\u677F\u8AAA\uFF1A\u4F60\u56DE\u4F86\u5566":{"zh-Hans":"\u94C1\u677F\u8BF4\uFF1A\u4F60\u56DE\u6765\u5566",en:"The griddle said: welcome back",ja:"\u9244\u677F\u300C\u304A\u304B\u3048\u308A\u300D",ko:"\uCCA0\uD310: \uB2E4\uB140\uC654\uC5B4?",id:"Panggangan bilang: selamat datang kembali"},"\u5728\u7A7A\u4E2D\u8F49\u4E86\u4E00\u5708\u534A\uFF0C\u843D\u5730\u9084\u6709\u9EDE\u5E25":{"zh-Hans":"\u5728\u7A7A\u4E2D\u8F6C\u4E86\u4E00\u5708\u534A\uFF0C\u843D\u5730\u8FD8\u6709\u70B9\u5E05",en:"One and a half spins, and a stylish landing",ja:"\u4E00\u56DE\u8EE2\u534A\u3057\u3066\u3001\u7740\u5730\u3082\u6C7A\u307E\u3063\u305F",ko:"\uD55C \uBC14\uD034 \uBC18 \uB3CC\uACE0 \uCC29\uC9C0\uB3C4 \uBA4B\uC9D0",id:"Berputar satu setengah kali, mendaratnya keren"},\u70AD\u70E4\u5927\u962A\u71D2:{"zh-Hans":"\u70AD\u70E4\u5927\u962A\u70E7",en:"Charcoal Okonomiyaki",ja:"\u70AD\u713C\u304D\u304A\u597D\u307F\u713C\u304D",ko:"\uC22F\uBD88 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Arang"},"\u6709\u6C92\u6709\u53EF\u80FD\u2026\u2026\u714E\u592A\u4E45\u4E86\uFF1F":{"zh-Hans":"\u6709\u6CA1\u6709\u53EF\u80FD\u2026\u2026\u714E\u592A\u4E45\u4E86\uFF1F",en:"Could it be\u2026 grilled too long?",ja:"\u3082\u3057\u304B\u3057\u3066\u2026\u713C\u304D\u3059\u304E\uFF1F",ko:"\uD639\uC2DC\u2026 \uB108\uBB34 \uC624\uB798 \uAD6C\uC6E0\uB098?",id:"Jangan-jangan\u2026 kelamaan dipanggang?"},"\u9019\u4E0D\u662F\u7126\u6389\uFF0C\u9019\u662F\u70AD\u706B\u98A8\u5473":{"zh-Hans":"\u8FD9\u4E0D\u662F\u7126\u6389\uFF0C\u8FD9\u662F\u70AD\u706B\u98CE\u5473",en:"Not burnt. That's charcoal flavor",ja:"\u7126\u3052\u3058\u3083\u306A\u3044\u3001\u70AD\u706B\u306E\u98A8\u5473\u3067\u3059",ko:"\uD0C4 \uAC8C \uC544\uB2C8\uB77C \uC22F\uBD88 \uD5A5\uC774\uC5D0\uC694",id:"Bukan gosong, ini aroma arang"},\u54AC\u4E0B\u53BB\u6703\u767C\u51FA\u5580\u6ECB\u5580\u6ECB\u7684\u8072\u97F3:{"zh-Hans":"\u54AC\u4E0B\u53BB\u4F1A\u53D1\u51FA\u5580\u6ECB\u5580\u6ECB\u7684\u58F0\u97F3",en:"It goes crunch-crunch when you bite",ja:"\u304B\u3080\u3068\u30D0\u30EA\u30D0\u30EA\u97F3\u304C\u3059\u308B",ko:"\uC539\uC73C\uBA74 \uBC14\uC0AD\uBC14\uC0AD \uC18C\uB9AC\uAC00 \uB098\uC694",id:"Berbunyi kriuk-kriuk saat digigit"},\u9694\u58C1\u684C\u4EE5\u70BA\u6211\u5011\u5728\u70E4\u8089:{"zh-Hans":"\u9694\u58C1\u684C\u4EE5\u4E3A\u6211\u4EEC\u5728\u70E4\u8089",en:"The next table thinks we're having a barbecue",ja:"\u96A3\u306E\u5E2D\u306F\u713C\u8089\u3060\u3068\u601D\u3063\u3066\u308B",ko:"\uC606 \uD14C\uC774\uBE14\uC740 \uACE0\uAE30 \uAD7D\uB294 \uC904 \uC54C\uC544\uC694",id:"Meja sebelah mengira kita sedang barbeku"},\u751F\u751F\u7684\u5927\u962A\u71D2:{"zh-Hans":"\u751F\u751F\u7684\u5927\u962A\u70E7",en:"Raw Okonomiyaki",ja:"\u751F\u713C\u3051\u304A\u597D\u307F\u713C\u304D",ko:"\uB35C \uC775\uC740 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Mentah"},"\u9084\u6C92\u719F\u5C31\u6025\u8457\u7FFB\u9762\u6703\u600E\u6A23\uFF1F":{"zh-Hans":"\u8FD8\u6CA1\u719F\u5C31\u6025\u7740\u7FFB\u9762\u4F1A\u600E\u6837\uFF1F",en:"What if you flip before it's cooked?",ja:"\u713C\u3051\u308B\u524D\u306B\u8FD4\u3059\u3068\u3069\u3046\u306A\u308B\uFF1F",ko:"\uC775\uAE30 \uC804\uC5D0 \uB4A4\uC9D1\uC73C\uBA74?",id:"Bagaimana kalau dibalik sebelum matang?"},"\u9EB5\u7CCA\u9084\u5728\u6D41\u52D5\uFF0C\u5B83\u9084\u6C92\u6E96\u5099\u597D\u9762\u5C0D\u4E16\u754C":{"zh-Hans":"\u9762\u7CCA\u8FD8\u5728\u6D41\u52A8\uFF0C\u5B83\u8FD8\u6CA1\u51C6\u5907\u597D\u9762\u5BF9\u4E16\u754C",en:"Still runny. It's not ready to face the world",ja:"\u751F\u5730\u304C\u307E\u3060\u6D41\u308C\u3066\u308B\u3002\u4E16\u306B\u51FA\u308B\u6E96\u5099\u304C\u3067\u304D\u3066\u306A\u3044",ko:"\uBC18\uC8FD\uC774 \uC544\uC9C1 \uD758\uB7EC\uC694. \uC138\uC0C1\uC5D0 \uB098\uC62C \uC900\uBE44\uAC00 \uC548 \uB410\uC5B4\uC694",id:"Adonannya masih mengalir. Ia belum siap menghadapi dunia"},"\u5916\u9762\u770B\u8D77\u4F86\u9084\u884C\uFF0C\u88E1\u9762\u5728\u5192\u6CE1":{"zh-Hans":"\u5916\u9762\u770B\u8D77\u6765\u8FD8\u884C\uFF0C\u91CC\u9762\u5728\u5192\u6CE1",en:"Looks fine outside, bubbling inside",ja:"\u5916\u306F\u826F\u3055\u305D\u3046\u3001\u4E2D\u306F\u3076\u304F\u3076\u304F",ko:"\uAC89\uC740 \uAD1C\uCC2E\uC740\uB370 \uC18D\uC740 \uBCF4\uAE00\uBCF4\uAE00",id:"Luarnya oke, dalamnya masih berbuih"},"\u9019\u53EB\u534A\u719F\u6D41\u5FC3\uFF0C\u807D\u8D77\u4F86\u6BD4\u8F03\u9AD8\u7D1A":{"zh-Hans":"\u8FD9\u53EB\u534A\u719F\u6D41\u5FC3\uFF0C\u542C\u8D77\u6765\u6BD4\u8F83\u9AD8\u7EA7",en:"Call it \u201Cmolten center.\u201D Sounds fancier",ja:"\u300C\u534A\u719F\u3068\u308D\u308A\u300D\u3068\u8A00\u3048\u3070\u9AD8\u7D1A\u3063\u307D\u3044",ko:"\uBC18\uC219 \uCD09\uCD09\uC774\uB77C\uACE0 \uD558\uBA74 \uACE0\uAE09\uC838\uC694",id:"Sebut saja \u201Clumer di tengah\u201D, lebih mewah"},\u647A\u7D19\u5927\u962A\u71D2:{"zh-Hans":"\u6298\u7EB8\u5927\u962A\u70E7",en:"Origami Okonomiyaki",ja:"\u6298\u308A\u7D19\u304A\u597D\u307F\u713C\u304D",ko:"\uC885\uC774\uC811\uAE30 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Origami"},"\u7FFB\u9762\u6642\u624B\u8EDF\u4E86\u4E00\u4E0B\u2026\u2026":{"zh-Hans":"\u7FFB\u9762\u65F6\u624B\u8F6F\u4E86\u4E00\u4E0B\u2026\u2026",en:"A wobbly wrist on the flip\u2026",ja:"\u8FD4\u3059\u3068\u304D\u624B\u304C\u3086\u308B\u3093\u3060\u2026",ko:"\uB4A4\uC9D1\uC744 \uB54C \uC190\uC5D0 \uD798\uC774 \uBE60\uC838\uC11C\u2026",id:"Tangannya lemas saat membalik\u2026"},"\u7FFB\u5230\u4E00\u534A\u5C31\u653E\u68C4\u4E86\uFF0C\u8DDF\u6211\u7684\u4EBA\u751F\u4E00\u6A23":{"zh-Hans":"\u7FFB\u5230\u4E00\u534A\u5C31\u653E\u5F03\u4E86\uFF0C\u8DDF\u6211\u7684\u4EBA\u751F\u4E00\u6837",en:"Gave up halfway through the flip, like my life",ja:"\u8FD4\u3059\u9014\u4E2D\u3067\u8AE6\u3081\u305F\u3002\u4EBA\u751F\u307F\u305F\u3044\u306B",ko:"\uB4A4\uC9D1\uB2E4 \uC911\uAC04\uC5D0 \uD3EC\uAE30, \uB0B4 \uC778\uC0DD\uCC98\uB7FC",id:"Menyerah di tengah balikan, seperti hidupku"},\u5C0D\u6298\u8D77\u4F86\u525B\u597D\u53EF\u4EE5\u62FF\u8457\u8D70:{"zh-Hans":"\u5BF9\u6298\u8D77\u6765\u521A\u597D\u53EF\u4EE5\u62FF\u7740\u8D70",en:"Folded in half, perfect to go",ja:"\u534A\u5206\u306B\u6298\u308C\u3066\u6301\u3061\u6B69\u304D\u306B\u3074\u3063\u305F\u308A",ko:"\uBC18\uC73C\uB85C \uC811\uD600\uC11C \uB4E4\uACE0 \uAC00\uAE30 \uB531",id:"Terlipat dua, pas untuk dibawa"},"\u9019\u662F\u5927\u962A\u71D2\uFF0C\u4E5F\u662F\u53EF\u9E97\u9905":{"zh-Hans":"\u8FD9\u662F\u5927\u962A\u70E7\uFF0C\u4E5F\u662F\u53EF\u4E3D\u997C",en:"It's okonomiyaki, and also a cr\xEApe",ja:"\u304A\u597D\u307F\u713C\u304D\u3067\u3042\u308A\u3001\u30AF\u30EC\u30FC\u30D7\u3067\u3082\u3042\u308B",ko:"\uC624\uCF54\uB178\uBBF8\uC57C\uD0A4\uC774\uC790 \uD06C\uB808\uD398",id:"Ini okonomiyaki, sekaligus cr\xEApe"},\u9EB5\u7CCA\u6E6F:{"zh-Hans":"\u9762\u7CCA\u6C64",en:"Batter Soup",ja:"\u751F\u5730\u30B9\u30FC\u30D7",ko:"\uBC18\uC8FD \uC218\uD504",id:"Sup Adonan"},"\u9AD8\u6E6F\u662F\u4E0D\u662F\u5012\u592A\u591A\u4E86\uFF1F":{"zh-Hans":"\u9AD8\u6C64\u662F\u4E0D\u662F\u5012\u592A\u591A\u4E86\uFF1F",en:"Too much broth, maybe?",ja:"\u51FA\u6C41\u3092\u5165\u308C\u3059\u304E\u305F\uFF1F",ko:"\uC721\uC218\uB97C \uB108\uBB34 \uBD80\uC5C8\uB098?",id:"Kaldunya kebanyakan, ya?"},\u5B83\u5728\u9435\u677F\u4E0A\u6D41\u6210\u4E86\u4E00\u689D\u6CB3:{"zh-Hans":"\u5B83\u5728\u94C1\u677F\u4E0A\u6D41\u6210\u4E86\u4E00\u6761\u6CB3",en:"It became a river on the griddle",ja:"\u9244\u677F\u306E\u4E0A\u3067\u5DDD\u306B\u306A\u3063\u305F",ko:"\uCCA0\uD310 \uC704\uC5D0 \uAC15\uC774 \uD758\uB7EC\uC694",id:"Ia mengalir jadi sungai di panggangan"},\u7528\u6E6F\u5319\u5403\u4E5F\u53EF\u4EE5:{"zh-Hans":"\u7528\u6C64\u5319\u5403\u4E5F\u53EF\u4EE5",en:"A spoon works too",ja:"\u30B9\u30D7\u30FC\u30F3\u3067\u98DF\u3079\u3066\u3082\u3044\u3044",ko:"\uC21F\uAC00\uB77D\uC73C\uB85C \uBA39\uC5B4\uB3C4 \uB3FC\uC694",id:"Makan pakai sendok juga boleh"},"\u9AD8\u6E6F\u5473\u5F88\u8DB3\uFF0C\u5F62\u72C0\u5F88\u81EA\u7531":{"zh-Hans":"\u9AD8\u6C64\u5473\u5F88\u8DB3\uFF0C\u5F62\u72B6\u5F88\u81EA\u7531",en:"Very brothy, very free-form",ja:"\u51FA\u6C41\u306F\u305F\u3063\u3077\u308A\u3001\u5F62\u306F\u81EA\u7531",ko:"\uC721\uC218 \uB9DB \uC9C4\uD558\uACE0 \uBAA8\uC591\uC740 \uC790\uC720",id:"Kaldunya mantap, bentuknya bebas"},\u5927\u962A\u71D2\u78DA:{"zh-Hans":"\u5927\u962A\u70E7\u7816",en:"Okonomiyaki Brick",ja:"\u304A\u597D\u307F\u713C\u304D\u30EC\u30F3\u30AC",ko:"\uC624\uCF54\uB178\uBBF8\uC57C\uD0A4 \uBCBD\uB3CC",id:"Batu Bata Okonomiyaki"},"\u9EB5\u7C89\u653E\u8D85\u591A\uFF0C\u9AD8\u6E6F\u537B\u5F88\u5C11":{"zh-Hans":"\u9762\u7C89\u653E\u8D85\u591A\uFF0C\u9AD8\u6C64\u5374\u5F88\u5C11",en:"Lots of flour, hardly any broth",ja:"\u7C89\u306F\u5C71\u76DB\u308A\u3001\u51FA\u6C41\u306F\u3061\u3087\u3063\u3074\u308A",ko:"\uBC00\uAC00\uB8E8\uB294 \uC794\uB729, \uC721\uC218\uB294 \uC870\uAE08",id:"Tepung banyak sekali, kaldu sedikit"},\u53EF\u4EE5\u62FF\u4F86\u84CB\u623F\u5B50:{"zh-Hans":"\u53EF\u4EE5\u62FF\u6765\u76D6\u623F\u5B50",en:"You could build a house with it",ja:"\u5BB6\u304C\u5EFA\u3066\u3089\u308C\u305D\u3046",ko:"\uC9D1\uB3C4 \uC9D3\uACA0\uC5B4\uC694",id:"Bisa dipakai membangun rumah"},"\u5BC6\u5EA6\u5F88\u9AD8\uFF0C\u4E00\u53E3\u9802\u4E09\u53E3":{"zh-Hans":"\u5BC6\u5EA6\u5F88\u9AD8\uFF0C\u4E00\u53E3\u9876\u4E09\u53E3",en:"So dense, one bite counts as three",ja:"\u5BC6\u5EA6\u304C\u9AD8\u304F\u3066\u4E00\u53E3\u304C\u4E09\u53E3\u5206",ko:"\uBC00\uB3C4\uAC00 \uB192\uC544 \uD55C \uC785\uC774 \uC138 \uC785",id:"Padat sekali, satu gigitan setara tiga"},\u54AC\u4E0B\u53BB\u7684\u6642\u5019\u7259\u9F52\u5728\u601D\u8003\u4EBA\u751F:{"zh-Hans":"\u54AC\u4E0B\u53BB\u7684\u65F6\u5019\u7259\u9F7F\u5728\u601D\u8003\u4EBA\u751F",en:"Your teeth rethink life with each bite",ja:"\u304B\u3080\u305F\u3073\u6B6F\u304C\u4EBA\u751F\u3092\u8003\u3048\u308B",ko:"\uC539\uC744 \uB54C \uC774\uAC00 \uC778\uC0DD\uC744 \uACE0\uBBFC\uD574\uC694",id:"Saat digigit, gigimu merenungi hidup"},\u51B0\u7BB1\u6E05\u7A7A\u71D2:{"zh-Hans":"\u51B0\u7BB1\u6E05\u7A7A\u70E7",en:"Fridge Cleanout",ja:"\u51B7\u8535\u5EAB\u4E00\u6383\u713C\u304D",ko:"\uB0C9\uC7A5\uACE0 \uD138\uC774 \uAD6C\uC774",id:"Pembersih Kulkas"},\u628A\u6599\u53F0\u4E0A\u7684\u6599\u5168\u90E8\u90FD\u52A0\u9032\u53BB:{"zh-Hans":"\u628A\u6599\u53F0\u4E0A\u7684\u6599\u5168\u90E8\u90FD\u52A0\u8FDB\u53BB",en:"Put in everything on the counter",ja:"\u53F0\u306E\u5177\u3092\u5168\u90E8\u5165\u308C\u308B",ko:"\uC7AC\uB8CC\uB300\uC758 \uC7AC\uB8CC\uB97C \uC804\uBD80 \uB123\uAE30",id:"Masukkan semua bahan di meja"},\u6BCF\u4E00\u53E3\u90FD\u662F\u4E0D\u540C\u7684\u9A5A\u559C:{"zh-Hans":"\u6BCF\u4E00\u53E3\u90FD\u662F\u4E0D\u540C\u7684\u60CA\u559C",en:"A new surprise in every bite",ja:"\u4E00\u53E3\u3054\u3068\u306B\u9055\u3046\u30B5\u30D7\u30E9\u30A4\u30BA",ko:"\uD55C \uC785\uB9C8\uB2E4 \uB2E4\uB978 \uB180\uB77C\uC6C0",id:"Setiap gigitan kejutan berbeda"},\u51B0\u7BB1\u8AAA\u8B1D\u8B1D\u4F60:{"zh-Hans":"\u51B0\u7BB1\u8BF4\u8C22\u8C22\u4F60",en:"Your fridge says thanks",ja:"\u51B7\u8535\u5EAB\u304C\u3042\u308A\u304C\u3068\u3046\u3063\u3066",ko:"\uB0C9\uC7A5\uACE0\uAC00 \uACE0\uB9D9\uB300\uC694",id:"Kulkasmu berterima kasih"},"\u9019\u4E0D\u662F\u5927\u962A\u71D2\uFF0C\u9019\u662F\u4E00\u5834\u6D3E\u5C0D":{"zh-Hans":"\u8FD9\u4E0D\u662F\u5927\u962A\u70E7\uFF0C\u8FD9\u662F\u4E00\u573A\u6D3E\u5BF9",en:"This isn't a pancake, it's a party",ja:"\u3053\u308C\u306F\u3082\u3046\u304A\u597D\u307F\u713C\u304D\u3058\u3083\u306A\u304F\u3066\u30D1\u30FC\u30C6\u30A3\u30FC",ko:"\uC774\uAC74 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4\uAC00 \uC544\uB2C8\uB77C \uD30C\uD2F0",id:"Ini bukan okonomiyaki, ini pesta"},\u91AC\u6C41\u6D77\u562F:{"zh-Hans":"\u9171\u6C41\u6D77\u5578",en:"Sauce Tsunami",ja:"\u30BD\u30FC\u30B9\u306E\u6D25\u6CE2",ko:"\uC18C\uC2A4 \uC4F0\uB098\uBBF8",id:"Tsunami Saus"},\u91AC\u6C41\u5237\u5230\u770B\u4E0D\u898B\u9EB5\u7CCA:{"zh-Hans":"\u9171\u6C41\u5237\u5230\u770B\u4E0D\u89C1\u9762\u7CCA",en:"Brush sauce until the batter disappears",ja:"\u751F\u5730\u304C\u898B\u3048\u306A\u3044\u307B\u3069\u30BD\u30FC\u30B9\u3092\u5857\u308B",ko:"\uBC18\uC8FD\uC774 \uC548 \uBCF4\uC774\uAC8C \uC18C\uC2A4 \uBC14\uB974\uAE30",id:"Oles saus sampai adonannya tak terlihat"},\u91AC\u6C41\u591A\u5230\u53EF\u4EE5\u6E38\u6CF3:{"zh-Hans":"\u9171\u6C41\u591A\u5230\u53EF\u4EE5\u6E38\u6CF3",en:"Enough sauce to swim in",ja:"\u6CF3\u3052\u308B\u307B\u3069\u306E\u30BD\u30FC\u30B9",ko:"\uC218\uC601\uD574\uB3C4 \uB420 \uB9CC\uD07C\uC758 \uC18C\uC2A4",id:"Sausnya bisa direnangi"},"\u4E0B\u9762\u6709\u5927\u962A\u71D2\u55CE\uFF1F\u6211\u76F8\u4FE1\u6709":{"zh-Hans":"\u4E0B\u9762\u6709\u5927\u962A\u70E7\u5417\uFF1F\u6211\u76F8\u4FE1\u6709",en:"Is there a pancake under there? I believe so",ja:"\u4E0B\u306B\u304A\u597D\u307F\u713C\u304D\u306F\u3042\u308B\uFF1F\u3042\u308B\u3068\u4FE1\u3058\u3066\u308B",ko:"\uBC11\uC5D0 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4\uAC00 \uC788\uB098? \uC788\uB2E4\uACE0 \uBBFF\uC5B4\uC694",id:"Ada okonomiyaki di bawahnya? Saya percaya ada"},\u5FA1\u597D\u71D2\u91AC\u7684\u516C\u53F8\u6703\u60F3\u8ACB\u4F60\u4EE3\u8A00:{"zh-Hans":"\u5FA1\u597D\u70E7\u9171\u7684\u516C\u53F8\u4F1A\u60F3\u8BF7\u4F60\u4EE3\u8A00",en:"The sauce company wants you in their ads",ja:"\u30BD\u30FC\u30B9\u4F1A\u793E\u304B\u3089CM\u306E\u4F9D\u983C\u304C\u6765\u305D\u3046",ko:"\uC18C\uC2A4 \uD68C\uC0AC\uAC00 \uAD11\uACE0 \uBAA8\uB378\uB85C \uBD80\uB974\uACA0\uC5B4\uC694",id:"Pabrik sausnya ingin menjadikanmu bintang iklan"},\u7F8E\u4E43\u6ECB\u96EA\u539F:{"zh-Hans":"\u7F8E\u4E43\u6ECB\u96EA\u539F",en:"Mayo Snowfield",ja:"\u30DE\u30E8\u306E\u96EA\u539F",ko:"\uB9C8\uC694 \uC124\uC6D0",id:"Padang Salju Mayo"},\u7F8E\u4E43\u6ECB\u64E0\u5230\u6EFF\u51FA\u4F86:{"zh-Hans":"\u7F8E\u4E43\u6ECB\u6324\u5230\u6EE1\u51FA\u6765",en:"Squeeze mayo until it overflows",ja:"\u3042\u3075\u308C\u308B\u307B\u3069\u30DE\u30E8\u3092\u304B\u3051\u308B",ko:"\uB9C8\uC694\uAC00 \uB118\uCE58\uB3C4\uB85D \uC9DC\uAE30",id:"Semprot mayo sampai meluber"},"\u4E00\u7247\u767D\u832B\u832B\uFF0C\u597D\u4E7E\u6DE8":{"zh-Hans":"\u4E00\u7247\u767D\u832B\u832B\uFF0C\u597D\u5E72\u51C0",en:"All white, so pristine",ja:"\u4E00\u9762\u771F\u3063\u767D\u3001\u6E05\u3089\u304B",ko:"\uC628\uD1B5 \uD558\uC597\uACE0 \uAE68\uB057\uD574\uC694",id:"Putih semua, bersih sekali"},\u7F8E\u4E43\u6ECB\u661F\u4EBA\u6703\u5F88\u559C\u6B61:{"zh-Hans":"\u7F8E\u4E43\u6ECB\u661F\u4EBA\u4F1A\u5F88\u559C\u6B22",en:"Mayo lovers will adore it",ja:"\u30DE\u30E8\u30E9\u30FC\u5927\u6B53\u559C",ko:"\uB9C8\uC694 \uB355\uD6C4\uAC00 \uC88B\uC544\uD574\uC694",id:"Pencinta mayo pasti suka"},\u9019\u662F\u51AC\u5929\u9650\u5B9A\u53E3\u5473:{"zh-Hans":"\u8FD9\u662F\u51AC\u5929\u9650\u5B9A\u53E3\u5473",en:"A winter-only flavor",ja:"\u51AC\u5B63\u9650\u5B9A\u306E\u5473",ko:"\uACA8\uC6B8 \uD55C\uC815 \uB9DB",id:"Rasa edisi musim dingin"},\u7D20\u984F\u5927\u962A\u71D2:{"zh-Hans":"\u7D20\u989C\u5927\u962A\u70E7",en:"Bare-Faced Okonomiyaki",ja:"\u3059\u3063\u3074\u3093\u304A\u597D\u307F\u713C\u304D",ko:"\uBBFC\uB0AF \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Polos"},"\u4EC0\u9EBC\u91AC\u90FD\u4E0D\u5237\u6703\u600E\u6A23\uFF1F":{"zh-Hans":"\u4EC0\u4E48\u9171\u90FD\u4E0D\u5237\u4F1A\u600E\u6837\uFF1F",en:"What if you add no sauce at all?",ja:"\u4F55\u3082\u5857\u3089\u306A\u3044\u3068\u3069\u3046\u306A\u308B\uFF1F",ko:"\uC18C\uC2A4\uB97C \uC544\uC608 \uC548 \uBC14\uB974\uBA74?",id:"Bagaimana kalau tanpa saus sama sekali?"},\u7D20\u984F\u4E5F\u5F88\u6709\u81EA\u4FE1:{"zh-Hans":"\u7D20\u989C\u4E5F\u5F88\u6709\u81EA\u4FE1",en:"Confident without makeup",ja:"\u3059\u3063\u3074\u3093\u3067\u3082\u81EA\u4FE1\u3042\u308A",ko:"\uBBFC\uB0AF\uB3C4 \uB2F9\uB2F9\uD574\uC694",id:"Tanpa riasan pun percaya diri"},\u539F\u5473\u6D3E\u7684\u52DD\u5229:{"zh-Hans":"\u539F\u5473\u6D3E\u7684\u80DC\u5229",en:"A win for the plain-flavor camp",ja:"\u7D20\u6750\u6D3E\u306E\u52DD\u5229",ko:"\uB2F4\uBC31\uD30C\uC758 \uC2B9\uB9AC",id:"Kemenangan kubu rasa asli"},\u5B83\u5728\u7B49\u4F60\u6C7A\u5B9A\u8981\u4E0D\u8981\u6DCB\u91AC:{"zh-Hans":"\u5B83\u5728\u7B49\u4F60\u51B3\u5B9A\u8981\u4E0D\u8981\u6DCB\u9171",en:"It's waiting for your sauce decision",ja:"\u30BD\u30FC\u30B9\u3092\u304B\u3051\u308B\u304B\u3001\u6C7A\u3081\u308B\u306E\u3092\u5F85\u3063\u3066\u308B",ko:"\uC18C\uC2A4\uB97C \uBFCC\uB9B4\uC9C0 \uAE30\uB2E4\uB9AC\uB294 \uC911",id:"Ia menunggu keputusanmu soal saus"},\u6D77\u82D4\u8349\u539F:{"zh-Hans":"\u6D77\u82D4\u8349\u539F",en:"Aonori Meadow",ja:"\u9752\u306E\u308A\u8349\u539F",ko:"\uD30C\uB798 \uCD08\uC6D0",id:"Padang Aonori"},\u6D77\u82D4\u7C89\u6492\u597D\u6492\u6EFF:{"zh-Hans":"\u6D77\u82D4\u7C89\u6492\u597D\u6492\u6EE1",en:"Go all in on the aonori",ja:"\u9752\u306E\u308A\u3092\u305F\u3063\u3077\u308A\u3075\u308B",ko:"\uD30C\uB798 \uAC00\uB8E8 \uB4EC\uBFCD \uBFCC\uB9AC\uAE30",id:"Tabur aonori sepuasnya"},\u7DA0\u5F97\u50CF\u6625\u5929\u7684\u6CB3\u5824:{"zh-Hans":"\u7EFF\u5F97\u50CF\u6625\u5929\u7684\u6CB3\u5824",en:"Green as a riverbank in spring",ja:"\u6625\u306E\u571F\u624B\u307F\u305F\u3044\u306A\u7DD1",ko:"\uBD04\uB0A0 \uAC15\uB451\uCC98\uB7FC \uCD08\uB85D",id:"Hijau seperti tepi sungai di musim semi"},\u5403\u5B8C\u8A18\u5F97\u7167\u93E1\u5B50\u770B\u7259\u9F52:{"zh-Hans":"\u5403\u5B8C\u8BB0\u5F97\u7167\u955C\u5B50\u770B\u7259\u9F7F",en:"Check your teeth in a mirror after",ja:"\u98DF\u3079\u305F\u3089\u93E1\u3067\u6B6F\u3092\u30C1\u30A7\u30C3\u30AF",ko:"\uBA39\uACE0 \uB098\uBA74 \uAC70\uC6B8\uB85C \uC774\uB97C \uD655\uC778",id:"Jangan lupa cek gigi di cermin"},\u6D77\u82D4\u7C89\u7684\u9999\u6C23\u5148\u5230\u4E86:{"zh-Hans":"\u6D77\u82D4\u7C89\u7684\u9999\u6C14\u5148\u5230\u4E86",en:"The aroma of aonori arrives first",ja:"\u9752\u306E\u308A\u306E\u9999\u308A\u304C\u5148\u306B\u5C4A\u304F",ko:"\uD30C\uB798 \uD5A5\uC774 \uBA3C\uC800 \uB3C4\uCC29",id:"Aroma aonori datang duluan"},\u67F4\u9B5A\u4E4B\u821E:{"zh-Hans":"\u67F4\u9C7C\u4E4B\u821E",en:"Bonito Dance",ja:"\u304B\u3064\u304A\u7BC0\u306E\u821E",ko:"\uAC00\uC4F0\uC624\uBD80\uC2DC \uCDA4",id:"Tarian Bonito"},\u67F4\u9B5A\u7247\u591A\u5230\u53EF\u4EE5\u958B\u821E\u6703:{"zh-Hans":"\u67F4\u9C7C\u7247\u591A\u5230\u53EF\u4EE5\u5F00\u821E\u4F1A",en:"Enough bonito flakes to host a dance",ja:"\u821E\u8E0F\u4F1A\u304C\u958B\u3051\u308B\u307B\u3069\u306E\u304B\u3064\u304A\u7BC0",ko:"\uBB34\uB3C4\uD68C\uB97C \uC5F4 \uB9CC\uD07C\uC758 \uAC00\uC4F0\uC624\uBD80\uC2DC",id:"Serutan bonito cukup untuk pesta dansa"},\u67F4\u9B5A\u7247\u5728\u71B1\u6C23\u4E0A\u8DF3\u5F97\u597D\u958B\u5FC3:{"zh-Hans":"\u67F4\u9C7C\u7247\u5728\u70ED\u6C14\u4E0A\u8DF3\u5F97\u597D\u5F00\u5FC3",en:"The flakes dance happily in the steam",ja:"\u304B\u3064\u304A\u7BC0\u304C\u6E6F\u6C17\u3067\u697D\u3057\u305D\u3046\u306B\u8E0A\u308B",ko:"\uAC00\uC4F0\uC624\uBD80\uC2DC\uAC00 \uC2E0\uB098\uAC8C \uCDA4\uCDB0\uC694",id:"Serutan bonito menari riang di atas uap"},"\u5B83\u5011\u5728\u8DF3\u821E\uFF0C\u4F60\u5728\u6D41\u53E3\u6C34":{"zh-Hans":"\u5B83\u4EEC\u5728\u8DF3\u821E\uFF0C\u4F60\u5728\u6D41\u53E3\u6C34",en:"They're dancing, you're drooling",ja:"\u5411\u3053\u3046\u306F\u8E0A\u308A\u3001\u3053\u3063\u3061\u306F\u3088\u3060\u308C",ko:"\uC7E4\uB124\uB294 \uCDA4\uCD94\uACE0 \uB098\uB294 \uCE68 \uD758\uB9AC\uACE0",id:"Mereka menari, kamu ngiler"},\u9019\u4EFD\u7684\u67F4\u9B5A\u7247\u6BD4\u9EB5\u7CCA\u9084\u591A:{"zh-Hans":"\u8FD9\u4EFD\u7684\u67F4\u9C7C\u7247\u6BD4\u9762\u7CCA\u8FD8\u591A",en:"More bonito than batter",ja:"\u751F\u5730\u3088\u308A\u304B\u3064\u304A\u7BC0\u304C\u591A\u3044",ko:"\uBC18\uC8FD\uBCF4\uB2E4 \uAC00\uC4F0\uC624\uBD80\uC2DC\uAC00 \uB9CE\uC544\uC694",id:"Bonitonya lebih banyak dari adonan"},\u8C5A\u6CE1\u83DC\u71D2:{"zh-Hans":"\u8C5A\u6CE1\u83DC\u70E7",en:"Pork Kimchi Okonomiyaki",ja:"\u8C5A\u30AD\u30E0\u30C1\u713C\u304D",ko:"\uB3FC\uC9C0\uAE40\uCE58 \uAD6C\uC774",id:"Okonomiyaki Babi Kimchi"},\u8C6C\u4E94\u82B1\u52A0\u4E0A\u67D0\u7A2E\u97D3\u570B\u7684\u597D\u670B\u53CB:{"zh-Hans":"\u732A\u4E94\u82B1\u52A0\u4E0A\u67D0\u79CD\u97E9\u56FD\u7684\u597D\u670B\u53CB",en:"Pork belly plus a friend from Korea",ja:"\u8C5A\u30D0\u30E9\u306B\u97D3\u56FD\u306E\u53CB\u3060\u3061\u3092",ko:"\uC0BC\uACB9\uC0B4\uC5D0 \uD55C\uAD6D \uCE5C\uAD6C\uB97C",id:"Perut babi plus sahabat dari Korea"},"\u9178\u8FA3\u914D\u8C6C\u6CB9\uFF0C\u5B8C\u7F8E\u7684\u5A5A\u59FB":{"zh-Hans":"\u9178\u8FA3\u914D\u732A\u6CB9\uFF0C\u5B8C\u7F8E\u7684\u5A5A\u59FB",en:"Sour heat and pork fat, a perfect marriage",ja:"\u9178\u3063\u3071\u8F9B\u3055\u3068\u8C5A\u306E\u8102\u3001\u6700\u9AD8\u306E\u7D50\u5A5A",ko:"\uC0C8\uCF64\uB9E4\uCF64\uACFC \uB3FC\uC9C0\uAE30\uB984, \uC644\uBCBD\uD55C \uACB0\uD63C",id:"Asam pedas dan lemak babi, jodoh sempurna"},\u5927\u962A\u548C\u9996\u723E\u63E1\u624B\u4E86:{"zh-Hans":"\u5927\u962A\u548C\u9996\u5C14\u63E1\u624B\u4E86",en:"Osaka and Seoul shake hands",ja:"\u5927\u962A\u3068\u30BD\u30A6\u30EB\u304C\u63E1\u624B\u3057\u305F",ko:"\uC624\uC0AC\uCE74\uC640 \uC11C\uC6B8\uC758 \uC545\uC218",id:"Osaka dan Seoul berjabat tangan"},\u914D\u4E00\u676F\u51B0\u5564\u9152\u525B\u525B\u597D:{"zh-Hans":"\u914D\u4E00\u676F\u51B0\u5564\u9152\u521A\u521A\u597D",en:"Just right with a cold beer",ja:"\u51B7\u305F\u3044\u30D3\u30FC\u30EB\u304C\u3074\u3063\u305F\u308A",ko:"\uC2DC\uC6D0\uD55C \uB9E5\uC8FC\uB791 \uB531",id:"Cocok dengan bir dingin"},\u9EBB\u7CEC\u8D77\u53F8\u71D2:{"zh-Hans":"\u9EBB\u7CEC\u8D77\u53F8\u70E7",en:"Mochi Cheese Okonomiyaki",ja:"\u3082\u3061\u30C1\u30FC\u30BA\u713C\u304D",ko:"\uB5A1\uCE58\uC988 \uAD6C\uC774",id:"Okonomiyaki Mochi Keju"},\u8EDF\u8EDF\u7684\u52A0\u4E0A\u6703\u727D\u7D72\u7684:{"zh-Hans":"\u8F6F\u8F6F\u7684\u52A0\u4E0A\u4F1A\u7275\u4E1D\u7684",en:"Something soft plus something stretchy",ja:"\u3084\u308F\u3089\u304B\u3044\u306E\u3068\u3001\u306E\u3073\u308B\u306E\u3092",ko:"\uB9D0\uB791\uD55C \uAC83\uACFC \uCB49 \uB298\uC5B4\uB098\uB294 \uAC83",id:"Yang lembut plus yang mulur"},\u54AC\u4E0B\u53BB\u62C9\u51FA\u4E00\u689D\u9577\u9577\u7684\u7D72:{"zh-Hans":"\u54AC\u4E0B\u53BB\u62C9\u51FA\u4E00\u6761\u957F\u957F\u7684\u4E1D",en:"One bite, one long cheesy string",ja:"\u304B\u3080\u3068\u9577\u304F\u306E\u3073\u308B",ko:"\uBCA0\uC5B4 \uBB3C\uBA74 \uCB49 \uB298\uC5B4\uB098\uC694",id:"Sekali gigit, mulur panjang"},"Q \u5F48\u53C8\u727D\u7D72\uFF0C\u7F6A\u60E1\u611F\u6EFF\u5206":{"zh-Hans":"Q \u5F39\u53C8\u7275\u4E1D\uFF0C\u7F6A\u6076\u611F\u6EE1\u5206",en:"Chewy, stretchy and wonderfully sinful",ja:"\u3082\u3061\u3082\u3061\u306E\u3073\u306E\u3073\u3001\u80CC\u5FB3\u611F\u6E80\u70B9",ko:"\uCAC4\uAE43\uD558\uACE0 \uCB49\uCB49, \uC8C4\uCC45\uAC10 \uB9CC\uC810",id:"Kenyal, mulur, penuh rasa bersalah"},\u9019\u662F\u95DC\u897F\u4EBA\u7684\u5FC3\u982D\u597D:{"zh-Hans":"\u8FD9\u662F\u5173\u897F\u4EBA\u7684\u5FC3\u5934\u597D",en:"A Kansai favorite",ja:"\u95A2\u897F\u4EBA\u306E\u5927\u597D\u7269",ko:"\uAC04\uC0AC\uC774 \uC0AC\uB78C\uC758 \uCD5C\uC560",id:"Favorit orang Kansai"},\u660E\u592A\u5B50\u8D77\u53F8\u71D2:{"zh-Hans":"\u660E\u592A\u5B50\u8D77\u53F8\u70E7",en:"Mentai Cheese Okonomiyaki",ja:"\u660E\u592A\u30C1\u30FC\u30BA\u713C\u304D",ko:"\uBA85\uB780\uCE58\uC988 \uAD6C\uC774",id:"Okonomiyaki Mentai Keju"},\u9E79\u9E79\u7684\u9B5A\u5375\u914D\u4E0A\u8D77\u53F8:{"zh-Hans":"\u54B8\u54B8\u7684\u9C7C\u5375\u914D\u4E0A\u8D77\u53F8",en:"Salty fish roe meets cheese",ja:"\u3057\u3087\u3063\u3071\u3044\u9B5A\u5375\u306B\u30C1\u30FC\u30BA",ko:"\uC9ED\uC9E4\uD55C \uC54C\uACFC \uCE58\uC988",id:"Telur ikan asin ketemu keju"},\u9E79\u9999\u8DDF\u5976\u9999\u6253\u6210\u4E00\u7247:{"zh-Hans":"\u54B8\u9999\u8DDF\u5976\u9999\u6253\u6210\u4E00\u7247",en:"Salty and creamy get along great",ja:"\u5869\u6C17\u3068\u30DF\u30EB\u30AF\u306E\u9999\u308A\u304C\u4EF2\u826F\u3057",ko:"\uC9ED\uC9E4\uD568\uACFC \uACE0\uC18C\uD568\uC774 \uD558\uB098\uB85C",id:"Gurih asin dan gurih susu berbaur"},\u535A\u591A\u548C\u5927\u962A\u7684\u53CB\u60C5:{"zh-Hans":"\u535A\u591A\u548C\u5927\u962A\u7684\u53CB\u60C5",en:"A Hakata\u2013Osaka friendship",ja:"\u535A\u591A\u3068\u5927\u962A\u306E\u53CB\u60C5",ko:"\uD558\uCE74\uD0C0\uC640 \uC624\uC0AC\uCE74\uC758 \uC6B0\uC815",id:"Persahabatan Hakata dan Osaka"},\u660E\u592A\u5B50\u5728\u8D77\u53F8\u88E1\u6E38\u6CF3:{"zh-Hans":"\u660E\u592A\u5B50\u5728\u8D77\u53F8\u91CC\u6E38\u6CF3",en:"Mentaiko swimming in cheese",ja:"\u660E\u592A\u5B50\u304C\u30C1\u30FC\u30BA\u306E\u4E2D\u3092\u6CF3\u3050",ko:"\uCE58\uC988 \uC18D\uC744 \uD5E4\uC5C4\uCE58\uB294 \uBA85\uB780",id:"Mentaiko berenang dalam keju"},\u6D77\u9BAE\u8C6A\u83EF\u71D2:{"zh-Hans":"\u6D77\u9C9C\u8C6A\u534E\u70E7",en:"Deluxe Seafood Okonomiyaki",ja:"\u8C6A\u83EF\u6D77\u9BAE\u713C\u304D",ko:"\uD638\uD654 \uD574\uBB3C \uAD6C\uC774",id:"Okonomiyaki Seafood Mewah"},"\u628A\u6D77\u88E1\u7684\u670B\u53CB\u90FD\u8ACB\u4F86\uFF08\u81F3\u5C11\u5169\u7A2E\uFF09":{"zh-Hans":"\u628A\u6D77\u91CC\u7684\u670B\u53CB\u90FD\u8BF7\u6765\uFF08\u81F3\u5C11\u4E24\u79CD\uFF09",en:"Invite your sea friends (at least two kinds)",ja:"\u6D77\u306E\u4EF2\u9593\u3092\u547C\u3076\uFF082\u7A2E\u985E\u4EE5\u4E0A\uFF09",ko:"\uBC14\uB2E4 \uCE5C\uAD6C \uCD08\uB300 (\uB450 \uAC00\uC9C0 \uC774\uC0C1)",id:"Undang teman-teman laut (minimal dua)"},\u4E00\u53E3\u5403\u5230\u6574\u7247\u6D77:{"zh-Hans":"\u4E00\u53E3\u5403\u5230\u6574\u7247\u6D77",en:"The whole ocean in one bite",ja:"\u4E00\u53E3\u3067\u6D77\u3092\u4E38\u3054\u3068",ko:"\uD55C \uC785\uC5D0 \uBC14\uB2E4 \uC804\uCCB4",id:"Satu gigitan, seluruh lautan"},\u8766\u5B50\u548C\u9B77\u9B5A\u5728\u88E1\u9762\u958B\u540C\u5B78\u6703:{"zh-Hans":"\u867E\u5B50\u548C\u9C7F\u9C7C\u5728\u91CC\u9762\u5F00\u540C\u5B66\u4F1A",en:"Shrimp and squid holding a reunion inside",ja:"\u3048\u3073\u3068\u3044\u304B\u304C\u4E2D\u3067\u540C\u7A93\u4F1A",ko:"\uC0C8\uC6B0\uC640 \uC624\uC9D5\uC5B4\uAC00 \uC548\uC5D0\uC11C \uB3D9\uCC3D\uD68C",id:"Udang dan cumi reuni di dalamnya"},\u6F01\u592B\u770B\u4E86\u6703\u9EDE\u982D:{"zh-Hans":"\u6E14\u592B\u770B\u4E86\u4F1A\u70B9\u5934",en:"A fisherman would nod in approval",ja:"\u6F01\u5E2B\u3082\u3046\u306A\u305A\u304F",ko:"\uC5B4\uBD80\uB3C4 \uACE0\uAC1C\uB97C \uB044\uB355\uC5EC\uC694",id:"Nelayan pun mengangguk setuju"},\u8C6C\u4E94\u82B1\u6EFF\u8F09:{"zh-Hans":"\u732A\u4E94\u82B1\u6EE1\u8F7D",en:"Pork Belly Overload",ja:"\u8C5A\u30D0\u30E9\u6E80\u8F09",ko:"\uC0BC\uACB9\uC0B4 \uB9CC\uC120",id:"Penuh Perut Babi"},\u8C6C\u4E94\u82B1\u92EA\u5230\u770B\u4E0D\u898B\u9EB5\u7CCA:{"zh-Hans":"\u732A\u4E94\u82B1\u94FA\u5230\u770B\u4E0D\u89C1\u9762\u7CCA",en:"Cover the batter completely with pork",ja:"\u751F\u5730\u304C\u898B\u3048\u306A\u3044\u307B\u3069\u8C5A\u30D0\u30E9\u3092",ko:"\uBC18\uC8FD\uC774 \uC548 \uBCF4\uC774\uAC8C \uC0BC\uACB9\uC0B4 \uAE54\uAE30",id:"Tutupi adonan dengan perut babi"},"\u9019\u662F\u8089\uFF0C\u9806\u4FBF\u6709\u4E00\u9EDE\u5927\u962A\u71D2":{"zh-Hans":"\u8FD9\u662F\u8089\uFF0C\u987A\u4FBF\u6709\u4E00\u70B9\u5927\u962A\u70E7",en:"It's meat, with a side of pancake",ja:"\u3053\u308C\u306F\u8089\u3001\u3064\u3044\u3067\u306B\u304A\u597D\u307F\u713C\u304D",ko:"\uC774\uAC74 \uACE0\uAE30, \uB364\uC73C\uB85C \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Ini daging, plus sedikit okonomiyaki"},\u8C6C\u6CB9\u9999\u98C4\u5230\u9580\u5916\u4E86:{"zh-Hans":"\u732A\u6CB9\u9999\u98D8\u5230\u95E8\u5916\u4E86",en:"The pork aroma drifts out the door",ja:"\u8C5A\u306E\u9999\u308A\u304C\u5E97\u306E\u5916\u307E\u3067",ko:"\uACE0\uAE30 \uB0C4\uC0C8\uAC00 \uBB38\uBC16\uAE4C\uC9C0",id:"Aroma babinya sampai ke luar"},\u4ECA\u5929\u5C31\u653E\u7E31\u4E00\u4E0B\u5427:{"zh-Hans":"\u4ECA\u5929\u5C31\u653E\u7EB5\u4E00\u4E0B\u5427",en:"Treat yourself today",ja:"\u4ECA\u65E5\u306F\u601D\u3044\u304D\u308A\u7518\u3048\u3088\u3046",ko:"\uC624\uB298\uC740 \uB9C8\uC74C\uAECF \uC990\uACA8\uC694",id:"Hari ini manjakan diri saja"},\u6E05\u723D\u9AD8\u9E97\u83DC\u71D2:{"zh-Hans":"\u6E05\u723D\u9AD8\u4E3D\u83DC\u70E7",en:"Light Cabbage Okonomiyaki",ja:"\u3042\u3063\u3055\u308A\u30AD\u30E3\u30D9\u30C4\u713C\u304D",ko:"\uC0B0\uB73B \uC591\uBC30\uCD94 \uAD6C\uC774",id:"Okonomiyaki Kubis Segar"},"\u53EA\u52A0\u9AD8\u9E97\u83DC\u3001\u4E0D\u52A0\u8089":{"zh-Hans":"\u53EA\u52A0\u9AD8\u4E3D\u83DC\u3001\u4E0D\u52A0\u8089",en:"Cabbage only, no meat",ja:"\u30AD\u30E3\u30D9\u30C4\u3060\u3051\u3001\u8089\u306A\u3057",ko:"\uC591\uBC30\uCD94\uB9CC, \uACE0\uAE30 \uC5C6\uC774",id:"Hanya kubis, tanpa daging"},\u6A38\u7D20\u4F46\u5F88\u5BE6\u5728:{"zh-Hans":"\u6734\u7D20\u4F46\u5F88\u5B9E\u5728",en:"Simple but solid",ja:"\u7D20\u6734\u3060\u3051\u3069\u5805\u5B9F",ko:"\uC18C\uBC15\uD558\uC9C0\uB9CC \uC54C\uCC28\uC694",id:"Sederhana tapi mantap"},\u9AD8\u9E97\u83DC\u7684\u751C\u5473\u5168\u90FD\u51FA\u4F86\u4E86:{"zh-Hans":"\u9AD8\u4E3D\u83DC\u7684\u751C\u5473\u5168\u90FD\u51FA\u6765\u4E86",en:"All the sweetness of the cabbage",ja:"\u30AD\u30E3\u30D9\u30C4\u306E\u7518\u307F\u304C\u3057\u3063\u304B\u308A",ko:"\uC591\uBC30\uCD94 \uB2E8\uB9DB\uC774 \uAC00\uB4DD",id:"Manisnya kubis keluar semua"},\u5065\u5EB7\u5230\u53EF\u4EE5\u62FF\u53BB\u7D66\u5ABD\u5ABD\u770B:{"zh-Hans":"\u5065\u5EB7\u5230\u53EF\u4EE5\u62FF\u53BB\u7ED9\u5988\u5988\u770B",en:"Healthy enough to show your mom",ja:"\u304A\u6BCD\u3055\u3093\u306B\u898B\u305B\u3089\u308C\u308B\u5065\u5EB7\u3055",ko:"\uC5C4\uB9C8\uC5D0\uAC8C \uBCF4\uC5EC\uC904 \uB9CC\uD07C \uAC74\uAC15",id:"Cukup sehat untuk dipamerkan ke ibu"},\u8FF7\u4F60\u5927\u962A\u71D2:{"zh-Hans":"\u8FF7\u4F60\u5927\u962A\u70E7",en:"Mini Okonomiyaki",ja:"\u30DF\u30CB\u304A\u597D\u307F\u713C\u304D",ko:"\uBBF8\uB2C8 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Mini"},\u9EB5\u7C89\u53EA\u653E\u4E00\u9EDE\u9EDE:{"zh-Hans":"\u9762\u7C89\u53EA\u653E\u4E00\u70B9\u70B9",en:"Use just a little flour",ja:"\u7C89\u3092\u307B\u3093\u306E\u5C11\u3057\u3060\u3051",ko:"\uBC00\uAC00\uB8E8\uB97C \uC544\uC8FC \uC870\uAE08\uB9CC",id:"Pakai tepung sedikit saja"},\u4E00\u53E3\u5C31\u5403\u5B8C\u4E86:{"zh-Hans":"\u4E00\u53E3\u5C31\u5403\u5B8C\u4E86",en:"Gone in one bite",ja:"\u4E00\u53E3\u3067\u5B8C\u98DF",ko:"\uD55C \uC785\uC5D0 \uB05D",id:"Habis sekali suap"},\u53EF\u611B\u5230\u6368\u4E0D\u5F97\u5403:{"zh-Hans":"\u53EF\u7231\u5230\u820D\u4E0D\u5F97\u5403",en:"Too cute to eat",ja:"\u304B\u308F\u3044\u304F\u3066\u98DF\u3079\u3089\u308C\u306A\u3044",ko:"\uADC0\uC5EC\uC6CC\uC11C \uBABB \uBA39\uACA0\uC5B4\uC694",id:"Terlalu imut untuk dimakan"},\u9019\u662F\u7D66\u5009\u9F20\u7684\u5927\u962A\u71D2\u55CE:{"zh-Hans":"\u8FD9\u662F\u7ED9\u4ED3\u9F20\u7684\u5927\u962A\u70E7\u5417",en:"Is this for a hamster?",ja:"\u30CF\u30E0\u30B9\u30BF\u30FC\u7528\uFF1F",ko:"\uD584\uC2A4\uD130\uC6A9\uC778\uAC00\uC694?",id:"Ini untuk hamster, ya?"},\u5DE8\u7121\u9738\u5927\u962A\u71D2:{"zh-Hans":"\u5DE8\u65E0\u9738\u5927\u962A\u70E7",en:"Jumbo Okonomiyaki",ja:"\u7279\u5927\u304A\u597D\u307F\u713C\u304D",ko:"\uC655\uB300 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Jumbo"},\u505A\u4E00\u4EFD\u9435\u677F\u5FEB\u653E\u4E0D\u4E0B\u7684:{"zh-Hans":"\u505A\u4E00\u4EFD\u94C1\u677F\u5FEB\u653E\u4E0D\u4E0B\u7684",en:"Make one that barely fits the griddle",ja:"\u9244\u677F\u304B\u3089\u306F\u307F\u51FA\u3057\u305D\u3046\u306A\u4E00\u679A\u3092",ko:"\uCCA0\uD310\uC774 \uAF49 \uCC28\uAC8C \uB9CC\uB4E4\uAE30",id:"Buat yang nyaris tak muat di panggangan"},\u56DB\u500B\u4EBA\u4E00\u8D77\u5403\u90FD\u5403\u4E0D\u5B8C:{"zh-Hans":"\u56DB\u4E2A\u4EBA\u4E00\u8D77\u5403\u90FD\u5403\u4E0D\u5B8C",en:"Four people couldn't finish it",ja:"4\u4EBA\u3067\u3082\u98DF\u3079\u304D\u308C\u306A\u3044",ko:"\uB137\uC774\uC11C\uB3C4 \uB2E4 \uBABB \uBA39\uC5B4\uC694",id:"Empat orang pun tak habis"},\u9435\u677F\u8AAA\u5B83\u6709\u9EDE\u64E0:{"zh-Hans":"\u94C1\u677F\u8BF4\u5B83\u6709\u70B9\u6324",en:"The griddle says it's a bit crowded",ja:"\u9244\u677F\u304C\u3061\u3087\u3063\u3068\u72ED\u3044\u3063\u3066",ko:"\uCCA0\uD310\uC774 \uC880 \uC881\uB300\uC694",id:"Panggangan bilang agak sesak"},\u9019\u4EFD\u53EF\u4EE5\u5403\u5230\u660E\u5929:{"zh-Hans":"\u8FD9\u4EFD\u53EF\u4EE5\u5403\u5230\u660E\u5929",en:"This'll last until tomorrow",ja:"\u660E\u65E5\u307E\u3067\u98DF\u3079\u3089\u308C\u308B",ko:"\uB0B4\uC77C\uAE4C\uC9C0 \uBA39\uACA0\uC5B4\uC694",id:"Bisa dimakan sampai besok"},\u84EC\u9B06\u96F2\u6735\u71D2:{"zh-Hans":"\u84EC\u677E\u4E91\u6735\u70E7",en:"Fluffy Cloud Okonomiyaki",ja:"\u3075\u308F\u3075\u308F\u96F2\u713C\u304D",ko:"\uD3ED\uC2E0 \uAD6C\uB984 \uAD6C\uC774",id:"Okonomiyaki Awan Empuk"},\u84CB\u4E0A\u934B\u84CB\u60B6\u4E00\u4E0B:{"zh-Hans":"\u76D6\u4E0A\u9505\u76D6\u95F7\u4E00\u4E0B",en:"Cover it with the lid for a while",ja:"\u3075\u305F\u3092\u3057\u3066\u84B8\u3057\u713C\u304D\u306B",ko:"\uB69C\uAED1\uC744 \uB36E\uC5B4 \uB738 \uB4E4\uC774\uAE30",id:"Tutup sebentar dengan penutup"},"\u8EDF\u7DBF\u7DBF\u7684\uFF0C\u50CF\u5728\u5403\u96F2":{"zh-Hans":"\u8F6F\u7EF5\u7EF5\u7684\uFF0C\u50CF\u5728\u5403\u4E91",en:"So soft, like eating a cloud",ja:"\u3075\u308F\u3075\u308F\u3067\u96F2\u3092\u98DF\u3079\u3066\u308B\u307F\u305F\u3044",ko:"\uD3ED\uC2E0\uD574\uC11C \uAD6C\uB984\uC744 \uBA39\uB294 \uB4EF",id:"Lembut seperti makan awan"},\u934B\u84CB\u60B6\u51FA\u4F86\u7684\u84EC\u9B06\u611F:{"zh-Hans":"\u9505\u76D6\u95F7\u51FA\u6765\u7684\u84EC\u677E\u611F",en:"That lid-steamed fluffiness",ja:"\u84B8\u3057\u713C\u304D\u306E\u3075\u3093\u308F\u308A\u611F",ko:"\uB69C\uAED1\uC774 \uB9CC\uB4E0 \uD3ED\uC2E0\uD568",id:"Empuk berkat dikukus penutup"},\u7528\u7B77\u5B50\u58D3\u4E0B\u53BB\u6703\u5F48\u56DE\u4F86:{"zh-Hans":"\u7528\u7B77\u5B50\u538B\u4E0B\u53BB\u4F1A\u5F39\u56DE\u6765",en:"Press with chopsticks and it springs back",ja:"\u7BB8\u3067\u62BC\u3059\u3068\u623B\u3063\u3066\u304F\u308B",ko:"\uC813\uAC00\uB77D\uC73C\uB85C \uB204\uB974\uBA74 \uD280\uC5B4 \uC62C\uB77C\uC694",id:"Ditekan sumpit, membal lagi"},\u6EFF\u6708\u5927\u962A\u71D2:{"zh-Hans":"\u6EE1\u6708\u5927\u962A\u70E7",en:"Full Moon Okonomiyaki",ja:"\u6E80\u6708\u304A\u597D\u307F\u713C\u304D",ko:"\uBCF4\uB984\uB2EC \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Purnama"},"\u5713\u5230\u50CF\u6EFF\u6708\uFF0C\u800C\u4E14\u714E\u5F97\u525B\u525B\u597D":{"zh-Hans":"\u5706\u5230\u50CF\u6EE1\u6708\uFF0C\u800C\u4E14\u714E\u5F97\u521A\u521A\u597D",en:"Moon-round and cooked just right",ja:"\u6E80\u6708\u306E\u3088\u3046\u306B\u4E38\u304F\u3001\u713C\u304D\u52A0\u6E1B\u3082\u5B8C\u74A7",ko:"\uBCF4\uB984\uB2EC\uCC98\uB7FC \uB465\uAE00\uACE0 \uC54C\uB9DE\uAC8C \uAD7D\uAE30",id:"Bulat sempurna dan matangnya pas"},\u5713\u5F97\u50CF\u4E2D\u79CB\u7BC0\u7684\u6708\u4EAE:{"zh-Hans":"\u5706\u5F97\u50CF\u4E2D\u79CB\u8282\u7684\u6708\u4EAE",en:"Round as a harvest moon",ja:"\u4E2D\u79CB\u306E\u540D\u6708\u307F\u305F\u3044\u306B\u4E38\u3044",ko:"\uCD94\uC11D \uBCF4\uB984\uB2EC\uCC98\uB7FC \uB465\uAE00\uC5B4\uC694",id:"Bulat seperti bulan purnama"},\u8001\u95C6\u8AAA\u4F60\u53EF\u4EE5\u4F86\u6253\u5DE5\u4E86:{"zh-Hans":"\u8001\u677F\u8BF4\u4F60\u53EF\u4EE5\u6765\u6253\u5DE5\u4E86",en:"The boss says you're hired",ja:"\u5E97\u9577\u300C\u30D0\u30A4\u30C8\u306B\u6765\u306A\u3044\uFF1F\u300D",ko:"\uC0AC\uC7A5\uB2D8\uC774 \uC54C\uBC14\uD558\uB7EC \uC624\uB798\uC694",id:"Bos bilang kamu boleh kerja di sini"},\u9019\u4E00\u4EFD\u53EF\u4EE5\u62CD\u7167\u653E\u83DC\u55AE:{"zh-Hans":"\u8FD9\u4E00\u4EFD\u53EF\u4EE5\u62CD\u7167\u653E\u83DC\u5355",en:"This one belongs on the menu photo",ja:"\u30E1\u30CB\u30E5\u30FC\u5199\u771F\u306B\u3067\u304D\u308B\u4E00\u679A",ko:"\uBA54\uB274\uD310 \uC0AC\uC9C4\uAC10\uC774\uC5D0\uC694",id:"Layak difoto untuk menu"},\u7D93\u5178\u5927\u962A\u71D2:{"zh-Hans":"\u7ECF\u5178\u5927\u962A\u70E7",en:"Classic Okonomiyaki",ja:"\u738B\u9053\u304A\u597D\u307F\u713C\u304D",ko:"\uC815\uD1B5 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Klasik"},\u597D\u597D\u505A\u4E00\u4EFD\u6B63\u7D71\u7684:{"zh-Hans":"\u597D\u597D\u505A\u4E00\u4EFD\u6B63\u7EDF\u7684",en:"Make a proper, classic one",ja:"\u6B63\u7D71\u6D3E\u3092\u304D\u3061\u3093\u3068\u4F5C\u308B",ko:"\uC815\uC11D\uB300\uB85C \uD55C \uC7A5 \uB9CC\uB4E4\uAE30",id:"Buat yang klasik dengan benar"},"\u5C31\u662F\u9019\u500B\u5473\u9053\uFF01":{"zh-Hans":"\u5C31\u662F\u8FD9\u4E2A\u5473\u9053\uFF01",en:"That's the taste!",ja:"\u3053\u308C\u305E\u3053\u306E\u5473\uFF01",ko:"\uBC14\uB85C \uC774 \uB9DB!",id:"Ini dia rasanya!"},"\u5916\u9165\u5167\u8EDF\uFF0C\u91AC\u9999\u56DB\u6EA2":{"zh-Hans":"\u5916\u9165\u5185\u8F6F\uFF0C\u9171\u9999\u56DB\u6EA2",en:"Crisp outside, soft inside, rich with sauce",ja:"\u5916\u306F\u30AB\u30EA\u30C3\u4E2D\u306F\u3075\u308F\u3001\u30BD\u30FC\u30B9\u306E\u9999\u308A",ko:"\uAC89\uBC14\uC18D\uCD09, \uC18C\uC2A4 \uD5A5 \uAC00\uB4DD",id:"Renyah di luar, lembut di dalam, harum saus"},"\u5927\u962A\u7684\u963F\u59E8\u770B\u4E86\u6703\u8AAA\u300C\u4E0D\u932F\u5594\u300D":{"zh-Hans":"\u5927\u962A\u7684\u963F\u59E8\u770B\u4E86\u4F1A\u8BF4\u300C\u4E0D\u9519\u5594\u300D",en:"An Osaka auntie would say \u201CNot bad!\u201D",ja:"\u5927\u962A\u306E\u304A\u3070\u3061\u3083\u3093\u3082\u300C\u3048\u3048\u3084\u3093\u300D",ko:"\uC624\uC0AC\uCE74 \uC544\uC8FC\uBA38\uB2C8\uB3C4 \u201C\uAD1C\uCC2E\uB124\u201D",id:"Bibi Osaka pun akan bilang \u201CLumayan!\u201D"},\u81EA\u7531\u5927\u962A\u71D2:{"zh-Hans":"\u81EA\u7531\u5927\u962A\u70E7",en:"Freestyle Okonomiyaki",ja:"\u81EA\u7531\u304A\u597D\u307F\u713C\u304D",ko:"\uC790\uC720 \uC624\uCF54\uB178\uBBF8\uC57C\uD0A4",id:"Okonomiyaki Bebas"},\u505A\u4EC0\u9EBC\u90FD\u53EF\u4EE5:{"zh-Hans":"\u505A\u4EC0\u4E48\u90FD\u53EF\u4EE5",en:"Anything goes",ja:"\u4F55\u3067\u3082\u3042\u308A",ko:"\uBB50\uB4E0 \uC88B\uC544\uC694",id:"Apa saja boleh"},\u9019\u662F\u4E00\u4EFD\u5F88\u6709\u500B\u6027\u7684\u5927\u962A\u71D2:{"zh-Hans":"\u8FD9\u662F\u4E00\u4EFD\u5F88\u6709\u4E2A\u6027\u7684\u5927\u962A\u70E7",en:"A pancake with real personality",ja:"\u500B\u6027\u305F\u3063\u3077\u308A\u306E\u4E00\u679A",ko:"\uAC1C\uC131 \uB118\uCE58\uB294 \uD55C \uC7A5",id:"Okonomiyaki yang penuh karakter"},\u6BCF\u4E00\u53E3\u90FD\u662F\u4F60\u7684\u98A8\u683C:{"zh-Hans":"\u6BCF\u4E00\u53E3\u90FD\u662F\u4F60\u7684\u98CE\u683C",en:"Your style in every bite",ja:"\u4E00\u53E3\u3054\u3068\u306B\u3042\u306A\u305F\u3089\u3057\u3055",ko:"\uD55C \uC785\uB9C8\uB2E4 \uB2F9\uC2E0 \uC2A4\uD0C0\uC77C",id:"Setiap gigitan bergaya kamu"},"\u96D6\u7136\u6709\u9EDE\u602A\uFF0C\u4F46\u662F\u5F88\u597D\u5403":{"zh-Hans":"\u867D\u7136\u6709\u70B9\u602A\uFF0C\u4F46\u662F\u5F88\u597D\u5403",en:"A bit odd, but delicious",ja:"\u3061\u3087\u3063\u3068\u5909\u3060\u3051\u3069\u3001\u304A\u3044\u3057\u3044",ko:"\uC880 \uC774\uC0C1\uD558\uC9C0\uB9CC \uB9DB\uC788\uC5B4\uC694",id:"Agak aneh, tapi enak"}};var cf=["16:00","18:50","21:40","00:30"],f0=cf.length-1,pb=[["misaki","\u4F50\u85E4 \u7F8E\u54B2"],["ren","\u9AD8\u6A4B \u84EE"],["hinata","\u5C0F\u6797 \u65E5\u5411"],["taizo","\u6E90 \u5927\u9020"],["nakamura","\u4E2D\u6751 \u8AB2\u9577"],["chiyo","\u5C71\u672C \u5343\u4EE3"],["soichiro","\u897F\u5712\u5BFA \u5B97\u4E00\u90CE"],["reiko","\u767D\u9CE5 \u9E97\u5B50"],["riko","\u6843\u4E95 \u8389\u5B50"],["emily","\u827E\u871C\u8389"],["kuroda","\u9ED1\u7530 \u93E1"],["sachiko","\u6D5C\u7530 \u5E78\u5B50"],["ryuji","\u9B3C\u585A \u9F8D\u4E8C"],["kazuo","\u68EE \u548C\u592B"]],mb=["cab","chz","mochi","corn","ika","tako","kim","mnt","oni","ten","ebi"],gb=["ebi","gin","oni","kim","mochi","ika","corn"],p0={kat:"\u67F4\u9B5A\u7247",nori:"\u6D77\u82D4\u7C89",tgin:"\u7D05\u8591\u7D72",mayo:"\u7F8E\u4E43\u6ECB"};function m0(i){let{el:e,ov:t,SV:n,save:s,imgs:r}=i,a=()=>Math.random(),o=F=>F[Math.floor(a()*F.length)],l={on:!1,i:0,total:0,order:null,last:null},c=(F,X)=>"../../img/"+r[F+"-"+X],h=F=>"\xA5"+Math.round(F).toLocaleString("en-US"),u=e("div","tkt",document.body);u.style.display="none";function f(F){let X=pb.filter(Re=>Re[0]!==F),se=X.filter(Re=>y()[Re[0]]),[Ie,Y]=o(se.length&&a()<.5?se:X),ae=a()<.35?"ebi":o(gb),oe=o(mb.filter(Re=>Re!==ae)),Le=a()<.5?2:1,pe=o(Object.keys(p0));return{who:Ie,name:Y,want:oe,n:Le,no:ae,top:pe}}let d=F=>O(gi[F.want])+(F.n>1?"\xD72":""),g=F=>F.no==="ebi"?O("\u8766\u4EC1\uFF08\u904E\u654F\uFF09"):O(gi[F.no]),_=F=>O(p0[F.top]),p=F=>O("\u300C{0}\u300D",`${O(F.n>1?"\u6211\u8981{0}\u591A\u4E00\u9EDE\uFF08\u5169\u628A\uFF09\uFF0C\u4E0A\u9762\u653E{1}\uFF01":"\u6211\u8981\u52A0{0}\uFF0C\u4E0A\u9762\u653E{1}\uFF01",O(gi[F.want]),_(F))}<br>${F.no==="ebi"?O("\u8766\u5B50\u6703\u904E\u654F\uFF0C\u5343\u842C\u4E0D\u8981\u653E\u5594\uFF5E"):O("{0}\u4E0D\u8981\u653E\u5594\uFF5E",O(gi[F.no]))}`),m={bad:["\u4E0A\u6B21\u653E\u4E86\u6211\u4E0D\u8981\u7684\u6599\u2026\u9019\u6B21\u62DC\u8A17\u4E86","\u4E0A\u6B21\u90A3\u500B\u6211\u4E0D\u80FD\u5403\u7684\u2026\u4F60\u9084\u8A18\u5F97\u5427\uFF1F"],fly:["\u4E0A\u6B21\u5B83\u98DB\u8D77\u4F86\u90A3\u4E00\u4E0B\uFF0C\u6211\u7B11\u5230\u73FE\u5728","\u4ECA\u5929\u9084\u6703\u8868\u6F14\u98DB\u5929\u55CE\uFF1F"],burn:["\u4E0A\u6B21\u90A3\u500B\u7126\u7684\u2026\u9019\u6B21\u62DC\u8A17\u4E86","\u4E0A\u6B21\u6709\u9EDE\u7126\uFF0C\u4ECA\u5929\u706B\u5C0F\u4E00\u9EDE\u5594"],raw:["\u4E0A\u6B21\u88E1\u9762\u9084\u6C92\u719F\uFF0C\u4ECA\u5929\u714E\u4E45\u4E00\u9EDE\u5594","\u4E0A\u6B21\u662F\u534A\u719F\u6D41\u5FC3\u7248\u2026"],miss:["\u4E0A\u6B21\u5C11\u4E86\u6211\u8981\u7684\u6599\u5594","\u9019\u6B21\u4E0D\u8981\u6F0F\u6389\u6211\u9EDE\u7684\u5594"],great:["\u4E0A\u6B21\u90A3\u4EFD\u8D85\u597D\u5403\uFF0C\u6211\u53C8\u4F86\u4E86\uFF01","\u6211\u8DDF\u670B\u53CB\u70AB\u8000\u904E\u4E0A\u6B21\u7684\u7167\u7247\u4E86"]},y=()=>n.reg&&typeof n.reg=="object"?n.reg:n.reg={};function E(F,X,se){y()[F]=se.bad?"bad":X.flip==="fly"?"fly":X.b1>1.12?"burn":X.b1<.28?"raw":!se.gotWant||!se.gotTop?"miss":X.score>=75?"great":"",s()}function v(){if(!l.on)return;let F=e("div","peek",document.body,`<span>${O("\u5657\u54C8\u54C8\u54C8\uFF01\u98DB\u8D77\u4F86\u4E86\uFF01")}</span>`);F.prepend(l.happy),setTimeout(()=>F.remove(),2600)}let R=F=>new Promise((X,se)=>{let Ie=new Image;Ie.onload=()=>X(Ie),Ie.onerror=se,Ie.src=F});async function w(){let{o:F,photo:X,say:se}=l.last,[Ie,Y]=await Promise.all([R(X),R(c(F.who,"happy"))]),ae=document.createElement("canvas");ae.width=1080,ae.height=1350;let oe=ae.getContext("2d"),Le='"Noto Sans CJK TC","Noto Sans TC",sans-serif';oe.fillStyle="#2a170e",oe.fillRect(0,0,1080,1350),oe.fillStyle="#fff6e0",oe.fillRect(60,60,960,830),oe.drawImage(Ie,90,90,900,675),oe.fillStyle="#4a2a14",oe.textAlign="center",oe.font=`900 44px ${Le}`,oe.fillText(O("{0}\u62CD\u7684\u5927\u962A\u71D2",O(F.name)),540,848);let pe=430,Re=pe*Y.width/Y.height;oe.drawImage(Y,50,1350-pe,Re,pe),oe.textAlign="left",oe.fillStyle="#fff6e0",oe.font=`900 46px ${Le}`;let ut="",Be=1010,Ke=O("\u300C{0}\u300D",se);for(let ce of/[A-Za-z] |[\uac00-\ud7a3] /.test(Ke)?Ke.match(/\S+\s*/g):Ke)oe.measureText(ut+ce).width>1010-(Re+90)?(oe.fillText(ut,Re+80,Be),ut=ce,Be+=66):ut+=ce;oe.fillText(ut,Re+80,Be),oe.fillStyle="#ffc27a",oe.font=`900 36px ${Le}`,oe.fillText(O("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B"),Re+80,1220),oe.font=`28px ${Le}`,oe.fillText("harrychu0201-web.github.io/kanpai-izakaya",Re+80,1275);let nt=ae.toDataURL("image/jpeg",.9),ne=await new Promise(ce=>ae.toBlob(ce,"image/jpeg",.9)),fe=new File([ne],"okonomiyaki.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[fe]})){await navigator.share({files:[fe],text:O("\u6211\u7684\u5927\u962A\u71D2\u88AB\u5BA2\u4EBA\u62CD\u7167\u4E86\uFF01{0}","https://harrychu0201-web.github.io/kanpai-izakaya/")});return}}catch(ce){if(ce&&ce.name==="AbortError")return}e("div","cardv",t,`<img src="${nt}" alt=""><p>${O("\u9577\u6309\u5716\u7247\u53EF\u4EE5\u5B58\u5230\u76F8\u7C3F\uFF0C\u6216\u6309\u4E0B\u8F09")}</p><div class="rb"><a download="okonomiyaki.jpg" href="${nt}"><button>\u2B07 ${O("\u4E0B\u8F09")}</button></a><button data-a="cardx">${O("\u95DC\u9589")}</button></div>`)}function x(){l.on=!0,l.i=0,l.total=0,l.last=null,S()}function S(){l.order=f(l.order&&l.order.who),u.style.display="none",i.backdrop();let F=l.order;l.happy=new Image,l.happy.src=c(F.who,"happy"),t.className="ov on shop",t.innerHTML=`<img class="guest" src="${c(F.who,"ok")}" alt="">
      <div class="scard"><div class="who"><b>${O(F.name)}</b><span>${O("\u{1F553} {0}\u30FB\u7B2C {1} / {2} \u4F4D",cf[l.i],l.i+1,f0)}</span></div>
      ${L(F)}<div class="say">${p(F)}</div>
      <div class="tags"><i>${d(F)}</i><i>${_(F)}</i><i class="no">\u2715 ${g(F)}</i></div>
      <div class="rb"><button data-a="scook" class="go">${O("\u597D\uFF0C\u958B\u59CB\u505A \u2192")}</button><button data-a="sclose">${O("\u6253\u70CA")}</button></div></div>`}function L(F){let X=m[y()[F.who]];return X?`<div class="mem">${O("\u{1F501} \u719F\u5BA2\uFF1A\u300C{0}\u300D",O(o(X)))}</div>`:""}function I(){let F=l.order;u.innerHTML=`${d(F)}\u3000${_(F)}\u3000<em>\u2715${O(gi[F.no])}</em>`,u.style.display=""}function N(){i.start(),I(),z()}function z(){if(u.style.display==="none")return;let F=i.hud.getBoundingClientRect();u.style.visibility=F.height?"":"hidden",F.height&&(u.style.top=Math.round(F.bottom+6)+"px")}function q(F){let X=l.order,se=(F.mix[X.want]||0)>=X.n,Ie=X.top==="kat"?F.kat>0:X.top==="nori"?F.nori>=.05:X.top==="tgin"?F.tgin>0:F.mayoCov>.02,Y=!!F.mix[X.no],ae=(se?1:0)+(Ie?1:0),oe=Y?0:Math.round((8e3+F.score*150+ae*3e3+(ae===2?3e3:0))/100)*100,Le=Y?"angry":ae===2&&F.score>=60?"happy":ae>=1&&F.score>=40?"ok":"worry";return{gotWant:se,gotTop:Ie,bad:Y,met:ae,pay:oe,mood:Le,perfect:!Y&&ae===2&&F.score>=85}}function D(F,X){let se=l.order;return X.bad?se.no==="ebi"?O("\u8766\u3001\u8766\u5B50\uFF01\uFF01\u81C9\u597D\u7662\uFF5E\u6211\u4E0D\u662F\u8AAA\u6703\u904E\u654F\u55CE\uFF01"):O("\u6211\u4E0D\u662F\u8AAA{0}\u4E0D\u8981\u653E\u55CE\uFF01",O(gi[se.no])):X.gotWant?X.gotTop?F.flip==="fly"?O("\u6599\u662F\u5C0D\u7684\u2026\u53EF\u662F\u5B83\u525B\u525B\u662F\u4E0D\u662F\u98DB\u904E\uFF1F"):F.b1>1.12?O("\u6709\u7167\u6211\u8AAA\u7684\uFF0C\u5C31\u662F\u7126\u4E86\u4E00\u9EDE\u2026"):F.b1<.28?O("\u88E1\u9762\u9084\u662F\u7CCA\u7684\u8036\u2026"):X.perfect?O("\u592A\u5B8C\u7F8E\u4E86\uFF01\u6211\u8981\u62CD\u7167\uFF01"):O(o(["\u5C31\u662F\u9019\u500B\u5473\u9053\uFF5E","\u7167\u6211\u8AAA\u7684\u505A\uFF0C\u8B9A\u5566\uFF01","\u597D\u5403\uFF01\u4E0B\u6B21\u9084\u8981\u4F86"])):O("\u5C11\u4E86{0}\u5566\uFF0C\u4E0B\u6B21\u8A18\u5F97\u5594",_(se)):O(se.n>1?"\u54A6\uFF0C\u6211\u7684{0}\u5462\u2026\u6211\u8AAA\u5169\u628A\u8036\uFF1F":"\u54A6\uFF0C\u6211\u7684{0}\u5462\uFF1F",O(gi[se.want]))}function V(F){let X=l.order,se=q(F),Ie=i.photo();se.pay&&i.pay(se.pay),l.total+=se.pay,l.i++,l.last={r:F,j:se,o:X,photo:Ie,say:D(F,se)},u.style.display="none",E(X.who,F,se),Z()}function Z(){let{r:F,j:X,o:se,photo:Ie,say:Y}=l.last,ae=l.i>=f0,oe=ut=>ut?"\u2705":"\u274C",Le=ut=>"\u2605".repeat(F.stars[ut])+`<u>${"\u2605".repeat(5-F.stars[ut])}</u>`,pe=X.bad&&se.no==="ebi",Re=c(se.who,X.mood);t.className="ov on shop",t.innerHTML=`<div class="gwrap${pe?" allergy":""}"><img class="guest" src="${Re}" alt="">${pe?`<i style="-webkit-mask-image:url(${Re});mask-image:url(${Re})"></i>`:""}</div>${X.perfect?'<div class="flash"></div>':""}
      <div class="rcard scard res"><div class="who"><b>${O(se.name)}</b><span>\u{1F553} ${cf[l.i]}</span></div>
      <div class="say">${O("\u300C{0}\u300D",Y)}</div>
      <div class="mid"><img src="${Ie}" alt=""><div class="chk">
        <div>${oe(X.gotWant)} ${d(se)}</div><div>${oe(X.gotTop)} ${_(se)}</div><div>${oe(!X.bad)} ${O("\u6C92\u653E{0}",O(gi[se.no]))}</div>
        <div class="st">${O("\u706B\u5019")} ${Le("cook")}</div><div class="st">${O("\u91AC\u6C41")} ${Le("sauce")}</div><div class="st">${O("\u5F62\u72C0")} ${Le("shape")}</div></div></div>
      <div class="pay">${X.pay?`${O("\u9910\u8CBB\uFF0B\u5C0F\u8CBB")} <b>${h(X.pay)}</b>`:`<b class="zero">${O("\u751F\u6C23\u8D70\u6389\u4E86\uFF0C\u6C92\u4ED8\u9322")}</b>`}<small>${O("\u4ECA\u5929\u5171 {0}",h(l.total))}</small></div>
      <div class="rb">${ae?`<button data-a="sclose" class="go">${O("\u6253\u70CA")}</button>`:`<button data-a="snext" class="go">${O("\u4E0B\u4E00\u4F4D\u5BA2\u4EBA \u2192")}</button><button data-a="sclose">${O("\u6253\u70CA")}</button>`}${X.perfect?`<button data-a="sshare">${O("\u{1F4F8} \u5206\u4EAB\u7167\u7247")}</button>`:`<button data-a="book">\u{1F4D6} ${O("\u5716\u9451")}</button>`}</div></div>`}function W(){let F=l.i;u.style.display="none",i.backdrop(),t.className="ov on pz",t.innerHTML=`<div class="bk small"><h2>${O("\u6253\u70CA\u4E86 \u{1F3EE}")}</h2><p>${O("\u62DB\u5F85\u4E86 {0} \u4F4D\u5BA2\u4EBA",F)}</p><p class="tot">${O("\u6536\u5165")} <b>${h(l.total)}</b></p>
      <div class="rb col"><button data-a="shop" class="go">${O("\u518D\u958B\u4E00\u5929")}</button><button data-a="totitle">${O("\u56DE\u6A19\u984C")}</button></div></div>`,l.on=!1}function re(){l.on=!1,u.style.display="none"}function $(F){if(F==="shop")x();else if(F==="scook")N();else if(F==="snext")S();else if(F==="sclose")W();else if(F==="sshare")w();else return!1;return!0}return{S:l,act:$,open:x,close:re,served:V,show:Z,place:z,flew:v}}var g0={"chiyo-angry":"chiyo-angry-3dc0fc89.webp","chiyo-happy":"chiyo-happy-27ed2bfa.webp","chiyo-ok":"chiyo-ok-744b7772.webp","chiyo-worry":"chiyo-worry-b8fd9314.webp","emily-angry":"emily-angry-616037b4.webp","emily-happy":"emily-happy-0048f599.webp","emily-ok":"emily-ok-441d24e2.webp","emily-worry":"emily-worry-8bf5466d.webp","hinata-angry":"hinata-angry-b495225b.webp","hinata-happy":"hinata-happy-d4b4a908.webp","hinata-ok":"hinata-ok-e91c51e4.webp","hinata-worry":"hinata-worry-543fdf20.webp","kazuo-angry":"kazuo-angry-543a02e4.webp","kazuo-happy":"kazuo-happy-100f6b1f.webp","kazuo-ok":"kazuo-ok-a360ba71.webp","kazuo-worry":"kazuo-worry-94c1af6b.webp","kuroda-angry":"kuroda-angry-5fa17840.webp","kuroda-happy":"kuroda-happy-f42a9ac7.webp","kuroda-ok":"kuroda-ok-1e1f2578.webp","kuroda-worry":"kuroda-worry-274d2565.webp","misaki-angry":"misaki-angry-2c0d6766.webp","misaki-happy":"misaki-happy-830abe1c.webp","misaki-ok":"misaki-ok-01a5650a.webp","misaki-worry":"misaki-worry-f0ba1313.webp","mob0-angry":"mob0-angry-d85c95fc.webp","mob0-happy":"mob0-happy-516c38cb.webp","mob0-ok":"mob0-ok-713ca63c.webp","mob0-worry":"mob0-worry-d015e4db.webp","mob1-angry":"mob1-angry-68e872d1.webp","mob1-happy":"mob1-happy-c663d58e.webp","mob1-ok":"mob1-ok-dde3ddc7.webp","mob1-worry":"mob1-worry-6ab0447a.webp","mob2-angry":"mob2-angry-43feeef2.webp","mob2-happy":"mob2-happy-f04b9d7f.webp","mob2-ok":"mob2-ok-7efdd98b.webp","mob2-worry":"mob2-worry-1b7aecc4.webp","mob3-angry":"mob3-angry-57fe2042.webp","mob3-happy":"mob3-happy-aeb5f711.webp","mob3-ok":"mob3-ok-6a50984c.webp","mob3-worry":"mob3-worry-07660d6c.webp","mob4-angry":"mob4-angry-e52fd4cb.webp","mob4-happy":"mob4-happy-c3e48cd2.webp","mob4-ok":"mob4-ok-3c2b92ce.webp","mob4-worry":"mob4-worry-95856736.webp","mob5-angry":"mob5-angry-408cd14d.webp","mob5-happy":"mob5-happy-66b5cc14.webp","mob5-ok":"mob5-ok-cf7e298d.webp","mob5-worry":"mob5-worry-9f577de7.webp","mob6-angry":"mob6-angry-8c554bb4.webp","mob6-happy":"mob6-happy-73d654b3.webp","mob6-ok":"mob6-ok-a803b736.webp","mob6-worry":"mob6-worry-25b0dbf2.webp","mob7-angry":"mob7-angry-cd048cdc.webp","mob7-happy":"mob7-happy-e669f769.webp","mob7-ok":"mob7-ok-c7d5210b.webp","mob7-worry":"mob7-worry-bfafa015.webp","nakamura-angry":"nakamura-angry-90802c8f.webp","nakamura-happy":"nakamura-happy-b2c2ffb1.webp","nakamura-ok":"nakamura-ok-a08bda4e.webp","nakamura-worry":"nakamura-worry-c572f60c.webp","reiko-angry":"reiko-angry-98326925.webp","reiko-happy":"reiko-happy-9466e1fc.webp","reiko-ok":"reiko-ok-4ea2861e.webp","reiko-worry":"reiko-worry-3937534a.webp","ren-angry":"ren-angry-48be0d9d.webp","ren-happy":"ren-happy-6c4bb03c.webp","ren-ok":"ren-ok-f5198ecd.webp","ren-worry":"ren-worry-d0976431.webp","riko-angry":"riko-angry-e8feb1c2.webp","riko-happy":"riko-happy-e1c14890.webp","riko-ok":"riko-ok-bfc37df1.webp","riko-worry":"riko-worry-96ecd1f1.webp","robot-happy":"robot-happy-58b53a20.webp","robot-ok":"robot-ok-19ad0c2e.webp","robot-worry":"robot-worry-526809b9.webp","ryuji-angry":"ryuji-angry-91dd5f90.webp","ryuji-happy":"ryuji-happy-5d8fc72f.webp","ryuji-ok":"ryuji-ok-6588a289.webp","ryuji-worry":"ryuji-worry-41a28133.webp","sachiko-angry":"sachiko-angry-1b0454f1.webp","sachiko-happy":"sachiko-happy-596ec0dc.webp","sachiko-ok":"sachiko-ok-7975b07d.webp","sachiko-worry":"sachiko-worry-b5d31f6a.webp","soichiro-angry":"soichiro-angry-24113124.webp","soichiro-happy":"soichiro-happy-5cefb3e0.webp","soichiro-ok":"soichiro-ok-52aa709f.webp","soichiro-worry":"soichiro-worry-008a99b9.webp","taizo-angry":"taizo-angry-00ebedb2.webp","taizo-happy":"taizo-happy-78da198b.webp","taizo-ok":"taizo-ok-d87371b7.webp","taizo-worry":"taizo-worry-10d538bf.webp"};var{rnd:Ce,rr:ue,std:Wt,mesh:Bt,tex:Ir}=lf;document.documentElement.lang=Bs;document.title=O("\u5927\u962A\u71D2\u5DE5\u574A")+"\uFF5C"+O("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B");var L0=new URLSearchParams(location.search),xb=Math.min(8,Math.max(1,+L0.get("ts")||1)),Pr=L0.has("ingame"),Bn=i=>document.querySelector(i),tn=(i,e,t,n)=>{let s=document.createElement(i);return e&&(s.className=e),n!=null&&(s.innerHTML=n),t&&t.appendChild(s),s},yt=(i,e,t)=>Math.max(e,Math.min(t,i)),Mt=(i,e,t)=>i+(e-i)*t,Sr=(i,e,t)=>{let n=yt((t-i)/(e-i),0,1);return n*n*(3-2*n)},D0="izakaya-okf-v1",k0="izakaya-okf-thumbs",wr=(()=>{try{return Pr&&parent!==window&&parent.okfStore?parent.okfStore:null}catch{return null}})();function _b(){let i=null;try{let e=wr?wr.get():localStorage.getItem(D0);e&&(i=JSON.parse(e))}catch{}return i=i&&typeof i=="object"?i:{},i.n=i.n|0,i.best=i.best|0,i.e=i.e&&typeof i.e=="object"?i.e:{},i}var Qt=_b();function N0(){let i=JSON.stringify(Qt);try{wr?wr.put(i):localStorage.setItem(D0,i)}catch{}}function Pf(){try{return JSON.parse(localStorage.getItem(k0)||"{}")}catch{return{}}}function yb(i,e){try{let t=Pf();t[i]=e,localStorage.setItem(k0,JSON.stringify(t))}catch{}}var xt=(()=>{let i=!0,e=1;try{let h=localStorage.getItem("izakaya-sfx");Pr?i=h==="1":i=localStorage.getItem("izakaya-okf-snd")!=="0";let u=localStorage.getItem("izakaya-sfxv");u!=null&&(e=yt(+u/100,0,1))}catch{}let t=null,n=null,s=null,r=null;function a(){if(t||!i)return;let h=window.AudioContext||window.webkitAudioContext;if(!h)return;try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}t=new h,n=t.createGain(),n.gain.value=.55*e,n.connect(t.destination);let u=t.sampleRate*2;r=t.createBuffer(1,u,t.sampleRate);let f=r.getChannelData(0);for(let p=0;p<u;p++)f[p]=(Math.random()*2-1)*(Math.random()<.004?3:.6);let d=t.createBufferSource();d.buffer=r,d.loop=!0;let g=t.createBiquadFilter();g.type="highpass",g.frequency.value=2500;let _=t.createBiquadFilter();_.type="peaking",_.frequency.value=6e3,_.gain.value=6,s=t.createGain(),s.gain.value=0,d.connect(g),g.connect(_),_.connect(s),s.connect(n),d.start()}function o(){i&&(a(),t&&t.state!=="running"&&t.resume())}["pointerdown","pointerup","touchend"].forEach(h=>addEventListener(h,o,{passive:!0,capture:!0}));function l(h,u,f,d,g="bandpass"){if(!t)return;let _=t.currentTime,p=t.createBufferSource();p.buffer=r;let m=t.createBiquadFilter();m.type=g,m.frequency.value=h,m.Q.value=u;let y=t.createGain();return y.gain.setValueAtTime(d,_),y.gain.exponentialRampToValueAtTime(.001,_+f),p.connect(m),m.connect(y),y.connect(n),p.start(_,Math.random()),p.stop(_+f+.05),m}function c(h,u,f,d="sine",g){if(!t)return;let _=t.currentTime,p=t.createOscillator(),m=t.createGain();p.type=d,p.frequency.setValueAtTime(h,_),g&&p.frequency.exponentialRampToValueAtTime(g,_+u),m.gain.setValueAtTime(1e-4,_),m.gain.exponentialRampToValueAtTime(f,_+.01),m.gain.exponentialRampToValueAtTime(1e-4,_+u),p.connect(m),m.connect(n),p.start(_),p.stop(_+u+.05)}return{get on(){return i},toggle(){i=!i;try{Pr?localStorage.setItem("izakaya-sfx",i?"1":"0"):localStorage.setItem("izakaya-okf-snd",i?"1":"0")}catch{}return i?o():t&&t.suspend(),i},sizzle(h){s&&s.gain.setTargetAtTime(yt(h,0,1)*.5,t.currentTime,.15)},pop(){c(700+Math.random()*300,.08,.25,"triangle",300)},tap(){c(520,.06,.18,"triangle",380)},plop(){c(220,.14,.35,"sine",90),l(900,1,.12,.2)},pour(){l(1400,.7,.25,.25)},hiss(){l(5e3,.5,.7,.55,"highpass")},whoosh(){if(!t)return;let h=l(400,2,.5,.45);h&&h.frequency.exponentialRampToValueAtTime(2400,t.currentTime+.45)},thud(){c(120,.25,.7,"sine",50),l(5e3,.5,.9,.6,"highpass")},crack(){l(2500,3,.07,.5),setTimeout(()=>l(1800,3,.05,.35),60)},shake(){l(3500,1,.09,.2)},ding(){c(1046,.9,.3),setTimeout(()=>c(1568,1.1,.25),120)},fanfare(){[523,659,784,1046].forEach((h,u)=>setTimeout(()=>c(h,.5,.25,"triangle"),u*110))}}})(),Ya=Bn("#cv"),un=new zh({canvas:Ya,antialias:!0}),U0=i=>{try{return localStorage.getItem(i)}catch{return null}},x0=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},Ua=U0("izakaya-okf-hq")!=="0",Er=U0("izakaya-okf-perf")==="1",Sf=Math.min(window.devicePixelRatio||1,Ua?2:1.5);un.setPixelRatio(Sf);un.outputColorSpace=mn;un.shadowMap.enabled=!0;un.shadowMap.type=Yc;un.toneMapping=sl;un.toneMappingExposure=1.1;var Ue=new ha;Ue.background=new qe(1904651);var An=new Un(40,2,.1,60),Ar=1,fs=1;function Lf(){Ar=innerWidth,fs=innerHeight,un.setSize(Ar,fs,!1),An.aspect=Ar/fs,An.updateProjectionMatrix()}addEventListener("resize",Lf);Lf();{let i=new ha;i.background=new qe(2759188);let e=(n,s,r,a,o,l,c)=>{let h=new xn(new Zn(r,a),new rs({color:new qe(n).multiplyScalar(s),side:Jt,toneMapped:!1}));h.position.set(o,l,c),h.lookAt(0,0,0),i.add(h)};e(16765600,5,3,3,-4,5,2),e(16771280,2.2,6,2,2,4,6),e(9677823,1.6,3,4,6,2,-4),e(6961698,1,14,14,0,-6,0);let t=new Aa(un);Ue.environment=t.fromScene(i,.04).texture,t.dispose(),Ue.environmentIntensity=.55}Ue.add(new Ko(16767416,2890266,.55));var Nr=new va(16768180,.7);Nr.position.set(-3,9,5);Nr.castShadow=!0;Nr.shadow.mapSize.set(1024,1024);Object.assign(Nr.shadow.camera,{left:-4.5,right:4.5,top:4,bottom:-4,near:1,far:25});Nr.shadow.bias=-5e-4;Nr.shadow.normalBias=.02;Ue.add(Nr);var F0=new va(9414911,.4);F0.position.set(5,4,-3);Ue.add(F0);var Zh=new ya(16760954,30,14,.8,1,1.4);Zh.position.set(.4,5.4,2.2);Zh.target.position.set(-.2,0,.2);Ue.add(Zh,Zh.target);var $a=new ya(16758896,16,12,.75,.9,1.5);$a.position.set(-1.2,4.6,5);$a.target.position.set(0,0,2.1);Ue.add($a,$a.target);var je=.14,vb=Ir(1024,256,(i,e,t)=>{i.fillStyle="#3e2417",i.fillRect(0,0,e,t);for(let n=0;n<160;n++){i.strokeStyle=Ce()<.5?"#160a05":"#5a3420",i.globalAlpha=.12+Ce()*.25,i.lineWidth=1+Ce()*3,i.beginPath();let s=Ce()*t;i.moveTo(0,s);for(let r=0;r<=12;r++)i.lineTo(r*e/12,s+Math.sin(r*.8+n)*5);i.stroke()}},[2,3]),O0=Bt(new Gt(12,.3,7),Wt(16777215,{map:vb,roughness:.62}),!1,!0);O0.position.set(0,-.15,1);Ue.add(O0);{let i=Bt(new Zn(16,6),Wt(2758414,{roughness:.95}),!1,!1);i.position.set(0,2.5,-2.6),Ue.add(i);let e=Ir(512,256,(s,r,a)=>{s.fillStyle="#5a1a14",s.fillRect(0,0,r,a),s.fillStyle="#3a0e0a";for(let o=1;o<4;o++)s.fillRect(o*r/4-3,30,6,a);s.fillStyle="#f3e3c8",s.font='bold 96px "Noto Serif CJK JP","Noto Serif CJK TC",serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u304A\u597D\u307F\u713C",r/2,a/2+10)}),t=Bt(new Zn(4.4,1.4),Wt(16777215,{map:e,roughness:.9}),!1,!1);t.position.set(0,3.1,-2.55),Ue.add(t);let n=Ir(64,128,(s,r,a)=>{let o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,"#ffb066"),o.addColorStop(.5,"#ff8a3a"),o.addColorStop(1,"#c4401a"),s.fillStyle=o,s.fillRect(0,0,r,a),s.fillStyle="rgba(80,20,10,.5)";for(let l=1;l<7;l++)s.fillRect(0,l*a/7,r,2)});for(let s of[-1,1]){let r=Bt(new _n(.32,20,14).scale(1,1.3,1),new cr({map:n,emissive:16742960,emissiveMap:n,emissiveIntensity:1.6,roughness:.8}),!1,!1);r.position.set(s*3.4,3,-2.3),Ue.add(r)}}var Mb=Ir(1024,512,(i,e,t)=>{i.fillStyle="#3a3835",i.fillRect(0,0,e,t);for(let n=0;n<2200;n++){i.strokeStyle=Ce()<.5?"rgba(90,88,84,.18)":"rgba(10,10,10,.25)",i.lineWidth=Ce()*1.5;let s=Ce()*t,r=Ce()*e;i.beginPath(),i.moveTo(r,s),i.lineTo(r+ue(30,160),s+ue(-2,2)),i.stroke()}for(let n=0;n<60;n++){let s=i.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,"rgba(70,40,18,.35)"),s.addColorStop(1,"rgba(70,40,18,0)"),i.save(),i.translate(Ce()*e,Ce()*t),i.scale(ue(20,70),ue(14,40)),i.fillStyle=s,i.beginPath(),i.arc(0,0,1,0,7),i.fill(),i.restore()}}),z0=Bt(new Gt(4.8,.14,2.5),Wt(16777215,{map:Mb,metalness:.7,roughness:.45,envMapIntensity:1.6}),!1,!0);z0.position.set(0,.07,-.1);Ue.add(z0);{let i=Bt(new Gt(5,.1,2.7),Wt(1315088,{metalness:.4,roughness:.6}),!1,!0);i.position.set(0,-.02,-.1),Ue.add(i);let e=Wt(12170154,{metalness:1,roughness:.28}),t=Bt(new Gt(4.8,.05,.16),e,!1,!0);t.position.set(0,.06,1.23),Ue.add(t);let n=Bt(new Gt(4.8,.09,.03),e);n.position.set(0,.085,1.32),Ue.add(n);let s=Bt(new Gt(4.8,.22,.05),e);s.position.set(0,.18,-1.37),Ue.add(s)}var Jh=[-2.3,2.3],Kh=[-1.25,1.1],us=[];function ti(i,e,t){let n={t:0,d:i,fn:e,done:t};return us.push(n),n}var _s=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function hn(i,e,t=.55,n=.5,s,r){let a=i.position.clone(),o=i.rotation.clone(),l=ti(t,c=>{let h=_s(c);i.position.lerpVectors(a,e,h),i.position.y+=Math.sin(Math.PI*h)*n,r&&(i.rotation.x=Mt(o.x,r.x,h),i.rotation.y=Mt(o.y,r.y,h),i.rotation.z=Mt(o.z,r.z,h))},s);return l.obj=i,l}var hf=new A;function Dt(i){return hf.copy(i).project(An),[(hf.x+1)/2*Ar,(1-hf.y)/2*fs]}var cu=new nl,_0=new ie;function Df(i,e){_0.set(i/Ar*2-1,-(e/fs)*2+1),cu.setFromCamera(_0,An)}function zn(i,e,t){Df(i,e);let n=new ri(new A(0,1,0),-t),s=new A;return cu.ray.intersectPlane(n,s)?s:null}function B0(i,e,t){return Df(i,e),cu.intersectObjects(t,!0)[0]||null}function H0(i){for(;i;){if(i.userData&&i.userData.pick)return i.userData.pick;i=i.parent}return null}var Qh={title:[[.2,2.5,3.6],[.55,.05,-.05]],batter:[[-1.45,3.1,4.75],[-1.45,.05,2.15]],mix:[[.62,3.3,4.65],[.62,0,1.98]],tep:[[0,3.75,3.55],[0,-.15,.3]],pour:[[0,4.5,4.4],[0,-.15,.75]],plate:[[1.43,3.2,6],[1.43,.05,2.85]]},Ci={p:new A(...Qh.title[0]),t:new A(...Qh.title[1])},Vi={p:Ci.p.clone(),t:Ci.t.clone()},La=0,Lr=0,Ia={p:new A,d:3,t:0};function wl(i,e,t){Vi.t.copy(i);let n=(t||new A(0,3.9,3.25)).clone().normalize().multiplyScalar(e);Vi.p.copy(i).add(n)}function eo(i,e){Vi.p.set(...Qh[i][0]),Vi.t.set(...Qh[i][1]),e&&(Ci.p.copy(Vi.p),Ci.t.copy(Vi.t))}var uf=new A,df=new A,yl=new A,bb=new A(0,1,0);function Sb(i){Ia.t>0&&!me&&(Ia.t-=i),Ia.t>0?(df.copy(Ia.p),uf.copy(Vi.p).sub(Vi.t).normalize().multiplyScalar(Ia.d).add(Ia.p)):(df.copy(Vi.t),uf.copy(Vi.p));let e=1-Math.exp(-i*3.2);Ci.p.lerp(uf,e),Ci.t.lerp(df,e);let t=Ar/fs,n=t<1.7?(1.7-t)*1.1:0;An.position.copy(Ci.p),yl.copy(An.position).sub(Ci.t).normalize(),An.position.addScaledVector(yl,n),Lr&&(yl.copy(An.position).sub(Ci.t),yl.applyAxisAngle(bb,Math.sin(Lr)*.22),An.position.copy(Ci.t).add(yl)),La>0&&(An.position.x+=(Math.random()-.5)*La*.08,An.position.y+=(Math.random()-.5)*La*.08,La=Math.max(0,La-i*3)),An.lookAt(Ci.t)}var kf=[];function ji(i,e){return i.userData.pick=e,kf.push(i),i}var Eb=new rs({visible:!1});function Ks(i,e,t,n=0){let s=new xn(new an(e,e,t,12),Eb);return s.position.y=n+t/2,i.add(s),i}var ot=new A(-1,0,2.15),qh=new A(-.2,0,2.12),ht=1.4,Pt=Jd();Pt.scale.setScalar(ht);Pt.position.copy(ot);Ue.add(ji(Ks(Pt,.55,.4),"bowl"));var Yh=Wt(14206106,{roughness:.25,transparent:!0,opacity:.95}),za=Bt(new os(1,40).rotateX(-Math.PI/2),Yh,!1,!0);za.visible=!1;Pt.add(za);var Al=Bt(xi(new _n(.2,20,12,0,Math.PI*2,0,Math.PI/2),.08,1),Wt(16183784,{roughness:.95}));Al.visible=!1;Pt.add(Al);var G0=[];for(let i=0;i<3;i++){let e=new wt,t=Bt(new os(.1,20).rotateX(-Math.PI/2),Wt(15986658,{roughness:.15,transparent:!0,opacity:.75}),!1),n=Bt(new _n(.045,16,10).scale(1,.55,1),Wt(15901982,{roughness:.15}));e.add(t,n),e.visible=!1,Pt.add(e),G0.push(e)}var Ba=new Fn(xi(new _n(.022,8,6),.2,2),Wt(16315626,{roughness:.9}),40);Ba.count=0;Ba.frustumCulled=!1;Pt.add(Ba);var Wi=tf();Wi.visible=!1;Ue.add(Wi);var Rn=Qd();Rn.position.set(-2.45,0,1.95);Rn.rotation.y=.25;Ue.add(ji(Ks(Rn,.38,.3),"flour"));var Ha=new A(-2.05,0,2.95),Kt=Kd();Kt.position.copy(Ha);Kt.rotation.y=.5;Ue.add(ji(Ks(Kt,.27,.45),"pitcher"));var Pi=ef();Pi.position.set(-2.85,0,2.75);Ue.add(ji(Ks(Pi,.3,.25),"egg"));var Ys=[];for(let i=0;i<3;i++){let e=Xh();e.position.set(-2.85+(i-1)*.1,.1,2.75+i%2*.06),e.rotation.z=.5*(i-1),Ue.add(e),Ys.push(e)}var Fa=Bt(new an(.018,.012,1,8,1,!0).translate(0,-.5,0),Wt(13213786,{roughness:.1,transparent:!0,opacity:.85}),!1,!1);Fa.visible=!1;Ue.add(Fa);var Tb=Ir(512,128,(i,e,t)=>{i.fillStyle="#8a5a34",i.fillRect(0,0,e,t);for(let n=0;n<70;n++){i.strokeStyle=`rgba(60,30,12,${ue(.1,.3)})`,i.lineWidth=ue(1,3),i.beginPath();let s=Ce()*t;i.moveTo(0,s);for(let r=0;r<=8;r++)i.lineTo(r*e/8,s+Math.sin(r+n)*3);i.stroke()}}),vi=new wt;Ue.add(vi);{let i=Bt(new Gt(3.3,.06,1.56),Wt(16777215,{map:Tb,roughness:.6}));i.position.set(1.5,.03,2.3),vi.add(i)}var ys={},$s=jd();ui.forEach(i=>{ys[i.k]=qd(i.k)});var yr={};ui.forEach((i,e)=>{let t=.2+e%6*.52,n=e<6?1.82:2.68,s=Wh(e,.22);s.position.set(t,.06,n),vi.add(ji(Ks(s,.24,.2),"mix:"+i.k)),yr[i.k]=s.position;let r=i.k==="cab"?60:i.k==="oni"?50:i.k==="corn"?45:i.k==="ten"?40:i.k==="chz"?34:i.k==="gin"?30:i.k==="kim"?14:i.k==="mochi"?12:9,a=new Fn(ys[i.k],$s,r);a.castShadow=!0;let o=new zt,l=new qe;for(let c=0;c<r;c++){let h=Ce()*7,u=Math.sqrt(Ce())*.14,f=.06*(1-u/.16)*Math.sqrt(Ce());o.position.set(Math.cos(h)*u,.04+f,Math.sin(h)*u),o.rotation.set(ue(-.5,.5),Ce()*6,ue(-.5,.5)),o.scale.setScalar(i.k==="ebi"||i.k==="ika"||i.k==="tako"?1.05:1),o.updateMatrix(),a.setMatrixAt(c,o.matrix),l.setHSL(0,0,ue(.88,1)),a.setColorAt(c,l)}s.add(a)});var Za=3,Rl={};ui.forEach(i=>{let e=new Fn(ys[i.k],$s,i.hand*Za);e.count=0,e.frustumCulled=!1,e.castShadow=!0,Pt.add(e),Rl[i.k]={im:e,list:[]}});var vn=new wt;vn.position.set(.75,0,1.92);Ue.add(vn);vn.add(Je(new an(.5,.44,.04,36).translate(0,.02,0),Wt(15327696,{roughness:.3})));ji(Ks(vn,.5,.2),"pork");var Nf=Wt(16777215,{map:of,roughness:.45,side:Jt}),Ja=Nf.clone();Ja.onBeforeCompile=i=>{i.uniforms.paintMap={value:Fr},i.vertexShader=`varying vec2 vPaintUv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPaintUv = vec2((position.x - (${bn.toFixed(5)})) / ${Ur.toFixed(5)}, 1.0 - (position.z - (${Sn.toFixed(5)})) / ${no.toFixed(5)});`),i.fragmentShader=`uniform sampler2D paintMap;
varying vec2 vPaintUv;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec4 pnt = texture2D(paintMap, vPaintUv);
diffuseColor.rgb = mix(diffuseColor.rgb, pnt.rgb, pnt.a);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.16, pnt.a);`)};function hu(i,e,t){let n=new Zn(i,e,30,5);n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getZ(r);s.setY(r,t(a,o)+.012*Math.sin(a*16)+.004*Math.sin(o*40))}return n.computeVertexNormals(),n}var Bi=[];for(let i=0;i<8;i++){let e=Bt(hu(.78,.2,t=>.02*Math.cos(t*4)),Nf);e.position.set(ue(-.05,.05),.05+i*.016,(i%4-1.5)*.12),e.rotation.y=ue(-.15,.15),vn.add(ji(e,"pork")),Bi.push(e)}var Cl=new A(-.95,0,1.92),qn=Zd();qn.position.copy(Cl);qn.scale.setScalar(.42);Ue.add(ji(Ks(qn,1.3,.5),"lid"));var Nl=[new A(2.75,.002,-.45),new A(2.95,.01,-.1)],ni=[Vh(),Vh()];ni.forEach((i,e)=>{i.position.copy(Nl[e]),i.rotation.set(0,Math.PI+.12*(e?1:-1),0),Ue.add(i)});var en={};function to(i,e,t,n){Ks(e,.27,.55),e.position.set(t,0,n),e.userData.home=e.position.clone(),e.visible=!1,Ue.add(ji(e,"tool:"+i)),en[i]=e}{let i=new wt,e=_l("sauce");e.position.set(.12,0,0),i.add(e);let t=nf();t.position.set(-.14,0,.05),t.rotation.y=.3,i.add(t),i.userData.brush=t,to("sauce",i,-.85,1.8)}to("mayo",_l("mayo"),-.05,1.8);to("hot",_l("hot"),.6,1.8);to("nori",sf(),-.85,1.8);to("kat",rf(),-.1,1.8);{let i=Wh(1,.2),e=new Fn(ys.gin,$s,24),t=new zt;for(let n=0;n<24;n++){let s=Ce()*7,r=Math.sqrt(Ce())*.12;t.position.set(Math.cos(s)*r,.05+Ce()*.04,Math.sin(s)*r),t.rotation.set(ue(-.4,.4),Ce()*6,0),t.scale.setScalar(1.2),t.updateMatrix(),e.setMatrixAt(n,t.matrix)}i.add(e),to("tgin",i,.6,1.8)}var V0=new A(0,0,2.85),Ws=af();Ws.position.copy(V0);Ws.visible=!1;Ue.add(Ws);var bn=-2.32,Sn=-1.28,Ur=4.64,no=2.36,Ve=117,Vt=60,Cn=Ur/(Ve-1),In=no/(Vt-1),En=Ve*Vt,Ct=new Float32Array(En),di=new Float32Array(En),yi=new Float32Array(En),Xi=new Float32Array(En),eu=new Float32Array(En);for(let i=0;i<En;i++)eu[i]=Ce();var Oa={sauce:new Uint8Array(En),mayo:new Uint8Array(En)},Yt=.085,vr=0,gt=new wt,Ft=new wt;gt.add(Ft);Ue.add(gt);gt.position.set(0,je,0);function W0(i){let e=new jt,t=new Float32Array(En*3),n=new Float32Array(En*2),s=new Float32Array(En*4),r=[];for(let a=0;a<Vt;a++)for(let o=0;o<Ve;o++){let l=o+a*Ve;t[l*3]=bn+o*Cn,t[l*3+2]=Sn+a*In,n[l*2]=o/(Ve-1),n[l*2+1]=1-a/(Vt-1),s[l*4]=s[l*4+1]=s[l*4+2]=1}for(let a=0;a<Vt-1;a++)for(let o=0;o<Ve-1;o++){let l=o+a*Ve,c=l+1,h=l+Ve,u=h+1;i?r.push(l,c,h,c,u,h):r.push(l,h,c,c,h,u)}return e.setAttribute("position",new on(t,3)),e.setAttribute("uv",new on(n,2)),e.setAttribute("color",new on(s,4)),e.setIndex(r),e}var Da=null,ka=null;function Uf(){let i=t=>!!gs[t],e=t=>Ir(1024,520,(n,s,r)=>{n.fillStyle=t?"#e4c48a":"#f6e6c2",n.fillRect(0,0,s,r);for(let l=0;l<500;l++)n.fillStyle=t?`rgba(${Ce()<.5?"255,240,200":"222,190,130"},${ue(.1,.25)})`:`rgba(${Ce()<.5?"255,245,215":"200,150,90"},${ue(.12,.3)})`,n.beginPath(),n.arc(Ce()*s,Ce()*r,ue(4,22),0,7),n.fill();if(!t)for(let l=0;l<260;l++){n.strokeStyle=`rgba(150,90,40,${ue(.15,.4)})`,n.lineWidth=ue(1,3),n.beginPath();let c=Ce()*s,h=Ce()*r;n.moveTo(c,h);for(let u=0;u<4;u++)n.lineTo(c+ue(-14,14),h+ue(-14,14));n.stroke()}let a=i("cab")?900*Math.min(1.6,gs.cab):60;for(let l=0;l<a;l++){let c=Ce()*s,h=Ce()*r;n.strokeStyle=t?Ce()<.6?`rgba(178,212,110,${ue(.7,.95)})`:`rgba(236,240,196,${ue(.7,.95)})`:`rgba(${Ce()<.5?"170,150,70":"120,80,30"},${ue(.35,.7)})`,n.lineWidth=ue(2.5,5),n.lineCap="round",n.beginPath(),n.moveTo(c,h);let u=Ce()*7,f=ue(14,40);n.quadraticCurveTo(c+Math.cos(u+.6)*f*.6,h+Math.sin(u+.6)*f*.6,c+Math.cos(u)*f,h+Math.sin(u)*f),n.stroke()}let o=(l,c,h,u)=>{for(let f=0;f<l;f++)n.fillStyle=c[f%c.length],n.beginPath(),n.ellipse(Ce()*s,Ce()*r,ue(h,u),ue(h,u)*.6,Ce()*3,0,7),n.fill()};i("ten")&&o(220,t?["#e8c27a","#d9a85a"]:["#c88a3a","#9a6224"],3,7),i("gin")&&o(70,t?["#d9324a"]:["#9a1f2c"],2,5),i("oni")&&o(110,t?["#5fae3e","#8cc860"]:["#3d6a22","#5c7a2c"],2,4),i("kim")&&o(40,t?["#c8432b"]:["#8a2a18"],4,8),i("chz")&&o(60,t?["#f5d061"]:["#d6902a"],4,9),i("corn")&&o(40,t?["#f2c230"]:["#c88a1a"],3,5)});Da&&Da.dispose(),ka&&ka.dispose(),Da=e(!0),ka=e(!1),Zs.map=Da,Il.map=ka,Zs.needsUpdate=Il.needsUpdate=!0,Ff=JSON.stringify(gs);try{un.initTexture(Da),un.initTexture(ka)}catch{}}var Ff="",Ef=0;function y0(){clearTimeout(Ef),Ef=setTimeout(()=>{T.step==="mix"&&!me&&Ff!==JSON.stringify(gs)&&Uf()},700)}var X0=(()=>{let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);for(let n=0;n<160;n++)e.fillStyle=`rgba(${Ce()<.5?"40,40,40":"210,210,210"},.35)`,e.beginPath(),e.arc(Ce()*512,Ce()*512,ue(5,18),0,7),e.fill();for(let n=0;n<1200;n++){e.strokeStyle=Ce()<.5?"#c8c8c8":"#3a3a3a",e.lineWidth=ue(1.5,3),e.beginPath();let s=Ce()*512,r=Ce()*512,a=Ce()*7,o=ue(8,22);e.moveTo(s,r),e.lineTo(s+Math.cos(a)*o,r+Math.sin(a)*o),e.stroke()}let t=new Ds(i);return t.wrapS=t.wrapT=Is,t.repeat.set(1.6,1.2),t})(),Zs=Wt(15918800,{vertexColors:!0,alphaTest:.5,bumpMap:X0,bumpScale:2.4,roughness:.85}),Il=Wt(16777215,{vertexColors:!0,alphaTest:.5,bumpMap:X0,bumpScale:2.4,roughness:.7}),Yn=document.createElement("canvas");Yn.width=1280;Yn.height=652;var lt=Yn.getContext("2d"),Fr=new Ds(Yn);Fr.colorSpace=mn;Il.onBeforeCompile=i=>{i.uniforms.paintMap={value:Fr},i.fragmentShader=`uniform sampler2D paintMap;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec4 pnt = texture2D(paintMap, vMapUv);
diffuseColor.rgb = mix(diffuseColor.rgb, pnt.rgb, pnt.a);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.16, pnt.a);`)};Zs.onBeforeCompile=Il.onBeforeCompile;var Na=W0(!1),Mr=W0(!0),Of=Bt(Na,Zs),zf=Bt(Mr,Il,!0,!1);Of.frustumCulled=zf.frustumCulled=!1;Ft.add(Of,zf);Ft.visible=!1;var wb=(i,e)=>{let t=Math.round((i-bn)/Cn),n=Math.round((e-Sn)/In);return t<0||n<0||t>=Ve||n>=Vt?-1:t+n*Ve};function Ul(i,e){let t=(i-bn)/Cn,n=(e-Sn)/In,s=Math.floor(t),r=Math.floor(n);if(s<0||r<0||s>=Ve-1||r>=Vt-1)return 0;let a=t-s,o=n-r,l=s+r*Ve;return Mt(Mt(Ct[l],Ct[l+1],a),Mt(Ct[l+Ve],Ct[l+Ve+1],a),o)}var Ab=(i,e)=>Ul(i,e)>Yt*.32,vl=[[0,1,.97,.9],[.3,1,.9,.68],[.55,.95,.72,.42],[.8,.82,.52,.25],[1,.55,.3,.12],[1.25,.2,.1,.05]];function ff(i,e){i=Math.max(0,i);for(let t=1;t<vl.length;t++)if(i<=vl[t][0]||t===vl.length-1){let n=vl[t-1],s=vl[t],r=yt((i-n[0])/(s[0]-n[0]),0,1);return e[0]=Mt(n[1],s[1],r),e[1]=Mt(n[2],s[2],r),e[2]=Mt(n[3],s[3],r),e}return e}var _i=[0,0,0],Xs=1,Gi=new Float32Array(En),jh=new Float32Array(En);function q0(i){return Math.pow(Sr(0,Yt*.9,i),.6)*Math.max(i,Yt*.9)}function Rb(i,e){let t=(i-bn)/Cn,n=(e-Sn)/In,s=Math.floor(t),r=Math.floor(n);if(s<0||r<0||s>=Ve-1||r>=Vt-1)return 0;let a=t-s,o=n-r,l=s+r*Ve;return Mt(Mt(Gi[l],Gi[l+1],a),Mt(Gi[l+Ve],Gi[l+Ve+1],a),o)}var Ka=(i,e)=>q0(Rb(i,e))*Xs;function Cb(){Gi.set(Ct);for(let i=0;i<2;i++){for(let e=0;e<Vt;e++)for(let t=1;t<Ve-1;t++){let n=t+e*Ve;jh[n]=(Gi[n-1]+Gi[n]*2+Gi[n+1])*.25}for(let e=1;e<Vt-1;e++)for(let t=0;t<Ve;t++){let n=t+e*Ve;Gi[n]=(jh[n-Ve]+jh[n]*2+jh[n+Ve])*.25}}}function Dr(i){let e=i==="color";e||Cb();let t=Na.attributes.position.array,n=Mr.attributes.position.array,s=Na.attributes.color.array,r=Mr.attributes.color.array,a=Yt*.01,o=Yt*.04;for(let l=0;l<En;l++){let c=Gi[l],h=Sr(a,o,c),u=q0(c)*Xs,f=.02*(1-Sr(Yt*.04,Yt*.25,c));e||(t[l*3+1]=u+.003-f,n[l*3+1]=-u*.9-.003+f);let d=1-Sr(Yt*.35,Yt*1.05,c),g=yi[l]*(.82+.4*d+.22*(eu[l]-.5));ff(g*d*.95,_i);let _=d*Sr(.1,.5,yi[l]);s[l*4]=Mt(1,_i[0],_),s[l*4+1]=Mt(1,_i[1],_),s[l*4+2]=Mt(1,_i[2],_),s[l*4+3]=h,T.topCooked&&(ff(Xi[l]*(.82+.4*d+.22*(eu[l]-.5)),_i),s[l*4]=_i[0],s[l*4+1]=_i[1],s[l*4+2]=_i[2]),ff(g,_i),r[l*4]=_i[0],r[l*4+1]=_i[1],r[l*4+2]=_i[2],r[l*4+3]=h}Na.attributes.color.needsUpdate=Mr.attributes.color.needsUpdate=!0,!e&&(Na.attributes.position.needsUpdate=Mr.attributes.position.needsUpdate=!0,i!==!1&&(Na.computeVertexNormals(),Mr.computeVertexNormals()))}function Ib(i,e){for(let t=0;t<i;t++){di.set(Ct);for(let n=0;n<Vt;n++)for(let s=0;s<Ve;s++){let r=s+n*Ve,a=Math.max(0,Ct[r]-Yt);if(a<=0)continue;let o=a*e;s>0&&(di[r-1]+=o,di[r]-=o),s<Ve-1&&(di[r+1]+=o,di[r]-=o),n>0&&(di[r-Ve]+=o,di[r]-=o),n<Vt-1&&(di[r+Ve]+=o,di[r]-=o)}Ct.set(di)}ps()}function Pb(){let e=Yt*.3,t=0,n=0,s=0,r=0;for(let l=0;l<Vt;l++)for(let c=0;c<Ve;c++)Ct[c+l*Ve]<=e||(c<3&&(t=1),c>=Ve-3&&(n=1),l<3&&(s=1),l>=Vt-3&&(r=1));let a=t&&!n?1:n&&!t?-1:0,o=s&&!r?1:r&&!s?-1:0;if(!(!a&&!o)){di.fill(0);for(let l=0;l<Vt;l++)for(let c=0;c<Ve;c++){let h=yt(c+a,0,Ve-1),u=yt(l+o,0,Vt-1);di[h+u*Ve]+=Ct[c+l*Ve]}Ct.set(di),ps();for(let l in Pn)Pn[l].list.forEach(c=>{c.x+=a*Cn,c.z+=o*In})}}function Lb(i,e,t,n){i=yt(i,bn+n*2.5,bn+Ur-n*2.5),e=yt(e,Sn+n*2.5,Sn+no-n*2.5);let s=Math.floor((i-n*2-bn)/Cn),r=Math.ceil((i+n*2-bn)/Cn),a=Math.floor((e-n*2-Sn)/In),o=Math.ceil((e+n*2-Sn)/In),l=0,c=[];for(let h=Math.max(1,a);h<=Math.min(Vt-2,o);h++)for(let u=Math.max(1,s);u<=Math.min(Ve-2,r);u++){let f=bn+u*Cn-i,d=Sn+h*In-e,g=Math.exp(-(f*f+d*d)/(n*n));g>.01&&(c.push(u+h*Ve,g),l+=g)}if(l){for(let h=0;h<c.length;h+=2)Ct[c[h]]+=t*c[h+1]/l/(Cn*In);ps()}}var Tf=0,v0=-1,pf=null,ps=()=>{Tf++};function Lt(){if(v0===Tf&&pf)return pf;let i=0,e=0,t=0,n=0,s=0;for(let r=0;r<Vt;r++)for(let a=0;a<Ve;a++){let o=a+r*Ve,l=Ct[o];s+=l,l>Yt*.3&&(i++,e+=(bn+a*Cn)*l,t+=(Sn+r*In)*l,n+=l)}return v0=Tf,pf={area:i*Cn*In,cells:i,cx:n?e/n:0,cz:n?t/n:0,vol:s*Cn*In}}function Bf(){let i=Lt();if(i.cells<30)return 0;let e=[];for(let s=0;s<48;s++){let r=s/48*Math.PI*2,a=Math.cos(r),o=Math.sin(r),l=0;for(let c=.02;c<1.6;c+=.01)Ul(i.cx+a*c,i.cz+o*c)>Yt*.3&&(l=c);e.push(l)}let t=e.reduce((s,r)=>s+r,0)/e.length,n=Math.sqrt(e.reduce((s,r)=>s+(r-t)**2,0)/e.length);return yt(1-n/Math.max(.05,t)*2.4,0,1)}var Qa=0,kr=0,tu=()=>!!(T.flipN&1),j0=()=>T.flipN>0&&!(T.flipN&1);function ms(i){let e=0,t=0;for(let n=0;n<En;n++)Ct[n]>Yt*.3&&(e+=i[n],t++);return t?e/t:0}var Pn={};function wf(i){if(Pn[i])return Pn[i];let e=ui.find(s=>s.k===i).hand*Za*2+4,t=new Fn(ys[i],$s,e),n=new Fn(ys[i],$s,e);return t.count=n.count=0,t.castShadow=n.castShadow=!0,t.frustumCulled=n.frustumCulled=!1,Ft.add(t,n),Pn[i]={top:t,und:n,list:[]}}var _t=new zt,_r=new qe;function Pl(){for(let i in Pn){let e=Pn[i],t=0,n=0;for(let s of e.list){let r=Ka(s.x,s.z),o=Ul(s.x,s.z)>Yt*.3?s.s:1e-4;if(s.side===0){_t.position.set(s.x,r-.01*s.s,s.z),_t.rotation.set(s.rx,s.ry,0),_t.scale.setScalar(o),_t.updateMatrix(),e.top.setMatrixAt(t,_t.matrix);let l=T.topCooked?yt(kr/.6,0,1):0;_r.setHSL(0,0,s.l),_r.r*=1-.08*l,_r.g*=1-.2*l,_r.b*=1-.34*l,e.top.setColorAt(t,_r),t++}else _t.position.set(s.x,-r*.9-.006*s.s,s.z),_t.rotation.set(Math.PI+s.rx,s.ry,0),_t.scale.setScalar(o),_t.updateMatrix(),e.und.setMatrixAt(n,_t.matrix),_r.setRGB(.92*s.l,.8*s.l,.66*s.l),e.und.setColorAt(n,_r),n++}e.top.count=t,e.und.count=n,e.top.instanceMatrix.needsUpdate=e.und.instanceMatrix.needsUpdate=!0,e.top.instanceColor&&(e.top.instanceColor.needsUpdate=!0),e.und.instanceColor&&(e.und.instanceColor.needsUpdate=!0)}}function Sl(){let i=Lt();for(let e=0;e<200;e++){let t=i.cx+ue(-1.4,1.4),n=i.cz+ue(-1.2,1.2);if(Ul(t,n)>Yt*.7)return[t,n]}return[i.cx,i.cz]}var T=null;function Y0(){T={step:"title",flour:0,dashi:0,eggs:0,mixQ:0,over:0,stirAng:0,mix:{},vol0:0,poured:0,pourDone:!1,shaped:0,pork:0,lid:0,lidOn:!1,cookT:0,b1:0,b2:0,flip:"",flipN:0,folded:!1,flew:!1,topCooked:!1,porkB:0,keepAdd:0,keepMax:null,sauceCov:0,mayoCov:0,nori:0,kat:0,tgin:0,tool:"",round:0,heat:0,hintFlags:{}},gs={},T.mixQ2=0}var gs={};Y0();var Li=Bn("#ui"),Ll=tn("div","hud",Li,'<div class="step"><b id="sn">1</b><div><span id="st"></span><small id="sd"></small></div></div>'),Dl=tn("div","dots",Li),Af=[["batter","\u8ABF\u9EB5\u7CCA"],["mix","\u52A0\u6599"],["pour","\u5012\u4E0A\u9435\u677F"],["cook","\u714E"],["flip","\u7FFB\u9762"],["sauce","\u5237\u91AC"],["top","\u6492\u6599"],["plate","\u5B8C\u6210"]];Af.forEach(()=>tn("i","",Dl));var mT=tn("div","ctl",Li,`<button data-a="snd" aria-label="${O("\u97F3\u6548")}">${xt.on?"\u{1F50A}":"\u{1F507}"}</button><button data-a="pause" aria-label="${O("\u66AB\u505C")}">\u275A\u275A</button>`),io=tn("div","gauges",Li),qs=tn("div","acts",Li),qi=tn("div","lbls",Li),Db=tn("div","fx",Li),Ml=tn("div","finger",Li,"\u{1F446}"),Rf=tn("div","toast",Li),Tn=tn("div","ov",document.body),$h=0;function Ga(i,e){Rf.textContent=O(i),Rf.className="toast on"+(e?" "+e:""),$h=2.2}function uu(i,e,t,n){let s=tn("div","ft"+(n?" "+n:""),Db,i);s.style.left=e+"px",s.style.top=t+"px",setTimeout(()=>s.remove(),1200)}function Yi(i){T.step=i;let e=Af.findIndex(t=>t[0]===i);Ll.classList.toggle("slim",["cook","flip","sauce","top"].includes(i)),Ll.style.display=Dl.style.display=e>=0&&i!=="plate"?"":"none",e>=0&&(Bn("#sn").textContent=e+1,Bn("#st").textContent=O(Af[e][1]),[...Dl.children].forEach((t,n)=>t.className=n<e?"on":n===e?"now":"")),io.innerHTML="",qs.innerHTML="",qi.innerHTML="",jn=null}function vs(i){Bn("#sd").textContent=O(i)}function Or(i,e,t){let n=tn("button","act "+(t||""),qs,O(i));return n.dataset.a=e,n}function Ms(i,e){return tn("div","g",io,`<div class="t">${O(e)}<em id="${i}v"></em></div><div class="bar" id="${i}b"><div class="zone"></div><div class="mk"></div></div>`)}function Js(i,e,t,n,s){let r=Bn("#"+i+"b");if(!r)return;r.querySelector(".mk").style.left=yt(e,0,1)*100+"%";let a=r.querySelector(".zone");t?(a.style.display="",a.style.left=t[0]*100+"%",a.style.width=(t[1]-t[0])*100+"%"):a.style.display="none",s&&(r.style.background=s),Bn("#"+i+"v").textContent=O(n||"")}var jn=null,M0=0;function kb(i){if(!jn||Qt.n>0){Ml.style.display="none";return}M0+=i;let e=typeof jn=="function"?jn():jn;if(!e){Ml.style.display="none";return}let t=1.8,n=M0%t/t,s,r,a=1,o=1;if(e.kind==="tap")s=e.a[0],r=e.a[1],a=n<.3?1.25-n:n<.45?.9:1,o=n>.85?(1-n)/.15:1;else if(e.kind==="slide"){let l=_s(yt((n-.15)/.65,0,1));s=Mt(e.a[0],e.b[0],l),r=Mt(e.a[1],e.b[1],l),o=n<.1?n*10:n>.88?(1-n)/.12:1}else s=e.a[0]+Math.cos(n*Math.PI*4)*e.r,r=e.a[1]+Math.sin(n*Math.PI*4)*e.r*.6;Ml.style.display="block",Ml.style.transform=`translate(${s-17}px,${r-4}px) scale(${a})`,Ml.style.opacity=o}function xs(i,e,t){let[n,s]=Dt(e),r=tn("div","lbl"+(t?" "+t:""),qi,O(i));return r.style.left=n+"px",r.style.top=s+"px",r._w=e.clone(),r}function Nb(){for(let i of qi.children)if(i._w){let[e,t]=Dt(i._w);i.style.left=e+"px",i.style.top=t+"px"}}function nu(i,e){T.hintFlags[i]||(T.hintFlags[i]=1,Ga(e))}var gT=new A;function Ub(){let i=Math.min(1,T.flour/4)*(1-T.mixQ);Al.visible=i>.05,Al.scale.set(.4+i*.8,.3+i*.9,.4+i*.8)}function kl(){let i=T.flour*.6+T.dashi*1.6+T.eggs*.25;return{v:i,y:.04+Math.min(.28,i*.028),r:.26+Math.min(.24,i*.028)}}function du(){return T.flour?T.dashi/(T.flour*.15):0}function Vs(){let i=kl();za.visible=i.v>.05,za.position.y=i.y,za.scale.setScalar(i.r);let e=new qe(13213786),t=new qe(15520668).lerp(new qe(15984326),yt((du()-1)*.6,0,1)),n=T.flour?yt(T.mixQ*1.2,0,1):0;Yh.color.copy(e).lerp(t,T.flour?.35+.65*n:0),Yh.opacity=T.flour?1:.9,Yh.roughness=Mt(.12,.35,n),Ub(),Al.position.y=i.y-.02,G0.forEach((a,o)=>{a.visible=o<T.eggs&&T.mixQ<.35,a.position.set(Math.cos(o*2.1+T.stirAng)*.13,i.y+.002,Math.sin(o*2.1+T.stirAng)*.13),a.scale.setScalar(1-T.mixQ*2)});let s=T.flour?Math.round((1-yt(T.mixQ,0,1))*36):0;Ba.count=s;let r=new zt;for(let a=0;a<s;a++){let o=a*2.4+T.stirAng*(.6+a%5*.1),l=.05+a*37%100/100*(i.r-.08);r.position.set(Math.cos(o)*l,i.y+.008,Math.sin(o)*l),r.scale.setScalar(.6+a%3*.3),r.updateMatrix(),Ba.setMatrixAt(a,r.matrix)}Ba.instanceMatrix.needsUpdate=!0;for(let a of ui){let o=Rl[a.k];o.list.forEach((l,c)=>{let h=l.a+T.stirAng*.8*l.sp;r.position.set(Math.cos(h)*l.d*i.r,i.y+.012-l.sink*T.mixQ2*.03,Math.sin(h)*l.d*i.r),r.rotation.set(l.rx,l.ry+T.stirAng*.5,0),r.scale.setScalar(l.fly?l.fs:1),l.fly&&r.position.copy(l.fly),r.updateMatrix(),o.im.setMatrixAt(c,r.matrix)}),o.im.count=o.list.length,o.im.instanceMatrix.needsUpdate=!0}}var St={};St.batter={enter(){Yi("batter"),eo("batter"),T.mixQ2=0,vi.visible=!1,Ms("thick","\u7A20\u5EA6"),Ms("stir","\u652A\u62CC"),this.refresh()},refresh(){let i=du(),e=T.flour?i<.55?O("\u592A\u7A20"):i<.8?O("\u504F\u7A20"):i<=1.25?O("\u525B\u597D"):i<=1.6?O("\u504F\u7A00"):O("\u592A\u7A00"):O("\u9084\u6C92\u6709\u9EB5\u7C89");Js("thick",yt(i/2.2,0,1),[.8/2.2,1.25/2.2],e,"linear-gradient(90deg,#c9a46a,#f3e1b0 40%,#f3e1b0 60%,#e9e2d0)"),Js("stir",yt(T.mixQ,0,1),[.85,1],T.over>4?O("\u652A\u904E\u982D\u4E86"):T.mixQ>=.85?O("\u6ED1\u9806"):T.mixQ>.4?O("\u9084\u6709\u7C89\u584A"):O("\u9084\u6C92\u652A"),"linear-gradient(90deg,#e9e2d0,#f3d89a)");let t=T.flour?T.dashi<.08?"\u2461 \u628A\u9AD8\u6E6F\u58FA\u62D6\u5230\u7897\u4E0A\u9762\u5012\u9AD8\u6E6F":T.eggs?T.mixQ<.6?"\u2463 \u624B\u6307\u5728\u7897\u88E1\u756B\u5708\u652A\u62CC":"\u53EF\u4EE5\u7E7C\u7E8C\u8ABF\u6574\uFF0C\u597D\u4E86\u5C31\u6309\u300C\u4E0B\u4E00\u6B65\u300D":"\u2462 \u9EDE\u96DE\u86CB\uFF0C\u6253\u4E00\u9846\u9032\u53BB\uFF08\u53EF\u4EE5\u4E0D\u52A0\uFF09":"\u2460 \u9EDE\u9EB5\u7C89\u76D2\uFF0C\u8200\u5E7E\u5319\u9EB5\u7C89\u9032\u7897\uFF08\u8200\u8D8A\u591A\uFF0C\u5927\u962A\u71D2\u8D8A\u5927\uFF09";vs(t),qs.innerHTML="";let n=Or("\u4E0B\u4E00\u6B65\uFF1A\u52A0\u6599 \u2192","next");n.disabled=!(T.flour>=1&&T.dashi>=.08&&T.mixQ>=.6),jn=()=>me?null:T.flour?T.dashi<.08?{kind:"slide",a:Dt(Ha.clone().setY(.35)),b:Dt(ot.clone().setY(.6*ht))}:T.mixQ<.6&&T.eggs?{kind:"circle",a:Dt(ot.clone().setY(.3*ht)),r:46}:null:{kind:"tap",a:Dt(Rn.position.clone().setY(.25))},qi.innerHTML="",xs("\u9EB5\u7C89",Rn.position.clone().add(new A(0,0,.36))),xs("\u9AD8\u6E6F",Ha.clone().add(new A(0,0,.3))),xs("\u96DE\u86CB",Pi.position.clone().add(new A(0,0,.3)))},tap(i){if(i==="flour"){if(Hi.scoop)return;if(T.flour>=7){Ga(O("\u9EB5\u7C89\u5DF2\u7D93\u5F88\u591A\u4E86\uFF01"));return}Hi.scoop=1,new A(-1.65,.2,2.05);let e=Rn.userData.scoop,t=e.position.clone(),n=e.rotation.clone(),s=e.getWorldPosition(new A);Rn.remove(e),Ue.add(e),e.position.copy(s),e.rotation.set(0,0,0),e.userData.fill.visible=!0,xt.tap(),hn(e,ot.clone().add(new A(.05,.5*ht,.1)),.45,.35,()=>{ti(.3,r=>{e.rotation.z=-r*2.2},()=>{e.userData.fill.visible=!1,T.flour++,ng(ot.clone().setY(.35*ht),16777215),xt.plop(),T.mixQ*=.55,Vs(),St.batter.refresh(),uu("+1 "+O("\u5319"),...Dt(ot.clone().setY(.6*ht))),hn(e,Rn.localToWorld(t.clone()),.4,.3,()=>{Ue.remove(e),Rn.add(e),e.position.copy(t),e.rotation.copy(n),Hi.scoop=0},new Zt(0,0,0))})})}else if(i==="egg"){if(Hi.egg)return;if(T.eggs>=3){Ga(O("\u86CB\u5DF2\u7D93\u5920\u4E86"));return}Hi.egg=1,new A(-1.4,.25,2.15);let e=Ys[2-T.eggs];e.visible=!1;let t=Xh();t.position.copy(e.position),Ue.add(t),xt.tap(),hn(t,ot.clone().add(new A(.12*ht,.62*ht,.05)),.45,.3,()=>{xt.crack(),Ue.remove(t),Cf.opacity=1;let n=Je($0,Cf),s=n.clone();s.rotation.x=Math.PI;let r=ot.clone().add(new A(.12*ht,.62*ht,.05));n.position.copy(r),s.position.copy(r),Ue.add(n,s),ti(.4,a=>{n.position.set(r.x-a*.25,r.y+a*.1,r.z),n.rotation.z=a*1.2,s.position.set(r.x+a*.25,r.y+a*.05,r.z),s.rotation.z=Math.PI-a,n.material.opacity=1-a},()=>{Ue.remove(n,s)}),T.eggs++,T.mixQ*=.8,Vs(),St.batter.refresh(),Hi.egg=0,xt.plop()})}},down(i,e,t){if(i==="pitcher")return me={kind:"pitcher"},xt.tap(),new A(-1.3,.3,2.2),!0;let n=zn(e,t,.3*ht);return n&&n.distanceTo(new A(ot.x,.3*ht,ot.z))<.62*ht?!T.flour&&T.dashi<.01?(Ga(O("\u7897\u88E1\u9084\u662F\u7A7A\u7684\uFF0C\u5148\u8200\u9EB5\u7C89")),!0):(me={kind:"stir",last:null},Wi.visible=!0,ot.clone().setY(.2),!0):!1},move(i,e,t){if(me.kind==="pitcher"){let n=zn(i,e,.6);if(!n)return;Kt.position.set(n.x-.18,.6,n.z);let s=Kt.localToWorld(Kt.userData.spout.clone()),r=Math.hypot(s.x-ot.x,s.z-ot.z),a=r<.45*ht?1.05:.15;Kt.rotation.z=Mt(Kt.rotation.z,-a,.25),Kt.rotation.y=Mt(Kt.rotation.y,0,.2);let o=r<.48*ht&&-Kt.rotation.z>.8;if(Fa.visible=o,o){let l=kl(),c=Kt.localToWorld(Kt.userData.spout.clone());Fa.position.copy(c),Fa.scale.set(1,Math.max(.05,c.y-(ot.y+l.y*ht)),1),T.dashi<1.6?(T.dashi+=t*.32,T.mixQ=Math.max(0,T.mixQ-t*.15),Math.random()<t*6&&xt.pour()):nu("full",O("\u5FEB\u6EFF\u51FA\u4F86\u4E86\uFF01")),Vs(),this.refresh()}}else if(me.kind==="stir"){let n=kl(),s=zn(i,e,ot.y+n.y*ht);if(!s)return;let r=s.x-ot.x,a=s.z-ot.z,o=Math.hypot(r,a),l=Math.min(o,(n.r-.05)*ht),c=Math.atan2(a,r);if(Wi.position.set(ot.x+Math.cos(c)*l,ot.y+n.y*ht-.04,ot.z+Math.sin(c)*l),Wi.rotation.set(.35*Math.sin(c),0,-.35*Math.cos(c)),me.last!=null&&o>.035*ht){let h=c-me.last;h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),h=yt(h,-.8,.8),T.stirAng+=h;let u=Math.abs(h)/(Math.PI*2);T.flour&&(T.mixQ<1?T.mixQ=Math.min(1.2,T.mixQ+u*.26):T.over+=u),Math.random()<Math.abs(h)*.6&&xt.pour(),T.over>4&&nu("over",O("\u652A\u592A\u4E45\u6703\u51FA\u7B4B\uFF0C\u5C31\u4E0D\u84EC\u9B06\u4E86\u5594"))}me.last=o>.035*ht?c:me.last,Vs(),this.refresh()}},up(){me.kind==="pitcher"&&(Fa.visible=!1,hn(Kt,Ha,.4,.2,null,new Zt(0,.5,0))),me.kind==="stir"&&(Wi.visible=!1)},next(){T.mixQ>=.6&&St.mix.enter()}};var Hi={},$0=new _n(.06*ht,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,1.3,1),Cf=Wt(15785152,{side:Jt,transparent:!0});{let i=Je($0,Cf);i.visible=!1,Ue.add(i)}St.mix={enter(){Yi("mix"),eo("mix"),vi.visible=!0,[Rn,Kt,Pi,...Ys].forEach(i=>i.visible=!1),vs("\u9EDE\u4E00\u4E0B\u6216\u62D6\u6599\u53F0\u4E0A\u7684\u6599\uFF0C\u4E00\u6B21\u4E00\u628A\u52A0\u9032\u7897\u88E1\uFF08\u60F3\u6293\u5E7E\u628A\u5C31\u5E7E\u628A\uFF09\u3002\u52A0\u597D\u53EF\u4EE5\u5728\u7897\u88E1\u756B\u5708\u62CC\u4E00\u62CC"),tn("div","g wide",io,`<div class="t">${O("\u9019\u4EFD\u52A0\u4E86")}<em id="mixn">0 ${O("\u6A23")}</em></div><div class="mini" id="mixl"><span class="dim">${O("\u9084\u6C92\u52A0\u6599\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5403\u9EB5\u7CCA")}</span></div>`),Or("\u4E0B\u4E00\u6B65\uFF1A\u5012\u4E0A\u9435\u677F \u2192","next"),this.labels(),y0(),jn=()=>Object.keys(T.mix).length||me?null:{kind:"tap",a:Dt(yr.cab.clone().setY(.2))}},labels(){qi.innerHTML="",ui.forEach(i=>{let e=xs(O(i.n)+(T.mix[i.k]?" \xD7"+T.mix[i.k]:""),yr[i.k].clone().add(new A(0,0,.27)),T.mix[i.k]?"on":"")})},refresh(){let i=Object.keys(T.mix);Bn("#mixn").textContent=i.length+" "+O("\u6A23"),Bn("#mixl").innerHTML=i.length?i.map(e=>`<span>${O(gi[e])}${T.mix[e]>1?"\xD7"+T.mix[e]:""}</span>`).join(""):`<span class="dim">${O("\u9084\u6C92\u52A0\u6599\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5403\u9EB5\u7CCA")}</span>`,this.labels()},tap(i,e){if(!i||!i.startsWith("mix:"))return;let t=i.slice(4),n=ui.find(o=>o.k===t);T.mix[t]=(T.mix[t]||0)+1,gs[t]=Math.min(Za,T.mix[t]),yr[t].clone().add(ot).multiplyScalar(.5).setY(.2),T.mixQ2=Math.max(0,(T.mixQ2||0)-.3),xt.tap();let s=Rl[t],r=e||yr[t].clone().setY(.3),a=kl();s.list.length>=n.hand*Za&&s.list.splice(0,n.hand);for(let o=0;o<n.hand;o++){let l={a:Ce()*7,d:Math.sqrt(Ce())*.85,rx:ue(-.4,.4),ry:Ce()*6,sp:ue(.6,1.4),sink:Ce(),fly:r.clone().sub(ot).divideScalar(ht),fs:1};s.list.push(l);let c=new A(Math.cos(l.a)*l.d*a.r,a.y+.02,Math.sin(l.a)*l.d*a.r),h=l.fly.clone(),u=o*.025;ti(.5+u,f=>{let d=_s(yt((f*(.5+u)-u)/.5,0,1));l.fly.lerpVectors(h,c,d),l.fly.y+=Math.sin(Math.PI*d)*.5},()=>{l.fly=null})}setTimeout(()=>{xt.plop(),ng(ot.clone().setY(.4*ht),15984326,4)},480),uu("+ "+O(n.n),...Dt(ot.clone().setY(.7*ht))),this.refresh(),y0()},down(i,e,t){if(i&&i.startsWith("mix:")){let s=i.slice(4),r=new Fn(ys[s],$s,7),a=new zt;for(let o=0;o<7;o++)a.position.set(ue(-.09,.09),ue(0,.06),ue(-.09,.09)),a.rotation.set(ue(-.5,.5),Ce()*6,ue(-.5,.5)),a.updateMatrix(),r.setMatrixAt(o,a.matrix);return r.position.copy(yr[s]).setY(.25),r.frustumCulled=!1,Ue.add(r),me={kind:"ing",k:s,g:r},!0}let n=zn(e,t,.3*ht);return n&&n.distanceTo(new A(ot.x,.3*ht,ot.z))<.6*ht?(me={kind:"stir",last:null},Wi.visible=!0,ot.clone().setY(.2),!0):!1},move(i,e){if(me.kind==="ing"){let c=zn(i,e,.8);c&&me.g.position.lerp(c,.6);return}let t=kl(),n=zn(i,e,ot.y+t.y*ht);if(!n)return;let s=n.x-ot.x,r=n.z-ot.z,a=Math.hypot(s,r),o=Math.min(a,(t.r-.05)*ht),l=Math.atan2(r,s);if(Wi.position.set(ot.x+Math.cos(l)*o,ot.y+t.y*ht-.04,ot.z+Math.sin(l)*o),Wi.rotation.set(.35*Math.sin(l),0,-.35*Math.cos(l)),me.last!=null&&a>.035*ht){let c=l-me.last;c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c=yt(c,-.8,.8),T.stirAng+=c,T.mixQ2=Math.min(1,(T.mixQ2||0)+Math.abs(c)/(Math.PI*2)*.35),Math.random()<Math.abs(c)*.6&&xt.pour()}me.last=a>.035*ht?l:me.last,Vs()},up(i,e){if(Wi.visible=!1,me.kind!=="ing")return;Ue.remove(me.g),me.g.dispose();let t=me.moved<14,n=zn(i,e,.8),s=n&&Math.hypot(n.x-ot.x,n.z-ot.z)<.85*ht;(t||s)&&this.tap("mix:"+me.k,t?null:me.g.position.clone())},next(){St.pour.enter()}};var br=Bt(new an(.05,.035,1,10,1,!0).translate(0,-.5,0),Wt(15520668,{roughness:.2}),!1,!1);br.visible=!1;Ue.add(br);var El=0,Pa={y:.38,z:1.18},so=Bt(new xa(.58,.62,48).rotateX(-Math.PI/2).scale(1,1,.43),new rs({color:16767392,transparent:!0,opacity:.35,depthWrite:!1}),!1,!1);so.position.set(bn+Ur/2,je+.003,Sn+no/2);so.visible=!1;Ue.add(so);St.pour={enter(){Yi("pour"),eo("pour"),[Rn,Kt,Pi,vi,...Ys].forEach(n=>n.visible=!1),hn(Pt,qh.clone(),.5,.2),vs("\u62D6\u8457\u7897\u5230\u9435\u677F\u4E0A\uFF0C\u9EB5\u7CCA\u6703\u843D\u5728\u624B\u6307\u4E0A\u65B9\u4E00\u9EDE\u7684\u5730\u65B9\u3002\u6574\u584A\u9435\u677F\u54EA\u88E1\u90FD\u80FD\u5012\uFF0C\u908A\u5012\u908A\u79FB\u52D5\u53EF\u4EE5\u756B\u51FA\u5F62\u72C0\uFF0C\u5206\u958B\u5012\u6703\u8B8A\u6210\u597D\u5E7E\u584A");let i=Object.keys(T.mix).reduce((n,s)=>n+ui.find(r=>r.k===s).bulk*Math.min(Za,T.mix[s]),0),e=T.flour*1+T.dashi*2.5+T.eggs*.3+i*4;T.vol0=e*.0324,T.poured=0;let t=du();Yt=Math.max(yt(.085*(1.6-.6*t),.034,.13),T.vol0/3.1),vr=1,Ct.fill(0),ps(),yi.fill(0),Xi.fill(0),Oa.sauce.fill(0),Oa.mayo.fill(0),lt.clearRect(0,0,Yn.width,Yn.height),Fr.needsUpdate=!0;for(let n in Pn)Pn[n].list.length=0;T.queue=[];for(let n in T.mix){let s=ui.find(r=>r.k===n);for(let r=0;r<s.hand*Math.min(Za,T.mix[n]);r++)T.queue.push(n)}for(let n=T.queue.length-1;n>0;n--){let s=Math.floor(Ce()*(n+1));[T.queue[n],T.queue[s]]=[T.queue[s],T.queue[n]]}T.qn=T.queue.length,clearTimeout(Ef),Ff!==JSON.stringify(gs)&&Uf(),Ft.visible=!0,gt.position.set(0,je,0),gt.rotation.set(0,0,0),Ft.position.set(0,0,0),Xs=1,Zs.map=Da,Zs.color.set(15918800),Dr(),Ms("left","\u7897\u88E1\u5269\u4E0B"),Js("left",1,null,"100%","linear-gradient(90deg,#e9e2d0,#ecd39c)"),Or("\u958B\u706B\u714E\uFF01 \u2192","next").disabled=!0,jn=()=>me||T.pourDone?null:{kind:"slide",a:Dt(qh.clone().setY(.3)),b:Dt(new A(-.2,je,.6))},qi.innerHTML="",xs("\u62D6\u8457\u7897\u5012\u9EB5\u7CCA",qh.clone().add(new A(0,0,.45*ht)))},down(i,e,t){if(!T.pourDone&&i==="bowl")return me={kind:"bowl"},qi.innerHTML="",xt.tap(),!0;if(T.pourDone){let n=zn(e,t,je);if(n&&Math.abs(n.x)<4&&n.z>-2.6&&n.z<2.6){me={kind:"shape",last:n};let s=Lt();return new A(s.cx,je,s.cz+.25),!0}}return!1},move(i,e,t){if(me.kind==="bowl"){let n=zn(i,e-fs*.2,je)||zn(i,e,je);if(!n)return;let s=yt(n.x,-3,3),r=yt(n.z,-1.25,2.2);Pt.position.lerp(new A(s,.72,r+.48*ht),.85);let a=new A(Pt.position.x,je,Pt.position.z-.48*ht),o=a.x>Jh[0]+.25&&a.x<Jh[1]-.25&&a.z>Kh[0]+.2&&a.z<Kh[1]-.25;Pt.rotation.x=Mt(Pt.rotation.x,o?-1:-.1,.18);let l=o&&Pt.rotation.x<-.75&&T.poured<T.vol0;if(br.visible=l,l){let c=Pt.localToWorld(new A(0,.36,-.5));br.position.copy(c),br.scale.set(1.25,Math.max(.05,c.y-je),1.25);let h=Math.min(T.vol0-T.poured,t*T.vol0*.45);T.poured+=h,Lb(c.x,c.z,h,.14);let u=Math.floor(T.qn*T.poured/T.vol0);for(;T.qn-T.queue.length<u&&T.queue.length;){let d=T.queue.pop(),g=wf(d),_=Ce()*7,p=ue(0,.18);g.list.push({k:d,x:c.x+Math.cos(_)*p,z:c.z+Math.sin(_)*p,rx:ue(-.3,.3),ry:Ce()*6,s:ue(.85,1.15),l:ue(.85,1),side:0})}Math.random()<t*8&&xt.pour();let f=1-T.poured/T.vol0;Js("left",f,null,Math.round(f*100)+"%"),T.poured>=T.vol0-1e-6&&this.allPoured()}}else if(me.kind==="shape"){let n=zn(i,e,je+Pa.y)||zn(i,e,je);if(!n)return;let s=ni[El],r=Lt(),a=Math.atan2(n.z-r.cz,n.x-r.cx),o=n.x-Math.cos(a)*Pa.z,l=n.z-Math.sin(a)*Pa.z;s.position.set(o,je+.005,l),s.rotation.set(0,-a-Math.PI/2,0);let c=new A(o+Math.cos(a)*.22,je,l+Math.sin(a)*.22),h=r,u=c.x-h.cx,f=c.z-h.cz,d=Math.sqrt(h.area/Math.PI),g=h.vol/Math.max(.01,h.area),_=0;for(let m=1;m<Vt-1;m++)for(let y=1;y<Ve-1;y++){let E=bn+y*Cn,v=Sn+m*In,R=Math.hypot(E-c.x,v-c.z);if(R>.26)continue;let w=y+m*Ve,x=Math.hypot(E-h.cx,v-h.cz),S=g*Sr(d+.05,d-.05,x),L=.3*(1-R/.26);_+=Math.abs(S-Ct[w])*L,Ct[w]=Mt(Ct[w],S,L)}ps();let p=Lt();if(p.vol>0){let m=h.vol/p.vol;for(let y=0;y<En;y++)Ct[y]*=m;ps()}_>.02&&(T.shaped+=_,Math.random()<t*5&&xt.pour())}},allPoured(){for(so.visible=!1,T.pourDone=!0,me=null,br.visible=!1,xt.hiss(),hn(Pt,ot.clone(),.5,.3,()=>{T.pourDone&&T.step==="pour"&&[Rn,Kt,Pi,Pt,vi,...Ys].forEach(i=>i.visible=!1)},new Zt(0,0,0)),za.visible=!1;T.queue.length;){let i=T.queue.pop(),e=wf(i),[t,n]=Sl();e.list.push({k:i,x:t,z:n,rx:ue(-.3,.3),ry:Ce()*6,s:ue(.85,1.15),l:ue(.85,1),side:0})}setTimeout(()=>this.settle(),350),wl(new A(0,0,-.1),4.55),vs("\u9EB5\u7CCA\u5012\u597D\u4E86\uFF01\u624B\u6307\u6309\u8457\u93DF\u5B50\u7684\u628A\u624B\uFF0C\u7528\u93DF\u9762\u5728\u908A\u7DE3\u63A8\u4E00\u63A8\u3001\u4FEE\u5713\u4E00\u9EDE\uFF08\u4E5F\u53EF\u4EE5\u4E0D\u4FEE\uFF09\uFF0C\u597D\u4E86\u5C31\u958B\u706B"),io.innerHTML="",Ms("round","\u5F62\u72C0"),qs.querySelector("button").disabled=!1,ni[El].visible=!0;{let i=Lt(),e=Math.sqrt(i.area/Math.PI);hn(ni[El],new A(Math.min(i.cx+e*.85,2.1),je+.005,i.cz),.5,.3,null,new Zt(0,-Math.PI/2,0))}jn=()=>{if(me||T.shaped>.3)return null;let i=Lt(),e=Math.sqrt(i.area/Math.PI),t=Math.min(i.cx+e*.85,2.1)+Pa.z;return{kind:"slide",a:Dt(new A(t,je+Pa.y,i.cz+e*.45)),b:Dt(new A(t,je+Pa.y,i.cz-e*.45))}}},settle(){T.settleT=.8;for(let i in Pn){let e=Pn[i],t=e.list.filter(s=>s.side===0);t.forEach(s=>{let[r,a]=Sl(),o=[s.x,s.z];ti(.7,l=>{let c=_s(l);s.x=Mt(o[0],r,c),s.z=Mt(o[1],a,c)})});let n=Math.ceil(t.length*.6);for(let s=0;s<n;s++){let[r,a]=Sl();e.list.push({k:i,x:r,z:a,rx:ue(-.3,.3),ry:Ce()*6,s:ue(.85,1.1),l:ue(.85,1),side:1})}}},up(){me.kind==="bowl"&&(br.visible=!1,T.pourDone||hn(Pt,qh.clone(),.45,.25,null,new Zt(0,0,0)))},next(){T.pourDone&&St.cook.enter()}};var Va=new Fn(new _n(.02,8,6,0,Math.PI*2,0,Math.PI/2),Wt(16511188,{roughness:.1,transparent:!0,opacity:.8}),80);Va.count=0;Va.frustumCulled=!1;Ft.add(Va);var Hs=[],Wa=new Fn(new _n(.014,8,6),Wt(14264394,{roughness:.05,metalness:.1,transparent:!0,opacity:.75}),90);Wa.count=0;Wa.frustumCulled=!1;Ue.add(Wa);var iu=[];St.cook={enter(){Yi("cook");{let i=Lt();wl(new A(i.cx*.5,0,.86+i.cz*.3),4.6)}vr=.25,T.heat=1,T.cookT=0,vs("\u5E95\u9762\u5728\u714E\u4E86\uFF01\u628A\u8C6C\u4E94\u82B1\u62D6\u5230\u9EB5\u7CCA\u4E0A\uFF0C\u4E5F\u53EF\u4EE5\u84CB\u934B\u84CB\u60B6\u4E00\u4E0B\u3002\u908A\u7DE3\u8B8A\u91D1\u9EC3\u5C31\u53EF\u4EE5\u7FFB\u9762"),hn(ni[El],Nl[El],.5,.3,null,new Zt(0,Math.PI-.12,0)),Ms("cook","\u719F\u5EA6\uFF08\u5E95\u9762\uFF09"),tn("div","g wide",io,`<div class="t">${O("\u8C6C\u4E94\u82B1")}<em id="porkn">0 ${O("\u7247")}</em></div><div class="t">${O("\u934B\u84CB")}<em id="lidn">${O("\u6C92\u84CB")}</em></div>`),Or("\u62FF\u93DF\u5B50\u7FFB\u9762 \u2192","next"),vn.visible=!0,qn.visible=!0,[Rn,Kt,Pi,vi,Pt,...Ys].forEach(i=>i.visible=!1),qi.innerHTML="",xs("\u8C6C\u4E94\u82B1",vn.position.clone().add(new A(0,0,.4))),xs("\u934B\u84CB",Cl.clone().add(new A(0,0,.4))),jn=()=>me||T.pork?null:{kind:"slide",a:Dt(vn.position.clone().setY(.15)),b:Dt(new A(Lt().cx,je+.1,Lt().cz))},xt.hiss()},refresh(){let i=tu()?kr:Qa,e=s=>s<.25?"\u751F":s<.45?"\u5FAE\u9EC3":s<.55?"\u5FEB\u597D\u4E86":s<=.85?"\u91D1\u9EC3\uFF08\u6700\u4F73\uFF09":s<=1.05?"\u7126\u9999":"\u7126\u6389\u4E86\uFF01",t=(s,r)=>Js(s,r/1.3,[.55/1.3,.85/1.3],O(e(r)),"linear-gradient(90deg,#f6eed8 0%,#f3d79a 30%,#e0a050 50%,#b46a28 70%,#5a2a0c 85%,#1e0f08 100%)");t("cook",i),Bn("#upcb")&&t("upc",tu()?Qa:kr);let n=Bn("#porkn");n&&(n.textContent=T.pork+" "+O("\u7247"),Bn("#lidn").textContent=T.lidOn?O("\u84CB\u8457\uFF08\u6BD4\u8F03\u5FEB\u719F\u3001\u6BD4\u8F03\u84EC\uFF09"):O("\u6C92\u84CB")),i>.55&&i<.85&&!T.flipN&&nu("gold",O("\u908A\u7DE3\u91D1\u9EC3\u4E86\uFF0C\u53EF\u4EE5\u7FFB\u9762\u56C9\uFF01")),i>.98&&nu("burn"+(T.flipN&1),O("\u5FEB\u7126\u4E86\uFF01\u5FEB\u7FFB\u9762\uFF01"))},tap(i){if(i==="lid"){if(Hi.lid)return;Hi.lid=1;let e=Lt();T.lidOn?(hn(qn,Cl,.55,.8,()=>{Hi.lid=0}),ti(.55,t=>qn.scale.setScalar(Mt(1,.42,t))),T.lidOn=!1,tg(new A(e.cx,je+.3,e.cz),10),xt.hiss()):(hn(qn,new A(e.cx,je,e.cz),.55,.8,()=>{Hi.lid=0,xt.thud()}),ti(.55,t=>qn.scale.setScalar(Mt(.42,1,t))),T.lidOn=!0),this.refresh()}},down(i,e,t){if(i==="pork"&&Bi.length&&!T.lidOn){let n=Bi.pop(),s=n.getWorldPosition(new A);return vn.remove(n),Ue.add(n),n.position.copy(s),me={kind:"pork",m:n},xt.tap(),!0}return i==="pork"&&T.lidOn?(Ga(O("\u5148\u628A\u934B\u84CB\u62FF\u8D77\u4F86")),!0):!1},move(i,e){if(me.kind==="pork"){let t=zn(i,e,je+.3);t&&(me.m.position.lerp(t,.5),me.m.rotation.set(0,0,0))}},up(i,e){if(me.kind!=="pork")return;let t=me.m,n=zn(i,e,je);if(n&&Ab(n.x,n.z)){let s=ue(-.25,.25),r=.78,a=.2,o=Math.cos(s),l=Math.sin(s),c=n.x,h=n.z,u=hu(r,a,(g,_)=>{let p=c+g*o-_*l,m=h+g*l+_*o;return Ka(p,m)+.02+T.pork*.004}),f=u.attributes.position;for(let g=0;g<f.count;g++){let _=f.getX(g),p=f.getZ(g);f.setX(g,c+_*o-p*l),f.setZ(g,h+_*l+p*o)}u.computeVertexNormals(),Ue.remove(t);let d=Bt(u,Ja);d.frustumCulled=!1,Ft.add(d),iu.push(d),T.pork++,xt.hiss(),uu("+1 "+O("\u7247"),i,e-30),this.refresh()}else hn(t,vn.position.clone().add(new A(0,.05+Bi.length*.016,0)),.35,.2,()=>{Ue.remove(t),vn.add(t),t.position.set(ue(-.05,.05),.05+Bi.length*.016,(Bi.length%4-1.5)*.12),Bi.push(t)})},next(){T.lidOn&&this.tap("lid"),St.flip.enter()}};St.flip={enter(){Yi("flip");{let i=Lt();wl(new A(i.cx,0,i.cz+.4),3.5)}vs("\u5169\u652F\u93DF\u5B50\u63D2\u597D\u4E86\uFF01\u624B\u6307\u5728\u756B\u9762\u4E0A\u5F80\u4E0A\u6ED1\uFF0C\u4E00\u53E3\u6C23\u7FFB\u904E\u53BB\u3002\u592A\u6162\u6703\u6298\u8D77\u4F86\uFF0C\u592A\u7528\u529B\u6703\u98DB\u51FA\u53BB"),Ms("cook","\u671D\u4E0B"),Ms("upc","\u671D\u4E0A"),St.cook.refresh(),this.ready(),jn=()=>!T.ready||me||T.flipN?null:{kind:"slide",a:Dt(new A(Lt().cx,je,Lt().cz+.6)),b:Dt(new A(Lt().cx,je+.9,Lt().cz-.9))}},center(){let i=Lt();Ft.updateWorldMatrix(!0,!1);let e=Ft.localToWorld(new A(i.cx,0,i.cz));return e.y=je,e},ready(){T.ready=!1;let i=Lt(),e=Math.sqrt(i.area/Math.PI),t=this.center();[-1,1].forEach((n,s)=>{let r=ni[s];hn(r,new A(t.x+n*(e-.22),je+.006,t.z),.4,.3,()=>{T.ready=!0},new Zt(0,n<0?Math.PI/2:-Math.PI/2,0))})},down(i,e,t){return!T.ready||T.flipping||(me={kind:"swipe",x0:e,y0:t,t0:performance.now(),ymin:t}),!0},move(i,e){me.ymin=Math.min(me.ymin,e)},up(i,e){if(me.kind!=="swipe")return;let t=me.y0-Math.min(e,me.ymin),n=Math.max(30,performance.now()-me.t0);if(t<fs*.12){Ga(O("\u5F80\u4E0A\u6ED1\u9577\u4E00\u9EDE\uFF0C\u4E00\u53E3\u6C23\u7FFB\u904E\u53BB\uFF01"));return}let s=t/fs/(n/1e3);this.doFlip(s<1.15?"fold":s>5.2?"fly":"ok")},doFlip(i){i==="fold"&&T.folded&&(i="ok"),T.flipping=!0,T.ready=!1,jn=null,xt.whoosh(),qs.style.visibility="hidden",i==="fly"&&(T.flew=!0),T.flip=T.flew?"fly":T.folded||i==="fold"?"fold":"ok";let e=Lt(),t=this.center();gt.position.copy(t),Ft.position.set(-e.cx,0,-e.cz);let n=i==="fly"?2.1:i==="fold"?.4:.95,s=i==="fly"?1.15:.75,r=new A;if(i==="fly"){let d=Math.sqrt(e.area/Math.PI);r.set(ue(.4,.8)*(t.x>0?-1:1),0,ue(-.2,.2));let g=yt(t.x+r.x,Jh[0]+d,Jh[1]-d),_=yt(t.z+r.z,Kh[0]+d,Kh[1]-d);r.set(g-t.x,0,_-t.z)}let a=i==="fly"?ue(.5,1)*(Ce()<.5?-1:1):0,o=gt.quaternion.clone(),l=new ai,c=new ai,h=new A(1,0,0),u=new A(0,1,0),f=d=>gt.quaternion.copy(c.setFromAxisAngle(u,a*d)).multiply(l.setFromAxisAngle(h,Math.PI*d*(i==="fly"?3:1))).multiply(o);ni.forEach((d,g)=>{let _=d.position.clone();ti(.45,p=>{let m=Math.sin(Math.min(1,p*1.4)*Math.PI);d.position.y=_.y+m*.3,d.position.x=_.x+(g?-1:1)*m*.12})}),ti(s,d=>{let g=i==="fold"?_s(d)*.98:_s(d);gt.position.set(t.x+r.x*g,je+Math.sin(Math.PI*d)*n,t.z+r.z*g),f(g)},()=>{f(1),gt.position.set(t.x+r.x,je,t.z+r.z),T.flipN++,i==="fold"&&(this.fold(),T.folded=!0),T.topCooked||(T.topCooked=!0,Zs.map=ka,Zs.color.set(16777215)),Qa=ms(yi),kr=ms(Xi),ig(),Dr(!0),Pl(),St.cook.refresh(),xt.thud(),La=i==="fly"?1.6:.6,tg(gt.position.clone().setY(je+.2),i==="ok"?14:10),ti(.35,_=>{let p=Math.sin(_*Math.PI);gt.scale.set(1+p*.06,1-p*.25,1+p*.06)},()=>gt.scale.set(1,1,1)),i==="fly"&&(bs.flew(),this.scatter(),wl(new A(gt.position.x,0,gt.position.z+.4),3.5));let[d,g]=Dt(gt.position.clone().setY(je+.5));if(uu(i==="ok"?O("\u6F02\u4EAE\uFF01\u5B8C\u7F8E\u7FFB\u9762\uFF01"):i==="fold"?O("\u554A\uFF0C\u6298\u8D77\u4F86\u4E86\u2026"):O("\u98DB\u3001\u98DB\u51FA\u53BB\u4E86\uFF01\uFF01"),d,g,i==="ok"?"big":"oops"),i==="ok"){xt.ding();let _=tn("div","flash",Li);setTimeout(()=>_.remove(),700)}setTimeout(()=>{T.step==="flip"&&(T.flipping=!1,this.ready(),vs("\u7FFB\u597D\u4E86\uFF01\u9084\u80FD\u518D\u7FFB\uFF0C\u6EFF\u610F\u4E86\u6309\u300C\u4E0B\u4E00\u6B65\u300D"),Bn(".act",qs)||Or("\u4E0B\u4E00\u6B65\uFF1A\u5237\u91AC \u2192","next"),qs.style.visibility="")},900)})},next(){T.flipping||!T.flipN||(ni.forEach((i,e)=>hn(i,Nl[e],.55,.3,null,new Zt(0,Math.PI+.12*(e?1:-1),0))),St.sauce.enter())},fold(){let i=Lt();for(let t=0;t<Vt;t++)for(let n=0;n<Ve;n++){let s=Sn+t*In;if(s<=i.cz+.02)continue;let r=i.cz-(s-i.cz),a=wb(bn+n*Cn,r),o=n+t*Ve;a>=0&&(Ct[a]+=Ct[o]*.95,yi[a]=Math.max(yi[a],yi[o]),Xi[a]=Math.max(Xi[a],Xi[o])),Ct[o]=0}ps();for(let t in Pn)Pn[t].list.forEach(n=>{n.z>i.cz&&(n.z=i.cz-(n.z-i.cz))});Dr(),Pl();let e=Math.sqrt(i.area/Math.PI);iu.forEach((t,n)=>{let s=t.geometry.attributes.position,r=0,a=0;for(let c=0;c<s.count;c++)r+=s.getX(c)/s.count,a+=s.getZ(c)/s.count;let o=yt(r,i.cx-e*.35,i.cx+e*.35)-r,l=i.cz-e*(.18+.22*(n%3))-a;for(let c=0;c<s.count;c++){let h=s.getX(c)+o,u=s.getZ(c)+l;s.setXYZ(c,h,Ka(h,u)+.016+n*.004,u)}s.needsUpdate=!0,t.geometry.computeVertexNormals()})},scatter(){let i=Object.keys(Pn).filter(e=>Pn[e].list.length);if(i.length)for(let e=0;e<8&&su.length<40;e++){let t=i[e%i.length],n=new xn(ys[t],$s);n.castShadow=!0;let s=gt.position.clone();n.position.set(s.x+ue(-1.2,1.2),je+.01,s.z+ue(-.7,.7)),n.position.x=yt(n.position.x,-2.3,2.3),n.position.z=yt(n.position.z,-1.2,1.1),n.rotation.y=Ce()*6,Ue.add(n),su.push(n)}}};var su=[],ds={last:null};St.sauce={enter(){Yi("sauce");{let i=gt.position;wl(new A(Mt(i.x,-.12,.5),0,.78+i.z*.3),4)}T.heat=.25,vs("\u706B\u8F49\u5C0F\u4E86\u3002\u6309\u4F4F\u524D\u9762\u7684\u91AC\u6599\u62D6\u5230\u5927\u962A\u71D2\u4E0A\u5237\u91AC\u3001\u756B\u7F8E\u4E43\u6ECB\uFF0C\u60F3\u600E\u9EBC\u756B\u90FD\u53EF\u4EE5"),vn.visible=!1,qn.visible=!1,["sauce","mayo","hot"].forEach((i,e)=>Z0(i,e*.08)),Hf("sauce"),Ms("sc","\u5FA1\u597D\u71D2\u91AC"),Ms("my","\u7F8E\u4E43\u6ECB"),Or("\u4E0B\u4E00\u6B65\uFF1A\u6492\u6599 \u2192","next"),this.labels(),this.refresh(),jn=()=>me||T.sauceCov>.15?null:(()=>{let i=gt.position;return{kind:"slide",a:Dt(en.sauce.userData.home.clone().setY(.25)),b:Dt(new A(i.x,je+.1,i.z))}})()},labels(){qi.innerHTML="",c0.forEach(i=>xs(i.n,en[i.k].userData.home.clone().add(new A(0,0,.3)),T.tool===i.k?"on":""))},refresh(){Js("sc",yt(T.sauceCov,0,1),[.45,.9],Math.round(T.sauceCov*100)+"%","linear-gradient(90deg,#f3e1b0,#5a2a10)"),Js("my",yt(T.mayoCov/.5,0,1),[.1,.6],T.mayoCov<.01?O("\u9084\u6C92\u756B"):T.mayoCov<.3?O("\u525B\u597D"):O("\u597D\u591A"),"linear-gradient(90deg,#e9e2d0,#fffaf0)")},down(i,e,t){return ds.last=null,ds.lastW=null,i&&i.startsWith("tool:")?(K0(i.slice(5),"paint"),!0):T.tool?(me={kind:"paint"},T0(e,t),!0):!1},move(i,e){T0(i,e)},up(){ds.last=null,ds.lastW=null,Q0()},next(){St.top.enter()}};St.top={enter(){Yi("top"),vs("\u6309\u4F4F\u6D77\u82D4\u7C89\u3001\u67F4\u9B5A\u7247\u3001\u7D05\u8591\u7D72\uFF0C\u62D6\u5230\u5927\u962A\u71D2\u4E0A\u6492\u3002\u67F4\u9B5A\u7247\u78B0\u5230\u71B1\u6C23\u6703\u8DF3\u821E\u5594"),["sauce","mayo","hot"].forEach(i=>J0(i)),["nori","kat","tgin"].forEach((i,e)=>Z0(i,e*.08)),Hf("nori"),tn("div","g wide",io,`<div class="t">${O("\u6D77\u82D4\u7C89")}<em id="tnori">0</em></div><div class="t">${O("\u67F4\u9B5A\u7247")}<em id="tkat">0</em></div><div class="t">${O("\u7D05\u8591\u7D72")}<em id="ttgin">0</em></div>`),Or("\u8D77\u934B\uFF01 \u2192","next","go"),this.labels(),jn=()=>me||T.nori+T.kat>.2?null:(()=>{let i=gt.position;return{kind:"slide",a:Dt(en.nori.userData.home.clone().setY(.25)),b:Dt(new A(i.x,je+.1,i.z))}})()},labels(){qi.innerHTML="",Xd.forEach(i=>xs(i.n,en[i.k].userData.home.clone().add(new A(0,0,.3)),T.tool===i.k?"on":""))},refresh(){let i=Bn("#tnori");i&&(i.textContent=T.nori<.05?O("\u6C92\u6492"):T.nori<.6?O("\u4E00\u9EDE"):O("\u6EFF\u6EFF"),Bn("#tkat").textContent=T.kat+" "+O("\u7247"),Bn("#ttgin").textContent=T.tgin?O("\u6709"):O("\u6C92\u653E"))},down(i,e,t){return i&&i.startsWith("tool:")?(K0(i.slice(5),"sprinkle"),!0):(me={kind:"sprinkle",acc:0},w0(e,t,.05),!0)},move(i,e,t){w0(i,e,t)},up(){Q0()},next(){St.plate.enter()}};St.plate={enter(){Yi("plate"),jn=null,T.heat=0,T.b1=ms(yi),T.b2=ms(Xi),Xd.forEach(n=>J0(n.k)),[Rn,Kt,Pi,Pt,vi,vn,qn,...Ys,...Object.values(en),en.sauce.userData.brush].forEach(n=>n.visible=!1),Ws.visible=!0,$a.intensity=34,Ws.scale.setScalar(.01),ti(.4,n=>Ws.scale.setScalar(Math.max(.01,_s(n))));let i=gt.position.clone(),e=Lt(),t=Math.sqrt(e.area/Math.PI);[-1,1].forEach((n,s)=>hn(ni[s],new A(i.x+n*(t-.15),je+.006,i.z),.45,.25,null,new Zt(0,n<0?Math.PI/2:-Math.PI/2,0))),setTimeout(()=>{let n=V0.clone().setY(.03),s=gt.position.clone(),r=Mn.position.clone(),a=r.clone().sub(s);xt.whoosh(),eo("plate"),ni.forEach((o,l)=>{let c=o.position.clone().sub(s);hn(o,n.clone().add(c).setY(.07),.9,.7)}),ti(.9,o=>{let l=_s(o);gt.position.lerpVectors(s,n,l),gt.position.y+=Math.sin(Math.PI*l)*.7,Mn.position.copy(gt.position).add(a)},()=>{xt.plop(),ni.forEach((o,l)=>hn(o,Nl[l],.5,.4,null,new Zt(0,Math.PI+.12*(l?1:-1),0))),setTimeout(()=>sg(),900)})},550)}};function Z0(i,e){let t=en[i];t.visible=!0,t.scale.setScalar(.01),setTimeout(()=>ti(.35,n=>t.scale.setScalar(Math.max(.01,_s(n)*1.05-Math.sin(n*Math.PI)*.1+.05*n))),e*1e3)}function J0(i){let e=en[i];ti(.25,t=>e.scale.setScalar(Math.max(.01,1-t)),()=>{e.visible=!1,e.position.copy(e.userData.home)})}var js=Bt(new xa(.26,.32,32).rotateX(-Math.PI/2),new rs({color:16761962,transparent:!0,opacity:.85}),!1,!1);Ue.add(js);js.visible=!1;function Hf(i){T.tool=i,js.visible=!0,js.position.copy(en[i].userData.home).setY(.01)}function K0(i,e){Hf(i),St[T.step].labels(),xt.tap();let t=en[i],n=t.userData.brush;for(let s=us.length-1;s>=0;s--)us[s].obj&&(us[s].obj===t||us[s].obj===n)&&us.splice(s,1);me={kind:e,acc:0,fromTool:!0}}function Q0(){let i=en[T.tool];if(i){if(Tr.visible=!1,i.scale.set(1,1,1),T.tool==="sauce"){let e=i.userData.brush;hn(e,new A(-.14,0,.05),.3,.1,null,new Zt(0,.3,0));return}hn(i,i.userData.home,.35,.15,null,new Zt(0,0,0))}}var b0={mayo:new A(0,.54,0),hot:new A(0,.54,0),nori:new A(0,.3,0),kat:new A(0,.34,0),tgin:new A(.2,.13,0)},mf=new A;function eg(i,e,t,n,s,r=.55){i.rotation.set(n,0,s),i.updateMatrixWorld(!0),mf.copy(b0[e]).applyMatrix4(i.matrixWorld).sub(i.position);let a=t.clone().sub(mf);return i.position.lerp(a,r),i.updateMatrixWorld(!0),mf.copy(b0[e]).applyMatrix4(i.matrixWorld)}var Tr=Bt(new an(.007,.009,1,8,1,!0).translate(0,-.5,0),Wt(16249052,{roughness:.25}),!1,!1);Tr.visible=!1;Ue.add(Tr);var Mn=new wt;Ue.add(Mn);function Fb(i,e){Df(i,e);let t=cu.intersectObject(j0()?Of:zf,!1)[0];return t&&t.uv?t:null}function Ob(i,e){return[i*(Ve-1),(1-e)*(Vt-1)]}function S0(i,e,t,n){let[s,r]=Ob(e,t),a=n/Cn,o=n/In;for(let l=Math.floor(r-o);l<=Math.ceil(r+o);l++)for(let c=Math.floor(s-a);c<=Math.ceil(s+a);c++)c<0||l<0||c>=Ve||l>=Vt||((c-s)/a)**2+((l-r)/o)**2<=1&&(i[c+l*Ve]=Math.min(255,i[c+l*Ve]+1))}function E0(i,e){let t=0,n=0;for(let s=0;s<En;s++)Ct[s]>Yt*.3&&(n++,i[s]>=e&&t++);return n?t/n:0}var ru=0,gf=0;function T0(i,e){let t=en[T.tool],n=Fb(i,e),s=zn(i,e,je+.1);if(s){let u=Tl(s.x,s.z),f=u?u.y:je;if(T.tool==="sauce"){let d=t.userData.brush;t.updateMatrixWorld(!0);let g=t.worldToLocal(new A(s.x,f+.005,s.z));d.position.lerp(g,.6);let _=ds.lastW;if(_){let p=s.x-_.x,m=s.z-_.z;p*p+m*m>1e-5&&d.rotation.set(-.35,Math.atan2(p,m)+Math.PI,0)}ds.lastW=s.clone()}else{let d=eg(t,T.tool,new A(s.x,f+.2,s.z),Math.PI-.3,0,.6),g=1-.07*(.5+.5*Math.sin(performance.now()/70));t.scale.set(g,1,g),Tr.material.color.set(T.tool==="hot"?15764026:16249052),Tr.visible=!!u,Tr.position.copy(d),Tr.scale.set(1,Math.max(.02,d.y-f),1)}}if(!n){ds.last=null;return}let r=n.uv.x,a=n.uv.y,o=r*Yn.width,l=(1-a)*Yn.height,c=Yn.width/Ur,h=ds.last;if(ds.last=[o,l,r,a],lt.save(),lt.lineCap=lt.lineJoin="round",T.tool==="sauce"){let u=.09*c,f=h?Math.max(1,Math.ceil(Math.hypot(o-h[0],l-h[1])/(u*.35))):1;for(let d=1;d<=f;d++){let g=h?Mt(h[0],o,d/f):o,_=h?Mt(h[1],l,d/f):l,p=lt.createRadialGradient(g,_,0,g,_,u);p.addColorStop(0,"rgba(78,34,12,.5)"),p.addColorStop(.7,"rgba(84,38,14,.32)"),p.addColorStop(1,"rgba(88,40,14,0)"),lt.fillStyle=p,lt.beginPath(),lt.arc(g,_,u,0,7),lt.fill(),S0(Oa.sauce,Mt(h?h[2]:r,r,d/f),Mt(h?h[3]:a,a,d/f),.07)}T.sauceCov=E0(Oa.sauce,2)}else{let u=T.tool==="hot",f=.024*c,d=h||[o-.5,l],g=(_,p,m,y)=>{lt.strokeStyle=_,lt.lineWidth=p,lt.beginPath(),lt.moveTo(d[0]+m,d[1]+y),lt.lineTo(o+m,l+y),lt.stroke()};if(g(u?"rgba(170,70,20,.55)":"rgba(150,130,90,.45)",f*1.25,1.5,2),g(u?"#f08a3a":"#f4ecd2",f,0,0),g(u?"#ffb070":"#fffdf6",f*.55,-f*.12,-f*.15),g("rgba(255,255,255,.85)",f*.18,-f*.2,-f*.25),h){let _=Math.ceil(Math.hypot(o-d[0],l-d[1])/6);for(let p=1;p<=_;p++)S0(Oa.mayo,Mt(d[2],r,p/_),Mt(d[3],a,p/_),.03)}T.mayoCov=E0(Oa.mayo,1),T.usedHot=T.usedHot||u,Math.random()<.3&&xt.shake()}lt.restore(),ru=1,St.sauce.refresh()}var Rr=new Fn(Yd(),Wt(16777215,{vertexColors:!0,roughness:.65,side:Jt}),220);Rr.count=0;Rr.castShadow=!0;Rr.frustumCulled=!1;Mn.add(Rr);var Cr=[],Xa=new Fn(ys.gin,$s,90);Xa.count=0;Xa.frustumCulled=!1;Mn.add(Xa);var qa=[],ja=new Fn(new _n(.006,4,3),Wt(4028962,{roughness:.8}),300);ja.count=0;ja.frustumCulled=!1;Ue.add(ja);var Gs=[],ei=new A;function Tl(i,e){return Ft.updateWorldMatrix(!0,!1),ei.set(i,gt.position.y,e),Ft.worldToLocal(ei),Ul(ei.x,ei.z)<=Yt*.3?null:{y:gt.position.y+(j0()?Ka(ei.x,ei.z)+(T.pork?.028:.006):Ka(ei.x,ei.z)*.9+.004),u:(ei.x-bn)/Ur,v:1-(ei.z-Sn)/no}}function w0(i,e,t){let n=en[T.tool],s=zn(i,e,je+.1);if(!s)return;let r=performance.now(),a=T.tool==="nori"?Math.PI-.35:T.tool==="kat"?Math.PI*.72:0,o=T.tool==="nori"?Math.sin(r/60)*.22:T.tool==="tgin"?1.05:0,l=eg(n,T.tool,new A(s.x,je+(T.tool==="tgin"?.3:.38)+(T.tool==="nori"?Math.sin(r/60)*.03:0),s.z),a,o,.6);if(me.fromTool&&!Tl(s.x,s.z)){me.acc=0;return}me.acc+=t;let c=T.tool==="nori"?.02:T.tool==="kat"?.06:.12;for(;me.acc>c;){me.acc-=c;let h=l.x+ue(-.06,.06),u=l.z+ue(-.06,.06);T.tool==="nori"?(Gs.length<300&&Gs.push({x:h,z:u,y:l.y,vy:-.3}),Math.random()<.3&&xt.shake()):T.tool==="kat"?Cr.length<220&&Cr.push({x:h-Mn.position.x,z:u-Mn.position.z,y:l.y-Mn.position.y,vy:-.2,land:0,ph:Ce()*6,ry:Ce()*6,rx:ue(-.3,.3),s:ue(.8,1.3)}):qa.length<90&&qa.push({x:h-Mn.position.x,z:u-Mn.position.z,y:l.y-Mn.position.y,vy:0,land:0,ry:Ce()*6,rx:ue(-.3,.3)})}}function zb(i,e){for(let n=Gs.length-1;n>=0;n--){let s=Gs[n];s.vy-=i*6,s.y+=s.vy*i,s.sf===void 0&&(s.sf=Tl(s.x,s.z));let r=s.sf?s.sf.y:gt.position.y;if(s.y<=r){let a=s.sf;if(a){let o=a.u*Yn.width,l=(1-a.v)*Yn.height;lt.fillStyle=Ce()<.5?"#3d7a22":"#5c9a2c";for(let c=0;c<3;c++)lt.beginPath(),lt.arc(o+ue(-6,6),l+ue(-6,6),ue(1.2,2.6),0,7),lt.fill();T.nori+=.004,ru=1}Gs.splice(n,1)}}ja.count=Gs.length,Gs.forEach((n,s)=>{_t.position.set(n.x,n.y,n.z),_t.rotation.set(0,0,0),_t.scale.setScalar(1),_t.updateMatrix(),ja.setMatrixAt(s,_t.matrix)}),ja.instanceMatrix.needsUpdate=!0;let t=T.step==="plate"||T.step==="top"||T.step==="result"?1:.6;Cr.forEach((n,s)=>{if(!n.land){n.vy-=i*3,n.y+=n.vy*i,n.sf===void 0&&(n.sf=Tl(n.x+Mn.position.x,n.z+Mn.position.z));let a=(n.sf?n.sf.y:je)-Mn.position.y+.01;n.gy=a,n.y<=a&&(n.y=a,n.land=1)}let r=n.land?t:0;_t.position.set(n.x,n.y+r*.008*Math.sin(e*9+n.ph),n.z),_t.rotation.set(n.rx+r*.45*Math.sin(e*7+n.ph),n.ry+r*.2*Math.sin(e*3+n.ph),r*.35*Math.cos(e*8+n.ph*1.3)),_t.scale.setScalar(n.s),_t.updateMatrix(),Rr.setMatrixAt(s,_t.matrix)}),Rr.count=Cr.length,Rr.instanceMatrix.needsUpdate=!0,T.kat=Cr.length,qa.forEach((n,s)=>{if(!n.land){n.vy-=i*4,n.y+=n.vy*i,n.sf===void 0&&(n.sf=Tl(n.x+Mn.position.x,n.z+Mn.position.z));let r=(n.sf?n.sf.y:je)-Mn.position.y+.008;n.y<=r&&(n.y=r,n.land=1)}_t.position.set(n.x,n.y,n.z),_t.rotation.set(n.rx,n.ry,0),_t.scale.setScalar(1.3),_t.updateMatrix(),Xa.setMatrixAt(s,_t.matrix)}),Xa.count=qa.length,Xa.instanceMatrix.needsUpdate=!0,T.tgin=qa.length,T.step==="top"&&St.top.refresh()}var Bb=Ir(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),fu=[];for(let i=0;i<18;i++){let e=new Io(new ua({map:Bb,transparent:!0,opacity:0,depthWrite:!1}));e.visible=!1,Ue.add(e),fu.push({s:e,life:0,max:1})}function au(i,e){let t=fu.find(n=>n.life<=0);t&&(t.s.position.copy(i),t.s.material.color.set(16777215),t.life=t.max=ue(1.2,2.2),t.big=e||1,t.s.visible=!0,t.vx=ue(-.08,.08))}function tg(i,e){for(let t=0;t<e;t++)au(i.clone().add(new A(ue(-.5,.5),ue(0,.2),ue(-.4,.4))),1.4)}function ng(i,e,t=6){for(let n=0;n<t;n++){let s=fu.find(r=>r.life<=0);if(!s)return;s.s.position.copy(i).add(new A(ue(-.15,.15),ue(0,.1),ue(-.15,.15))),s.s.material.color.set(e),s.life=s.max=.7,s.big=.7,s.s.visible=!0,s.vx=ue(-.1,.1)}}function Hb(i){for(let e of fu){if(e.life<=0)continue;e.life-=i;let t=1-e.life/e.max;e.s.position.y+=i*.45,e.s.position.x+=e.vx*i,e.s.scale.setScalar((.35+t*.8)*e.big),e.s.material.opacity=Math.sin(t*Math.PI)*.22,e.life<=0&&(e.s.visible=!1)}}function ig(){T.porkB=Math.max(T.porkB,Math.min(1,tu()?kr*1.2:Qa*(T.lidOn?1.2:.8)));let i=T.porkB,e=T.topCooked?yt(kr/.5,0,1):0;Ja.color.setRGB(1-.08*e,1-.14*i-.26*e,1-.24*i-.32*e)}var A0=!1,xf=0,_f=0,yf=0,vf=0,Mf=0;function Gb(i){if(!Ft.visible)return;if(vr>0&&(T.step==="pour"||T.step==="cook")){vf+=i*150;let n=Math.min(60,Math.floor(vf));vf-=n,n&&(Ib(n,.2*vr),T.step==="pour"&&Pb()),T.step==="cook"&&(vr=Math.max(0,vr-i*.35))}if(T.step==="pour"&&T.pourDone&&(Mf+=i,Mf>.4)){Mf=0;let n=Bf();Js("round",n,[.85,1],n>=.9?O("\u5F88\u5713\uFF01"):n>=.75?O("\u9084\u7B97\u5713"):O("\u6709\u9EDE\u6B6A"),"linear-gradient(90deg,#c97a5a,#f3e1b0 60%,#9be27a)")}let e=T.heat;if(e>0){let n=T.flip!=="",s=tu(),r=(s?.06:.048)*e*(T.lidOn?1.35:1),a=s?Xi:yi,o=i*r;if(T.flipN>=2&&T.step!=="flip"&&(T.keepMax===null&&(T.keepMax=Math.max(0,.8-ms(a))),o=Math.min(o,T.keepMax-T.keepAdd),T.keepAdd+=o),o>0)for(let c=0;c<En;c++)Ct[c]>.001&&(a[c]+=o*(.9+.2*eu[c]));!n&&T.lidOn&&(T.lid+=i,Xs=Math.min(1.22,Xs+i*.02)),(!n||T.step==="flip")&&ig();let l=Qa;if(!n&&l>.2&&Hs.length<60&&Math.random()<i*14*l){let[c,h]=Sl();Hs.push({x:c,z:h,t:0,max:ue(.8,2),s:ue(.6,1.4)})}for(_f+=i*(n?3:2+l*6)*e;_f>1;){_f--;let c=Lt(),h=n?gt.position:new A(c.cx,0,c.cz);au(new A(h.x+ue(-.7,.7),je+.15,h.z+ue(-.5,.5)),T.lidOn?.5:1)}xt.sizzle(T.lidOn?.35:.4+.6*e)}else xt.sizzle(T.step==="pour"&&T.poured>0?.5:0);for(let n=Hs.length-1;n>=0;n--){let s=Hs[n];s.t+=i,(s.t>s.max||T.flip)&&(Hs.splice(n,1),!T.flip&&Math.random()<.3&&xt.pop())}if(Va.count=Hs.length,Hs.forEach((n,s)=>{let r=n.t/n.max,a=n.s*(r<.8?r/.8:1-(r-.8)*5);_t.position.set(n.x,Ka(n.x,n.z)+.002,n.z),_t.rotation.set(0,0,0),_t.scale.set(a,a*.8,a),_t.updateMatrix(),Va.setMatrixAt(s,_t.matrix)}),Va.instanceMatrix.needsUpdate=!0,yf+=i,yf>.12){yf=0;let n=0;if(e>0||T.step==="pour"&&T.poured>0){let s=Lt();for(let r=0;r<400&&n<70;r++){let a=1+Math.floor(Ce()*(Ve-2)),o=1+Math.floor(Ce()*(Vt-2)),l=a+o*Ve;Ct[l]>Yt*.05&&Ct[l]<Yt*.45&&(ei.set(bn+a*Cn+ue(-.02,.02),0,Sn+o*In+ue(-.02,.02)),Ft.localToWorld(ei),_t.position.set(ei.x,je,ei.z),_t.rotation.set(0,0,0),_t.scale.set(ue(.4,1.3),ue(.3,.7),ue(.4,1.3)),_t.updateMatrix(),Wa.setMatrixAt(n++,_t.matrix))}}Wa.count=n,Wa.instanceMatrix.needsUpdate=!0}xf+=i;let t=T.step==="pour"||vr>0||T.lidOn&&Xs<1.22||T.settleT>0;xf>(t?.1:.2)&&(!T.flip||T.step==="flip")&&(xf=0,Qa=ms(yi),kr=ms(Xi),t||A0?(Dr(!0),Pl(),A0=!1):Dr("color"),(T.step==="cook"||T.step==="flip")&&St.cook.refresh()),T.settleT>0&&(T.settleT-=i)}function bl(i){return Math.max(1,Math.min(5,Math.round(i)))}function Vb(){let i=Lt(),e={flip:T.flip,b1:T.b1,b2:T.b2,ratio:du(),mix:T.mix,kinds:Object.keys(T.mix).length,pork:T.pork,lid:T.lid,area:i.area,round:T.round=Bf(),sauceCov:T.sauceCov,mayoCov:T.mayoCov,nori:T.nori,kat:T.kat,tgin:T.tgin},t=(h,u,f)=>h>=u&&h<=f?5:h<u?yt(5-(u-h)*10,1,4):yt(5-(h-f)*9,1,4),n={batter:bl(5-Math.abs(Math.log(Math.max(.2,e.ratio)))*4-(T.over>4?1:0)),cook:bl((t(e.b1,.55,.85)*2+t(e.b2,.25,.9))/3),flip:e.flip==="ok"?5:2,shape:bl(1+e.round*4.3),sauce:bl(e.sauceCov<.05?2:e.sauceCov>.93?3:2+e.sauceCov*3.4+(e.mayoCov>.03&&e.mayoCov<.45?1:0)),deco:bl(1+(e.nori>.08?1.5:0)+(e.kat>15?1.5:0)+(e.kinds?.6:0)+(e.pork?.6:0))},s={batter:14,cook:26,flip:18,shape:14,sauce:14,deco:14};e.score=Math.round(Object.keys(s).reduce((h,u)=>h+s[u]*(n[u]-1)/4,0)),e.rank=e.score>=90?"S":e.score>=75?"A":e.score>=60?"B":e.score>=40?"C":"D",e.stars=n,e.end=mr.find(h=>h.c(e));let r=e.b1>1.12?"\u70AD\u70E4":e.b1<.28?"\u534A\u719F":e.lid>3?"\u84EC\u9B06":e.b1>.85?"\u7126\u9999":"\u9EC3\u91D1",a=h=>!!e.mix[h],o=e.kinds>=9?"\u4EC0\u9326\u5168\u9910":e.pork&&a("kim")?"\u8C5A\u6CE1\u83DC":a("mochi")&&a("chz")?"\u9EBB\u7CEC\u8D77\u53F8":a("mnt")&&a("chz")?"\u660E\u592A\u5B50\u8D77\u53F8":a("ebi")+a("ika")+a("tako")>=2?"\u6D77\u9BAE":e.pork>=3?"\u8C6C\u4E94\u82B1":a("tako")?"\u7AE0\u9B5A":a("ebi")?"\u8766\u4EC1":a("ika")?"\u9B77\u9B5A":a("chz")?"\u8D77\u53F8":a("corn")?"\u7389\u7C73":a("kim")?"\u6CE1\u83DC":e.pork?"\u8C6C\u8089":a("cab")?"\u9AD8\u9E97\u83DC":"\u539F\u5473",l=T.folded?"\u534A\u6708":e.round>=.9?"\u5713\u6708":e.area>3?"\u5DE8\u7121\u9738":e.area<1.2?"\u8FF7\u4F60":"",c=(Bs==="id"?["\u5927\u962A\u71D2",o,l,r]:[r,o,l,"\u5927\u962A\u71D2"]).map(h=>O(h)).filter(Boolean);return e.name=c.join(Bs==="zh-Hant"||Bs==="zh-Hans"||Bs==="ja"?"":" "),e}function Gf(i=900){un.render(Ue,An);let e=un.domElement,t=document.createElement("canvas"),n=e.width/e.height,s=Math.round(i/n);return t.width=i,t.height=s,t.getContext("2d").drawImage(e,0,0,i,s),t}function Vf(i,e,t=1.3){let n=i.width/Ar,s=Lt(),r=Math.sqrt(s.area/Math.PI),a=[],o=[];Ft.updateWorldMatrix(!0,!1);let l=Ft.localToWorld(new A(s.cx,0,s.cz));for(let[_,p]of[[-1,0],[1,0],[0,-1],[0,1]]){let[m,y]=Dt(new A(l.x+_*r,l.y+.1,l.z+p*r));a.push(m*n),o.push(y*n)}let c=Math.min(...a),h=Math.max(...a),u=Math.min(...o),f=Math.max(...o),d=Math.min(i.width,i.height*e,Math.max(h-c,(f-u)*e)*t),g=d/e;return[yt((c+h)/2-d/2,0,i.width-d),yt((u+f)/2-g/2,0,i.height-g),d,g]}function sg(){let i=Vb();T.res=i,T.step="result",Lr=1e-4;let e=!Qt.e[i.end.id];Qt.e[i.end.id]=(Qt.e[i.end.id]||0)+1,Qt.n++;let t=i.score>Qt.best;Qt.best=Math.max(Qt.best,i.score),N0(),e?xt.fanfare():xt.ding(),i.isNew=e,i.best=t,i.say=i.end.say[Math.floor(Ce()*i.end.say.length)],setTimeout(()=>{let n=Gf(320),s=document.createElement("canvas");s.width=160,s.height=120,s.getContext("2d").drawImage(n,...Vf(n,4/3),0,0,160,120),(e||!Pf()[i.end.id])&&yb(i.end.id,s.toDataURL("image/jpeg",.7))},600),bs.S.on?bs.served(i):rg()}function rg(){let i=T.res,e=i.isNew,t=i.best,n=i.say,s=(a,o)=>`<div class="sr"><span>${O(o)}</span><b>${"\u2605".repeat(i.stars[a])}<i>${"\u2605".repeat(5-i.stars[a])}</i></b></div>`,r=[...Object.keys(i.mix).map(a=>O(gi[a])),i.pork?O("\u8C6C\u4E94\u82B1")+"\xD7"+i.pork:""].filter(Boolean).join(O("\u3001"))||O("\u53EA\u6709\u9EB5\u7CCA");Tn.className="ov on res",Tn.innerHTML=`<div class="rcard">
    <div class="rk rk${i.rank}">${i.rank}</div>
    <div class="rn">${O(i.name)}</div>
    <div class="re">${i.end.e} ${O("\u7D50\u5C40")}\uFF1A<b>${O(i.end.t)}</b>${e?'<span class="new">NEW!</span>':""}</div>
    <div class="rs">${O("\u300C{0}\u300D",O(n))}</div>
    <div class="rsc">${s("batter","\u9EB5\u7CCA")}${s("cook","\u706B\u5019")}${s("flip","\u7FFB\u9762")}${s("shape","\u5F62\u72C0")}${s("sauce","\u91AC\u6C41")}${s("deco","\u64FA\u76E4")}</div>
    <div class="rsum">${O("\u5206\u6578")} <b>${i.score}</b>${t?`<span class="new">${O("\u65B0\u7D00\u9304")}</span>`:""}\u3000<small>${O("\u7528\u6599")}${O("\uFF1A")}${r}</small></div>
    <div class="rb"><button data-a="card">\u{1F4F8} ${O("\u5B58\u6210\u5361\u7247")}</button><button data-a="again">\u{1F501} ${O("\u518D\u505A\u4E00\u4EFD")}</button><button data-a="book">\u{1F4D6} ${O("\u5716\u9451")} ${Object.keys(Qt.e).length}/${mr.length}</button><button data-a="exit">${Pr?"\u{1F3E0} "+O("\u96E2\u958B"):"\u{1F3E0} "+O("\u6A19\u984C")}</button></div></div>`}function Wb(){let i=T.res;Tn.querySelector(".rcard").style.visibility="hidden";let e=Gf(1e3);Tn.querySelector(".rcard").style.visibility="";let t=document.createElement("canvas");t.width=1200,t.height=700;let n=t.getContext("2d");n.fillStyle="#2a170e",n.fillRect(0,0,1200,700);let s=e.height*680/680;n.save(),n.beginPath(),n.roundRect(20,20,700,660,24),n.clip(),n.drawImage(e,...Vf(e,700/660,1.25),20,20,700,660),n.restore(),n.fillStyle="#fff6e0",n.font='bold 26px "Noto Sans CJK TC","Noto Sans TC",sans-serif',n.fillText(O("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B\u30FB\u5927\u962A\u71D2\u5DE5\u574A"),750,70),n.fillStyle="#f0a24a",n.font="bold 120px sans-serif",n.fillText(i.rank,750,210),n.fillStyle="#fff6e0",n.font='bold 40px "Noto Sans CJK TC",sans-serif',R0(n,O(i.name),750,280,420,48),n.font='28px "Noto Sans CJK TC",sans-serif',n.fillStyle="#ffc27a",n.fillText(`${i.end.e} ${O(i.end.t)}`,750,400),n.fillStyle="#e9d8bf",n.font='24px "Noto Sans CJK TC",sans-serif',R0(n,O("\u300C{0}\u300D",O(i.say)),750,450,420,34),n.fillStyle="#fff6e0",n.font="bold 30px sans-serif",n.fillText(`${O("\u5206\u6578")} ${i.score}`,750,560),n.font='20px "Noto Sans CJK TC",sans-serif',n.fillStyle="#bfa88a";let r=new Date;n.fillText(`${r.getFullYear()}/${r.getMonth()+1}/${r.getDate()}\u3000#${Qt.n}`,750,650);let a=t.toDataURL("image/jpeg",.9),o=tn("div","cardv",Tn,`<img src="${a}" alt=""><p>${O("\u9577\u6309\u5716\u7247\u53EF\u4EE5\u5B58\u5230\u76F8\u7C3F\uFF0C\u6216\u6309\u4E0B\u8F09")}</p><div class="rb"><a download="okonomiyaki-${Qt.n}.jpg" href="${a}"><button>\u2B07 ${O("\u4E0B\u8F09")}</button></a><button data-a="cardx">${O("\u95DC\u9589")}</button></div>`)}function R0(i,e,t,n,s,r){let a="",o=n;for(let l of/[A-Za-z] |[\uac00-\ud7a3] /.test(e)?e.match(/\S+\s*/g):e)i.measureText(a+l).width>s?(i.fillText(a,t,o),a=l,o+=r):a+=l;i.fillText(a,t,o)}function Xb(){let i=Pf();Tn.className="ov on book",Tn.innerHTML=`<div class="bk"><h2>\u{1F4D6} ${O("\u5927\u962A\u71D2\u5716\u9451")} <small>${Object.keys(Qt.e).length} / ${mr.length}</small></h2><div class="bgrid">${mr.map(e=>Qt.e[e.id]?`<div class="be"><div class="bi">${i[e.id]?`<img src="${i[e.id]}" alt="">`:e.e}</div><b>${e.e} ${O(e.t)}</b><small>\xD7${Qt.e[e.id]}</small></div>`:`<div class="be lock"><div class="bi">\uFF1F</div><b>\uFF1F\uFF1F\uFF1F</b><small>${O(e.h)}</small></div>`).join("")}</div><p class="bst">${O("\u505A\u904E")} ${Qt.n} ${O("\u4EFD")}\u30FB${O("\u6700\u9AD8\u5206")} ${Qt.best}</p><div class="rb"><button data-a="bookx">${O("\u95DC\u9589")}</button></div></div>`}function ou(){T.step="title",eo("title"),Yi("title"),Ll.style.display=Dl.style.display="none",Lr=0,Tn.className="ov on title",Tn.innerHTML=`<div class="tt"><div class="tl">\u{1F95E}</div><h1>${O("\u5927\u962A\u71D2\u5DE5\u574A")}</h1><p>${O("\u81EA\u5DF1\u8ABF\u9EB5\u7CCA\u3001\u6311\u6599\u3001\u7FFB\u9762\u3001\u756B\u91AC\u3002\u6BCF\u4E00\u4EFD\u90FD\u662F\u7368\u4E00\u7121\u4E8C\u7684")}</p><div class="rb col"><button data-a="shop" class="go">\u{1F3EE} ${O("\u958B\u9580\u63A5\u5BA2")}</button><button data-a="start">${O("\u81EA\u7531\u505A\u4E00\u4EFD")}</button><button data-a="book">\u{1F4D6} ${O("\u5716\u9451")} ${Object.keys(Qt.e).length}/${mr.length}</button>${Pr?`<button data-a="exit">\u{1F3E0} ${O("\u96E2\u958B")}</button>`:""}</div>${Qt.n?`<small>${O("\u505A\u904E")} ${Qt.n} ${O("\u4EFD")}\u30FB${O("\u6700\u9AD8\u5206")} ${Qt.best}</small>`:""}</div>`}function qb(){Fl(),Yt=.085,gs={cab:2,ebi:1,ika:1,oni:1,ten:1},Uf();let i=-.2,e=-.1,t=.8,n=-.12;for(let l=0;l<Vt;l++)for(let c=0;c<Ve;c++){let h=bn+c*Cn,u=Sn+l*In,f=Math.atan2(u-e,h-i),d=.98*(1+.03*Math.sin(3*f+1)+.02*Math.sin(7*f)),g=Math.hypot(h-i,u-e);Ct[c+l*Ve]=.095*Sr(d+.04,d-.06,g),yi[c+l*Ve]=.7}ps();for(let l in gs){let c=wf(l);for(let h=0;h<14;h++){let[u,f]=Sl();c.list.push({k:l,x:u,z:f,rx:ue(-.3,.3),ry:Ce()*6,s:1,l:ue(.85,1),side:1})}}Ft.visible=!0,gt.position.set(t,je,n),Ft.position.set(-i,0,-e),gt.rotation.set(Math.PI,.25,0),Dr(),Pl(),lt.save();let s=Yn.width/Ur,r=Yn.height/no,a=(i-bn)*s,o=(e-Sn)*r;lt.fillStyle="rgba(62,24,9,.9)",lt.beginPath(),lt.ellipse(a,o,.86*s,.86*r,0,0,7),lt.fill(),lt.lineCap="round";for(let l=-.8;l<=.8;l+=.16)for(let c of[1,-1]){let h=Math.sqrt(Math.max(0,.6400000000000001-l*l*.5)),u=[a+(l-c*h*.7)*s,o+-h*.7*r],f=[a+(l+c*h*.7)*s,o+h*.7*r];for(let[d,g]of[["rgba(150,130,90,.45)",13],["#f4ecd2",10],["#fffdf6",5]])lt.strokeStyle=d,lt.lineWidth=g,lt.beginPath(),lt.moveTo(...u),lt.lineTo(...f),lt.stroke()}for(let l=0;l<500;l++){let c=Ce()*7,h=Math.sqrt(Ce())*.8;lt.fillStyle=Ce()<.5?"#3d7a22":"#5c9a2c",lt.beginPath(),lt.arc(a+Math.cos(c)*h*s,o+Math.sin(c)*h*r,ue(1.2,2.4),0,7),lt.fill()}lt.restore(),Fr.needsUpdate=!0;for(let l=0;l<110;l++){let c=Ce()*7,h=Math.sqrt(Ce())*.75;Cr.push({x:t+Math.cos(c)*h,z:n+Math.sin(c)*h,y:je+.6+Ce()*.6,vy:0,land:0,ph:Ce()*6,ry:Ce()*6,rx:ue(-.3,.3),s:ue(.8,1.3)})}T.flip="ok",T.flipN=1}function Fl(){Y0(),Ft.visible=!1,Ct.fill(0),ps();for(let i in Pn)Pn[i].list.length=0;for(Pl(),qs.style.visibility="",Ja.color.setRGB(1,1,1),iu.forEach(i=>{i.geometry.dispose(),Ft.remove(i)}),iu.length=0;Bi.length<8;){let i=Bt(hu(.78,.2,t=>.02*Math.cos(t*4)),Nf),e=Bi.length;i.position.set(ue(-.05,.05),.05+e*.016,(e%4-1.5)*.12),i.rotation.y=ue(-.15,.15),vn.add(ji(i,"pork")),Bi.push(i)}su.forEach(i=>Ue.remove(i)),su.length=0,Ja.color.set(16777215),Cr.length=0,qa.length=0,Gs.length=0,Hs.length=0,lt.clearRect(0,0,Yn.width,Yn.height),Fr.needsUpdate=!0,gt.position.set(0,je,0),gt.rotation.set(0,0,0),gt.scale.set(1,1,1),Ft.position.set(0,0,0),Mn.position.set(0,0,0),Xs=1,[Rn,Kt,Pi,Pt,vi,...Ys].forEach(i=>i.visible=!0),Ws.visible=!1,$a.intensity=16,Pt.position.copy(ot),Pt.rotation.set(0,0,0),Kt.position.copy(Ha),vn.visible=!1,so.visible=!1,qn.visible=!1,qn.position.copy(Cl),qn.scale.setScalar(.42),Object.keys(en).forEach(i=>{en[i].visible=!1,en[i].position.copy(en[i].userData.home)}),js.visible=!1,ni.forEach((i,e)=>{i.position.copy(Nl[e]),i.rotation.set(0,Math.PI+.12*(e?1:-1),0)}),ui.forEach(i=>{Rl[i.k].list.length=0,Rl[i.k].im.count=0}),Vs(),Lr=0}vn.visible=!1;qn.visible=!1;function If(){Tn.className="ov",Tn.innerHTML="",Fl(),St.batter.enter()}function jb(){try{if(Pr&&parent!==window){parent.postMessage({type:"okfx"},location.origin);return}}catch{}Fl(),ou()}var ag=()=>O("\u756B\u8CEA")+O("\uFF1A")+(Ua?O("\u9AD8\u756B\u8CEA"):O("\u6D41\u66A2")),og=()=>O("\u986F\u793A\u9806\u66A2\u5EA6")+O("\uFF1A")+(Er?O("\u958B"):O("\u95DC"));function Yb(){Tn.className="ov on pz",Tn.innerHTML=`<div class="bk small"><h2>${O("\u66AB\u505C")}</h2><div class="rb col"><button data-a="resume" class="go">${O("\u7E7C\u7E8C")}</button><button data-a="restart">${O("\u91CD\u65B0\u505A\u9019\u4E00\u4EFD")}</button><button data-a="totitle">${O("\u56DE\u6A19\u984C")}</button><button data-a="hq">${ag()}</button><button data-a="perf">${og()}</button>${Pr?`<button data-a="exit">\u{1F3E0} ${O("\u96E2\u958B")}</button>`:""}</div></div>`,T.paused=!0}var me=null;document.addEventListener("click",i=>{let e=i.target.closest("[data-a]");if(!e)return;let t=e.dataset.a;if(xt.tap(),!bs.act(t))if((t==="totitle"||t==="start"||t==="again")&&bs.close(),t==="next"){let n=St[T.step];n&&n.next&&n.next()}else if(t==="snd")e.textContent=xt.toggle()?"\u{1F50A}":"\u{1F507}";else if(t==="pause")Yb();else if(t==="hq")Ua=!Ua,x0("izakaya-okf-hq",Ua?"1":"0"),Sf=Math.min(window.devicePixelRatio||1,Ua?2:1.5),un.setPixelRatio(Sf),Lf(),e.textContent=ag();else if(t==="perf")Er=!Er,x0("izakaya-okf-perf",Er?"1":"0"),lu.style.display=Er?"block":"none",yn.n=0,yn.t0=0,yn.max=0,e.textContent=og();else if(t==="resume")Tn.className="ov",Tn.innerHTML="",T.paused=!1;else if(t==="restart")If();else if(t==="totitle")Fl(),ou();else if(t==="start"||t==="again")If();else if(t==="book")Xb();else if(t==="bookx")T.res&&T.step==="result"?$b():ou();else if(t==="card")Wb();else if(t==="cardx"){let n=Tn.querySelector(".cardv");n&&n.remove()}else t==="exit"&&jb()});function $b(){bs.S.on?bs.show():rg()}Ya.addEventListener("pointerdown",i=>{if(T.paused||Tn.classList.contains("on"))return;Ya.setPointerCapture(i.pointerId);let e=St[T.step];if(!e)return;let t=B0(i.clientX,i.clientY,kf.filter(s=>s.visible&&s.parent&&s.parent.visible!==!1)),n=t?H0(t.object):null;if(me=null,e.down&&e.down(n,i.clientX,i.clientY)){me=me||{kind:"x"},me.tapId=n,me.sx=i.clientX,me.sy=i.clientY,me.moved=0;return}me={kind:"tap",tapId:n,sx:i.clientX,sy:i.clientY,moved:0}});Ya.addEventListener("pointermove",i=>{me&&(me.moved=Math.max(me.moved,Math.hypot(i.clientX-me.sx,i.clientY-me.sy)),me.px=i.clientX,me.py=i.clientY)});function lg(i){if(!me)return;let e=St[T.step],t=me;t.kind==="tap"?t.moved<14&&e&&e.tap&&e.tap(t.tapId):e&&e.up&&e.up(i.clientX,i.clientY),me=null}Ya.addEventListener("pointerup",lg);Ya.addEventListener("pointercancel",lg);var C0=performance.now(),bf=0;var Ii={n:0,sum:0,max:0,slow:0},lu=tn("div","perf",Li,"");lu.style.display=Er?"block":"none";var yn={t0:0,n:0,max:0,prev:0};function Zb(i){if(!Er)return;if(yn.prev&&(yn.max=Math.max(yn.max,i-yn.prev)),yn.prev=i,!yn.t0){yn.t0=i,yn.n=0;return}yn.n++;let e=i-yn.t0;if(e<1e3)return;let t=Math.round(yn.n*1e3/e),n=Math.round(yn.max);lu.textContent=t+" fps \xB7 "+O("\u6700\u5361")+" "+n+"ms",lu.className="perf"+(t<30||n>80?" bad":t<50||n>40?" mid":""),yn.t0=i,yn.n=0,yn.max=0}function cg(i){requestAnimationFrame(cg);let e=performance.now();Zb(i);let t=Math.min(.05,(i-C0)/1e3)*xb;if(C0=i,T.paused){un.render(Ue,An);return}if(bf+=t,me&&me.px!=null&&me.kind!=="tap"&&me.kind!=="x"){let n=St[T.step];n&&n.move&&n.move(me.px,me.py,t)}for(let n=us.length-1;n>=0;n--){let s=us[n];s.t+=t;let r=Math.min(1,s.t/s.d);s.fn(r),r>=1&&(us.splice(n,1),s.done&&s.done())}(T.step==="batter"||T.step==="mix")&&Vs(),Gb(t),Hb(t),zb(t,bf),gf+=t,ru&&gf>.066&&(ru=0,gf=0,Fr.needsUpdate=!0),(T.step==="result"||T.step==="title")&&(Lr+=t*.25),T.step==="result"&&Math.random()<t*2.5&&au(gt.position.clone().add(new A(ue(-.5,.5),.15,ue(-.4,.4))),.9),T.step==="title"&&Math.random()<t*3&&au(new A(ue(-1.5,1.5),je+.1,ue(-.8,.6)),1.3),js.visible=!!T.tool&&(T.step==="sauce"||T.step==="top"),js.visible&&(js.material.opacity=.6+.3*Math.sin(bf*5)),$h>0&&($h-=t,$h<=0&&(Rf.className="toast")),kb(t),Sb(t),Nb(),bs.place();{let n=performance.now()-e;Ii.n++,Ii.sum+=n,Ii.max=Math.max(Ii.max,n),n>8&&Ii.slow++}un.render(Ue,An)}function Jb(){{let e=Bt(hu(.1,.1,()=>0),Ja);e.visible=!1,Ue.add(e)}let i=[];Ue.traverse(e=>{e.visible||(i.push(e),e.visible=!0)});try{un.compile(Ue,An);let e=new Set;Ue.traverse(t=>{(t.material?Array.isArray(t.material)?t.material:[t.material]:[]).forEach(s=>["map","bumpMap","roughnessMap","normalMap","alphaMap","emissiveMap"].forEach(r=>{let a=s[r];a&&!e.has(a)&&(e.add(a),un.initTexture(a))}))}),un.render(Ue,An)}catch{}i.forEach(e=>e.visible=!1)}var bs=m0({el:tn,ov:Tn,SV:Qt,save:N0,imgs:g0,hud:Ll,start:If,backdrop(){Fl(),T.step="title",eo("title"),Yi("title"),Ll.style.display=Dl.style.display="none",Lr=0},photo(){let i=Gf(960),e=document.createElement("canvas");return e.width=480,e.height=360,e.getContext("2d").drawImage(i,...Vf(i,4/3),0,0,480,360),e.toDataURL("image/jpeg",.88)},pay(i){wr&&wr.pay&&wr.pay(i)}});qb();ou();Vs();Jb();requestAnimationFrame(cg);window.__okfOK=!0;function I0(i){let e=new $n,t=new $n;return i.updateWorldMatrix(!0,!0),i.traverse(n=>{!n.isMesh||!n.material.visible||n.isInstancedMesh&&!n.count||(n.isInstancedMesh?(n.computeBoundingBox(),t.copy(n.boundingBox)):(n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox)),e.union(t.applyMatrix4(n.matrixWorld)))}),e}function P0(i){let e=[],t=[];for(let n of[i.min.x,i.max.x])for(let s of[i.min.y,i.max.y])for(let r of[i.min.z,i.max.z]){let[a,o]=Dt(new A(n,s,r));e.push(a),t.push(o)}return[Math.min(...e),Math.min(...t),Math.max(...e),Math.max(...t)]}function Kb(){let i={porkPlate:vn,lid:qn,dish:Ws,flour:Rn,pitcher:Kt,basket:Pi,bowl:Pt,tray:vi,spatula0:ni[0],spatula1:ni[1]},e={};for(let s in en)i["tool:"+s]=en[s];for(let s of ui)i["mix:"+s.k]=vi.children.find(r=>r.userData.pick==="mix:"+s.k);for(let s in i){let r=i[s],a=r;for(;a&&a.visible;)a=a.parent;if(a)continue;let o=I0(r);o.isEmpty()||(e[s]={min:o.min.toArray(),max:o.max.toArray(),scr:P0(o),hidden:!1})}if(e.teppan={min:[-2.5,-.07,-1.45],max:[2.5,.14,1.335]},Ft.visible){let s=Lt(),r=Math.sqrt(s.area/Math.PI);Ft.updateWorldMatrix(!0,!1);let a=Ft.localToWorld(new A(s.cx,0,s.cz));e.dough={scr:P0(new $n(new A(a.x-r,a.y,a.z-r),new A(a.x+r,a.y+.15,a.z+r)))}}let t=en.sauce.userData.brush,n=t.children.map(I0);return e.brushJoined=n[0].clone().expandByScalar(.012).intersectsBox(n[2]),e}window.__okf={layout:Kb,shop:bs,flip:i=>St.flip.doFlip(i),result:()=>sg(),get step(){return T.step},get G(){return T},pos(i){let e={flour:Rn.position.clone().setY(.25),pitcher:Ha.clone().setY(.3),egg:Pi.position.clone().setY(.1),bowl:(T.step==="pour"?Pt.position:ot).clone().setY(.3),pork:vn.position.clone().setY(.12),lid:Cl.clone().setY(.1)};if(i.startsWith("mix:"))return Dt(yr[i.slice(4)].clone().setY(.15));if(i.startsWith("tool:"))return Dt(en[i.slice(5)].userData.home.clone().setY(.25));if(i==="zone")return Dt(so.position);if(i==="dough"){let t=T.flip?gt.position.clone():(()=>{let n=Lt();return new A(n.cx,je,n.cz)})();return Dt(t.setY(je+.05))}return e[i]?Dt(e[i]):null},stats(){return Object.assign(Lt(),{b1:ms(yi),b2:ms(Xi),round:Bf()})},fast(i){T.heat=i},prof(i){let e={avg:+(Ii.sum/Math.max(1,Ii.n)).toFixed(2),max:+Ii.max.toFixed(1),slow:Ii.slow,n:Ii.n};return i&&Object.assign(Ii,{n:0,sum:0,max:0,slow:0}),e},_dbg:{bowlScale:i=>Pt.scale.setScalar(i),F:Ct,get Fmin(){return Yt},get fluff(){return Xs},maxY:()=>{let i=Mr.attributes.position.array,e=0;for(let t=1;t<i.length;t+=3)e=Math.min(e,i[t]);return e},doughStats:Lt,fold:()=>St.flip.fold(),flip:i=>St.flip.doFlip(i),show:()=>{Ft.visible=!0,Dr()},go:i=>St[i].enter(),hit:(i,e)=>{let t=B0(i,e,kf.filter(n=>n.visible&&n.parent&&n.parent.visible!==!1));return t?[H0(t.object),t.object.type,t.object.name,t.distance]:null},bowl:()=>({p:Pt.position.toArray(),r:Pt.rotation.x,poured:T.poured,vol0:T.vol0}),maxF:()=>Ct.reduce((i,e)=>Math.max(i,e),0)},top(){let i=[];return Ue.traverse(e=>{if(e.isMesh&&e.visible){let t=e,n=!0;for(;t;)t.visible||(n=!1),t=t.parent;if(!n)return;let s=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3;i.push([e.geometry.type+(e.isInstancedMesh?"*"+e.count:""),Math.round(e.isInstancedMesh?s*e.count:s)])}}),i.sort((e,t)=>t[1]-e[1]).slice(0,15)},info(){let i=0,e=un.info.render.calls;return Ue.traverse(t=>{if(t.isMesh){let n=t,s=!0;for(;n;)n.visible||(s=!1),n=n.parent;if(!s)return;let r=(t.geometry.index?t.geometry.index.count:t.geometry.attributes.position.count)/3;i+=t.isInstancedMesh?r*t.count:r}}),{tri:Math.round(i),calls:e}}};})();
